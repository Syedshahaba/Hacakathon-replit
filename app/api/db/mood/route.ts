import { addMoodEntry, getMoodEntries } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return Response.json({ error: "userId required" }, { status: 400 })
    }

    const entries = await getMoodEntries(Number.parseInt(userId))
    return Response.json(entries)
  } catch (error) {
    console.error("Error fetching mood entries:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch mood entries"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { userId, moodScore, energyScore, notes } = await request.json()

    if (!userId || moodScore === undefined || energyScore === undefined) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await addMoodEntry(userId, moodScore, energyScore, notes)
    return Response.json(result)
  } catch (error) {
    console.error("Error saving mood entry:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to save mood entry"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}
