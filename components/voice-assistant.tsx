"use client"

import { useState } from "react"
import { Mic, Volume2 } from "lucide-react"

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false)
  const [response, setResponse] = useState("")

  const handleVoiceQuery = () => {
    setIsListening(!isListening)
    if (!isListening) {
      setTimeout(() => {
        setResponse("Your energy peaks at 10 AM. Perfect for design reviews and creative work.")
        setIsListening(false)
      }, 2000)
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <Mic size={20} className="text-blue-400" />
        Voice Assistant
      </h3>

      <div className="space-y-4">
        <button
          onClick={handleVoiceQuery}
          className={`w-full py-4 rounded-lg font-semibold transition-all ${
            isListening
              ? "bg-red-500/20 border border-red-500 text-red-400"
              : "bg-blue-500/20 border border-blue-500 text-blue-400 hover:bg-blue-500/30"
          }`}
        >
          {isListening ? "⏹ Stop Listening" : "🎤 Ask Anything"}
        </button>

        {response && (
          <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
            <div className="flex items-start gap-2">
              <Volume2 size={18} className="text-green-400 mt-1 flex-shrink-0" />
              <p className="text-slate-200 text-sm">{response}</p>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <p className="text-xs text-slate-400 uppercase tracking-wide">Quick Questions</p>
          <div className="space-y-2">
            {["What's my mood trend?", "Summarize my meetings", "Best time for deep work?"].map((q) => (
              <button
                key={q}
                className="w-full text-left text-sm bg-slate-700/30 hover:bg-slate-700/50 border border-slate-600 rounded px-3 py-2 text-slate-300 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
