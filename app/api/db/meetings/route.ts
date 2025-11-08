import { addMeeting, getMeetings, updateMeetingStatus } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return Response.json({ error: "userId required" }, { status: 400 })
    }

    const meetings = await getMeetings(Number.parseInt(userId))
    return Response.json(meetings)
  } catch (error) {
    console.error("Error fetching meetings:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch meetings"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { userId, title, attendees, duration, scheduledTime } = await request.json()

    if (!userId || !title || !duration) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await addMeeting(userId, title, attendees, duration, scheduledTime)
    return Response.json(result)
  } catch (error) {
    console.error("Error saving meeting:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to save meeting"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { meetingId, status } = await request.json()

    if (!meetingId || !status) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await updateMeetingStatus(meetingId, status)
    return Response.json(result)
  } catch (error) {
    console.error("Error updating meeting:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to update meeting"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}
