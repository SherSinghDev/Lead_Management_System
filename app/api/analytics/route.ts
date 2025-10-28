import { getDatabase } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const leads = await db.collection("leads").find({}).toArray()

    // Calculate conversion rate
    const converted = leads.filter((l) => l.status === "converted").length
    const conversionRate = leads.length > 0 ? ((converted / leads.length) * 100).toFixed(2) : 0

    // Calculate leads by source over time
    const leadsBySourceByDate: Record<string, Record<string, number>> = {}
    leads.forEach((lead) => {
      const date = new Date(lead.createdAt).toLocaleDateString()
      if (!leadsBySourceByDate[date]) {
        leadsBySourceByDate[date] = { website: 0, meta: 0, google: 0 }
      }
      leadsBySourceByDate[date][lead.source]++
    })

    // Calculate status distribution
    const statusDistribution = {
      new: leads.filter((l) => l.status === "new").length,
      contacted: leads.filter((l) => l.status === "contacted").length,
      qualified: leads.filter((l) => l.status === "qualified").length,
      converted: leads.filter((l) => l.status === "converted").length,
      lost: leads.filter((l) => l.status === "lost").length,
    }

    // Calculate average response time (in hours)
    const contactedLeads = leads.filter((l) => l.status !== "new")
    const avgResponseTime =
      contactedLeads.length > 0
        ? (
            contactedLeads.reduce((sum, lead) => {
              const createdTime = new Date(lead.createdAt).getTime()
              const updatedTime = new Date(lead.updatedAt).getTime()
              return sum + (updatedTime - createdTime)
            }, 0) /
            contactedLeads.length /
            (1000 * 60 * 60)
          ).toFixed(2)
        : 0

    return NextResponse.json({
      conversionRate,
      statusDistribution,
      leadsBySourceByDate,
      avgResponseTime,
      totalLeads: leads.length,
    })
  } catch (error) {
    console.error("Analytics error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
