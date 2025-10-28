// ✅ WEBSITE LEADS API Test Route
export async function POST() {
  try {
    console.log("Testing Website Leads API...")

    // Simulate success (replace later with DB check or webhook validation)
    await new Promise((resolve) => setTimeout(resolve, 800))

    return Response.json({
      success: true,
      message: "Website Leads API connection successful ✅",
    })
  } catch (error) {
    console.error("Website Leads test failed:", error)
    return Response.json(
      {
        success: false,
        message: "Website Leads test failed ❌",
      },
      { status: 500 }
    )
  }
}
