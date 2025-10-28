import { getDatabase } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"
import { sendNewLeadNotification } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, service, message } = body

    if (!name || !email || !service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const result = await db.collection("leads").insertOne({
      name,
      email,
      phone: phone || "",
      service,
      message: message || "",
      source: "website",
      status: "new",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com"
    const newLead = {
      _id: result.insertedId,
      name,
      email,
      phone,
      service,
      message,
      source: "website",
    }
    await sendNewLeadNotification(newLead, adminEmail)

    return NextResponse.json({ message: "Lead captured successfully", leadId: result.insertedId }, { status: 201 })
  } catch (error) {
    console.error("Website lead capture error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
