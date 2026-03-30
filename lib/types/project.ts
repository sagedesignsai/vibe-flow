// Core Project Types for VibeFlow

export type ElementType = 
  | 'rectangle'
  | 'ellipse'
  | 'text'
  | 'image'
  | 'button'
  | 'input'
  | 'card'
  | 'container'
  | 'icon'
  | 'custom'

export interface Position {
  x: number
  y: number
}

export interface Size {
  width: number
  height: number
}

export interface Transform {
  rotation: number
  scaleX: number
  scaleY: number
}

export interface ElementStyle {
  fill?: string
  stroke?: string
  strokeWidth?: number
  opacity?: number
  borderRadius?: number
  fontSize?: number
  fontFamily?: string
  fontWeight?: string | number
  textAlign?: 'left' | 'center' | 'right'
  padding?: number | { top: number; right: number; bottom: number; left: number }
  shadow?: {
    color: string
    blur: number
    offsetX: number
    offsetY: number
  }
}

export interface DesignElement {
  id: string
  type: ElementType
  name: string
  position: Position
  size: Size
  transform: Transform
  style: ElementStyle
  content?: string
  props?: Record<string, unknown>
  children?: string[]
  parentId?: string
  locked: boolean
  visible: boolean
  zIndex: number
}

export interface Artboard {
  id: string
  name: string
  position: Position
  size: Size
  backgroundColor: string
  elements: string[]
  gridEnabled: boolean
  gridSize: number
}

export interface Screen {
  id: string
  name: string
  route: string
  artboards: Artboard[]
  variables: Record<string, ScreenVariable>
  metadata: {
    createdAt: string
    updatedAt: string
    description?: string
    tags?: string[]
  }
}

export interface ScreenVariable {
  id: string
  name: string
  type: 'string' | 'number' | 'boolean' | 'array' | 'object'
  defaultValue: unknown
  description?: string
}

// Logic Flow Types
export type LogicNodeType =
  | 'trigger'
  | 'action'
  | 'condition'
  | 'loop'
  | 'data'
  | 'api'
  | 'ai'
  | 'transform'
  | 'output'
  | 'custom'

export interface LogicNodeData {
  label: string
  description?: string
  config: Record<string, unknown>
  inputs: NodePort[]
  outputs: NodePort[]
  validationErrors?: string[]
}

export interface NodePort {
  id: string
  name: string
  type: 'data' | 'flow' | 'any'
  dataType?: string
  required?: boolean
  multiple?: boolean
}

export interface LogicNode {
  id: string
  type: LogicNodeType
  position: Position
  data: LogicNodeData
  selected?: boolean
  dragging?: boolean
}

export interface LogicEdge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
  type?: 'default' | 'conditional' | 'loop'
  data?: {
    label?: string
    condition?: string
  }
  animated?: boolean
}

export interface LogicFlow {
  id: string
  name: string
  description?: string
  nodes: LogicNode[]
  edges: LogicEdge[]
  variables: Record<string, FlowVariable>
  triggers: FlowTrigger[]
  metadata: {
    createdAt: string
    updatedAt: string
    version: number
  }
}

export interface FlowVariable {
  id: string
  name: string
  type: string
  scope: 'local' | 'global'
  defaultValue?: unknown
}

export interface FlowTrigger {
  id: string
  type: 'event' | 'schedule' | 'manual' | 'api'
  config: Record<string, unknown>
}

// Project Types
export interface ProjectConfig {
  name: string
  description?: string
  framework: 'nextjs' | 'react' | 'vue' | 'nuxt'
  styling: 'tailwind' | 'css' | 'scss'
  componentLibrary: 'shadcn' | 'radix' | 'custom'
  typescript: boolean
  features: {
    authentication?: boolean
    database?: boolean
    api?: boolean
    ai?: boolean
  }
}

export interface Project {
  id: string
  config: ProjectConfig
  screens: Screen[]
  flows: LogicFlow[]
  assets: ProjectAsset[]
  globalVariables: Record<string, FlowVariable>
  theme: ProjectTheme
  metadata: {
    createdAt: string
    updatedAt: string
    version: string
    author?: string
  }
}

export interface ProjectAsset {
  id: string
  name: string
  type: 'image' | 'icon' | 'font' | 'video' | 'other'
  url: string
  metadata?: Record<string, unknown>
}

export interface ProjectTheme {
  colors: Record<string, string>
  fonts: {
    heading: string
    body: string
    mono: string
  }
  spacing: Record<string, string | number>
  borderRadius: Record<string, string | number>
}

// Export Schema Types (JSON/YAML)
export interface ExportSchema {
  version: string
  project: {
    id: string
    name: string
    config: ProjectConfig
  }
  screens: ExportScreen[]
  flows: ExportFlow[]
  theme: ProjectTheme
  assets: ProjectAsset[]
}

export interface ExportScreen {
  id: string
  name: string
  route: string
  elements: ExportElement[]
  layout: {
    type: 'flex' | 'grid' | 'absolute'
    config: Record<string, unknown>
  }
  variables: Record<string, ScreenVariable>
}

export interface ExportElement {
  id: string
  type: ElementType
  component?: string
  props: Record<string, unknown>
  style: ElementStyle
  children?: ExportElement[]
  events?: Record<string, string>
  bindings?: Record<string, string>
}

export interface ExportFlow {
  id: string
  name: string
  trigger: FlowTrigger
  steps: ExportFlowStep[]
  errorHandling?: {
    strategy: 'retry' | 'fallback' | 'ignore'
    config: Record<string, unknown>
  }
}

export interface ExportFlowStep {
  id: string
  type: LogicNodeType
  action: string
  params: Record<string, unknown>
  next?: string | { condition: string; then: string; else: string }
}
