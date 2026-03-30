'use client'

import { useMemo, useCallback } from 'react'
import { useProjectStore } from '@/lib/stores'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { DesignElement, ElementStyle } from '@/lib/types'

interface PropertiesPanelProps {
  screenId: string
}

export function PropertiesPanel({ screenId }: PropertiesPanelProps) {
  const project = useProjectStore((s) => s.project)
  const selectedElements = useProjectStore((s) => s.selectedElements)
  const updateElement = useProjectStore((s) => s.updateElement)
  
  // Get selected element
  const selectedElement = useMemo(() => {
    if (!project || selectedElements.length !== 1) return null
    
    const screen = project.screens.find((s) => s.id === screenId)
    if (!screen) return null
    
    const elementId = selectedElements[0]
    return screen.variables[`element_${elementId}`]?.defaultValue as DesignElement | undefined
  }, [project, screenId, selectedElements])
  
  const handleUpdatePosition = useCallback((axis: 'x' | 'y', value: number) => {
    if (!selectedElement) return
    updateElement(selectedElement.id, {
      position: { ...selectedElement.position, [axis]: value }
    })
  }, [selectedElement, updateElement])
  
  const handleUpdateSize = useCallback((dimension: 'width' | 'height', value: number) => {
    if (!selectedElement) return
    updateElement(selectedElement.id, {
      size: { ...selectedElement.size, [dimension]: value }
    })
  }, [selectedElement, updateElement])
  
  const handleUpdateStyle = useCallback((key: keyof ElementStyle, value: unknown) => {
    if (!selectedElement) return
    updateElement(selectedElement.id, {
      style: { ...selectedElement.style, [key]: value }
    })
  }, [selectedElement, updateElement])
  
  const handleUpdateName = useCallback((name: string) => {
    if (!selectedElement) return
    updateElement(selectedElement.id, { name })
  }, [selectedElement, updateElement])
  
  const handleUpdateContent = useCallback((content: string) => {
    if (!selectedElement) return
    updateElement(selectedElement.id, { content })
  }, [selectedElement, updateElement])
  
  if (!selectedElement) {
    return (
      <div className="flex flex-col h-full bg-background border-l border-border">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border">
          <h3 className="text-sm font-medium">Properties</h3>
        </div>
        <div className="flex items-center justify-center flex-1 text-sm text-muted-foreground">
          Select an element
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex flex-col h-full bg-background border-l border-border">
      {/* Header */}
      <div className="px-3 py-2 border-b border-border">
        <Input
          value={selectedElement.name}
          onChange={(e) => handleUpdateName(e.target.value)}
          className="h-8 text-sm font-medium"
        />
        <p className="mt-1 text-xs text-muted-foreground capitalize">{selectedElement.type}</p>
      </div>
      
      <ScrollArea className="flex-1">
        <Tabs defaultValue="design" className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b bg-transparent px-3">
            <TabsTrigger value="design" className="text-xs">Design</TabsTrigger>
            <TabsTrigger value="layout" className="text-xs">Layout</TabsTrigger>
            <TabsTrigger value="text" className="text-xs">Text</TabsTrigger>
          </TabsList>
          
          <TabsContent value="design" className="p-3 space-y-4">
            {/* Position */}
            <div>
              <Label className="text-xs text-muted-foreground">Position</Label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                <div>
                  <Label className="text-xs">X</Label>
                  <Input
                    type="number"
                    value={selectedElement.position.x}
                    onChange={(e) => handleUpdatePosition('x', parseFloat(e.target.value) || 0)}
                    className="h-8"
                  />
                </div>
                <div>
                  <Label className="text-xs">Y</Label>
                  <Input
                    type="number"
                    value={selectedElement.position.y}
                    onChange={(e) => handleUpdatePosition('y', parseFloat(e.target.value) || 0)}
                    className="h-8"
                  />
                </div>
              </div>
            </div>
            
            {/* Size */}
            <div>
              <Label className="text-xs text-muted-foreground">Size</Label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                <div>
                  <Label className="text-xs">W</Label>
                  <Input
                    type="number"
                    value={selectedElement.size.width}
                    onChange={(e) => handleUpdateSize('width', parseFloat(e.target.value) || 0)}
                    className="h-8"
                  />
                </div>
                <div>
                  <Label className="text-xs">H</Label>
                  <Input
                    type="number"
                    value={selectedElement.size.height}
                    onChange={(e) => handleUpdateSize('height', parseFloat(e.target.value) || 0)}
                    className="h-8"
                  />
                </div>
              </div>
            </div>
            
            <Separator />
            
            {/* Fill */}
            <div>
              <Label className="text-xs text-muted-foreground">Fill</Label>
              <div className="flex items-center gap-2 mt-1.5">
                <div
                  className="w-8 h-8 rounded border border-border cursor-pointer"
                  style={{ backgroundColor: selectedElement.style.fill ?? '#e5e5e5' }}
                />
                <Input
                  type="text"
                  value={selectedElement.style.fill ?? '#e5e5e5'}
                  onChange={(e) => handleUpdateStyle('fill', e.target.value)}
                  className="h-8 flex-1"
                />
              </div>
            </div>
            
            {/* Stroke */}
            <div>
              <Label className="text-xs text-muted-foreground">Stroke</Label>
              <div className="flex items-center gap-2 mt-1.5">
                <div
                  className="w-8 h-8 rounded border border-border cursor-pointer"
                  style={{ backgroundColor: selectedElement.style.stroke ?? '#a3a3a3' }}
                />
                <Input
                  type="text"
                  value={selectedElement.style.stroke ?? '#a3a3a3'}
                  onChange={(e) => handleUpdateStyle('stroke', e.target.value)}
                  className="h-8 flex-1"
                />
              </div>
              <div className="mt-2">
                <Label className="text-xs">Width</Label>
                <Slider
                  value={[selectedElement.style.strokeWidth ?? 1]}
                  onValueChange={([v]) => handleUpdateStyle('strokeWidth', v)}
                  min={0}
                  max={10}
                  step={0.5}
                  className="mt-1"
                />
              </div>
            </div>
            
            <Separator />
            
            {/* Border Radius */}
            <div>
              <Label className="text-xs text-muted-foreground">Corner Radius</Label>
              <Slider
                value={[selectedElement.style.borderRadius ?? 0]}
                onValueChange={([v]) => handleUpdateStyle('borderRadius', v)}
                min={0}
                max={50}
                step={1}
                className="mt-1.5"
              />
              <div className="text-right text-xs text-muted-foreground mt-1">
                {selectedElement.style.borderRadius ?? 0}px
              </div>
            </div>
            
            {/* Opacity */}
            <div>
              <Label className="text-xs text-muted-foreground">Opacity</Label>
              <Slider
                value={[(selectedElement.style.opacity ?? 1) * 100]}
                onValueChange={([v]) => handleUpdateStyle('opacity', v / 100)}
                min={0}
                max={100}
                step={1}
                className="mt-1.5"
              />
              <div className="text-right text-xs text-muted-foreground mt-1">
                {Math.round((selectedElement.style.opacity ?? 1) * 100)}%
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="layout" className="p-3 space-y-4">
            {/* Rotation */}
            <div>
              <Label className="text-xs text-muted-foreground">Rotation</Label>
              <div className="flex items-center gap-2 mt-1.5">
                <Slider
                  value={[selectedElement.transform.rotation]}
                  onValueChange={([v]) => updateElement(selectedElement.id, {
                    transform: { ...selectedElement.transform, rotation: v }
                  })}
                  min={0}
                  max={360}
                  step={1}
                  className="flex-1"
                />
                <span className="w-12 text-right text-xs text-muted-foreground">
                  {selectedElement.transform.rotation}deg
                </span>
              </div>
            </div>
            
            {/* Z-Index */}
            <div>
              <Label className="text-xs text-muted-foreground">Layer Order</Label>
              <Input
                type="number"
                value={selectedElement.zIndex}
                onChange={(e) => updateElement(selectedElement.id, {
                  zIndex: parseInt(e.target.value) || 0
                })}
                className="h-8 mt-1.5"
              />
            </div>
          </TabsContent>
          
          <TabsContent value="text" className="p-3 space-y-4">
            {/* Content (for text/button/input) */}
            {['text', 'button', 'input'].includes(selectedElement.type) && (
              <div>
                <Label className="text-xs text-muted-foreground">Content</Label>
                <Input
                  value={selectedElement.content ?? ''}
                  onChange={(e) => handleUpdateContent(e.target.value)}
                  className="h-8 mt-1.5"
                  placeholder="Enter text..."
                />
              </div>
            )}
            
            {/* Font Size */}
            <div>
              <Label className="text-xs text-muted-foreground">Font Size</Label>
              <Input
                type="number"
                value={selectedElement.style.fontSize ?? 16}
                onChange={(e) => handleUpdateStyle('fontSize', parseInt(e.target.value) || 16)}
                className="h-8 mt-1.5"
              />
            </div>
            
            {/* Font Weight */}
            <div>
              <Label className="text-xs text-muted-foreground">Font Weight</Label>
              <Select
                value={String(selectedElement.style.fontWeight ?? 400)}
                onValueChange={(v) => handleUpdateStyle('fontWeight', parseInt(v))}
              >
                <SelectTrigger className="h-8 mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="100">Thin</SelectItem>
                  <SelectItem value="300">Light</SelectItem>
                  <SelectItem value="400">Regular</SelectItem>
                  <SelectItem value="500">Medium</SelectItem>
                  <SelectItem value="600">Semibold</SelectItem>
                  <SelectItem value="700">Bold</SelectItem>
                  <SelectItem value="900">Black</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Text Align */}
            <div>
              <Label className="text-xs text-muted-foreground">Text Align</Label>
              <Select
                value={selectedElement.style.textAlign ?? 'left'}
                onValueChange={(v) => handleUpdateStyle('textAlign', v)}
              >
                <SelectTrigger className="h-8 mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
        </Tabs>
      </ScrollArea>
    </div>
  )
}
