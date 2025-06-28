"use client"

import { memo, useState } from "react"
import { Handle, Position, type NodeProps } from "reactflow"
import { Edit3 } from "lucide-react"
import type { NodeType } from "@/types/graph"

const nodeIcons = {
  insight: "💡",
  decision: "🎯",
  process: "⚙️",
  question: "❓",
  resource: "📚",
}

const nodeColors = {
  insight: "from-yellow-400/20 to-orange-400/20 border-yellow-400/40",
  decision: "from-red-400/20 to-pink-400/20 border-red-400/40",
  process: "from-blue-400/20 to-indigo-400/20 border-blue-400/40",
  question: "from-purple-400/20 to-violet-400/20 border-purple-400/40",
  resource: "from-green-400/20 to-emerald-400/20 border-green-400/40",
}

const priorityIndicators = {
  low: "border-l-gray-400",
  medium: "border-l-yellow-400",
  high: "border-l-orange-400",
  critical: "border-l-red-400",
}

const statusStyles = {
  draft: "text-gray-400 bg-gray-400/10",
  active: "text-emerald-400 bg-emerald-400/10",
  completed: "text-blue-400 bg-blue-400/10",
  archived: "text-gray-500 bg-gray-500/10",
}

export const CustomNode = memo(({ data, selected }: NodeProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const nodeType = data.type as NodeType
  const icon = nodeIcons[nodeType] || "⚪"
  const colorClass = nodeColors[nodeType] || "from-gray-400/20 to-gray-400/20 border-gray-400/40"
  const priorityColor = priorityIndicators[data.priority as keyof typeof priorityIndicators] || "border-l-gray-400"
  const statusStyle = statusStyles[data.status as keyof typeof statusStyles] || "text-gray-400 bg-gray-400/10"

  return (
    <div
      className={`
        relative min-w-[220px] max-w-[320px] font-mono transition-all duration-300 transform
        ${selected ? "scale-105" : ""}
        ${isHovered ? "scale-102" : ""}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          p-5 rounded-xl border-2 bg-gradient-to-br backdrop-blur-sm
          ${colorClass} ${priorityColor} border-l-4
          ${selected ? "ring-2 ring-emerald-400/50 shadow-lg shadow-emerald-400/20" : ""}
          ${isHovered ? "shadow-xl shadow-black/20" : "shadow-lg shadow-black/10"}
          transition-all duration-300
        `}
      >
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 bg-emerald-400 border-2 border-slate-900 hover:scale-125 transition-transform"
        />

        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center text-2xl border border-emerald-500/20 shadow-inner">
              {icon}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-emerald-100 text-lg leading-tight">{data.label}</h3>
              {isHovered && (
                <button className="text-emerald-400/60 hover:text-emerald-400 transition-colors p-1 rounded">
                  <Edit3 size={14} />
                </button>
              )}
            </div>

            {data.description && (
              <p className="text-sm text-emerald-200/70 mb-4 leading-relaxed line-clamp-3">{data.description}</p>
            )}

            <div className="flex items-center justify-between mb-3">
              <div className="flex flex-wrap gap-1.5">
                {data.tags?.slice(0, 2).map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 bg-emerald-400/20 text-emerald-300 rounded-full border border-emerald-400/30"
                  >
                    {tag}
                  </span>
                ))}
                {data.tags?.length > 2 && (
                  <span className="text-xs text-emerald-400/60 px-2 py-1">+{data.tags.length - 2}</span>
                )}
              </div>

              <div className={`text-xs px-2 py-1 rounded-full font-medium ${statusStyle}`}>{data.status}</div>
            </div>

            {data.confidence !== undefined && (
              <div className="flex items-center space-x-2">
                <div className="flex-1 h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-500"
                    style={{ width: `${data.confidence * 100}%` }}
                  />
                </div>
                <span className="text-xs text-emerald-400 font-medium min-w-[3rem] text-right">
                  {Math.round(data.confidence * 100)}%
                </span>
              </div>
            )}
          </div>
        </div>

        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 bg-emerald-400 border-2 border-slate-900 hover:scale-125 transition-transform"
        />

        {/* Priority indicator */}
        <div className={`absolute top-2 left-0 w-1 h-8 rounded-r ${priorityColor.replace("border-l-", "bg-")}`} />
      </div>
    </div>
  )
})

CustomNode.displayName = "CustomNode"
