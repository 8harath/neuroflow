"use client"

import { useCallback } from "react"
import type { Node, Edge } from "reactflow"
import type { NodeType, GraphData } from "@/types/graph"

export function useGraphState(
  nodes: Node[],
  edges: Edge[],
  setNodes: (nodes: Node[] | ((nodes: Node[]) => Node[])) => void,
  setEdges: (edges: Edge[] | ((edges: Edge[]) => Edge[])) => void,
) {
  const createNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      const newNode: Node = {
        id: `node-${Date.now()}`,
        type: "custom",
        position,
        data: {
          label: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
          type,
          description: "",
          tags: [],
          confidence: 0.5,
          priority: "medium",
          status: "draft",
        },
      }

      setNodes((nodes) => [...nodes, newNode])
    },
    [setNodes],
  )

  const updateNode = useCallback(
    (nodeId: string, updates: Partial<Node["data"]>) => {
      setNodes((nodes) =>
        nodes.map((node) => (node.id === nodeId ? { ...node, data: { ...node.data, ...updates } } : node)),
      )
    },
    [setNodes],
  )

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nodes) => nodes.filter((node) => node.id !== nodeId))
      setEdges((edges) => edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
    },
    [setNodes, setEdges],
  )

  const exportGraph = useCallback(() => {
    const graphData: GraphData = {
      metadata: {
        id: `graph-${Date.now()}`,
        title: "Neuroflow Graph",
        created: new Date().toISOString(),
        modified: new Date().toISOString(),
        version: "1.0.0",
      },
      nodes: nodes.map(node => ({
        id: node.id,
        type: node.type || "custom",
        position: node.position,
        data: node.data,
      })),
      edges: edges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
        data: edge.data,
        animated: edge.animated,
      })),
      layout: {
        algorithm: "manual",
        parameters: {},
        viewport: { x: 0, y: 0, zoom: 1 },
      },
    }

    const dataStr = JSON.stringify(graphData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `neuroflow-graph-${Date.now()}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }, [nodes, edges])

  const importGraph = useCallback(
    (data: GraphData) => {
      if (data.nodes) {
        setNodes(data.nodes)
      }
      if (data.edges) {
        setEdges(data.edges)
      }
    },
    [setNodes, setEdges],
  )

  return {
    createNode,
    updateNode,
    deleteNode,
    exportGraph,
    importGraph,
  }
}
