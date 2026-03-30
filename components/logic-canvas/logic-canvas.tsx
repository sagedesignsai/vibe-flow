'use client'

import { useCallback, useMemo, useRef } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
  Edge,
  BackgroundVariant,
  ConnectionMode,
  ReactFlowInstance
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useProjectStore } from '@/lib/stores'
import { LOGIC_NODE_TYPES } from '@/lib/constants'
import { nodeTypes } from './custom-nodes'
import { edgeTypes } from './custom-edges'
import type { LogicNode, LogicEdge, LogicNodeType, LogicNodeData } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu'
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
  Plus,
  Settings2,
  MousePointer2,
  Info
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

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

interface LogicCanvasProps {
  flowId: string
}

export function LogicCanvas({ flowId }: LogicCanvasProps) {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null)
  
  // Project Store
  const project = useProjectStore((s) => s.project)
  const addNode = useProjectStore((s) => s.addNode)
  const updateNode = useProjectStore((s) => s.updateNode)
  const deleteNode = useProjectStore((s) => s.deleteNode)
  const addEdge = useProjectStore((s) => s.addEdge)
  const deleteEdge = useProjectStore((s) => s.deleteEdge)
  const setSelectedNodes = useProjectStore((s) => s.setSelectedNodes)
  
  // Get flow data
  const flow = useMemo(() => {
    if (!project) return null
    return project.flows.find((f) => f.id === flowId) ?? null
  }, [project, flowId])
  
  // Convert to React Flow format
  const initialNodes: Node[] = useMemo(() => {
    if (!flow) return []
    return flow.nodes.map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: node.data,
      selected: node.selected
    }))
  }, [flow])
  
  const initialEdges: Edge[] = useMemo(() => {
    if (!flow) return []
    return flow.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle,
      targetHandle: edge.targetHandle,
      type: edge.type ?? 'default',
      data: edge.data,
      animated: edge.animated
    }))
  }, [flow])
  
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  
  // Handle connection
  const onConnect = useCallback((connection: Connection) => {
    if (!connection.source || !connection.target) return
    
    // Determine edge type based on source handle
    let edgeType: 'default' | 'conditional' | 'loop' = 'default'
    if (connection.sourceHandle === 'true' || connection.sourceHandle === 'false') {
      edgeType = 'conditional'
    }
    
    // Check if source node is a loop
    const sourceNode = nodes.find((n) => n.id === connection.source)
    if (sourceNode?.type === 'loop') {
      edgeType = 'loop'
    }
    
    const newEdge: Edge = {
      id: `edge-${Date.now()}`,
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle ?? undefined,
      targetHandle: connection.targetHandle ?? undefined,
      type: edgeType,
      animated: edgeType === 'loop'
    }
    
    setEdges((eds) => [...eds, newEdge])
    
    // Persist to store
    addEdge(flowId, {
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle ?? undefined,
      targetHandle: connection.targetHandle ?? undefined,
      type: edgeType,
      animated: edgeType === 'loop'
    })
  }, [flowId, nodes, setEdges, addEdge])
  
  // Handle node deletion
  const onNodesDelete = useCallback((nodesToDelete: Node[]) => {
    nodesToDelete.forEach((node) => {
      deleteNode(flowId, node.id)
    })
  }, [flowId, deleteNode])
  
  // Handle edge deletion
  const onEdgesDelete = useCallback((edgesToDelete: Edge[]) => {
    edgesToDelete.forEach((edge) => {
      deleteEdge(flowId, edge.id)
    })
  }, [flowId, deleteEdge])
  
  // Handle selection change
  const onSelectionChange = useCallback(({ nodes: selectedNodes }: { nodes: Node[] }) => {
    setSelectedNodes(selectedNodes.map((n) => n.id))
  }, [setSelectedNodes])
  
  // Add new node
  const handleAddNode = useCallback((type: LogicNodeType) => {
    const position = reactFlowInstance.current?.screenToFlowPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    }) ?? { x: 100, y: 100 }
    
    const nodeConfig = LOGIC_NODE_TYPES[type]
    const data: LogicNodeData = {
      label: nodeConfig.label,
      description: '',
      config: { ...nodeConfig.defaultConfig },
      inputs: [],
      outputs: []
    }
    
    const newNodeId = addNode(flowId, {
      type,
      position,
      data
    })
    
    if (newNodeId) {
      setNodes((nds) => [
        ...nds,
        {
          id: newNodeId,
          type,
          position,
          data
        }
      ])
    }
  }, [flowId, addNode, setNodes])
  
  // Handle drag and drop from node palette
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])
  
  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    
    const type = event.dataTransfer.getData('application/reactflow') as LogicNodeType
    if (!type || !LOGIC_NODE_TYPES[type]) return
    
    const position = reactFlowInstance.current?.screenToFlowPosition({
      x: event.clientX,
      y: event.clientY
    }) ?? { x: 100, y: 100 }
    
    const nodeConfig = LOGIC_NODE_TYPES[type]
    const data: LogicNodeData = {
      label: nodeConfig.label,
      description: '',
      config: { ...nodeConfig.defaultConfig },
      inputs: [],
      outputs: []
    }
    
    const newNodeId = addNode(flowId, {
      type,
      position,
      data
    })
    
    if (newNodeId) {
      setNodes((nds) => [
        ...nds,
        {
          id: newNodeId,
          type,
          position,
          data
        }
      ])
    }
  }, [flowId, addNode, setNodes])
  
  if (!flow) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/20">
        <div className="text-center space-y-4">
           <div className="size-16 rounded-3xl bg-muted mx-auto flex items-center justify-center">
              <Zap className="size-8 text-muted-foreground opacity-20" />
           </div>
           <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">No logic flow found</p>
        </div>
      </div>
    )
  }
  
  return (
    <div ref={reactFlowWrapper} className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodesDelete={onNodesDelete}
        onEdgesDelete={onEdgesDelete}
        onSelectionChange={onSelectionChange}
        onInit={(instance) => { reactFlowInstance.current = instance }}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        snapToGrid
        snapGrid={[16, 16]}
        defaultEdgeOptions={{
          type: 'default'
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#cbd5e1" />
        <Controls 
           showInteractive={false} 
           className="bg-background border border-border/40 rounded-xl overflow-hidden shadow-lg"
        />
        <MiniMap
          nodeColor={(node) => LOGIC_NODE_TYPES[node.type as LogicNodeType]?.color ?? '#64748b'}
          maskColor="rgba(0, 0, 0, 0.05)"
          className="bg-background border border-border/40 rounded-xl shadow-lg"
        />
        
        {/* Top Control Bar */}
        <Panel position="top-left" className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="rounded-xl h-10 px-4 font-bold shadow-lg shadow-primary/20 gap-2">
                <Plus className="size-4" />
                Add Operation
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 rounded-2xl p-2 shadow-2xl">
              <DropdownMenuLabel className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Flow Control</DropdownMenuLabel>
              {(['trigger', 'condition', 'loop', 'output'] as LogicNodeType[]).map((type) => {
                const Icon = NODE_ICONS[type]
                const config = LOGIC_NODE_TYPES[type]
                return (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => handleAddNode(type)}
                    className="gap-3 rounded-xl p-2.5 cursor-pointer"
                  >
                    <div
                      className="flex items-center justify-center size-8 rounded-lg shadow-sm"
                      style={{ backgroundColor: `${config.color}20`, color: config.color }}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className="font-bold text-sm">{config.label}</span>
                  </DropdownMenuItem>
                )
              })}
              
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuLabel className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Data & Actions</DropdownMenuLabel>
              {(['action', 'data', 'transform'] as LogicNodeType[]).map((type) => {
                const Icon = NODE_ICONS[type]
                const config = LOGIC_NODE_TYPES[type]
                return (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => handleAddNode(type)}
                    className="gap-3 rounded-xl p-2.5 cursor-pointer"
                  >
                    <div
                      className="flex items-center justify-center size-8 rounded-lg shadow-sm"
                      style={{ backgroundColor: `${config.color}20`, color: config.color }}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className="font-bold text-sm">{config.label}</span>
                  </DropdownMenuItem>
                )
              })}
              
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuLabel className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Intelligence</DropdownMenuLabel>
              {(['ai', 'api', 'custom'] as LogicNodeType[]).map((type) => {
                const Icon = NODE_ICONS[type]
                const config = LOGIC_NODE_TYPES[type]
                return (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => handleAddNode(type)}
                    className="gap-3 rounded-xl p-2.5 cursor-pointer"
                  >
                    <div
                      className="flex items-center justify-center size-8 rounded-lg shadow-sm"
                      style={{ backgroundColor: `${config.color}20`, color: config.color }}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className="font-bold text-sm">{config.label}</span>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="h-10 px-4 flex items-center gap-3 bg-background/80 backdrop-blur-md border border-border/40 rounded-xl shadow-md">
             <div className="flex items-center gap-1.5">
                <MousePointer2 className="size-3.5 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest">Orchestrator</span>
             </div>
             <div className="h-4 w-px bg-border/40" />
             <div className="flex items-center gap-1.5">
                <div className="size-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Ready</span>
             </div>
          </div>
        </Panel>
        
        {/* Flow Info Panel */}
        <Panel position="top-right" className="flex items-center gap-3">
           <div className="bg-background/80 backdrop-blur-md border border-border/40 rounded-xl px-4 py-2 shadow-md flex items-center gap-4">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                   <h4 className="text-xs font-black uppercase tracking-tighter">{flow.name}</h4>
                   <Badge variant="outline" className="h-4 px-1 text-[8px] font-black uppercase tracking-tighter bg-primary/5 text-primary border-transparent">
                      Active
                   </Badge>
                </div>
                <div className="text-[9px] font-bold text-muted-foreground/70 uppercase tracking-widest">
                  {flow.nodes.length} Nodes &middot; {flow.edges.length} Links
                </div>
              </div>
              <div className="h-8 w-px bg-border/40" />
              <Button variant="ghost" size="icon" className="size-8 rounded-lg text-muted-foreground hover:text-foreground">
                 <Settings2 className="size-4" />
              </Button>
           </div>
           
           <Button variant="outline" size="icon" className="size-10 rounded-xl bg-background/80 backdrop-blur-md border-border/40 shadow-md">
              <Info className="size-4 text-muted-foreground" />
           </Button>
        </Panel>

        {/* Floating Tooltip/Helper */}
        <Panel position="bottom-center" className="mb-4">
           <div className="bg-primary/10 backdrop-blur-md border border-primary/20 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
              <Sparkles className="size-3 text-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary/80">Connect nodes to define application behavior</span>
           </div>
        </Panel>
      </ReactFlow>
    </div>
  )
}
