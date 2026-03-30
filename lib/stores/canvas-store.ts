'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { ElementType } from '@/lib/types'
import { CANVAS_CONFIG } from '@/lib/constants'

export type CanvasTool = 
  | 'select'
  | 'hand'
  | 'rectangle'
  | 'ellipse'
  | 'text'
  | 'image'
  | 'button'
  | 'input'
  | 'card'
  | 'container'

export type CanvasMode = 'design' | 'logic' | 'preview'

interface ViewportState {
  x: number
  y: number
  zoom: number
}

interface CanvasState {
  // Mode
  mode: CanvasMode
  
  // Tool State
  activeTool: CanvasTool
  
  // Viewport
  viewport: ViewportState
  
  // Interaction State
  isPanning: boolean
  isDrawing: boolean
  isResizing: boolean
  isDragging: boolean
  
  // Drawing State
  drawStart: { x: number; y: number } | null
  drawCurrent: { x: number; y: number } | null
  
  // Grid & Snap
  showGrid: boolean
  snapToGrid: boolean
  gridSize: number
  
  // Rulers & Guides
  showRulers: boolean
  guides: { id: string; axis: 'x' | 'y'; position: number }[]
  
  // Hover State
  hoveredElementId: string | null
  
  // Clipboard
  clipboard: string[]
  
  // Actions
  setMode: (mode: CanvasMode) => void
  setActiveTool: (tool: CanvasTool) => void
  
  // Viewport Actions
  setViewport: (viewport: Partial<ViewportState>) => void
  zoomIn: () => void
  zoomOut: () => void
  zoomToFit: () => void
  zoomTo: (zoom: number) => void
  panTo: (x: number, y: number) => void
  resetViewport: () => void
  
  // Interaction Actions
  startPanning: () => void
  stopPanning: () => void
  startDrawing: (x: number, y: number) => void
  updateDrawing: (x: number, y: number) => void
  stopDrawing: () => void
  startResizing: () => void
  stopResizing: () => void
  startDragging: () => void
  stopDragging: () => void
  
  // Grid & Snap Actions
  toggleGrid: () => void
  toggleSnapToGrid: () => void
  setGridSize: (size: number) => void
  
  // Ruler & Guide Actions
  toggleRulers: () => void
  addGuide: (axis: 'x' | 'y', position: number) => void
  removeGuide: (id: string) => void
  clearGuides: () => void
  
  // Hover Actions
  setHoveredElement: (id: string | null) => void
  
  // Clipboard Actions
  copyToClipboard: (ids: string[]) => void
  clearClipboard: () => void
  
  // Utility
  screenToCanvas: (screenX: number, screenY: number) => { x: number; y: number }
  canvasToScreen: (canvasX: number, canvasY: number) => { x: number; y: number }
  snapToGridPosition: (x: number, y: number) => { x: number; y: number }
  getToolForElementType: (type: ElementType) => CanvasTool
}

const generateId = () => `guide-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export const useCanvasStore = create<CanvasState>()(
  devtools(
    immer((set, get) => ({
      // Initial State
      mode: 'design',
      activeTool: 'select',
      viewport: { x: 0, y: 0, zoom: 1 },
      isPanning: false,
      isDrawing: false,
      isResizing: false,
      isDragging: false,
      drawStart: null,
      drawCurrent: null,
      showGrid: true,
      snapToGrid: true,
      gridSize: CANVAS_CONFIG.gridSize,
      showRulers: true,
      guides: [],
      hoveredElementId: null,
      clipboard: [],
      
      // Mode Actions
      setMode: (mode) => {
        set((state) => {
          state.mode = mode
          // Reset tool when switching modes
          if (mode === 'logic') {
            state.activeTool = 'select'
          }
        })
      },
      
      // Tool Actions
      setActiveTool: (tool) => {
        set((state) => {
          state.activeTool = tool
        })
      },
      
      // Viewport Actions
      setViewport: (viewport) => {
        set((state) => {
          Object.assign(state.viewport, viewport)
        })
      },
      
      zoomIn: () => {
        set((state) => {
          const newZoom = Math.min(state.viewport.zoom * 1.2, CANVAS_CONFIG.maxZoom)
          state.viewport.zoom = newZoom
        })
      },
      
      zoomOut: () => {
        set((state) => {
          const newZoom = Math.max(state.viewport.zoom / 1.2, CANVAS_CONFIG.minZoom)
          state.viewport.zoom = newZoom
        })
      },
      
      zoomToFit: () => {
        // This would need access to canvas dimensions and content bounds
        // For now, reset to 100%
        set((state) => {
          state.viewport.zoom = 1
          state.viewport.x = 0
          state.viewport.y = 0
        })
      },
      
      zoomTo: (zoom) => {
        set((state) => {
          state.viewport.zoom = Math.max(
            CANVAS_CONFIG.minZoom,
            Math.min(zoom, CANVAS_CONFIG.maxZoom)
          )
        })
      },
      
      panTo: (x, y) => {
        set((state) => {
          state.viewport.x = x
          state.viewport.y = y
        })
      },
      
      resetViewport: () => {
        set((state) => {
          state.viewport = { x: 0, y: 0, zoom: 1 }
        })
      },
      
      // Interaction Actions
      startPanning: () => {
        set((state) => {
          state.isPanning = true
        })
      },
      
      stopPanning: () => {
        set((state) => {
          state.isPanning = false
        })
      },
      
      startDrawing: (x, y) => {
        set((state) => {
          state.isDrawing = true
          state.drawStart = { x, y }
          state.drawCurrent = { x, y }
        })
      },
      
      updateDrawing: (x, y) => {
        set((state) => {
          if (state.isDrawing) {
            state.drawCurrent = { x, y }
          }
        })
      },
      
      stopDrawing: () => {
        set((state) => {
          state.isDrawing = false
          state.drawStart = null
          state.drawCurrent = null
        })
      },
      
      startResizing: () => {
        set((state) => {
          state.isResizing = true
        })
      },
      
      stopResizing: () => {
        set((state) => {
          state.isResizing = false
        })
      },
      
      startDragging: () => {
        set((state) => {
          state.isDragging = true
        })
      },
      
      stopDragging: () => {
        set((state) => {
          state.isDragging = false
        })
      },
      
      // Grid & Snap Actions
      toggleGrid: () => {
        set((state) => {
          state.showGrid = !state.showGrid
        })
      },
      
      toggleSnapToGrid: () => {
        set((state) => {
          state.snapToGrid = !state.snapToGrid
        })
      },
      
      setGridSize: (size) => {
        set((state) => {
          state.gridSize = size
        })
      },
      
      // Ruler & Guide Actions
      toggleRulers: () => {
        set((state) => {
          state.showRulers = !state.showRulers
        })
      },
      
      addGuide: (axis, position) => {
        set((state) => {
          state.guides.push({
            id: generateId(),
            axis,
            position
          })
        })
      },
      
      removeGuide: (id) => {
        set((state) => {
          state.guides = state.guides.filter((g) => g.id !== id)
        })
      },
      
      clearGuides: () => {
        set((state) => {
          state.guides = []
        })
      },
      
      // Hover Actions
      setHoveredElement: (id) => {
        set((state) => {
          state.hoveredElementId = id
        })
      },
      
      // Clipboard Actions
      copyToClipboard: (ids) => {
        set((state) => {
          state.clipboard = [...ids]
        })
      },
      
      clearClipboard: () => {
        set((state) => {
          state.clipboard = []
        })
      },
      
      // Utility Functions
      screenToCanvas: (screenX, screenY) => {
        const { viewport } = get()
        return {
          x: (screenX - viewport.x) / viewport.zoom,
          y: (screenY - viewport.y) / viewport.zoom
        }
      },
      
      canvasToScreen: (canvasX, canvasY) => {
        const { viewport } = get()
        return {
          x: canvasX * viewport.zoom + viewport.x,
          y: canvasY * viewport.zoom + viewport.y
        }
      },
      
      snapToGridPosition: (x, y) => {
        const { snapToGrid, gridSize } = get()
        if (!snapToGrid) return { x, y }
        
        return {
          x: Math.round(x / gridSize) * gridSize,
          y: Math.round(y / gridSize) * gridSize
        }
      },
      
      getToolForElementType: (type: ElementType): CanvasTool => {
        const mapping: Record<ElementType, CanvasTool> = {
          rectangle: 'rectangle',
          ellipse: 'ellipse',
          text: 'text',
          image: 'image',
          button: 'button',
          input: 'input',
          card: 'card',
          container: 'container',
          icon: 'select',
          custom: 'select'
        }
        return mapping[type] ?? 'select'
      }
    })),
    { name: 'CanvasStore' }
  )
)
