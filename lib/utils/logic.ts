import { Node, Edge } from '@xyflow/react'
import { LogicNode, LogicEdge } from '@/lib/types'

export function convertToFlowNodes(logicNodes: LogicNode[]): Node[] {
  return logicNodes.map((node) => ({
    id: node.id,
    data: {
      label: node.label,
      type: node.type,
      config: node.config,
    },
    position: { x: node.x, y: node.y },
    type: getNodeType(node.type),
  }))
}

export function convertToFlowEdges(logicEdges: LogicEdge[]): Edge[] {
  return logicEdges.map((edge) => ({
    id: edge.id,
    source: edge.sourceId,
    target: edge.targetId,
    label: edge.label,
    data: {
      condition: edge.condition,
    },
  }))
}

export function getNodeType(logicType: string): string {
  const typeMap: Record<string, string> = {
    data: 'dataNode',
    logic: 'logicNode',
    action: 'actionNode',
    api: 'apiNode',
    ai: 'aiNode',
  }
  return typeMap[logicType] || 'default'
}

export function validateLogicFlow(nodes: LogicNode[], edges: LogicEdge[]): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  // Check for disconnected nodes
  const nodeIds = new Set(nodes.map((n) => n.id))
  const connectedNodes = new Set<string>()

  edges.forEach((edge) => {
    if (!nodeIds.has(edge.sourceId)) {
      errors.push(`Edge references non-existent source node: ${edge.sourceId}`)
    }
    if (!nodeIds.has(edge.targetId)) {
      errors.push(`Edge references non-existent target node: ${edge.targetId}`)
    }
    connectedNodes.add(edge.sourceId)
    connectedNodes.add(edge.targetId)
  })

  // Warn about orphaned nodes (optional)
  const orphanedNodes = nodes.filter((n) => !connectedNodes.has(n.id) && n.type !== 'data')
  if (orphanedNodes.length > 0) {
    errors.push(`Found ${orphanedNodes.length} orphaned nodes`)
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

export function detectCycles(nodes: LogicNode[], edges: LogicEdge[]): boolean {
  const adjList = new Map<string, string[]>()

  nodes.forEach((n) => adjList.set(n.id, []))
  edges.forEach((e) => {
    const neighbors = adjList.get(e.sourceId) || []
    neighbors.push(e.targetId)
    adjList.set(e.sourceId, neighbors)
  })

  const visited = new Set<string>()
  const recursionStack = new Set<string>()

  const hasCycleDFS = (node: string): boolean => {
    visited.add(node)
    recursionStack.add(node)

    const neighbors = adjList.get(node) || []
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (hasCycleDFS(neighbor)) return true
      } else if (recursionStack.has(neighbor)) {
        return true
      }
    }

    recursionStack.delete(node)
    return false
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (hasCycleDFS(node.id)) return true
    }
  }

  return false
}
