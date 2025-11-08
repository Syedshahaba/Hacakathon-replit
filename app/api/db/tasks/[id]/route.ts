import { updateTask } from "@/lib/db"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { completed } = await request.json()
    const taskId = Number.parseInt(params.id)

    if (completed === undefined) {
      return Response.json({ error: "Missing completed field" }, { status: 400 })
    }

    const result = await updateTask(taskId, completed)
    return Response.json(result)
  } catch (error) {
    console.error("[v0] Error updating task:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to update task"
    return Response.json({ error: errorMessage }, { status: 500 })
  }
}
