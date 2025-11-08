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

interface MoodEntry {
  id: number
  mood_score: number
  energy_score: number
  notes?: string
  created_at: string
}

const EMPTY_ARRAY: MoodEntry[] = []

export function useMoodData(userId = 1) {
  const { data, error, isLoading, mutate } = useSWR<MoodEntry[]>(
    userId ? `/api/db/mood?userId=${userId}` : null,
    fetcher,
  )

  const addMood = useCallback(
    async (moodScore: number, energyScore: number, notes?: string) => {
      try {
        const res = await fetch("/api/db/mood", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, moodScore, energyScore, notes }),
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
        const newEntry = await res.json()
        // Use optimistic update with spread operator
        mutate([newEntry, ...(data || [])])
        return newEntry
      } catch (err) {
        console.error("Error adding mood entry:", err)
        throw err
      }
    },
    [userId, mutate, data],
  )

  // Memoize the moodData to prevent unnecessary re-renders
  const moodData = useMemo(() => data || EMPTY_ARRAY, [data])

  return {
    moodData,
    isLoading,
    error,
    addMood,
    mutate,
  }
}
