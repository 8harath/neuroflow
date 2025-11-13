"use client"

import type React from "react"

import { useState, useCallback, useRef, useEffect } from "react"
import ReactFlow, {
  type Node,
  type Edge,
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Connection,
  type NodeTypes,
  type EdgeTypes,
  ReactFlowProvider,
  useReactFlow,
  Panel,
} from "reactflow"
import "reactflow/dist/style.css"

import { CommandBar } from "@/components/command-bar"
import { PropertiesPanel } from "@/components/properties-panel"
import { CustomNode } from "@/components/custom-node"
import { CustomEdge } from "@/components/custom-edge"
import { ContextMenu } from "@/components/context-menu"
import { BootSequence } from "@/components/boot-sequence"
import { ErrorBoundary } from "@/components/error-boundary"
import { useGraphState } from "@/hooks/use-graph-state"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { useLocalStoragePersistence } from "@/hooks/use-local-storage-persistence"
import type { NodeType, GraphData } from "@/types/graph"

const nodeTypes: NodeTypes = {
  custom: CustomNode,
}

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
}

const initialNodes: Node[] = [
  {
    id: "1",
    type: "custom",
    position: { x: 250, y: 100 },
    data: {
      label: "Central Concept",
      type: "insight" as NodeType,
      description: "The core idea that connects everything",
      tags: ["primary", "foundation"],
      confidence: 0.9,
      priority: "high",
      status: "active",
    },
  },
  {
    id: "2",
    type: "custom",
    position: { x: 100, y: 250 },
    data: {
      label: "Supporting Evidence",
      type: "resource" as NodeType,
      description: "Research and data backing the concept",
      tags: ["evidence", "research"],
      confidence: 0.8,
      priority: "medium",
      status: "active",
    },
  },
  {
    id: "3",
    type: "custom",
    position: { x: 400, y: 250 },
    data: {
      label: "Next Action",
      type: "decision" as NodeType,
      description: "What needs to be done next",
      tags: ["action", "next-step"],
      confidence: 0.7,
      priority: "high",
      status: "draft",
    },
  },
]

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    type: "custom",
    data: { label: "supports", weight: 0.8 },
    animated: true,
  },
  {
    id: "e1-3",
    source: "1",
    target: "3",
    type: "custom",
    data: { label: "leads to", weight: 0.9 },
    animated: true,
  },
]

function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [contextMenu, setContextMenu] = useState<{
    x: number
    y: number
    visible: boolean
  }>({ x: 0, y: 0, visible: false })

  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const { screenToFlowPosition } = useReactFlow()

  const { exportGraph, importGraph, createNode, updateNode, deleteNode } = useGraphState(
    nodes,
    edges,
    setNodes,
    setEdges,
  )

  // Add localStorage persistence with auto-save
  const { clearStorage } = useLocalStoragePersistence(nodes, edges, setNodes, setEdges)

  useKeyboardShortcuts({
    onExport: exportGraph,
    onDelete: () => selectedNode && deleteNode(selectedNode.id),
    onEscape: () => {
      setSelectedNode(null)
      setContextMenu((prev) => ({ ...prev, visible: false }))
    },
  })

  const onConnect = useCallback(
    (params: Connection) => {
      const edge = {
        ...params,
        type: "custom",
        data: { label: "connects", weight: 0.5 },
        animated: true,
      }
      setEdges((eds) => addEdge(edge, eds))
    },
    [setEdges],
  )

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
    setContextMenu((prev) => ({ ...prev, visible: false }))
  }, [])

  const onContextMenu = useCallback((event: React.MouseEvent) => {
    event.preventDefault()

    if (!reactFlowWrapper.current) return

    const bounds = reactFlowWrapper.current.getBoundingClientRect()
    setContextMenu({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      visible: true,
    })
  }, [])

  const onNodeContextMenu = useCallback((event: React.MouseEvent, node: Node) => {
    event.preventDefault()
    event.stopPropagation()

    setSelectedNode(node)

    if (!reactFlowWrapper.current) return

    const bounds = reactFlowWrapper.current.getBoundingClientRect()
    setContextMenu({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      visible: true,
    })
  }, [])

  const handleCreateNode = useCallback(
    (type: NodeType, position?: { x: number; y: number }) => {
      const flowPosition = position || screenToFlowPosition({ x: 300, y: 300 })
      createNode(type, flowPosition)
      setContextMenu((prev) => ({ ...prev, visible: false }))
    },
    [createNode, screenToFlowPosition],
  )

  const handleUpdateNode = useCallback(
    (nodeId: string, updates: Partial<Node["data"]>) => {
      updateNode(nodeId, updates)
      setSelectedNode((prev) => (prev ? { ...prev, data: { ...prev.data, ...updates } } : null))
    },
    [updateNode],
  )

  const handleImport = useCallback(
    (data: GraphData) => {
      importGraph(data)
      setSelectedNode(null)
    },
    [importGraph],
  )

  return (
    <div className="h-screen bg-black text-green-400 font-mono overflow-hidden">
      <CommandBar onExport={exportGraph} onImport={handleImport} onCreateNode={handleCreateNode} />

      <div className="flex h-[calc(100vh-4rem)]">
        <div
          ref={reactFlowWrapper}
          className="flex-1 relative border border-green-400/20"
          style={{
            background:
              "linear-gradient(0deg, rgba(0,255,65,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.03) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onContextMenu={onContextMenu}
            onNodeContextMenu={onNodeContextMenu}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            attributionPosition="bottom-left"
            className="bg-transparent"
            minZoom={0.1}
            maxZoom={2}
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="rgba(0,255,65,0.1)" />
            <Controls className="bg-black/80 border border-green-400/30 text-green-400" showInteractive={false} />
            <MiniMap
              className="bg-black/80 border border-green-400/30"
              nodeColor="rgba(0,255,65,0.6)"
              maskColor="rgba(0,0,0,0.8)"
            />

            <Panel position="top-right" className="text-green-400 text-sm font-mono">
              <div className="bg-black/80 border border-green-400/30 p-2 rounded">
                <div>Nodes: {nodes.length}</div>
                <div>Edges: {edges.length}</div>
                <div className="text-cyan-400 mt-1">
                  {selectedNode ? `Selected: ${selectedNode.data.label}` : "No selection"}
                </div>
              </div>
            </Panel>
          </ReactFlow>

          {contextMenu.visible && (
            <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              onCreateNode={handleCreateNode}
              onClose={() => setContextMenu((prev) => ({ ...prev, visible: false }))}
              selectedNode={selectedNode}
              onDeleteNode={() => {
                if (selectedNode) {
                  deleteNode(selectedNode.id)
                  setSelectedNode(null)
                }
                setContextMenu((prev) => ({ ...prev, visible: false }))
              }}
            />
          )}
        </div>

        <PropertiesPanel
          selectedNode={selectedNode}
          onUpdateNode={handleUpdateNode}
          onClose={() => setSelectedNode(null)}
        />
      </div>
    </div>
  )
}

export default function NeuroflowApp() {
  const [showBoot, setShowBoot] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowBoot(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (showBoot) {
    return <BootSequence onComplete={() => setShowBoot(false)} />
  }

  return (
    <ErrorBoundary>
      <ReactFlowProvider>
        <FlowCanvas />
      </ReactFlowProvider>
    </ErrorBoundary>
  )
}
