import { neon } from "@neondatabase/serverless"

// Lazy initialization of database connection
let sql: ReturnType<typeof neon> | null = null

function getSql() {
  if (!sql) {
    const databaseUrl = process.env.DATABASE_URL
    if (!databaseUrl) {
      // Return a mock function that throws, which will be caught by try-catch in database functions
      const mockSql = async () => {
        throw new Error("DATABASE_URL environment variable is not set")
      }
      return mockSql as any
    }
    sql = neon(databaseUrl)
  }
  return sql
}

export interface MoodEntry {
  id: number
  user_id: number
  mood_score: number
  energy_score: number
  notes?: string
  created_at: string
}

export interface Meeting {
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

export interface Task {
  id: number
  user_id: number
  name: string
  category: string
  completed: boolean
  time_spent: number
  created_at: string
}

// Mood entries
export async function getMoodEntries(userId: number, limit = 10) {
  try {
    return await getSql()("SELECT * FROM mood_entries WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2", [userId, limit])
  } catch (error) {
    // If database is not available or tables don't exist, return empty array
    console.warn("Database query failed, returning empty array:", error)
    return []
  }
}

export async function addMoodEntry(userId: number, moodScore: number, energyScore: number, notes?: string) {
  try {
    return await getSql()(
      "INSERT INTO mood_entries (user_id, mood_score, energy_score, notes) VALUES ($1, $2, $3, $4) RETURNING *",
      [userId, moodScore, energyScore, notes],
    )
  } catch (error) {
    // If database is not available, return a mock response for demo mode
    console.warn("Database save failed, returning mock response:", error)
    return {
      id: Date.now(),
      user_id: userId,
      mood_score: moodScore,
      energy_score: energyScore,
      notes: notes || null,
      created_at: new Date().toISOString(),
    }
  }
}

// Meetings
export async function getMeetings(userId: number) {
  try {
    return await getSql()("SELECT * FROM meetings WHERE user_id = $1 ORDER BY scheduled_time", [userId])
  } catch (error) {
    // If database is not available or tables don't exist, return empty array
    console.warn("Database query failed, returning empty array:", error)
    return []
  }
}

export async function addMeeting(
  userId: number,
  title: string,
  attendees: string,
  duration: number,
  scheduledTime?: string,
) {
  try {
    return await getSql()(
      "INSERT INTO meetings (user_id, title, attendees, duration, scheduled_time) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [userId, title, attendees, duration, scheduledTime],
    )
  } catch (error) {
    // If database is not available, return a mock response for demo mode
    console.warn("Database save failed, returning mock response:", error)
    return {
      id: Date.now(),
      user_id: userId,
      title: title,
      attendees: attendees,
      duration: duration,
      scheduled_time: scheduledTime || null,
      status: "proposed",
      created_at: new Date().toISOString(),
    }
  }
}

export async function updateMeetingStatus(meetingId: number, status: string) {
  try {
    return await getSql()("UPDATE meetings SET status = $1 WHERE id = $2 RETURNING *", [status, meetingId])
  } catch (error) {
    // If database is not available, return a mock response for demo mode
    console.warn("Database update failed, returning mock response:", error)
    return {
      id: meetingId,
      status: status,
      updated_at: new Date().toISOString(),
    }
  }
}

// Tasks
export async function getTasks(userId: number) {
  try {
    return await getSql()("SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC", [userId])
  } catch (error) {
    // If database is not available or tables don't exist, return empty array
    console.warn("Database query failed, returning empty array:", error)
    return []
  }
}

export async function addTask(userId: number, name: string, category: string) {
  try {
    return await getSql()("INSERT INTO tasks (user_id, name, category) VALUES ($1, $2, $3) RETURNING *", [
      userId,
      name,
      category,
    ])
  } catch (error) {
    // If database is not available, return a mock response for demo mode
    console.warn("Database save failed, returning mock response:", error)
    return {
      id: Date.now(),
      user_id: userId,
      name: name,
      category: category,
      completed: false,
      time_spent: 0,
      created_at: new Date().toISOString(),
    }
  }
}

export async function updateTask(taskId: number, completed: boolean) {
  try {
    return await getSql()("UPDATE tasks SET completed = $1, updated_at = NOW() WHERE id = $2 RETURNING *", [completed, taskId])
  } catch (error) {
    // If database is not available, return a mock response for demo mode
    console.warn("Database update failed, returning mock response:", error)
    return {
      id: taskId,
      completed: completed,
      updated_at: new Date().toISOString(),
    }
  }
}

// Emotion analyses
export async function saveEmotionAnalysis(
  userId: number,
  textInput: string,
  sentiment: string,
  intensity: number,
  emotions: any,
  recommendation: string,
) {
  return await getSql()(
    "INSERT INTO emotion_analyses (user_id, text_input, sentiment, intensity, emotions, recommendation) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [userId, textInput, sentiment, intensity, JSON.stringify(emotions), recommendation],
  )
}

export async function getEmotionHistory(userId: number, limit = 20) {
  return await getSql()("SELECT * FROM emotion_analyses WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2", [
    userId,
    limit,
  ])
}

// Chat messages
export async function saveChatMessage(userId: number, messageText: string, sender: "user" | "assistant") {
  // Always return a valid response, even if database fails
  // This function should NEVER throw an error - it always returns a valid response
  try {
    const sql = getSql()
    const result = await sql("INSERT INTO chat_messages (user_id, message_text, sender) VALUES ($1, $2, $3) RETURNING *", [
      userId,
      messageText,
      sender,
    ])
    return result
  } catch (error) {
    // If database is not available or tables don't exist, return a mock response
    // This allows the app to work in demo mode without database
    // This catch handles ALL errors, including getSql() throwing
    console.warn("Database save failed, returning mock response:", error)
    return {
      id: Date.now(),
      user_id: userId,
      message_text: messageText,
      sender: sender,
      created_at: new Date().toISOString(),
    }
  }
}

export async function getChatHistory(userId: number, limit = 50) {
  try {
    return await getSql()("SELECT * FROM chat_messages WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2", [userId, limit])
  } catch (error) {
    // If database is not available or tables don't exist, return empty array
    console.warn("Database query failed, returning empty array:", error)
    return []
  }
}
