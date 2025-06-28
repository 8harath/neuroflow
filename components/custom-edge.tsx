"use client"

import { memo } from "react"
import { type EdgeProps, getBezierPath } from "reactflow"

export const CustomEdge = memo(
  ({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, selected }: EdgeProps) => {
    const [edgePath, labelX, labelY] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    })

    const weight = data?.weight || 0.5
    const strokeWidth = Math.max(1, weight * 4)
    const opacity = 0.6 + weight * 0.4

    return (
      <>
        <path
          id={id}
          style={{
            stroke: selected ? "#00FFFF" : "#00FF41",
            strokeWidth,
            opacity,
            filter: "drop-shadow(0 0 4px rgba(0,255,65,0.3))",
          }}
          className="react-flow__edge-path"
          d={edgePath}
          markerEnd="url(#arrow)"
        />

        {data?.label && (
          <text
            x={labelX}
            y={labelY}
            className="react-flow__edge-text font-mono text-xs"
            style={{
              fill: "#00FFFF",
              textAnchor: "middle",
              dominantBaseline: "middle",
              filter: "drop-shadow(0 0 2px rgba(0,0,0,0.8))",
            }}
          >
            {data.label}
          </text>
        )}

        <defs>
          <marker
            id="arrow"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,6 L9,3 z" fill={selected ? "#00FFFF" : "#00FF41"} opacity={opacity} />
          </marker>
        </defs>
      </>
    )
  },
)

CustomEdge.displayName = "CustomEdge"
