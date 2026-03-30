'use client'

import { memo, useCallback } from 'react'
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react'
import { LOGIC_NODE_TYPES } from '@/lib/constants'
import type { LogicNodeType, LogicNodeData } from '@/lib/types'
import { cn } from '@/lib/utils'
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
  Code,
  Settings,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const ICONS: Record<LogicNodeType, React.ElementType> = {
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

interface BaseNodeProps extends NodeProps {
  data: LogicNodeData
  type: LogicNodeType
}

const BaseNode = memo(function BaseNode({ id, data, type, selected }: BaseNodeProps) {
  const { deleteElements } = useReactFlow()
  const nodeConfig = LOGIC_NODE_TYPES[type]
  const Icon = ICONS[type] ?? Zap
  
  const handleDelete = useCallback(() => {
    deleteElements({ nodes: [{ id }] })
  }, [id, deleteElements])
  
  // Calculate number of input/output handles based on node type
  const hasInputHandle = type !== 'trigger'
  const hasOutputHandle = type !== 'output'
  const hasConditionalOutputs = type === 'condition'
  
  return (
    <div
      className={cn(
        'relative min-w-[180px] rounded-lg border-2 bg-background shadow-sm transition-all',
        selected ? 'border-primary shadow-md' : 'border-border hover:border-muted-foreground'
      )}
      style={{ borderColor: selected ? nodeConfig.color : undefined }}
    >
      {/* Input Handle */}
      {hasInputHandle && (
        <Handle
          type="target"
          position={Position.Left}
          className="!w-3 !h-3 !bg-muted-foreground !border-2 !border-background"
        />
      )}
      
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-t-md"
        style={{ backgroundColor: `${nodeConfig.color}15` }}
      >
        <div
          className="flex items-center justify-center w-6 h-6 rounded"
          style={{ backgroundColor: nodeConfig.color }}
        >
          <Icon className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="flex-1 text-sm font-medium truncate">{data.label}</span>
        <Button
          variant="ghost"
          size="icon"
          className="w-5 h-5 opacity-0 group-hover:opacity-100 hover:bg-destructive/20"
          onClick={handleDelete}
        >
          <X className="w-3 h-3" />
        </Button>
      </div>
      
      {/* Body */}
      <div className="px-3 py-2 space-y-1">
        {data.description && (
          <p className="text-xs text-muted-foreground">{data.description}</p>
        )}
        
        {/* Config preview */}
        {Object.keys(data.config).length > 0 && (
          <div className="text-xs text-muted-foreground font-mono bg-muted/50 rounded px-2 py-1 truncate">
            {JSON.stringify(data.config).slice(0, 30)}...
          </div>
        )}
        
        {/* Validation errors */}
        {data.validationErrors && data.validationErrors.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-destructive">
            <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
            {data.validationErrors[0]}
          </div>
        )}
      </div>
      
      {/* Output Handle(s) */}
      {hasOutputHandle && !hasConditionalOutputs && (
        <Handle
          type="source"
          position={Position.Right}
          className="!w-3 !h-3 !bg-muted-foreground !border-2 !border-background"
        />
      )}
      
      {/* Conditional outputs */}
      {hasConditionalOutputs && (
        <>
          <Handle
            type="source"
            position={Position.Right}
            id="true"
            className="!w-3 !h-3 !bg-green-500 !border-2 !border-background"
            style={{ top: '35%' }}
          />
          <Handle
            type="source"
            position={Position.Right}
            id="false"
            className="!w-3 !h-3 !bg-red-500 !border-2 !border-background"
            style={{ top: '65%' }}
          />
          <div className="absolute right-[-8px] top-[30%] text-[8px] text-muted-foreground">T</div>
          <div className="absolute right-[-8px] top-[60%] text-[8px] text-muted-foreground">F</div>
        </>
      )}
    </div>
  )
})

// Export individual node types for React Flow
export const TriggerNode = memo(function TriggerNode(props: NodeProps) {
  return <BaseNode {...props} type="trigger" data={props.data as LogicNodeData} />
})

export const ActionNode = memo(function ActionNode(props: NodeProps) {
  return <BaseNode {...props} type="action" data={props.data as LogicNodeData} />
})

export const ConditionNode = memo(function ConditionNode(props: NodeProps) {
  return <BaseNode {...props} type="condition" data={props.data as LogicNodeData} />
})

export const LoopNode = memo(function LoopNode(props: NodeProps) {
  return <BaseNode {...props} type="loop" data={props.data as LogicNodeData} />
})

export const DataNode = memo(function DataNode(props: NodeProps) {
  return <BaseNode {...props} type="data" data={props.data as LogicNodeData} />
})

export const ApiNode = memo(function ApiNode(props: NodeProps) {
  return <BaseNode {...props} type="api" data={props.data as LogicNodeData} />
})

export const AiNode = memo(function AiNode(props: NodeProps) {
  return <BaseNode {...props} type="ai" data={props.data as LogicNodeData} />
})

export const TransformNode = memo(function TransformNode(props: NodeProps) {
  return <BaseNode {...props} type="transform" data={props.data as LogicNodeData} />
})

export const OutputNode = memo(function OutputNode(props: NodeProps) {
  return <BaseNode {...props} type="output" data={props.data as LogicNodeData} />
})

export const CustomNode = memo(function CustomNode(props: NodeProps) {
  return <BaseNode {...props} type="custom" data={props.data as LogicNodeData} />
})

// Node types mapping for React Flow
export const nodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  condition: ConditionNode,
  loop: LoopNode,
  data: DataNode,
  api: ApiNode,
  ai: AiNode,
  transform: TransformNode,
  output: OutputNode,
  custom: CustomNode
}
