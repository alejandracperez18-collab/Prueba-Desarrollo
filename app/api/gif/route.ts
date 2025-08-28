import { NextResponse } from "next/server"

const GIPHY_API_KEY = "voaNIOg1u7ONPbckzWK71C48YqCOkhVP"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("query")

    if (!query) {
      return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
    }

    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(query)}&limit=1&rating=g`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    // Extract the first GIF URL if available
    const gifUrl = data.data?.[0]?.images?.original?.url || null

    return NextResponse.json({
      url: gifUrl,
      query: query,
    })
  } catch (error) {
    console.error("Error fetching GIF:", error)
    return NextResponse.json({ error: "Failed to fetch GIF" }, { status: 500 })
  }
}
