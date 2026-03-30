'use client'

import { memo } from 'react'
import {
  BaseEdge,
  EdgeProps,
  getBezierPath,
  EdgeLabelRenderer
} from '@xyflow/react'
import { cn } from '@/lib/utils'

interface CustomEdgeData {
  label?: string
  condition?: string
}

export const DefaultEdge = memo(function DefaultEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  selected,
  data
}: EdgeProps<CustomEdgeData>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition
  })
  
  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        className={cn(
          'transition-all',
          selected ? '!stroke-primary !stroke-2' : '!stroke-muted-foreground'
        )}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            className="absolute bg-background px-2 py-0.5 rounded text-xs border border-border shadow-sm pointer-events-auto"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`
            }}
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
})

export const ConditionalEdge = memo(function ConditionalEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  selected,
  data,
  sourceHandleId
}: EdgeProps<CustomEdgeData>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition
  })
  
  const isTrue = sourceHandleId === 'true'
  const color = isTrue ? '#22c55e' : '#ef4444'
  
  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: selected ? '#3b82f6' : color,
          strokeWidth: selected ? 2 : 1.5
        }}
      />
      {data?.condition && (
        <EdgeLabelRenderer>
          <div
            className="absolute bg-background px-2 py-0.5 rounded text-xs border shadow-sm pointer-events-auto"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              borderColor: color
            }}
          >
            {data.condition}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
})

export const LoopEdge = memo(function LoopEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  selected,
  data
}: EdgeProps<CustomEdgeData>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition
  })
  
  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        className={cn(
          'transition-all',
          selected ? '!stroke-primary !stroke-2' : '!stroke-[#8b5cf6]'
        )}
        style={{ strokeDasharray: '5,5' }}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            className="absolute bg-background px-2 py-0.5 rounded text-xs border border-[#8b5cf6] shadow-sm pointer-events-auto"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`
            }}
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
})

// Edge types mapping for React Flow
export const edgeTypes = {
  default: DefaultEdge,
  conditional: ConditionalEdge,
  loop: LoopEdge
}
