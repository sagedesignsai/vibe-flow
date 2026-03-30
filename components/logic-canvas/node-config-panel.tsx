'use client'

import { useMemo, useCallback } from 'react'
import { useProjectStore } from '@/lib/stores'
import { LOGIC_NODE_TYPES } from '@/lib/constants'
import type { LogicNode, LogicNodeType, LogicNodeData } from '@/lib/types'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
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

interface NodeConfigPanelProps {
  flowId: string
}

export function NodeConfigPanel({ flowId }: NodeConfigPanelProps) {
  const project = useProjectStore((s) => s.project)
  const selectedNodes = useProjectStore((s) => s.selectedNodes)
  const updateNode = useProjectStore((s) => s.updateNode)
  
  // Get selected node
  const selectedNode = useMemo(() => {
    if (!project || selectedNodes.length !== 1) return null
    
    const flow = project.flows.find((f) => f.id === flowId)
    if (!flow) return null
    
    return flow.nodes.find((n) => n.id === selectedNodes[0]) ?? null
  }, [project, flowId, selectedNodes])
  
  const handleUpdateLabel = useCallback((label: string) => {
    if (!selectedNode) return
    updateNode(flowId, selectedNode.id, {
      data: { ...selectedNode.data, label }
    })
  }, [flowId, selectedNode, updateNode])
  
  const handleUpdateDescription = useCallback((description: string) => {
    if (!selectedNode) return
    updateNode(flowId, selectedNode.id, {
      data: { ...selectedNode.data, description }
    })
  }, [flowId, selectedNode, updateNode])
  
  const handleUpdateConfig = useCallback((key: string, value: unknown) => {
    if (!selectedNode) return
    updateNode(flowId, selectedNode.id, {
      data: {
        ...selectedNode.data,
        config: { ...selectedNode.data.config, [key]: value }
      }
    })
  }, [flowId, selectedNode, updateNode])
  
  if (!selectedNode) {
    return (
      <div className="flex flex-col h-full bg-background border-l border-border">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border">
          <h3 className="text-sm font-medium">Configuration</h3>
        </div>
        <div className="flex items-center justify-center flex-1 text-sm text-muted-foreground">
          Select a node
        </div>
      </div>
    )
  }
  
  const nodeConfig = LOGIC_NODE_TYPES[selectedNode.type]
  const Icon = NODE_ICONS[selectedNode.type]
  
  return (
    <div className="flex flex-col h-full bg-background border-l border-border">
      {/* Header */}
      <div className="px-3 py-2 border-b border-border">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center w-8 h-8 rounded"
            style={{ backgroundColor: nodeConfig.color }}
          >
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div>
            <Input
              value={selectedNode.data.label}
              onChange={(e) => handleUpdateLabel(e.target.value)}
              className="h-7 text-sm font-medium border-none p-0 focus-visible:ring-0"
            />
            <p className="text-xs text-muted-foreground capitalize">{nodeConfig.label}</p>
          </div>
        </div>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">
          {/* Description */}
          <div>
            <Label className="text-xs text-muted-foreground">Description</Label>
            <Textarea
              value={selectedNode.data.description ?? ''}
              onChange={(e) => handleUpdateDescription(e.target.value)}
              placeholder="Add a description..."
              className="mt-1.5 min-h-[60px] text-sm resize-none"
            />
          </div>
          
          <Separator />
          
          {/* Type-specific configuration */}
          {renderNodeConfig(selectedNode, handleUpdateConfig)}
        </div>
      </ScrollArea>
    </div>
  )
}

// Render type-specific configuration fields
function renderNodeConfig(
  node: LogicNode,
  onUpdate: (key: string, value: unknown) => void
) {
  switch (node.type) {
    case 'trigger':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Trigger Type</Label>
            <Select
              value={node.data.config.type as string ?? 'manual'}
              onValueChange={(v) => onUpdate('type', v)}
            >
              <SelectTrigger className="mt-1.5 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual">Manual</SelectItem>
                <SelectItem value="event">Event</SelectItem>
                <SelectItem value="schedule">Schedule</SelectItem>
                <SelectItem value="api">API Webhook</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {node.data.config.type === 'event' && (
            <div>
              <Label className="text-xs text-muted-foreground">Event Name</Label>
              <Input
                value={node.data.config.eventName as string ?? ''}
                onChange={(e) => onUpdate('eventName', e.target.value)}
                placeholder="e.g., button_click"
                className="mt-1.5 h-8"
              />
            </div>
          )}
          
          {node.data.config.type === 'schedule' && (
            <div>
              <Label className="text-xs text-muted-foreground">Cron Expression</Label>
              <Input
                value={node.data.config.cron as string ?? ''}
                onChange={(e) => onUpdate('cron', e.target.value)}
                placeholder="e.g., 0 9 * * *"
                className="mt-1.5 h-8 font-mono"
              />
            </div>
          )}
        </div>
      )
    
    case 'action':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Action</Label>
            <Input
              value={node.data.config.action as string ?? ''}
              onChange={(e) => onUpdate('action', e.target.value)}
              placeholder="Action name or function"
              className="mt-1.5 h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Parameters (JSON)</Label>
            <Textarea
              value={JSON.stringify(node.data.config.params ?? {}, null, 2)}
              onChange={(e) => {
                try {
                  onUpdate('params', JSON.parse(e.target.value))
                } catch {
                  // Invalid JSON, ignore
                }
              }}
              className="mt-1.5 min-h-[80px] text-sm font-mono resize-none"
            />
          </div>
        </div>
      )
    
    case 'condition':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Condition</Label>
            <Input
              value={node.data.config.condition as string ?? ''}
              onChange={(e) => onUpdate('condition', e.target.value)}
              placeholder="e.g., data.value > 10"
              className="mt-1.5 h-8 font-mono"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Use JavaScript expressions. Access input data via the <code className="bg-muted px-1 rounded">data</code> object.
          </p>
        </div>
      )
    
    case 'loop':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Loop Type</Label>
            <Select
              value={node.data.config.type as string ?? 'forEach'}
              onValueChange={(v) => onUpdate('type', v)}
            >
              <SelectTrigger className="mt-1.5 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="forEach">For Each</SelectItem>
                <SelectItem value="while">While</SelectItem>
                <SelectItem value="times">Repeat N Times</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {node.data.config.type === 'forEach' && (
            <div>
              <Label className="text-xs text-muted-foreground">Collection</Label>
              <Input
                value={node.data.config.collection as string ?? ''}
                onChange={(e) => onUpdate('collection', e.target.value)}
                placeholder="e.g., data.items"
                className="mt-1.5 h-8 font-mono"
              />
            </div>
          )}
          
          {node.data.config.type === 'while' && (
            <div>
              <Label className="text-xs text-muted-foreground">Condition</Label>
              <Input
                value={node.data.config.condition as string ?? ''}
                onChange={(e) => onUpdate('condition', e.target.value)}
                placeholder="e.g., counter < 10"
                className="mt-1.5 h-8 font-mono"
              />
            </div>
          )}
          
          {node.data.config.type === 'times' && (
            <div>
              <Label className="text-xs text-muted-foreground">Count</Label>
              <Input
                type="number"
                value={node.data.config.count as number ?? 5}
                onChange={(e) => onUpdate('count', parseInt(e.target.value) || 1)}
                className="mt-1.5 h-8"
              />
            </div>
          )}
        </div>
      )
    
    case 'data':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Operation</Label>
            <Select
              value={node.data.config.operation as string ?? 'get'}
              onValueChange={(v) => onUpdate('operation', v)}
            >
              <SelectTrigger className="mt-1.5 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="get">Get</SelectItem>
                <SelectItem value="set">Set</SelectItem>
                <SelectItem value="update">Update</SelectItem>
                <SelectItem value="delete">Delete</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Source</Label>
            <Input
              value={node.data.config.source as string ?? ''}
              onChange={(e) => onUpdate('source', e.target.value)}
              placeholder="e.g., database.users"
              className="mt-1.5 h-8"
            />
          </div>
        </div>
      )
    
    case 'api':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Method</Label>
            <Select
              value={node.data.config.method as string ?? 'GET'}
              onValueChange={(v) => onUpdate('method', v)}
            >
              <SelectTrigger className="mt-1.5 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="GET">GET</SelectItem>
                <SelectItem value="POST">POST</SelectItem>
                <SelectItem value="PUT">PUT</SelectItem>
                <SelectItem value="PATCH">PATCH</SelectItem>
                <SelectItem value="DELETE">DELETE</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">URL</Label>
            <Input
              value={node.data.config.url as string ?? ''}
              onChange={(e) => onUpdate('url', e.target.value)}
              placeholder="https://api.example.com/endpoint"
              className="mt-1.5 h-8"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Headers (JSON)</Label>
            <Textarea
              value={JSON.stringify(node.data.config.headers ?? {}, null, 2)}
              onChange={(e) => {
                try {
                  onUpdate('headers', JSON.parse(e.target.value))
                } catch {
                  // Invalid JSON, ignore
                }
              }}
              className="mt-1.5 min-h-[60px] text-sm font-mono resize-none"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Body (JSON)</Label>
            <Textarea
              value={JSON.stringify(node.data.config.body ?? {}, null, 2)}
              onChange={(e) => {
                try {
                  onUpdate('body', JSON.parse(e.target.value))
                } catch {
                  // Invalid JSON, ignore
                }
              }}
              className="mt-1.5 min-h-[60px] text-sm font-mono resize-none"
            />
          </div>
        </div>
      )
    
    case 'ai':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Model</Label>
            <Select
              value={node.data.config.model as string ?? 'openai/gpt-5'}
              onValueChange={(v) => onUpdate('model', v)}
            >
              <SelectTrigger className="mt-1.5 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai/gpt-5">GPT-5</SelectItem>
                <SelectItem value="openai/gpt-5-mini">GPT-5 Mini</SelectItem>
                <SelectItem value="anthropic/claude-opus-4.6">Claude Opus 4.6</SelectItem>
                <SelectItem value="google/gemini-3-flash">Gemini 3 Flash</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Prompt</Label>
            <Textarea
              value={node.data.config.prompt as string ?? ''}
              onChange={(e) => onUpdate('prompt', e.target.value)}
              placeholder="Enter your prompt..."
              className="mt-1.5 min-h-[100px] text-sm resize-none"
            />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Streaming</Label>
            <Switch
              checked={node.data.config.streaming as boolean ?? false}
              onCheckedChange={(v) => onUpdate('streaming', v)}
            />
          </div>
        </div>
      )
    
    case 'transform':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Transformation</Label>
            <Textarea
              value={node.data.config.transformation as string ?? ''}
              onChange={(e) => onUpdate('transformation', e.target.value)}
              placeholder="// JavaScript transformation
return {
  ...data,
  processed: true
}"
              className="mt-1.5 min-h-[120px] text-sm font-mono resize-none"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Write a JavaScript function body. Access input via <code className="bg-muted px-1 rounded">data</code>.
          </p>
        </div>
      )
    
    case 'output':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Target</Label>
            <Input
              value={node.data.config.target as string ?? ''}
              onChange={(e) => onUpdate('target', e.target.value)}
              placeholder="e.g., response, state.result"
              className="mt-1.5 h-8"
            />
          </div>
        </div>
      )
    
    case 'custom':
      return (
        <div className="space-y-4">
          <div>
            <Label className="text-xs text-muted-foreground">Custom Code</Label>
            <Textarea
              value={node.data.config.code as string ?? ''}
              onChange={(e) => onUpdate('code', e.target.value)}
              placeholder="// Your custom logic here
async function execute(data, context) {
  return data
}"
              className="mt-1.5 min-h-[150px] text-sm font-mono resize-none"
            />
          </div>
        </div>
      )
    
    default:
      return (
        <div className="text-sm text-muted-foreground">
          No configuration available
        </div>
      )
  }
}
