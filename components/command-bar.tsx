"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Download, Upload, Plus, Zap, Settings, HelpCircle, Sparkles } from "lucide-react"
import type { NodeType, GraphData } from "@/types/graph"
import { validateGraphData, formatZodError } from "@/lib/validation"
import { sanitizeUserInput, sanitizeTags } from "@/lib/sanitize"

interface CommandBarProps {
  onExport: () => void
  onImport: (data: GraphData) => void
  onCreateNode: (type: NodeType) => void
}

export function CommandBar({ onExport, onImport, onCreateNode }: CommandBarProps) {
  const [showTemplates, setShowTemplates] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      alert("File is too large. Maximum size is 10MB.")
      return
    }

    // Validate file type
    if (!file.name.endsWith(".json")) {
      alert("Invalid file type. Please upload a JSON file.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const rawData = JSON.parse(e.target?.result as string)

        // Validate structure with Zod
        const validation = validateGraphData(rawData)

        if (!validation.success) {
          console.error("Graph validation failed:", validation.error)
          const errorMsg = validation.error ? formatZodError(validation.error) : "Unknown error"
          alert(
            `Failed to import graph. Invalid data structure:\n\n${errorMsg}\n\nPlease check the file format.`,
          )
          return
        }

        // Sanitize all text inputs in the validated data
        const validatedData = validation.data!
        const sanitizedData: GraphData = {
          metadata: validatedData.metadata,
          layout: validatedData.layout,
          nodes: validatedData.nodes.map((node) => ({
            ...node,
            data: {
              ...node.data,
              label: sanitizeUserInput(node.data.label, 200),
              description: sanitizeUserInput(node.data.description, 5000),
              tags: sanitizeTags(node.data.tags, 20, 50),
            },
          })),
          edges: validatedData.edges.map((edge) => ({
            ...edge,
            data: edge.data
              ? {
                  ...edge.data,
                  label: edge.data.label
                    ? sanitizeUserInput(edge.data.label, 100)
                    : edge.data.label,
                }
              : undefined,
          })),
        }

        onImport(sanitizedData)
      } catch (error) {
        console.error("Failed to import graph:", error)
        alert(
          "Failed to import graph. The file may be corrupted or not a valid JSON file.\n\nError: " +
            (error instanceof Error ? error.message : String(error)),
        )
      }
    }

    reader.onerror = () => {
      alert("Failed to read file. Please try again.")
    }

    reader.readAsText(file)
  }

  const nodeTemplates = [
    {
      type: "insight" as NodeType,
      label: "Insight",
      icon: "💡",
      description: "Breakthrough moments and key realizations",
      color: "from-yellow-400 to-orange-400",
    },
    {
      type: "decision" as NodeType,
      label: "Decision",
      icon: "🎯",
      description: "Choice points and action items",
      color: "from-red-400 to-pink-400",
    },
    {
      type: "process" as NodeType,
      label: "Process",
      icon: "⚙️",
      description: "Workflows and procedures",
      color: "from-blue-400 to-indigo-400",
    },
    {
      type: "question" as NodeType,
      label: "Question",
      icon: "❓",
      description: "Open questions and uncertainties",
      color: "from-purple-400 to-violet-400",
    },
    {
      type: "resource" as NodeType,
      label: "Resource",
      icon: "📚",
      description: "Information, data, and references",
      color: "from-green-400 to-emerald-400",
    },
  ]

  const helpTips = [
    "Right-click on canvas to create nodes",
    "Drag between nodes to create connections",
    "Use Ctrl+E to export your graph",
    "Double-click nodes to edit quickly",
    "Use Delete key to remove selected items",
  ]

  return (
    <div className="h-16 glass-panel border-b border-emerald-500/30 flex items-center justify-between px-6 relative">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
            <Zap size={20} className="text-slate-900" />
          </div>
          <div>
            <div className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              NEUROFLOW
            </div>
            <div className="text-xs text-emerald-400/60">Neural Mapping Platform</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative">
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Create Node</span>
              <Sparkles size={14} className="text-emerald-400" />
            </button>

            {showTemplates && (
              <div className="absolute top-full left-0 mt-2 w-80 glass-panel border border-emerald-500/30 rounded-xl shadow-2xl z-50">
                <div className="p-4">
                  <div className="flex items-center space-x-2 text-emerald-300 text-sm font-semibold mb-4">
                    <Sparkles size={16} />
                    <span>Neural Node Templates</span>
                  </div>
                  <div className="space-y-2">
                    {nodeTemplates.map((template) => (
                      <button
                        key={template.type}
                        onClick={() => {
                          onCreateNode(template.type)
                          setShowTemplates(false)
                        }}
                        className="w-full text-left p-3 hover:bg-emerald-500/10 rounded-lg transition-all duration-200 group border border-transparent hover:border-emerald-500/20"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${template.color} flex items-center justify-center text-slate-900 font-bold text-lg group-hover:scale-110 transition-transform`}
                          >
                            {template.icon}
                          </div>
                          <div className="flex-1">
                            <div className="text-emerald-100 font-medium">{template.label}</div>
                            <div className="text-emerald-400/60 text-xs">{template.description}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-emerald-400/60 text-sm bg-emerald-500/10 px-3 py-1 rounded-full">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span>Neural Engine Active</span>
        </div>

        <div className="flex items-center space-x-2">
          <button onClick={() => fileInputRef.current?.click()} className="btn-secondary flex items-center space-x-2">
            <Upload size={16} />
            <span>Import</span>
          </button>

          <button onClick={onExport} className="btn-secondary flex items-center space-x-2">
            <Download size={16} />
            <span>Export</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowHelp(!showHelp)}
              className="p-2 text-emerald-400/60 hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-500/10"
            >
              <HelpCircle size={20} />
            </button>

            {showHelp && (
              <div className="absolute top-full right-0 mt-2 w-64 glass-panel border border-emerald-500/30 rounded-xl shadow-2xl z-50">
                <div className="p-4">
                  <div className="text-emerald-300 text-sm font-semibold mb-3">Quick Tips</div>
                  <div className="space-y-2">
                    {helpTips.map((tip, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-emerald-100/80">{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button className="p-2 text-emerald-400/60 hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-500/10">
            <Settings size={20} />
          </button>
        </div>
      </div>

      <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
    </div>
  )
}
