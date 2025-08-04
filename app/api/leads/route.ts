import { type NextRequest, NextResponse } from "next/server"

// API endpoint to receive leads from your website forms
export async function POST(request: NextRequest) {
  try {
    const leadData = await request.json()

    // Validate required fields
    const { name, email, phone, company, source, message } = leadData

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    // Save lead to database (you'll need to implement your database logic)
    const lead = await saveLead({
      name,
      email,
      phone,
      company,
      source: source || "website",
      message,
      createdAt: new Date(),
      status: "new",
    })

    // Trigger automation workflows
    await triggerAutomations(lead)

    // Send notification to sales team
    await notifySalesTeam(lead)

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: "Lead captured successfully",
    })
  } catch (error) {
    console.error("Error processing lead:", error)
    return NextResponse.json({ error: "Failed to process lead" }, { status: 500 })
  }
}

async function saveLead(leadData: any) {
  // Implement your database save logic here
  // This could be MongoDB, PostgreSQL, Supabase, etc.
  console.log("Saving lead:", leadData)
  return { id: Date.now(), ...leadData }
}

async function triggerAutomations(lead: any) {
  // Trigger relevant automation workflows
  console.log("Triggering automations for lead:", lead.id)
}

async function notifySalesTeam(lead: any) {
  // Send notifications via email, Slack, etc.
  console.log("Notifying sales team about lead:", lead.id)
}
