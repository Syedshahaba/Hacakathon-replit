import { addTask, getTasks, updateTask } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return Response.json({ error: "userId required" }, { status: 400 })
    }

    const tasks = await getTasks(Number.parseInt(userId))
    return Response.json(tasks)
  } catch (error) {
    console.error("Error fetching tasks:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch tasks"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { userId, name, category } = await request.json()

    if (!userId || !name || !category) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await addTask(userId, name, category)
    return Response.json(result)
  } catch (error) {
    console.error("Error saving task:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to save task"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { taskId, completed } = await request.json()

    if (taskId === undefined || completed === undefined) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await updateTask(taskId, completed)
    return Response.json(result)
  } catch (error) {
    console.error("Error updating task:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to update task"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}
