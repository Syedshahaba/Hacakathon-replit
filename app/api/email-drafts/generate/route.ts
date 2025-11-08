import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"

interface EmailDraftRequest {
  incomingEmailText: string
  senderName: string
  context?: string
}

async function generateEmpathetic(emailText: string, senderName: string) {
  try {
    // Using AI SDK with default provider (Vercel AI Gateway)
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `You are an empathetic email assistant. Generate a professional, kind, and emotionally intelligent response to this email:

From: ${senderName}
Email: "${emailText}"

Requirements:
- Acknowledge their feelings
- Be professional yet warm
- Propose concrete next steps
- Keep it under 150 words
- Use their name if mentioned`,
    })

    return text
  } catch (error) {
    console.error("[API] AI Generation error:", error)
    // Fallback response if AI fails
    return `Hi ${senderName},\n\nThank you for reaching out. I appreciate you sharing your thoughts with me. Let's schedule a time to discuss this further—I'm confident we can find a good solution together.\n\nBest regards`
  }
}

export async function POST(request: NextRequest) {
  try {
    const { incomingEmailText, senderName, context } = (await request.json()) as EmailDraftRequest

    if (!incomingEmailText || !senderName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const draftResponse = await generateEmpathetic(incomingEmailText, senderName)

    console.log("[API] Email draft generated for:", senderName)

    return NextResponse.json({
      success: true,
      draft: draftResponse,
      context: {
        originalEmail: incomingEmailText,
        sender: senderName,
        generatedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("[API] Email draft generation error:", error)
    return NextResponse.json({ error: "Failed to generate email draft" }, { status: 500 })
  }
}
