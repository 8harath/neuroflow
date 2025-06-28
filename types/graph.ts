export type NodeType = "insight" | "decision" | "process" | "question" | "resource"

export interface GraphMetadata {
  id: string
  title: string
  created: string
  modified: string
  version: string
  author?: {
    name: string
    email: string
  }
}

export interface NodeData {
  label: string
  type: NodeType
  description: string
  tags: string[]
  confidence: number
  priority: "low" | "medium" | "high" | "critical"
  status: "draft" | "active" | "completed" | "archived"
  metadata?: Record<string, unknown>
}

export interface EdgeData {
  label?: string
  weight: number
  type?: string
  metadata?: Record<string, unknown>
}

export interface GraphData {
  metadata: GraphMetadata
  nodes: Array<{
    id: string
    type: string
    position: { x: number; y: number }
    data: NodeData
  }>
  edges: Array<{
    id: string
    source: string
    target: string
    type?: string
    data?: EdgeData
    animated?: boolean
  }>
  layout: {
    algorithm: string
    parameters: Record<string, unknown>
    viewport: { x: number; y: number; zoom: number }
  }
}
