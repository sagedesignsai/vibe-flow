'use client'

import { useCallback } from 'react'
import { LOGIC_NODE_TYPES } from '@/lib/constants'
import type { LogicNodeType } from '@/lib/types'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Play,
  Zap,
  GitBranch,
  Repeat,
  Database,
  Globe,
  Bot,
  Shuffle,
  ArrowRight,
  Code
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NODE_ICONS: Record<LogicNodeType, React.ElementType> = {
  trigger: Play,
  action: Zap,
  condition: GitBranch,
  loop: Repeat,
  data: Database,
  api: Globe,
  ai: Bot,
  transform: Shuffle,
  output: ArrowRight,
  custom: Code
}

const CATEGORIES = {
  flow: {
    label: 'Flow Control',
    nodes: ['trigger', 'condition', 'loop', 'output'] as LogicNodeType[]
  },
  data: {
    label: 'Data & Actions',
    nodes: ['action', 'data', 'transform'] as LogicNodeType[]
  },
  integration: {
    label: 'Integrations',
    nodes: ['api', 'ai', 'custom'] as LogicNodeType[]
  }
}

interface NodePaletteItemProps {
  type: LogicNodeType
}

function NodePaletteItem({ type }: NodePaletteItemProps) {
  const config = LOGIC_NODE_TYPES[type]
  const Icon = NODE_ICONS[type]
  
  const onDragStart = useCallback((event: React.DragEvent) => {
    event.dataTransfer.setData('application/reactflow', type)
    event.dataTransfer.effectAllowed = 'move'
  }, [type])
  
  return (
    <div
      className={cn(
        'flex items-center gap-2 px-2 py-1.5 rounded-md cursor-grab transition-colors',
        'hover:bg-muted active:cursor-grabbing'
      )}
      draggable
      onDragStart={onDragStart}
    >
      <div
        className="flex items-center justify-center w-6 h-6 rounded shrink-0"
        style={{ backgroundColor: config.color }}
      >
        <Icon className="w-3.5 h-3.5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{config.label}</p>
      </div>
    </div>
  )
}

export function NodePalette() {
  return (
    <div className="flex flex-col h-full bg-background border-r border-border">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <h3 className="text-sm font-medium">Nodes</h3>
      </div>
      
      {/* Node list */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-4">
          {Object.entries(CATEGORIES).map(([key, category]) => (
            <div key={key}>
              <p className="px-2 mb-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {category.label}
              </p>
              <div className="space-y-0.5">
                {category.nodes.map((type) => (
                  <NodePaletteItem key={type} type={type} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      {/* Help text */}
      <div className="p-3 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Drag nodes to the canvas or use the Add Node button
        </p>
      </div>
    </div>
  )
}
