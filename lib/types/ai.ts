// AI Agent Types for VibeFlow

import type { UIMessage } from 'ai'

export type AgentType = 'design' | 'logic' | 'code' | 'orchestrator'

export interface AgentContext {
  projectId: string
  screenId?: string
  flowId?: string
  selection?: string[]
  currentMode: 'design' | 'logic' | 'code'
}

export interface AgentMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  agentType: AgentType
  timestamp: string
  metadata?: {
    toolCalls?: AgentToolCall[]
    artifacts?: AgentArtifact[]
    context?: Partial<AgentContext>
  }
}

export interface AgentToolCall {
  id: string
  name: string
  arguments: Record<string, unknown>
  result?: unknown
  status: 'pending' | 'running' | 'completed' | 'error'
  error?: string
}

export interface AgentArtifact {
  id: string
  type: 'svg' | 'code' | 'json' | 'flow' | 'component'
  content: string
  name: string
  language?: string
  preview?: string
}

// Design Agent Types
export interface SVGGenerationRequest {
  prompt: string
  context: {
    screenSize: { width: number; height: number }
    existingElements?: string[]
    style?: Record<string, unknown>
  }
  options?: {
    format: 'svg' | 'path' | 'component'
    optimize: boolean
    responsive: boolean
  }
}

export interface SVGGenerationResponse {
  svg: string
  elements: ParsedSVGElement[]
  metadata: {
    viewBox: string
    dimensions: { width: number; height: number }
  }
}

export interface ParsedSVGElement {
  id: string
  type: string
  attributes: Record<string, string | number>
  children?: ParsedSVGElement[]
  path?: string
}

// Logic Agent Types
export interface FlowGenerationRequest {
  prompt: string
  context: {
    existingNodes?: string[]
    availableActions?: string[]
    variables?: Record<string, unknown>
  }
  options?: {
    outputFormat: 'nodes' | 'code' | 'both'
    validate: boolean
  }
}

export interface FlowGenerationResponse {
  nodes: GeneratedNode[]
  edges: GeneratedEdge[]
  code?: string
  explanation?: string
}

export interface GeneratedNode {
  id: string
  type: string
  label: string
  config: Record<string, unknown>
  position: { x: number; y: number }
}

export interface GeneratedEdge {
  id: string
  source: string
  target: string
  condition?: string
}

// Code Agent Types
export interface CodeGenerationRequest {
  type: 'component' | 'page' | 'api' | 'hook' | 'utility'
  context: {
    framework: string
    styling: string
    typescript: boolean
  }
  inputs: {
    design?: string
    logic?: string
    requirements?: string
  }
  options?: {
    includeTests: boolean
    includeComments: boolean
    optimize: boolean
  }
}

export interface CodeGenerationResponse {
  files: GeneratedFile[]
  dependencies?: string[]
  instructions?: string
}

export interface GeneratedFile {
  path: string
  content: string
  language: string
  type: 'component' | 'page' | 'api' | 'hook' | 'utility' | 'config' | 'style'
}

// Orchestrator Types
export interface OrchestratorRequest {
  task: string
  context: AgentContext
  preferences?: {
    verbosity: 'minimal' | 'normal' | 'detailed'
    autoApply: boolean
    confirmChanges: boolean
  }
}

export interface OrchestratorPlan {
  id: string
  steps: OrchestratorStep[]
  estimatedDuration?: number
  confidence: number
}

export interface OrchestratorStep {
  id: string
  agent: AgentType
  action: string
  params: Record<string, unknown>
  dependencies?: string[]
  status: 'pending' | 'running' | 'completed' | 'error' | 'skipped'
  result?: unknown
  error?: string
}

// Chat Types
export interface ChatSession {
  id: string
  projectId: string
  messages: AgentMessage[]
  context: AgentContext
  createdAt: string
  updatedAt: string
}

export type ChatUIMessage = UIMessage

export interface ChatState {
  sessions: Record<string, ChatSession>
  activeSessionId: string | null
  isStreaming: boolean
  error: string | null
}

// Tool Definitions
export interface ToolDefinition {
  name: string
  description: string
  parameters: Record<string, ToolParameter>
  handler: string
}

export interface ToolParameter {
  type: 'string' | 'number' | 'boolean' | 'object' | 'array'
  description: string
  required?: boolean
  default?: unknown
  enum?: unknown[]
  items?: ToolParameter
  properties?: Record<string, ToolParameter>
}
