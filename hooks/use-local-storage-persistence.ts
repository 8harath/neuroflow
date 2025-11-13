"use client"

import { useEffect, useCallback, useRef } from "react"
import type { Node, Edge } from "reactflow"

const STORAGE_KEY = "neuroflow-graph-data"
const AUTO_SAVE_DELAY = 1000 // 1 second debounce

export interface StoredGraphData {
  nodes: Node[]
  edges: Edge[]
  timestamp: string
  version: string
}

export function useLocalStoragePersistence(
  nodes: Node[],
  edges: Edge[],
  setNodes: (nodes: Node[]) => void,
  setEdges: (edges: Edge[]) => void,
) {
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isInitialLoadRef = useRef(true)

  // Load data from localStorage on mount
  const loadFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data: StoredGraphData = JSON.parse(stored)
        return data
      }
    } catch (error) {
      console.error("Failed to load graph from localStorage:", error)
    }
    return null
  }, [])

  // Save data to localStorage with debouncing
  const saveToStorage = useCallback(
    (nodesToSave: Node[], edgesToSave: Edge[]) => {
      // Clear existing timeout
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }

      // Set new timeout for debounced save
      saveTimeoutRef.current = setTimeout(() => {
        try {
          const dataToStore: StoredGraphData = {
            nodes: nodesToSave,
            edges: edgesToSave,
            timestamp: new Date().toISOString(),
            version: "1.0.0",
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore))
          console.log("Graph auto-saved to localStorage")
        } catch (error) {
          console.error("Failed to save graph to localStorage:", error)
        }
      }, AUTO_SAVE_DELAY)
    },
    [],
  )

  // Clear saved data
  const clearStorage = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      console.log("Cleared graph data from localStorage")
    } catch (error) {
      console.error("Failed to clear localStorage:", error)
    }
  }, [])

  // Load on mount
  useEffect(() => {
    if (isInitialLoadRef.current) {
      const storedData = loadFromStorage()
      if (storedData && storedData.nodes.length > 0) {
        // Show confirmation dialog
        const shouldRestore = window.confirm(
          `Found saved graph from ${new Date(storedData.timestamp).toLocaleString()}. Would you like to restore it?`,
        )
        if (shouldRestore) {
          setNodes(storedData.nodes)
          setEdges(storedData.edges)
        }
      }
      isInitialLoadRef.current = false
    }
  }, [loadFromStorage, setNodes, setEdges])

  // Auto-save when nodes or edges change
  useEffect(() => {
    // Skip auto-save on initial load
    if (!isInitialLoadRef.current) {
      saveToStorage(nodes, edges)
    }
  }, [nodes, edges, saveToStorage])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [])

  return {
    loadFromStorage,
    clearStorage,
  }
}
