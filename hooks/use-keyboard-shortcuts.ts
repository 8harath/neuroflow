"use client"

import { useEffect } from "react"

interface KeyboardShortcutsProps {
  onExport: () => void
  onDelete: () => void
  onEscape: () => void
}

export function useKeyboardShortcuts({ onExport, onDelete, onEscape }: KeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl/Cmd + E for export
      if ((event.ctrlKey || event.metaKey) && event.key === "e") {
        event.preventDefault()
        onExport()
      }

      // Delete key for deleting selected node
      if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault()
        onDelete()
      }

      // Escape key for deselecting
      if (event.key === "Escape") {
        onEscape()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onExport, onDelete, onEscape])
}
