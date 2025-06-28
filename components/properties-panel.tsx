"use client"

import { useState, useEffect } from "react"
import type { Node } from "reactflow"
import { X, Save, Tag, AlertCircle, Clock, Target, HelpCircle, Lightbulb } from "lucide-react"
import type { NodeType } from "@/types/graph"

interface PropertiesPanelProps {
  selectedNode: Node | null
  onUpdateNode: (nodeId: string, updates: Partial<Node["data"]>) => void
  onClose: () => void
}

const nodeTypeInfo = {
  insight: {
    icon: "💡",
    color: "from-yellow-400 to-orange-400",
    description: "Breakthrough moments and key realizations",
  },
  decision: { icon: "🎯", color: "from-red-400 to-pink-400", description: "Choice points and action items" },
  process: { icon: "⚙️", color: "from-blue-400 to-indigo-400", description: "Workflows and procedures" },
  question: { icon: "❓", color: "from-purple-400 to-violet-400", description: "Open questions and uncertainties" },
  resource: { icon: "📚", color: "from-green-400 to-emerald-400", description: "Information, data, and references" },
}

export function PropertiesPanel({ selectedNode, onUpdateNode, onClose }: PropertiesPanelProps) {
  const [formData, setFormData] = useState({
    label: "",
    description: "",
    type: "insight" as NodeType,
    tags: [] as string[],
    confidence: 0.5,
    priority: "medium",
    status: "draft",
  })
  const [newTag, setNewTag] = useState("")
  const [showTooltip, setShowTooltip] = useState<string | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    if (selectedNode) {
      const newFormData = {
        label: selectedNode.data.label || "",
        description: selectedNode.data.description || "",
        type: selectedNode.data.type || "insight",
        tags: selectedNode.data.tags || [],
        confidence: selectedNode.data.confidence || 0.5,
        priority: selectedNode.data.priority || "medium",
        status: selectedNode.data.status || "draft",
      }
      setFormData(newFormData)
      setHasChanges(false)
    }
  }, [selectedNode])

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setHasChanges(true)
  }

  const handleSave = () => {
    if (selectedNode) {
      onUpdateNode(selectedNode.id, formData)
      setHasChanges(false)
    }
  }

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      handleChange("tags", [...formData.tags, newTag.trim()])
      setNewTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    handleChange(
      "tags",
      formData.tags.filter((tag) => tag !== tagToRemove),
    )
  }

  if (!selectedNode) {
    return (
      <div className="w-80 glass-panel border-l border-emerald-500/30 p-6 text-center">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full mb-4">
            <Target size={32} className="text-emerald-400" />
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-emerald-100">No Node Selected</h3>
        <p className="text-emerald-300/70 mb-6 leading-relaxed">
          Click on a node to view and edit its properties, or right-click on the canvas to create a new node.
        </p>
        <div className="space-y-2 text-sm text-emerald-400/60">
          <div className="flex items-center justify-center space-x-2">
            <Lightbulb size={16} />
            <span>Tip: Use Ctrl+E to export your graph</span>
          </div>
        </div>
      </div>
    )
  }

  const nodeInfo = nodeTypeInfo[formData.type]

  return (
    <div className="w-80 glass-panel border-l border-emerald-500/30 flex flex-col">
      <div className="p-4 border-b border-emerald-500/20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div
            className={`w-8 h-8 rounded-lg bg-gradient-to-br ${nodeInfo.color} flex items-center justify-center text-slate-900 font-bold`}
          >
            {nodeInfo.icon}
          </div>
          <h2 className="text-lg font-semibold text-emerald-100">Node Properties</h2>
        </div>
        <button
          onClick={onClose}
          className="text-emerald-400/60 hover:text-emerald-400 transition-colors p-1 rounded hover:bg-emerald-500/10"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <label className="block text-sm font-medium text-emerald-300 mb-2">Node Label</label>
          <input
            type="text"
            value={formData.label}
            onChange={(e) => handleChange("label", e.target.value)}
            className="form-input"
            placeholder="Enter a descriptive label..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-emerald-300 mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={4}
            className="form-textarea"
            placeholder="Describe this node in detail..."
          />
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-2">
            <label className="text-sm font-medium text-emerald-300">Node Type</label>
            <button
              onMouseEnter={() => setShowTooltip("type")}
              onMouseLeave={() => setShowTooltip(null)}
              className="text-emerald-400/60 hover:text-emerald-400 relative"
            >
              <HelpCircle size={16} />
              {showTooltip === "type" && <div className="tooltip -top-2 left-6 w-48">{nodeInfo.description}</div>}
            </button>
          </div>
          <select
            value={formData.type}
            onChange={(e) => handleChange("type", e.target.value as NodeType)}
            className="form-select"
          >
            {Object.entries(nodeTypeInfo).map(([type, info]) => (
              <option key={type} value={type}>
                {info.icon} {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-2">
            <Tag size={16} className="text-emerald-400" />
            <label className="text-sm font-medium text-emerald-300">Tags</label>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {formData.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="ml-2 text-emerald-300/60 hover:text-red-400 transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="flex space-x-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
              className="form-input text-sm"
              placeholder="Add a tag..."
            />
            <button onClick={handleAddTag} className="btn-secondary px-3 py-2 text-sm">
              Add
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle size={16} className="text-emerald-400" />
            <label className="text-sm font-medium text-emerald-300">Priority</label>
          </div>
          <select
            value={formData.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            className="form-select"
          >
            <option value="low">🟢 Low Priority</option>
            <option value="medium">🟡 Medium Priority</option>
            <option value="high">🟠 High Priority</option>
            <option value="critical">🔴 Critical Priority</option>
          </select>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-2">
            <Clock size={16} className="text-emerald-400" />
            <label className="text-sm font-medium text-emerald-300">Status</label>
          </div>
          <select
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="form-select"
          >
            <option value="draft">📝 Draft</option>
            <option value="active">⚡ Active</option>
            <option value="completed">✅ Completed</option>
            <option value="archived">📦 Archived</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-emerald-300">Confidence Level</label>
            <span className="text-lg font-bold text-emerald-400">{Math.round(formData.confidence * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={formData.confidence}
            onChange={(e) => handleChange("confidence", Number.parseFloat(e.target.value))}
            className="slider"
          />
          <div className="flex justify-between text-xs text-emerald-400/60 mt-2">
            <span>Uncertain</span>
            <span>Confident</span>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-emerald-500/20">
        <button
          onClick={handleSave}
          disabled={!hasChanges}
          className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
            hasChanges ? "btn-primary" : "bg-slate-700/50 text-slate-400 cursor-not-allowed"
          }`}
        >
          <Save size={16} />
          <span>{hasChanges ? "Save Changes" : "No Changes"}</span>
        </button>

        {hasChanges && (
          <div className="mt-2 text-center text-xs text-emerald-400/60">Changes will be applied immediately</div>
        )}
      </div>
    </div>
  )
}
