'use client'

import { useCallback, useEffect, useRef, useState, useMemo } from 'react'
import { useProjectStore, useCanvasStore } from '@/lib/stores'
import { SVGElement, SelectionHandles } from './svg-renderer'
import { CanvasGrid, CanvasRuler, CanvasGuide } from './canvas-grid'
import type { DesignElement, Artboard } from '@/lib/types'
import { ELEMENT_TYPES, CANVAS_CONFIG } from '@/lib/constants'

interface DesignCanvasProps {
  screenId: string
  artboardId: string
}

export function DesignCanvas({ screenId, artboardId }: DesignCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })
  
  // Project Store
  const project = useProjectStore((s) => s.project)
  const selectedElements = useProjectStore((s) => s.selectedElements)
  const setSelectedElements = useProjectStore((s) => s.setSelectedElements)
  const addElement = useProjectStore((s) => s.addElement)
  const updateElement = useProjectStore((s) => s.updateElement)
  const deleteElement = useProjectStore((s) => s.deleteElement)
  
  // Canvas Store
  const viewport = useCanvasStore((s) => s.viewport)
  const setViewport = useCanvasStore((s) => s.setViewport)
  const activeTool = useCanvasStore((s) => s.activeTool)
  const setActiveTool = useCanvasStore((s) => s.setActiveTool)
  const showGrid = useCanvasStore((s) => s.showGrid)
  const showRulers = useCanvasStore((s) => s.showRulers)
  const snapToGrid = useCanvasStore((s) => s.snapToGrid)
  const gridSize = useCanvasStore((s) => s.gridSize)
  const isPanning = useCanvasStore((s) => s.isPanning)
  const startPanning = useCanvasStore((s) => s.startPanning)
  const stopPanning = useCanvasStore((s) => s.stopPanning)
  const isDrawing = useCanvasStore((s) => s.isDrawing)
  const drawStart = useCanvasStore((s) => s.drawStart)
  const drawCurrent = useCanvasStore((s) => s.drawCurrent)
  const startDrawing = useCanvasStore((s) => s.startDrawing)
  const updateDrawing = useCanvasStore((s) => s.updateDrawing)
  const stopDrawing = useCanvasStore((s) => s.stopDrawing)
  const guides = useCanvasStore((s) => s.guides)
  const removeGuide = useCanvasStore((s) => s.removeGuide)
  const hoveredElementId = useCanvasStore((s) => s.hoveredElementId)
  const setHoveredElement = useCanvasStore((s) => s.setHoveredElement)
  const screenToCanvas = useCanvasStore((s) => s.screenToCanvas)
  const snapToGridPosition = useCanvasStore((s) => s.snapToGridPosition)
  
  // Get current artboard and elements
  const { artboard, elements } = useMemo(() => {
    if (!project) return { artboard: null, elements: [] }
    
    const screen = project.screens.find((s) => s.id === screenId)
    if (!screen) return { artboard: null, elements: [] }
    
    const artboard = screen.artboards.find((a) => a.id === artboardId)
    if (!artboard) return { artboard: null, elements: [] }
    
    // Get elements from screen variables
    const elements: DesignElement[] = artboard.elements
      .map((id) => screen.variables[`element_${id}`]?.defaultValue as DesignElement)
      .filter(Boolean)
      .sort((a, b) => a.zIndex - b.zIndex)
    
    return { artboard, elements }
  }, [project, screenId, artboardId])
  
  // Handle container resize
  useEffect(() => {
    if (!containerRef.current) return
    
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        })
      }
    })
    
    resizeObserver.observe(containerRef.current)
    return () => resizeObserver.disconnect()
  }, [])
  
  // Handle element selection
  const handleSelectElement = useCallback((id: string, addToSelection?: boolean) => {
    if (addToSelection) {
      const isSelected = selectedElements.includes(id)
      if (isSelected) {
        setSelectedElements(selectedElements.filter((eid) => eid !== id))
      } else {
        setSelectedElements([...selectedElements, id])
      }
    } else {
      setSelectedElements([id])
    }
  }, [selectedElements, setSelectedElements])
  
  // Handle canvas click (deselect)
  const handleCanvasClick = useCallback(() => {
    if (activeTool === 'select') {
      setSelectedElements([])
    }
  }, [activeTool, setSelectedElements])
  
  // Handle mouse down for drawing/panning
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!svgRef.current) return
    
    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Pan mode with space or hand tool
    if (e.button === 1 || activeTool === 'hand') {
      e.preventDefault()
      startPanning()
      return
    }
    
    // Drawing mode
    if (activeTool !== 'select' && activeTool !== 'hand') {
      const canvasPos = screenToCanvas(x, y)
      const snappedPos = snapToGrid ? snapToGridPosition(canvasPos.x, canvasPos.y) : canvasPos
      startDrawing(snappedPos.x, snappedPos.y)
    }
  }, [activeTool, startPanning, startDrawing, screenToCanvas, snapToGrid, snapToGridPosition])
  
  // Handle mouse move
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!svgRef.current) return
    
    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    // Panning
    if (isPanning) {
      setViewport({
        x: viewport.x + e.movementX,
        y: viewport.y + e.movementY
      })
      return
    }
    
    // Drawing
    if (isDrawing) {
      const canvasPos = screenToCanvas(x, y)
      const snappedPos = snapToGrid ? snapToGridPosition(canvasPos.x, canvasPos.y) : canvasPos
      updateDrawing(snappedPos.x, snappedPos.y)
    }
  }, [isPanning, isDrawing, viewport, setViewport, screenToCanvas, snapToGrid, snapToGridPosition, updateDrawing])
  
  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    if (isPanning) {
      stopPanning()
      return
    }
    
    // Finish drawing and create element
    if (isDrawing && drawStart && drawCurrent) {
      const width = Math.abs(drawCurrent.x - drawStart.x)
      const height = Math.abs(drawCurrent.y - drawStart.y)
      
      if (width > 5 && height > 5) {
        const elementType = activeTool as keyof typeof ELEMENT_TYPES
        if (ELEMENT_TYPES[elementType]) {
          const position = {
            x: Math.min(drawStart.x, drawCurrent.x),
            y: Math.min(drawStart.y, drawCurrent.y)
          }
          
          addElement(screenId, artboardId, {
            type: elementType,
            name: `${ELEMENT_TYPES[elementType].label} ${elements.length + 1}`,
            position,
            size: { width, height },
            style: ELEMENT_TYPES[elementType].defaultStyle as Record<string, unknown>
          })
        }
      }
      
      stopDrawing()
      setActiveTool('select')
    }
  }, [isPanning, isDrawing, drawStart, drawCurrent, activeTool, stopPanning, stopDrawing, addElement, screenId, artboardId, elements.length, setActiveTool])
  
  // Handle wheel for zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      const delta = e.deltaY > 0 ? 0.9 : 1.1
      const newZoom = Math.max(
        CANVAS_CONFIG.minZoom,
        Math.min(viewport.zoom * delta, CANVAS_CONFIG.maxZoom)
      )
      
      // Zoom towards mouse position
      const rect = svgRef.current?.getBoundingClientRect()
      if (rect) {
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top
        
        const newX = mouseX - (mouseX - viewport.x) * (newZoom / viewport.zoom)
        const newY = mouseY - (mouseY - viewport.y) * (newZoom / viewport.zoom)
        
        setViewport({ zoom: newZoom, x: newX, y: newY })
      }
    }
  }, [viewport, setViewport])
  
  // Handle keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Delete selected elements
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedElements.length > 0) {
        e.preventDefault()
        selectedElements.forEach((id) => deleteElement(id))
        setSelectedElements([])
      }
      
      // Escape to deselect
      if (e.key === 'Escape') {
        setSelectedElements([])
        setActiveTool('select')
      }
      
      // Tool shortcuts
      if (e.key === 'v' && !e.metaKey && !e.ctrlKey) setActiveTool('select')
      if (e.key === 'h' && !e.metaKey && !e.ctrlKey) setActiveTool('hand')
      if (e.key === 'r' && !e.metaKey && !e.ctrlKey) setActiveTool('rectangle')
      if (e.key === 'o' && !e.metaKey && !e.ctrlKey) setActiveTool('ellipse')
      if (e.key === 't' && !e.metaKey && !e.ctrlKey) setActiveTool('text')
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedElements, deleteElement, setSelectedElements, setActiveTool])
  
  // Drawing preview rectangle
  const drawingPreview = useMemo(() => {
    if (!isDrawing || !drawStart || !drawCurrent) return null
    
    const x = Math.min(drawStart.x, drawCurrent.x)
    const y = Math.min(drawStart.y, drawCurrent.y)
    const width = Math.abs(drawCurrent.x - drawStart.x)
    const height = Math.abs(drawCurrent.y - drawStart.y)
    
    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="rgba(59, 130, 246, 0.1)"
        stroke="#3b82f6"
        strokeWidth={1}
        strokeDasharray="4 2"
        style={{ pointerEvents: 'none' }}
      />
    )
  }, [isDrawing, drawStart, drawCurrent])
  
  if (!artboard) {
    return (
      <div className="flex items-center justify-center h-full bg-muted">
        <p className="text-muted-foreground">No artboard selected</p>
      </div>
    )
  }
  
  const rulerOffset = showRulers ? 20 : 0
  
  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-muted"
      style={{ cursor: activeTool === 'hand' ? 'grab' : isPanning ? 'grabbing' : 'default' }}
    >
      {/* Rulers */}
      {showRulers && (
        <>
          <div 
            className="absolute top-0 left-0 w-5 h-5 bg-muted border-b border-r border-border z-20"
          />
          <CanvasRuler
            orientation="horizontal"
            size={containerSize.width}
            offset={viewport.x}
            zoom={viewport.zoom}
            visible={showRulers}
          />
          <CanvasRuler
            orientation="vertical"
            size={containerSize.height}
            offset={viewport.y}
            zoom={viewport.zoom}
            visible={showRulers}
          />
        </>
      )}
      
      {/* Guides */}
      {guides.map((guide) => (
        <CanvasGuide
          key={guide.id}
          axis={guide.axis}
          position={guide.position}
          canvasOffset={{ x: viewport.x + rulerOffset, y: viewport.y + rulerOffset }}
          zoom={viewport.zoom}
          onRemove={() => removeGuide(guide.id)}
        />
      ))}
      
      {/* Canvas SVG */}
      <svg
        ref={svgRef}
        className="absolute"
        style={{
          top: rulerOffset,
          left: rulerOffset,
          width: containerSize.width - rulerOffset,
          height: containerSize.height - rulerOffset
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onClick={handleCanvasClick}
      >
        {/* Defs for filters */}
        <defs>
          <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
          </filter>
        </defs>
        
        {/* Transform group for pan/zoom */}
        <g transform={`translate(${viewport.x}, ${viewport.y}) scale(${viewport.zoom})`}>
          {/* Artboard background */}
          <rect
            x={artboard.position.x}
            y={artboard.position.y}
            width={artboard.size.width}
            height={artboard.size.height}
            fill={artboard.backgroundColor}
            stroke="#e5e5e5"
            strokeWidth={1 / viewport.zoom}
          />
          
          {/* Grid */}
          {showGrid && (
            <g transform={`translate(${artboard.position.x}, ${artboard.position.y})`}>
              <CanvasGrid
                gridSize={gridSize}
                canvasWidth={artboard.size.width}
                canvasHeight={artboard.size.height}
                visible={showGrid}
              />
            </g>
          )}
          
          {/* Elements */}
          {elements.map((element) => (
            <SVGElement
              key={element.id}
              element={element}
              isSelected={selectedElements.includes(element.id)}
              isHovered={hoveredElementId === element.id}
              onSelect={handleSelectElement}
              onHover={setHoveredElement}
            />
          ))}
          
          {/* Selection handles */}
          {selectedElements.length === 1 && (
            <>
              {elements
                .filter((el) => selectedElements.includes(el.id))
                .map((element) => (
                  <SelectionHandles
                    key={`handles-${element.id}`}
                    element={element}
                    onResize={() => {}}
                  />
                ))}
            </>
          )}
          
          {/* Drawing preview */}
          {drawingPreview}
        </g>
      </svg>
      
      {/* Zoom indicator */}
      <div className="absolute bottom-4 right-4 bg-background border border-border rounded-md px-2 py-1 text-xs text-muted-foreground">
        {Math.round(viewport.zoom * 100)}%
      </div>
    </div>
  )
}
