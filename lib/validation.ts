import { z } from "zod"

// Node type schema
export const NodeTypeSchema = z.enum(["insight", "decision", "process", "question", "resource"])

// Priority schema
export const PrioritySchema = z.enum(["low", "medium", "high", "critical"])

// Status schema
export const StatusSchema = z.enum(["draft", "active", "completed", "archived"])

// Node data schema
export const NodeDataSchema = z.object({
  label: z.string().min(1).max(200),
  type: NodeTypeSchema,
  description: z.string().max(5000),
  tags: z.array(z.string().max(50)).max(20),
  confidence: z.number().min(0).max(1),
  priority: PrioritySchema,
  status: StatusSchema,
  metadata: z.record(z.unknown()).optional(),
})

// Edge data schema
export const EdgeDataSchema = z.object({
  label: z.string().max(100).optional(),
  weight: z.number().min(0).max(1),
  type: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
})

// Node schema (ReactFlow node structure)
export const NodeSchema = z.object({
  id: z.string(),
  type: z.string(),
  position: z.object({
    x: z.number(),
    y: z.number(),
  }),
  data: NodeDataSchema,
  width: z.number().optional(),
  height: z.number().optional(),
  selected: z.boolean().optional(),
  dragging: z.boolean().optional(),
})

// Edge schema (ReactFlow edge structure)
export const EdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  type: z.string().optional(),
  data: EdgeDataSchema.optional(),
  animated: z.boolean().optional(),
  selected: z.boolean().optional(),
})

// Graph metadata schema
export const GraphMetadataSchema = z.object({
  id: z.string(),
  title: z.string().max(200),
  created: z.string(),
  modified: z.string(),
  version: z.string(),
  author: z
    .object({
      name: z.string(),
      email: z.string().email(),
    })
    .optional(),
})

// Full graph data schema
export const GraphDataSchema = z.object({
  metadata: GraphMetadataSchema,
  nodes: z.array(
    z.object({
      id: z.string(),
      type: z.string(),
      position: z.object({
        x: z.number(),
        y: z.number(),
      }),
      data: NodeDataSchema,
    }),
  ),
  edges: z.array(
    z.object({
      id: z.string(),
      source: z.string(),
      target: z.string(),
      type: z.string().optional(),
      data: EdgeDataSchema.optional(),
      animated: z.boolean().optional(),
    }),
  ),
  layout: z.object({
    algorithm: z.string(),
    parameters: z.record(z.unknown()),
    viewport: z.object({
      x: z.number(),
      y: z.number(),
      zoom: z.number(),
    }),
  }),
})

// Type inference from schemas
export type ValidatedGraphData = z.infer<typeof GraphDataSchema>
export type ValidatedNodeData = z.infer<typeof NodeDataSchema>
export type ValidatedEdgeData = z.infer<typeof EdgeDataSchema>

/**
 * Validate graph data import
 * @param data - The data to validate
 * @returns Validation result with parsed data or errors
 */
export function validateGraphData(data: unknown): {
  success: boolean
  data?: ValidatedGraphData
  error?: z.ZodError
} {
  const result = GraphDataSchema.safeParse(data)

  if (result.success) {
    return {
      success: true,
      data: result.data,
    }
  }

  return {
    success: false,
    error: result.error,
  }
}

/**
 * Validate node data
 * @param data - The node data to validate
 * @returns Validation result
 */
export function validateNodeData(data: unknown): {
  success: boolean
  data?: ValidatedNodeData
  error?: z.ZodError
} {
  const result = NodeDataSchema.safeParse(data)

  if (result.success) {
    return {
      success: true,
      data: result.data,
    }
  }

  return {
    success: false,
    error: result.error,
  }
}

/**
 * Format Zod errors for user-friendly display
 * @param error - Zod error object
 * @returns Formatted error message
 */
export function formatZodError(error: z.ZodError): string {
  const errors = error.errors.map((err) => {
    const path = err.path.join(".")
    return `${path}: ${err.message}`
  })

  return errors.join("\n")
}
