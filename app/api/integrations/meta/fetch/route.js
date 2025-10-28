// ✅ META API Test Connection Route
export async function POST() {
  try {
    console.log("Testing Meta API connection...")

    // Simulate success (you can replace with real Meta API validation)
    await new Promise((resolve) => setTimeout(resolve, 800))

    return Response.json({
      success: true,
      message: "Meta API connection successful ✅",
    })
  } catch (error) {
    console.error("Meta API test failed:", error)
    return Response.json(
      {
        success: false,
        message: "Meta API connection failed ❌",
      },
      { status: 500 }
    )
  }
}
