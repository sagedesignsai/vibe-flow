'use client'

import { useMemo, useCallback } from 'react'
import { useProjectStore } from '@/lib/stores'
import { ELEMENT_TYPES } from '@/lib/constants'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Square,
  Circle,
  Type,
  Image as ImageIcon,
  MousePointer,
  TextCursor,
  CreditCard,
  LayoutGrid,
  Sparkles,
  Code,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Copy,
  ChevronRight,
  ChevronDown
} from 'lucide-react'
import type { DesignElement } from '@/lib/types'
import { cn } from '@/lib/utils'

const ELEMENT_ICONS: Record<string, React.ElementType> = {
  rectangle: Square,
  ellipse: Circle,
  text: Type,
  image: ImageIcon,
  button: MousePointer,
  input: TextCursor,
  card: CreditCard,
  container: LayoutGrid,
  icon: Sparkles,
  custom: Code
}

interface LayersPanelProps {
  screenId: string
  artboardId: string
}

export function LayersPanel({ screenId, artboardId }: LayersPanelProps) {
  const project = useProjectStore((s) => s.project)
  const selectedElements = useProjectStore((s) => s.selectedElements)
  const setSelectedElements = useProjectStore((s) => s.setSelectedElements)
  const updateElement = useProjectStore((s) => s.updateElement)
  const deleteElement = useProjectStore((s) => s.deleteElement)
  
  // Get elements for current artboard
  const elements = useMemo(() => {
    if (!project) return []
    
    const screen = project.screens.find((s) => s.id === screenId)
    if (!screen) return []
    
    const artboard = screen.artboards.find((a) => a.id === artboardId)
    if (!artboard) return []
    
    return artboard.elements
      .map((id) => screen.variables[`element_${id}`]?.defaultValue as DesignElement)
      .filter(Boolean)
      .sort((a, b) => b.zIndex - a.zIndex) // Higher zIndex first in list
  }, [project, screenId, artboardId])
  
  const handleSelectElement = useCallback((id: string, e: React.MouseEvent) => {
    if (e.shiftKey) {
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
  
  const handleToggleVisibility = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const element = elements.find((el) => el.id === id)
    if (element) {
      updateElement(id, { visible: !element.visible })
    }
  }, [elements, updateElement])
  
  const handleToggleLock = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const element = elements.find((el) => el.id === id)
    if (element) {
      updateElement(id, { locked: !element.locked })
    }
  }, [elements, updateElement])
  
  const handleDelete = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteElement(id)
  }, [deleteElement])
  
  return (
    <div className="flex flex-col h-full bg-background border-l border-border">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <h3 className="text-sm font-medium">Layers</h3>
        <span className="text-xs text-muted-foreground">{elements.length}</span>
      </div>
      
      {/* Layers list */}
      <ScrollArea className="flex-1">
        <div className="p-1">
          {elements.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
              No elements
            </div>
          ) : (
            <div className="space-y-0.5">
              {elements.map((element) => {
                const Icon = ELEMENT_ICONS[element.type] ?? Square
                const isSelected = selectedElements.includes(element.id)
                
                return (
                  <div
                    key={element.id}
                    className={cn(
                      'group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors',
                      isSelected
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-muted',
                      !element.visible && 'opacity-50'
                    )}
                    onClick={(e) => handleSelectElement(element.id, e)}
                  >
                    {/* Icon */}
                    <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    
                    {/* Name */}
                    <span className="flex-1 text-sm truncate">{element.name}</span>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => handleToggleVisibility(element.id, e)}
                      >
                        {element.visible ? (
                          <Eye className="h-3 w-3" />
                        ) : (
                          <EyeOff className="h-3 w-3" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => handleToggleLock(element.id, e)}
                      >
                        {element.locked ? (
                          <Lock className="h-3 w-3" />
                        ) : (
                          <Unlock className="h-3 w-3" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={(e) => handleDelete(element.id, e)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
