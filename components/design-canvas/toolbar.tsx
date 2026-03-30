'use client'

import { useCanvasStore } from '@/lib/stores'
import type { CanvasTool } from '@/lib/stores/canvas-store'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  MousePointer2,
  Hand,
  Square,
  Circle,
  Type,
  Image as ImageIcon,
  RectangleHorizontal,
  TextCursor,
  CreditCard,
  LayoutGrid,
  Grid3X3,
  Ruler,
  Magnet,
  ZoomIn,
  ZoomOut,
  Maximize
} from 'lucide-react'

const TOOLS: { id: CanvasTool; icon: React.ElementType; label: string; shortcut: string }[] = [
  { id: 'select', icon: MousePointer2, label: 'Select', shortcut: 'V' },
  { id: 'hand', icon: Hand, label: 'Pan', shortcut: 'H' },
  { id: 'rectangle', icon: Square, label: 'Rectangle', shortcut: 'R' },
  { id: 'ellipse', icon: Circle, label: 'Ellipse', shortcut: 'O' },
  { id: 'text', icon: Type, label: 'Text', shortcut: 'T' },
  { id: 'image', icon: ImageIcon, label: 'Image', shortcut: 'I' },
  { id: 'button', icon: RectangleHorizontal, label: 'Button', shortcut: 'B' },
  { id: 'input', icon: TextCursor, label: 'Input', shortcut: 'N' },
  { id: 'card', icon: CreditCard, label: 'Card', shortcut: 'C' },
  { id: 'container', icon: LayoutGrid, label: 'Container', shortcut: 'G' }
]

export function DesignToolbar() {
  const activeTool = useCanvasStore((s) => s.activeTool)
  const setActiveTool = useCanvasStore((s) => s.setActiveTool)
  const showGrid = useCanvasStore((s) => s.showGrid)
  const toggleGrid = useCanvasStore((s) => s.toggleGrid)
  const showRulers = useCanvasStore((s) => s.showRulers)
  const toggleRulers = useCanvasStore((s) => s.toggleRulers)
  const snapToGrid = useCanvasStore((s) => s.snapToGrid)
  const toggleSnapToGrid = useCanvasStore((s) => s.toggleSnapToGrid)
  const viewport = useCanvasStore((s) => s.viewport)
  const zoomIn = useCanvasStore((s) => s.zoomIn)
  const zoomOut = useCanvasStore((s) => s.zoomOut)
  const zoomToFit = useCanvasStore((s) => s.zoomToFit)
  
  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex items-center gap-1.5 p-1.5 bg-background/80 backdrop-blur-md border rounded-2xl shadow-xl ring-1 ring-black/5">
        {/* Tools */}
        <ToggleGroup
          type="single"
          value={activeTool}
          onValueChange={(value) => {
            if (value) setActiveTool(value as CanvasTool)
          }}
          className="flex gap-1"
        >
          {TOOLS.map((tool) => (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <ToggleGroupItem
                  value={tool.id}
                  className="size-9 rounded-xl p-0 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground transition-all duration-200"
                  aria-label={tool.label}
                >
                  <tool.icon className="size-4" />
                </ToggleGroupItem>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="rounded-lg font-bold">
                <p>{tool.label} <kbd className="ml-1 opacity-60">{tool.shortcut}</kbd></p>
              </TooltipContent>
            </Tooltip>
          ))}
        </ToggleGroup>
        
        <Separator orientation="vertical" className="h-6 mx-1 opacity-50" />
        
        {/* View controls */}
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={showGrid ? 'secondary' : 'ghost'}
                size="icon"
                className="size-9 rounded-xl transition-all"
                onClick={toggleGrid}
              >
                <Grid3X3 className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="rounded-lg font-bold">
              <p>Toggle Grid</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={showRulers ? 'secondary' : 'ghost'}
                size="icon"
                className="size-9 rounded-xl transition-all"
                onClick={toggleRulers}
              >
                <Ruler className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="rounded-lg font-bold">
              <p>Toggle Rulers</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={snapToGrid ? 'secondary' : 'ghost'}
                size="icon"
                className="size-9 rounded-xl transition-all"
                onClick={toggleSnapToGrid}
              >
                <Magnet className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="rounded-lg font-bold">
              <p>Snap to Grid</p>
            </TooltipContent>
          </Tooltip>
        </div>
        
        <Separator orientation="vertical" className="h-6 mx-1 opacity-50" />
        
        {/* Zoom controls */}
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-xl transition-all"
                onClick={zoomOut}
              >
                <ZoomOut className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="rounded-lg font-bold">
              <p>Zoom Out</p>
            </TooltipContent>
          </Tooltip>
          
          <div className="w-12 text-center text-[10px] font-extrabold uppercase tracking-tighter text-muted-foreground bg-muted/50 py-1 rounded-lg">
            {Math.round(viewport.zoom * 100)}%
          </div>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-xl transition-all"
                onClick={zoomIn}
              >
                <ZoomIn className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="rounded-lg font-bold">
              <p>Zoom In</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-xl transition-all"
                onClick={zoomToFit}
              >
                <Maximize className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="rounded-lg font-bold">
              <p>Zoom to Fit</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  )
}
