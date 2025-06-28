"use client"

import { useState, useEffect } from "react"
import { Zap, Brain, Network, Sparkles } from "lucide-react"

interface BootSequenceProps {
  onComplete: () => void
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [currentLine, setCurrentLine] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [showSkip, setShowSkip] = useState(false)

  const bootLines = [
    "🧠 NEUROFLOW COGNITIVE MAPPING SYSTEM v3.0.0",
    "⚡ Initializing neural pathways...",
    "🔗 Loading synaptic connections... ✓",
    "🎯 Calibrating thought vectors... ✓",
    "🌐 Establishing cognitive framework... ✓",
    "✨ Activating visualization engine... ✓",
    "🚀 Neural mapping system ready!",
    "",
    "💡 Tip: Right-click to create nodes, drag to connect ideas!",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev < bootLines.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, 400)

    // Show skip button after 2 seconds
    const skipTimer = setTimeout(() => setShowSkip(true), 2000)

    return () => {
      clearInterval(timer)
      clearTimeout(skipTimer)
    }
  }, [bootLines.length])

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => clearInterval(cursorTimer)
  }, [])

  useEffect(() => {
    const handleKeyPress = () => {
      if (currentLine >= bootLines.length - 1) {
        onComplete()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [currentLine, bootLines.length, onComplete])

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-emerald-100 font-mono p-8 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full animate-pulse-glow">
            <Brain size={48} className="text-slate-900" />
          </div>

          <div className="text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
            NEUROFLOW
          </div>
          <div className="text-xl text-emerald-300/80">Neural Network Mapping Platform</div>
        </div>

        <div className="glass-panel rounded-2xl p-8 max-w-2xl mx-auto">
          <div className="space-y-3">
            {bootLines.slice(0, currentLine + 1).map((line, index) => (
              <div key={index} className="flex items-center group">
                <span className="text-emerald-400 mr-3 text-lg">▶</span>
                <span className="flex-1 text-emerald-100">{line}</span>
                {index === currentLine && showCursor && (
                  <span className="ml-2 bg-emerald-400 text-slate-900 px-1 animate-pulse">█</span>
                )}
                {index < currentLine && line.includes("✓") && (
                  <Sparkles size={16} className="ml-2 text-emerald-400 animate-pulse" />
                )}
              </div>
            ))}
          </div>

          {currentLine >= bootLines.length - 1 && (
            <div className="mt-8 text-center space-y-4">
              <div className="flex items-center justify-center space-x-2 text-cyan-400 animate-pulse">
                <Zap size={20} />
                <span className="text-lg font-semibold">SYSTEM READY</span>
                <Zap size={20} />
              </div>

              <button onClick={onComplete} className="btn-primary inline-flex items-center space-x-2">
                <Network size={20} />
                <span>Start Mapping</span>
              </button>
            </div>
          )}
        </div>

        {showSkip && currentLine < bootLines.length - 1 && (
          <div className="fixed bottom-8 right-8">
            <button onClick={onComplete} className="btn-secondary text-sm">
              Skip Animation
            </button>
          </div>
        )}

        <div className="mt-8 text-center text-emerald-400/60 text-sm">
          Press any key or click "Start Mapping" to continue
        </div>
      </div>
    </div>
  )
}
