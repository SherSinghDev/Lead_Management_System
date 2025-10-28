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
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const source = searchParams.get("source")

    const filter: any = {}
    if (status) filter.status = status
    if (source) filter.source = source

    const leads = await db.collection("leads").find(filter).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(leads)
  } catch (error) {
    console.error("Get leads error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const db = await getDatabase()

    const lead = {
      ...body,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: body.status || "new",
    }

    const result = await db.collection("leads").insertOne(lead)

    return NextResponse.json({ message: "Lead created", leadId: result.insertedId }, { status: 201 })
  } catch (error) {
    console.error("Create lead error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
