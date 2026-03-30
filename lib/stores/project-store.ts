'use client'

import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type {
  Project,
  Screen,
  DesignElement,
  Artboard,
  LogicFlow,
  LogicNode,
  LogicEdge,
  ProjectConfig,
  FlowVariable
} from '@/lib/types'
import { DEFAULT_PROJECT_CONFIG, DEFAULT_THEME } from '@/lib/constants'

// Generate unique IDs
const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

interface ProjectState {
  // Current Project
  project: Project | null
  
  // UI State
  activeScreenId: string | null
  activeFlowId: string | null
  selectedElements: string[]
  selectedNodes: string[]
  
  // History for undo/redo
  history: {
    past: Project[]
    future: Project[]
  }
  
  // Actions - Project
  createProject: (config?: Partial<ProjectConfig>) => void
  loadProject: (project: Project) => void
  updateProjectConfig: (config: Partial<ProjectConfig>) => void
  
  // Actions - Screens
  addScreen: (name: string, route: string) => string
  updateScreen: (id: string, updates: Partial<Screen>) => void
  deleteScreen: (id: string) => void
  setActiveScreen: (id: string | null) => void
  duplicateScreen: (id: string) => string | null
  
  // Actions - Artboards
  addArtboard: (screenId: string, artboard: Partial<Artboard>) => string | null
  updateArtboard: (screenId: string, artboardId: string, updates: Partial<Artboard>) => void
  deleteArtboard: (screenId: string, artboardId: string) => void
  
  // Actions - Elements
  addElement: (screenId: string, artboardId: string, element: Partial<DesignElement>) => string | null
  updateElement: (elementId: string, updates: Partial<DesignElement>) => void
  deleteElement: (elementId: string) => void
  moveElement: (elementId: string, position: { x: number; y: number }) => void
  resizeElement: (elementId: string, size: { width: number; height: number }) => void
  setSelectedElements: (ids: string[]) => void
  
  // Actions - Flows
  addFlow: (name: string) => string
  updateFlow: (id: string, updates: Partial<LogicFlow>) => void
  deleteFlow: (id: string) => void
  setActiveFlow: (id: string | null) => void
  
  // Actions - Flow Nodes
  addNode: (flowId: string, node: Partial<LogicNode>) => string | null
  updateNode: (flowId: string, nodeId: string, updates: Partial<LogicNode>) => void
  deleteNode: (flowId: string, nodeId: string) => void
  setSelectedNodes: (ids: string[]) => void
  
  // Actions - Flow Edges
  addEdge: (flowId: string, edge: Partial<LogicEdge>) => string | null
  updateEdge: (flowId: string, edgeId: string, updates: Partial<LogicEdge>) => void
  deleteEdge: (flowId: string, edgeId: string) => void
  
  // Actions - Variables
  addGlobalVariable: (variable: Partial<FlowVariable>) => string
  updateGlobalVariable: (id: string, updates: Partial<FlowVariable>) => void
  deleteGlobalVariable: (id: string) => void
  
  // Actions - History
  undo: () => void
  redo: () => void
  saveToHistory: () => void
  
  // Actions - Export
  exportProject: () => string
  importProject: (json: string) => boolean
}

export const useProjectStore = create<ProjectState>()(
  devtools(
    persist(
      immer((set, get) => ({
        project: null,
        activeScreenId: null,
        activeFlowId: null,
        selectedElements: [],
        selectedNodes: [],
        history: { past: [], future: [] },
        
        // Project Actions
        createProject: (config) => {
          const now = new Date().toISOString()
          const newProject: Project = {
            id: generateId(),
            config: { ...DEFAULT_PROJECT_CONFIG, ...config },
            screens: [],
            flows: [],
            assets: [],
            globalVariables: {},
            theme: DEFAULT_THEME,
            metadata: {
              createdAt: now,
              updatedAt: now,
              version: '1.0.0'
            }
          }
          set((state) => {
            state.project = newProject
            state.activeScreenId = null
            state.activeFlowId = null
            state.selectedElements = []
            state.selectedNodes = []
            state.history = { past: [], future: [] }
          })
        },
        
        loadProject: (project) => {
          set((state) => {
            state.project = project
            state.activeScreenId = project.screens[0]?.id ?? null
            state.activeFlowId = project.flows[0]?.id ?? null
            state.selectedElements = []
            state.selectedNodes = []
            state.history = { past: [], future: [] }
          })
        },
        
        updateProjectConfig: (config) => {
          set((state) => {
            if (state.project) {
              state.project.config = { ...state.project.config, ...config }
              state.project.metadata.updatedAt = new Date().toISOString()
            }
          })
        },
        
        // Screen Actions
        addScreen: (name, route) => {
          const id = generateId()
          const now = new Date().toISOString()
          set((state) => {
            if (state.project) {
              get().saveToHistory()
              const newScreen: Screen = {
                id,
                name,
                route,
                artboards: [{
                  id: generateId(),
                  name: 'Desktop',
                  position: { x: 0, y: 0 },
                  size: { width: 1440, height: 900 },
                  backgroundColor: '#ffffff',
                  elements: [],
                  gridEnabled: true,
                  gridSize: 8
                }],
                variables: {},
                metadata: { createdAt: now, updatedAt: now }
              }
              state.project.screens.push(newScreen)
              state.project.metadata.updatedAt = now
              state.activeScreenId = id
            }
          })
          return id
        },
        
        updateScreen: (id, updates) => {
          set((state) => {
            if (state.project) {
              const screen = state.project.screens.find((s) => s.id === id)
              if (screen) {
                Object.assign(screen, updates)
                screen.metadata.updatedAt = new Date().toISOString()
                state.project.metadata.updatedAt = new Date().toISOString()
              }
            }
          })
        },
        
        deleteScreen: (id) => {
          set((state) => {
            if (state.project) {
              get().saveToHistory()
              state.project.screens = state.project.screens.filter((s) => s.id !== id)
              if (state.activeScreenId === id) {
                state.activeScreenId = state.project.screens[0]?.id ?? null
              }
              state.project.metadata.updatedAt = new Date().toISOString()
            }
          })
        },
        
        setActiveScreen: (id) => {
          set((state) => {
            state.activeScreenId = id
            state.selectedElements = []
          })
        },
        
        duplicateScreen: (id) => {
          const { project } = get()
          if (!project) return null
          
          const screen = project.screens.find((s) => s.id === id)
          if (!screen) return null
          
          const newId = generateId()
          const now = new Date().toISOString()
          
          set((state) => {
            if (state.project) {
              get().saveToHistory()
              const duplicated: Screen = {
                ...JSON.parse(JSON.stringify(screen)),
                id: newId,
                name: `${screen.name} (Copy)`,
                route: `${screen.route}-copy`,
                metadata: { createdAt: now, updatedAt: now }
              }
              state.project.screens.push(duplicated)
              state.activeScreenId = newId
            }
          })
          
          return newId
        },
        
        // Artboard Actions
        addArtboard: (screenId, artboard) => {
          const { project } = get()
          if (!project) return null
          
          const id = generateId()
          set((state) => {
            if (state.project) {
              const screen = state.project.screens.find((s) => s.id === screenId)
              if (screen) {
                get().saveToHistory()
                screen.artboards.push({
                  id,
                  name: artboard.name ?? 'New Artboard',
                  position: artboard.position ?? { x: 0, y: 0 },
                  size: artboard.size ?? { width: 1440, height: 900 },
                  backgroundColor: artboard.backgroundColor ?? '#ffffff',
                  elements: [],
                  gridEnabled: artboard.gridEnabled ?? true,
                  gridSize: artboard.gridSize ?? 8
                })
              }
            }
          })
          return id
        },
        
        updateArtboard: (screenId, artboardId, updates) => {
          set((state) => {
            if (state.project) {
              const screen = state.project.screens.find((s) => s.id === screenId)
              if (screen) {
                const artboard = screen.artboards.find((a) => a.id === artboardId)
                if (artboard) {
                  Object.assign(artboard, updates)
                }
              }
            }
          })
        },
        
        deleteArtboard: (screenId, artboardId) => {
          set((state) => {
            if (state.project) {
              const screen = state.project.screens.find((s) => s.id === screenId)
              if (screen) {
                get().saveToHistory()
                screen.artboards = screen.artboards.filter((a) => a.id !== artboardId)
              }
            }
          })
        },
        
        // Element Actions
        addElement: (screenId, artboardId, element) => {
          const { project } = get()
          if (!project) return null
          
          const id = generateId()
          set((state) => {
            if (state.project) {
              const screen = state.project.screens.find((s) => s.id === screenId)
              if (screen) {
                const artboard = screen.artboards.find((a) => a.id === artboardId)
                if (artboard) {
                  get().saveToHistory()
                  const newElement: DesignElement = {
                    id,
                    type: element.type ?? 'rectangle',
                    name: element.name ?? `Element ${artboard.elements.length + 1}`,
                    position: element.position ?? { x: 100, y: 100 },
                    size: element.size ?? { width: 200, height: 100 },
                    transform: element.transform ?? { rotation: 0, scaleX: 1, scaleY: 1 },
                    style: element.style ?? {},
                    content: element.content,
                    props: element.props ?? {},
                    children: element.children ?? [],
                    parentId: element.parentId,
                    locked: element.locked ?? false,
                    visible: element.visible ?? true,
                    zIndex: artboard.elements.length
                  }
                  // Store element reference in artboard
                  artboard.elements.push(id)
                  // Store element data in screen variables for now (simplified)
                  screen.variables[`element_${id}`] = {
                    id: `element_${id}`,
                    name: newElement.name,
                    type: 'object',
                    defaultValue: newElement
                  }
                }
              }
            }
          })
          return id
        },
        
        updateElement: (elementId, updates) => {
          set((state) => {
            if (state.project) {
              for (const screen of state.project.screens) {
                const varKey = `element_${elementId}`
                if (screen.variables[varKey]) {
                  const element = screen.variables[varKey].defaultValue as DesignElement
                  Object.assign(element, updates)
                  break
                }
              }
            }
          })
        },
        
        deleteElement: (elementId) => {
          set((state) => {
            if (state.project) {
              get().saveToHistory()
              for (const screen of state.project.screens) {
                for (const artboard of screen.artboards) {
                  const idx = artboard.elements.indexOf(elementId)
                  if (idx !== -1) {
                    artboard.elements.splice(idx, 1)
                    delete screen.variables[`element_${elementId}`]
                    break
                  }
                }
              }
              state.selectedElements = state.selectedElements.filter((id) => id !== elementId)
            }
          })
        },
        
        moveElement: (elementId, position) => {
          get().updateElement(elementId, { position })
        },
        
        resizeElement: (elementId, size) => {
          get().updateElement(elementId, { size })
        },
        
        setSelectedElements: (ids) => {
          set((state) => {
            state.selectedElements = ids
          })
        },
        
        // Flow Actions
        addFlow: (name) => {
          const id = generateId()
          const now = new Date().toISOString()
          set((state) => {
            if (state.project) {
              get().saveToHistory()
              const newFlow: LogicFlow = {
                id,
                name,
                description: '',
                nodes: [],
                edges: [],
                variables: {},
                triggers: [],
                metadata: { createdAt: now, updatedAt: now, version: 1 }
              }
              state.project.flows.push(newFlow)
              state.activeFlowId = id
            }
          })
          return id
        },
        
        updateFlow: (id, updates) => {
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === id)
              if (flow) {
                Object.assign(flow, updates)
                flow.metadata.updatedAt = new Date().toISOString()
                flow.metadata.version++
              }
            }
          })
        },
        
        deleteFlow: (id) => {
          set((state) => {
            if (state.project) {
              get().saveToHistory()
              state.project.flows = state.project.flows.filter((f) => f.id !== id)
              if (state.activeFlowId === id) {
                state.activeFlowId = state.project.flows[0]?.id ?? null
              }
            }
          })
        },
        
        setActiveFlow: (id) => {
          set((state) => {
            state.activeFlowId = id
            state.selectedNodes = []
          })
        },
        
        // Flow Node Actions
        addNode: (flowId, node) => {
          const { project } = get()
          if (!project) return null
          
          const id = generateId()
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === flowId)
              if (flow) {
                get().saveToHistory()
                const newNode: LogicNode = {
                  id,
                  type: node.type ?? 'action',
                  position: node.position ?? { x: 100, y: 100 },
                  data: node.data ?? {
                    label: 'New Node',
                    config: {},
                    inputs: [],
                    outputs: []
                  }
                }
                flow.nodes.push(newNode)
                flow.metadata.updatedAt = new Date().toISOString()
              }
            }
          })
          return id
        },
        
        updateNode: (flowId, nodeId, updates) => {
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === flowId)
              if (flow) {
                const node = flow.nodes.find((n) => n.id === nodeId)
                if (node) {
                  Object.assign(node, updates)
                  flow.metadata.updatedAt = new Date().toISOString()
                }
              }
            }
          })
        },
        
        deleteNode: (flowId, nodeId) => {
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === flowId)
              if (flow) {
                get().saveToHistory()
                flow.nodes = flow.nodes.filter((n) => n.id !== nodeId)
                flow.edges = flow.edges.filter(
                  (e) => e.source !== nodeId && e.target !== nodeId
                )
                flow.metadata.updatedAt = new Date().toISOString()
              }
            }
          })
          set((state) => {
            state.selectedNodes = state.selectedNodes.filter((id) => id !== nodeId)
          })
        },
        
        setSelectedNodes: (ids) => {
          set((state) => {
            state.selectedNodes = ids
          })
        },
        
        // Flow Edge Actions
        addEdge: (flowId, edge) => {
          const { project } = get()
          if (!project) return null
          
          const id = generateId()
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === flowId)
              if (flow && edge.source && edge.target) {
                get().saveToHistory()
                const newEdge: LogicEdge = {
                  id,
                  source: edge.source,
                  target: edge.target,
                  sourceHandle: edge.sourceHandle,
                  targetHandle: edge.targetHandle,
                  type: edge.type ?? 'default',
                  data: edge.data,
                  animated: edge.animated ?? false
                }
                flow.edges.push(newEdge)
                flow.metadata.updatedAt = new Date().toISOString()
              }
            }
          })
          return id
        },
        
        updateEdge: (flowId, edgeId, updates) => {
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === flowId)
              if (flow) {
                const edge = flow.edges.find((e) => e.id === edgeId)
                if (edge) {
                  Object.assign(edge, updates)
                }
              }
            }
          })
        },
        
        deleteEdge: (flowId, edgeId) => {
          set((state) => {
            if (state.project) {
              const flow = state.project.flows.find((f) => f.id === flowId)
              if (flow) {
                get().saveToHistory()
                flow.edges = flow.edges.filter((e) => e.id !== edgeId)
              }
            }
          })
        },
        
        // Global Variable Actions
        addGlobalVariable: (variable) => {
          const id = generateId()
          set((state) => {
            if (state.project) {
              state.project.globalVariables[id] = {
                id,
                name: variable.name ?? 'newVariable',
                type: variable.type ?? 'string',
                scope: variable.scope ?? 'global',
                defaultValue: variable.defaultValue
              }
            }
          })
          return id
        },
        
        updateGlobalVariable: (id, updates) => {
          set((state) => {
            if (state.project && state.project.globalVariables[id]) {
              Object.assign(state.project.globalVariables[id], updates)
            }
          })
        },
        
        deleteGlobalVariable: (id) => {
          set((state) => {
            if (state.project) {
              delete state.project.globalVariables[id]
            }
          })
        },
        
        // History Actions
        undo: () => {
          const { history, project } = get()
          if (history.past.length === 0) return
          
          set((state) => {
            const previous = state.history.past.pop()
            if (previous && state.project) {
              state.history.future.unshift(state.project)
              state.project = previous
            }
          })
        },
        
        redo: () => {
          const { history } = get()
          if (history.future.length === 0) return
          
          set((state) => {
            const next = state.history.future.shift()
            if (next && state.project) {
              state.history.past.push(state.project)
              state.project = next
            }
          })
        },
        
        saveToHistory: () => {
          const { project, history } = get()
          if (!project) return
          
          set((state) => {
            // Deep clone current state
            const snapshot = JSON.parse(JSON.stringify(project))
            state.history.past.push(snapshot)
            // Limit history size
            if (state.history.past.length > 50) {
              state.history.past.shift()
            }
            // Clear future on new action
            state.history.future = []
          })
        },
        
        // Export/Import
        exportProject: () => {
          const { project } = get()
          if (!project) return '{}'
          return JSON.stringify(project, null, 2)
        },
        
        importProject: (json) => {
          try {
            const project = JSON.parse(json) as Project
            if (project.id && project.config && project.screens) {
              get().loadProject(project)
              return true
            }
            return false
          } catch {
            return false
          }
        }
      })),
      {
        name: 'vibeflow-project',
        partialize: (state) => ({
          project: state.project
        })
      }
    ),
    { name: 'ProjectStore' }
  )
)
