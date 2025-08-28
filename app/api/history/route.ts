import { NextResponse } from "next/server"

const historyStorage: Array<{
  id: number
  date: string
  fact: string
  query: string
  gifUrl: string
}> = [
  {
    id: 1,
    date: "2024-01-15T10:30:00Z",
    fact: "Cats have over 20 muscles that control their ears.",
    query: "Cats have over",
    gifUrl: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
  },
  {
    id: 2,
    date: "2024-01-15T09:15:00Z",
    fact: "A group of cats is called a clowder.",
    query: "A group of",
    gifUrl: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
  },
]

let nextId = 3

export async function GET() {
  try {
    const sortedHistory = [...historyStorage].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    return NextResponse.json(sortedHistory)
  } catch (error) {
    console.error("Error fetching history:", error)
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { searchDate, catFact, searchQuery, gifUrl } = body

    // Validate required fields
    if (!searchDate || !catFact || !searchQuery || !gifUrl) {
      return NextResponse.json(
        { error: "Missing required fields: searchDate, catFact, searchQuery, gifUrl" },
        { status: 400 },
      )
    }

    // Create new history item
    const newHistoryItem = {
      id: nextId++,
      date: searchDate,
      fact: catFact,
      query: searchQuery,
      gifUrl: gifUrl,
    }

    // Add to storage
    historyStorage.push(newHistoryItem)

    return NextResponse.json(newHistoryItem, { status: 201 })
  } catch (error) {
    console.error("Error saving to history:", error)
    return NextResponse.json({ error: "Failed to save to history" }, { status: 500 })
  }
}
