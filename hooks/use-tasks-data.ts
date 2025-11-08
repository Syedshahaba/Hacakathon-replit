"use client"

import { useCallback, useMemo } from "react"
import useSWR from "swr"

const fetcher = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) {
    const text = await response.text()
    try {
      const json = JSON.parse(text)
      throw new Error(json.error || `HTTP error! status: ${response.status}`)
    } catch {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
  }
  const contentType = response.headers.get("content-type")
  if (!contentType || !contentType.includes("application/json")) {
    throw new Error("Response is not JSON")
  }
  return response.json()
}

interface Task {
  id: number
  user_id: number
  name: string
  category: string
  completed: boolean
  time_spent: number
  created_at: string
}

const EMPTY_ARRAY: Task[] = []

export function useTasksData(userId = 1) {
  const { data, error, isLoading, mutate } = useSWR<Task[]>(userId ? `/api/db/tasks?userId=${userId}` : null, fetcher)

  const addTask = useCallback(
    async (name: string, category: string) => {
      try {
        const res = await fetch("/api/db/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, name, category }),
        })
        if (!res.ok) {
          const text = await res.text()
          try {
            const json = JSON.parse(text)
            throw new Error(json.error || `HTTP error! status: ${res.status}`)
          } catch {
            throw new Error(`HTTP error! status: ${res.status}`)
          }
        }
        const contentType = res.headers.get("content-type")
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Response is not JSON")
        }
        const newTask = await res.json()
        mutate([...(data || []), newTask])
        return newTask
      } catch (err) {
        console.error("Error adding task:", err)
        throw err
      }
    },
    [userId, mutate, data],
  )

  const toggleTask = useCallback(
    async (taskId: number, completed: boolean) => {
      try {
        const res = await fetch(`/api/db/tasks/${taskId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ completed }),
        })
        if (!res.ok) {
          const text = await res.text()
          try {
            const json = JSON.parse(text)
            throw new Error(json.error || `HTTP error! status: ${res.status}`)
          } catch {
            throw new Error(`HTTP error! status: ${res.status}`)
          }
        }
        const contentType = res.headers.get("content-type")
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Response is not JSON")
        }
        const updated = await res.json()
        mutate(data?.map((t) => (t.id === taskId ? updated : t)))
      } catch (err) {
        console.error("Error toggling task:", err)
      }
    },
    [data, mutate],
  )

  // Memoize tasks to prevent unnecessary re-renders
  const tasks = useMemo(() => data || EMPTY_ARRAY, [data])

  return { tasks, isLoading, error, addTask, toggleTask, mutate }
}
