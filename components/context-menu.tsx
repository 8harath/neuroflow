"use client"

import { useEffect, useRef } from "react"
import type { Node as FlowNode } from "reactflow"
import { Trash2, Copy, Edit, Sparkles } from "lucide-react"
import type { NodeType } from "@/types/graph"

interface ContextMenuProps {
  x: number
  y: number
  onCreateNode: (type: NodeType, position?: { x: number; y: number }) => void
  onClose: () => void
  selectedNode?: FlowNode | null
  onDeleteNode?: () => void
}

const nodeTypes = [
  {
    type: "insight" as NodeType,
    label: "Insight",
    icon: "💡",
    color: "from-yellow-400 to-orange-400",
    description: "Breakthrough moment",
  },
  {
    type: "decision" as NodeType,
    label: "Decision",
    icon: "🎯",
    color: "from-red-400 to-pink-400",
    description: "Choice point",
  },
  {
    type: "process" as NodeType,
    label: "Process",
    icon: "⚙️",
    color: "from-blue-400 to-indigo-400",
    description: "Workflow step",
  },
  {
    type: "question" as NodeType,
    label: "Question",
    icon: "❓",
    color: "from-purple-400 to-violet-400",
    description: "Open inquiry",
  },
  {
    type: "resource" as NodeType,
    label: "Resource",
    icon: "📚",
    color: "from-green-400 to-emerald-400",
    description: "Information source",
  },
]

export function ContextMenu({ x, y, onCreateNode, onClose, selectedNode, onDeleteNode }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [onClose])

  return (
    <div
      ref={menuRef}
      className="absolute z-50 glass-panel border border-emerald-500/30 rounded-xl shadow-2xl min-w-[240px] overflow-hidden"
      style={{ left: x, top: y }}
    >
      {selectedNode ? (
        <div className="p-2">
          <div className="flex items-center space-x-2 text-emerald-300 text-sm font-semibold mb-3 px-3 py-2">
            <Edit size={16} />
            <span>Node Actions</span>
          </div>

          <button
            onClick={() => {
              // Edit functionality would go here
              onClose()
            }}
            className="w-full text-left px-4 py-3 hover:bg-emerald-500/10 rounded-lg transition-all duration-200 flex items-center space-x-3 text-emerald-100 group"
          >
            <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
              <Edit size={16} className="text-emerald-400" />
            </div>
            <div>
              <div className="font-medium">Edit Properties</div>
              <div className="text-xs text-emerald-400/60">Modify node details</div>
            </div>
          </button>

          <button
            onClick={() => {
              // Copy functionality would go here
              onClose()
            }}
            className="w-full text-left px-4 py-3 hover:bg-emerald-500/10 rounded-lg transition-all duration-200 flex items-center space-x-3 text-emerald-100 group"
          >
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
              <Copy size={16} className="text-blue-400" />
            </div>
            <div>
              <div className="font-medium">Duplicate Node</div>
              <div className="text-xs text-emerald-400/60">Create a copy</div>
            </div>
          </button>

          <div className="border-t border-emerald-500/20 my-2"></div>

          <button
            onClick={() => {
              onDeleteNode?.()
              onClose()
            }}
            className="w-full text-left px-4 py-3 hover:bg-red-500/10 rounded-lg transition-all duration-200 flex items-center space-x-3 text-red-400 group"
          >
            <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
              <Trash2 size={16} />
            </div>
            <div>
              <div className="font-medium">Delete Node</div>
              <div className="text-xs text-red-400/60">Remove permanently</div>
            </div>
          </button>
        </div>
      ) : (
        <div className="p-2">
          <div className="flex items-center space-x-2 text-emerald-300 text-sm font-semibold mb-3 px-3 py-2">
            <Sparkles size={16} />
            <span>Create Neural Node</span>
          </div>

          <div className="space-y-1">
            {nodeTypes.map((nodeType) => (
              <button
                key={nodeType.type}
                onClick={() => {
                  onCreateNode(nodeType.type, { x, y })
                  onClose()
                }}
                className="w-full text-left px-4 py-3 hover:bg-emerald-500/10 rounded-lg transition-all duration-200 flex items-center space-x-3 text-emerald-100 group"
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${nodeType.color} flex items-center justify-center text-slate-900 font-bold text-lg group-hover:scale-110 transition-transform`}
                >
                  {nodeType.icon}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{nodeType.label}</div>
                  <div className="text-xs text-emerald-400/60">{nodeType.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
