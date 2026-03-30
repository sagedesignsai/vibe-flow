'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { AgentMessage, AgentType, AgentContext, AgentArtifact, ChatSession } from '@/lib/types'

const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

interface AIState {
  // Sessions
  sessions: Record<string, ChatSession>
  activeSessionId: string | null
  
  // Streaming State
  isStreaming: boolean
  streamingContent: string
  
  // Agent State
  activeAgent: AgentType
  agentContext: AgentContext | null
  
  // Artifacts
  artifacts: AgentArtifact[]
  pendingArtifact: AgentArtifact | null
  
  // Error State
  error: string | null
  
  // Panel State
  isPanelOpen: boolean
  panelWidth: number
  
  // Actions - Sessions
  createSession: (projectId: string) => string
  deleteSession: (sessionId: string) => void
  setActiveSession: (sessionId: string | null) => void
  clearSession: (sessionId: string) => void
  
  // Actions - Messages
  addMessage: (sessionId: string, message: Omit<AgentMessage, 'id' | 'timestamp'>) => void
  updateMessage: (sessionId: string, messageId: string, updates: Partial<AgentMessage>) => void
  deleteMessage: (sessionId: string, messageId: string) => void
  
  // Actions - Streaming
  setIsStreaming: (isStreaming: boolean) => void
  setStreamingContent: (content: string) => void
  appendStreamingContent: (chunk: string) => void
  clearStreamingContent: () => void
  
  // Actions - Agent
  setActiveAgent: (agent: AgentType) => void
  setAgentContext: (context: Partial<AgentContext>) => void
  clearAgentContext: () => void
  
  // Actions - Artifacts
  addArtifact: (artifact: Omit<AgentArtifact, 'id'>) => string
  updateArtifact: (id: string, updates: Partial<AgentArtifact>) => void
  deleteArtifact: (id: string) => void
  setPendingArtifact: (artifact: AgentArtifact | null) => void
  applyArtifact: (id: string) => void
  clearArtifacts: () => void
  
  // Actions - Error
  setError: (error: string | null) => void
  clearError: () => void
  
  // Actions - Panel
  togglePanel: () => void
  setIsPanelOpen: (isOpen: boolean) => void
  setPanelWidth: (width: number) => void
  
  // Actions - Utility
  getActiveSession: () => ChatSession | null
  getSessionMessages: (sessionId: string) => AgentMessage[]
}

export const useAIStore = create<AIState>()(
  devtools(
    immer((set, get) => ({
      // Initial State
      sessions: {},
      activeSessionId: null,
      isStreaming: false,
      streamingContent: '',
      activeAgent: 'orchestrator',
      agentContext: null,
      artifacts: [],
      pendingArtifact: null,
      error: null,
      isPanelOpen: false,
      panelWidth: 400,
      
      // Session Actions
      createSession: (projectId) => {
        const id = generateId()
        const now = new Date().toISOString()
        
        set((state) => {
          state.sessions[id] = {
            id,
            projectId,
            messages: [],
            context: {
              projectId,
              currentMode: 'design'
            },
            createdAt: now,
            updatedAt: now
          }
          state.activeSessionId = id
        })
        
        return id
      },
      
      deleteSession: (sessionId) => {
        set((state) => {
          delete state.sessions[sessionId]
          if (state.activeSessionId === sessionId) {
            const sessionIds = Object.keys(state.sessions)
            state.activeSessionId = sessionIds.length > 0 ? sessionIds[0] : null
          }
        })
      },
      
      setActiveSession: (sessionId) => {
        set((state) => {
          state.activeSessionId = sessionId
        })
      },
      
      clearSession: (sessionId) => {
        set((state) => {
          if (state.sessions[sessionId]) {
            state.sessions[sessionId].messages = []
            state.sessions[sessionId].updatedAt = new Date().toISOString()
          }
        })
      },
      
      // Message Actions
      addMessage: (sessionId, message) => {
        const id = generateId()
        const timestamp = new Date().toISOString()
        
        set((state) => {
          if (state.sessions[sessionId]) {
            state.sessions[sessionId].messages.push({
              id,
              ...message,
              timestamp
            })
            state.sessions[sessionId].updatedAt = timestamp
          }
        })
      },
      
      updateMessage: (sessionId, messageId, updates) => {
        set((state) => {
          if (state.sessions[sessionId]) {
            const message = state.sessions[sessionId].messages.find(
              (m) => m.id === messageId
            )
            if (message) {
              Object.assign(message, updates)
              state.sessions[sessionId].updatedAt = new Date().toISOString()
            }
          }
        })
      },
      
      deleteMessage: (sessionId, messageId) => {
        set((state) => {
          if (state.sessions[sessionId]) {
            state.sessions[sessionId].messages = state.sessions[sessionId].messages.filter(
              (m) => m.id !== messageId
            )
            state.sessions[sessionId].updatedAt = new Date().toISOString()
          }
        })
      },
      
      // Streaming Actions
      setIsStreaming: (isStreaming) => {
        set((state) => {
          state.isStreaming = isStreaming
        })
      },
      
      setStreamingContent: (content) => {
        set((state) => {
          state.streamingContent = content
        })
      },
      
      appendStreamingContent: (chunk) => {
        set((state) => {
          state.streamingContent += chunk
        })
      },
      
      clearStreamingContent: () => {
        set((state) => {
          state.streamingContent = ''
        })
      },
      
      // Agent Actions
      setActiveAgent: (agent) => {
        set((state) => {
          state.activeAgent = agent
        })
      },
      
      setAgentContext: (context) => {
        set((state) => {
          if (state.agentContext) {
            Object.assign(state.agentContext, context)
          } else {
            state.agentContext = {
              projectId: context.projectId ?? '',
              currentMode: context.currentMode ?? 'design',
              ...context
            }
          }
        })
      },
      
      clearAgentContext: () => {
        set((state) => {
          state.agentContext = null
        })
      },
      
      // Artifact Actions
      addArtifact: (artifact) => {
        const id = generateId()
        
        set((state) => {
          state.artifacts.push({
            id,
            ...artifact
          })
        })
        
        return id
      },
      
      updateArtifact: (id, updates) => {
        set((state) => {
          const artifact = state.artifacts.find((a) => a.id === id)
          if (artifact) {
            Object.assign(artifact, updates)
          }
        })
      },
      
      deleteArtifact: (id) => {
        set((state) => {
          state.artifacts = state.artifacts.filter((a) => a.id !== id)
        })
      },
      
      setPendingArtifact: (artifact) => {
        set((state) => {
          state.pendingArtifact = artifact
        })
      },
      
      applyArtifact: (id) => {
        // This would be connected to project store to apply changes
        const artifact = get().artifacts.find((a) => a.id === id)
        if (artifact) {
          // Implementation would depend on artifact type
          // For now, just clear the pending state
          set((state) => {
            state.pendingArtifact = null
          })
        }
      },
      
      clearArtifacts: () => {
        set((state) => {
          state.artifacts = []
          state.pendingArtifact = null
        })
      },
      
      // Error Actions
      setError: (error) => {
        set((state) => {
          state.error = error
        })
      },
      
      clearError: () => {
        set((state) => {
          state.error = null
        })
      },
      
      // Panel Actions
      togglePanel: () => {
        set((state) => {
          state.isPanelOpen = !state.isPanelOpen
        })
      },
      
      setIsPanelOpen: (isOpen) => {
        set((state) => {
          state.isPanelOpen = isOpen
        })
      },
      
      setPanelWidth: (width) => {
        set((state) => {
          state.panelWidth = Math.max(320, Math.min(600, width))
        })
      },
      
      // Utility
      getActiveSession: () => {
        const { sessions, activeSessionId } = get()
        if (!activeSessionId) return null
        return sessions[activeSessionId] ?? null
      },
      
      getSessionMessages: (sessionId) => {
        const session = get().sessions[sessionId]
        return session?.messages ?? []
      }
    })),
    { name: 'AIStore' }
  )
)
