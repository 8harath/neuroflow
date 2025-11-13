import { describe, it, expect } from "vitest"
import {
  validateGraphData,
  validateNodeData,
  formatZodError,
  NodeDataSchema,
  GraphDataSchema,
} from "@/lib/validation"

describe("Validation", () => {
  describe("validateNodeData", () => {
    it("should validate correct node data", () => {
      const validNodeData = {
        label: "Test Node",
        type: "insight",
        description: "A test description",
        tags: ["test", "example"],
        confidence: 0.8,
        priority: "high",
        status: "active",
      }

      const result = validateNodeData(validNodeData)
      expect(result.success).toBe(true)
      expect(result.data).toEqual(validNodeData)
    })

    it("should reject node data with invalid type", () => {
      const invalidNodeData = {
        label: "Test Node",
        type: "invalid_type",
        description: "A test description",
        tags: [],
        confidence: 0.8,
        priority: "high",
        status: "active",
      }

      const result = validateNodeData(invalidNodeData)
      expect(result.success).toBe(false)
      expect(result.error).toBeDefined()
    })

    it("should reject node data with confidence out of range", () => {
      const invalidNodeData = {
        label: "Test Node",
        type: "insight",
        description: "A test description",
        tags: [],
        confidence: 1.5, // Invalid: > 1
        priority: "high",
        status: "active",
      }

      const result = validateNodeData(invalidNodeData)
      expect(result.success).toBe(false)
    })

    it("should reject empty label", () => {
      const invalidNodeData = {
        label: "",
        type: "insight",
        description: "A test description",
        tags: [],
        confidence: 0.5,
        priority: "high",
        status: "active",
      }

      const result = validateNodeData(invalidNodeData)
      expect(result.success).toBe(false)
    })

    it("should reject label exceeding max length", () => {
      const invalidNodeData = {
        label: "a".repeat(201), // Max is 200
        type: "insight",
        description: "A test description",
        tags: [],
        confidence: 0.5,
        priority: "high",
        status: "active",
      }

      const result = validateNodeData(invalidNodeData)
      expect(result.success).toBe(false)
    })

    it("should reject too many tags", () => {
      const invalidNodeData = {
        label: "Test",
        type: "insight",
        description: "A test description",
        tags: Array(21).fill("tag"), // Max is 20
        confidence: 0.5,
        priority: "high",
        status: "active",
      }

      const result = validateNodeData(invalidNodeData)
      expect(result.success).toBe(false)
    })
  })

  describe("validateGraphData", () => {
    it("should validate correct graph data", () => {
      const validGraphData = {
        metadata: {
          id: "graph-123",
          title: "Test Graph",
          created: "2024-01-01T00:00:00Z",
          modified: "2024-01-01T00:00:00Z",
          version: "1.0.0",
        },
        nodes: [
          {
            id: "node-1",
            type: "custom",
            position: { x: 0, y: 0 },
            data: {
              label: "Test Node",
              type: "insight",
              description: "Test",
              tags: [],
              confidence: 0.5,
              priority: "medium",
              status: "draft",
            },
          },
        ],
        edges: [
          {
            id: "edge-1",
            source: "node-1",
            target: "node-2",
            data: {
              weight: 0.8,
            },
          },
        ],
        layout: {
          algorithm: "manual",
          parameters: {},
          viewport: { x: 0, y: 0, zoom: 1 },
        },
      }

      const result = validateGraphData(validGraphData)
      expect(result.success).toBe(true)
      expect(result.data).toBeDefined()
    })

    it("should reject graph data with missing metadata", () => {
      const invalidGraphData = {
        nodes: [],
        edges: [],
        layout: {
          algorithm: "manual",
          parameters: {},
          viewport: { x: 0, y: 0, zoom: 1 },
        },
      }

      const result = validateGraphData(invalidGraphData)
      expect(result.success).toBe(false)
    })

    it("should reject graph data with invalid node structure", () => {
      const invalidGraphData = {
        metadata: {
          id: "graph-123",
          title: "Test Graph",
          created: "2024-01-01T00:00:00Z",
          modified: "2024-01-01T00:00:00Z",
          version: "1.0.0",
        },
        nodes: [
          {
            id: "node-1",
            // Missing type and position
            data: {
              label: "Test",
              type: "insight",
              description: "",
              tags: [],
              confidence: 0.5,
              priority: "medium",
              status: "draft",
            },
          },
        ],
        edges: [],
        layout: {
          algorithm: "manual",
          parameters: {},
          viewport: { x: 0, y: 0, zoom: 1 },
        },
      }

      const result = validateGraphData(invalidGraphData)
      expect(result.success).toBe(false)
    })
  })

  describe("formatZodError", () => {
    it("should format Zod errors into readable strings", () => {
      const invalidData = {
        label: "", // Empty label
        type: "invalid",
        confidence: 2,
      }

      const result = NodeDataSchema.safeParse(invalidData)
      if (!result.success) {
        const formatted = formatZodError(result.error)
        expect(formatted).toContain("label")
        expect(typeof formatted).toBe("string")
        expect(formatted.length).toBeGreaterThan(0)
      }
    })
  })
})
