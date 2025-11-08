"use client"

import useSWR from "swr"
import { useCallback, useMemo } from "react"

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

interface Meeting {
  id: number
  user_id: number
  title: string
  attendees?: string
  duration: number
  scheduled_time?: string
  energy_score?: number
  status: string
  created_at: string
}

const EMPTY_ARRAY: Meeting[] = []

export function useMeetingsData(userId = 1) {
  const { data, error, isLoading, mutate } = useSWR<Meeting[]>(
    userId ? `/api/db/meetings?userId=${userId}` : null,
    fetcher,
  )

  const addMeeting = useCallback(
    async (title: string, attendees: string, duration: number, scheduledTime?: string) => {
      try {
        const res = await fetch("/api/db/meetings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, title, attendees, duration, scheduledTime }),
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
        const newMeeting = await res.json()
        mutate([...(data || []), newMeeting])
        return newMeeting
      } catch (err) {
        console.error("Error adding meeting:", err)
        throw err
      }
    },
    [userId, data, mutate],
  )

  // Memoize meetings to prevent unnecessary re-renders
  const meetings = useMemo(() => data || EMPTY_ARRAY, [data])

  return { meetings, isLoading, error, addMeeting, mutate }
}
