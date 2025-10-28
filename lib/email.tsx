export async function sendNewLeadNotification(lead: any, adminEmail: string) {
  try {
    // Using Resend or similar service - configure with your API key
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "noreply@leadmanagement.com",
        to: adminEmail,
        subject: `New Lead: ${lead.name}`,
        html: `
          <h2>New Lead Received</h2>
          <p><strong>Name:</strong> ${lead.name}</p>
          <p><strong>Email:</strong> ${lead.email}</p>
          <p><strong>Phone:</strong> ${lead.phone || "N/A"}</p>
          <p><strong>Service:</strong> ${lead.service}</p>
          <p><strong>Source:</strong> ${lead.source}</p>
          <p><strong>Message:</strong> ${lead.message || "N/A"}</p>
          <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View in Dashboard</a></p>
        `,
      }),
    })

    if (!response.ok) {
      console.error("Failed to send email:", await response.text())
    }
  } catch (error) {
    console.error("Email sending error:", error)
  }
}

export async function sendDailySummary(stats: any, adminEmail: string) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "noreply@leadmanagement.com",
        to: adminEmail,
        subject: "Daily Lead Summary",
        html: `
          <h2>Daily Lead Summary</h2>
          <p><strong>Total Leads:</strong> ${stats.total}</p>
          <p><strong>New Leads:</strong> ${stats.new}</p>
          <p><strong>Contacted:</strong> ${stats.contacted}</p>
          <p><strong>Qualified:</strong> ${stats.qualified}</p>
          <p><strong>Converted:</strong> ${stats.converted}</p>
          <p><strong>Lost:</strong> ${stats.lost}</p>
          <h3>By Source</h3>
          <ul>
            <li>Website: ${stats.bySource.website}</li>
            <li>Meta Ads: ${stats.bySource.meta}</li>
            <li>Google Ads: ${stats.bySource.google}</li>
          </ul>
          <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View Dashboard</a></p>
        `,
      }),
    })

    if (!response.ok) {
      console.error("Failed to send summary email:", await response.text())
    }
  } catch (error) {
    console.error("Email sending error:", error)
  }
}
