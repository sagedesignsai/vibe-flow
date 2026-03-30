'use client'

import { useState, useEffect } from 'react'
import { 
  Menu, 
  Settings, 
  Download, 
  Save, 
  Layers, 
  Settings2, 
  Zap, 
  Workflow, 
  Code, 
  Play,
  Share2,
  ChevronLeft,
  Layout,
  MousePointer2,
  Undo2,
  Redo2,
  Monitor,
  Smartphone,
  Tablet,
  Plus,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { 
  ResizableHandle, 
  ResizablePanel, 
  ResizablePanelGroup 
} from '@/components/ui/resizable'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Tooltip, 
  TooltipContent, 
  TooltipTrigger,
  TooltipProvider
} from '@/components/ui/tooltip'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

import { DesignCanvas, DesignToolbar, LayersPanel, PropertiesPanel } from '@/components/design-canvas'
import { LogicCanvas } from '@/components/logic-canvas'
import { CodeGenerator } from '@/components/code-generator'
import { AIAgentPanel } from '@/components/ai-agent-panel'

import { useProject } from '@/lib/hooks/use-projects'
import { useProjectStore } from '@/lib/stores'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface WorkspaceProps {
  projectId: string
}

export function Workspace({ projectId }: WorkspaceProps) {
  const [activeTab, setActiveTab] = useState<'design' | 'logic' | 'code'>('design')
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false)
  const { project, isLoading } = useProject(projectId)
  const { 
    saveProject, 
    activeScreenId, 
    setActiveScreen,
    activeFlowId,
    setActiveFlow,
    undo,
    redo,
    history
  } = useProjectStore()
  const [isSaving, setIsSaving] = useState(false)

  // Initialize active screen and flow if not set
  useEffect(() => {
    if (project?.screens && project.screens.length > 0 && !activeScreenId) {
      setActiveScreen(project.screens[0].id)
    }
    if (project?.flows && project.flows.length > 0 && !activeFlowId) {
      setActiveFlow(project.flows[0].id)
    }
  }, [project, activeScreenId, setActiveScreen, activeFlowId, setActiveFlow])

  const handleSaveProject = async () => {
    try {
      setIsSaving(true)
      if (project) {
        await saveProject(project)
        toast.success('Project saved successfully')
      }
    } catch (error) {
      toast.error('Failed to save project')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 rounded-2xl bg-primary flex items-center justify-center animate-pulse text-primary-foreground">
            <Zap className="size-6 fill-current" />
          </div>
          <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase animate-pulse">Initialising Workspace...</p>
        </div>
      </div>
    )
  }

  const activeScreen = project?.screens.find(s => s.id === activeScreenId)
  const activeArtboardId = activeScreen?.artboards[0]?.id || ''

  return (
    <TooltipProvider>
      <div className="flex h-screen flex-col overflow-hidden bg-background font-sans text-foreground selection:bg-primary/20">
        {/* Workspace Header */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b bg-background px-4 z-50 shadow-sm">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="rounded-xl hover:bg-muted">
                <ChevronLeft className="size-5" />
              </Button>
            </Link>
            <div className="h-6 w-px bg-border mx-1" />
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95 cursor-pointer">
                <Zap className="size-5 fill-current" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-sm font-bold truncate max-w-[180px] leading-none mb-1">
                  {project?.name || 'Untitled Project'}
                </h1>
                <div className="flex items-center gap-2">
                   <Badge variant="outline" className="h-4 px-1.5 text-[8px] font-black uppercase tracking-widest bg-primary/5 text-primary border-primary/10">
                      {project?.status || 'Draft'}
                   </Badge>
                   <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1">
                      <div className="size-1 rounded-full bg-green-500 animate-pulse" />
                      Auto-save on
                   </span>
                </div>
              </div>
            </div>
          </div>

          {/* View Switcher */}
          <div className="flex items-center bg-muted/50 p-1.5 rounded-2xl border border-border/40 backdrop-blur-sm">
             <Button 
                variant={activeTab === 'design' ? 'secondary' : 'ghost'} 
                size="sm" 
                className={`rounded-xl h-8 px-5 font-bold text-xs gap-2 transition-all duration-300 ${activeTab === 'design' ? 'shadow-sm bg-background border border-border/50 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                onClick={() => setActiveTab('design')}
             >
                <Layout className="size-3.5" />
                Design
             </Button>
             <Button 
                variant={activeTab === 'logic' ? 'secondary' : 'ghost'} 
                size="sm" 
                className={`rounded-xl h-8 px-5 font-bold text-xs gap-2 transition-all duration-300 ${activeTab === 'logic' ? 'shadow-sm bg-background border border-border/50 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                onClick={() => setActiveTab('logic')}
             >
                <Workflow className="size-3.5" />
                Logic
             </Button>
             <Button 
                variant={activeTab === 'code' ? 'secondary' : 'ghost'} 
                size="sm" 
                className={`rounded-xl h-8 px-5 font-bold text-xs gap-2 transition-all duration-300 ${activeTab === 'code' ? 'shadow-sm bg-background border border-border/50 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                onClick={() => setActiveTab('code')}
             >
                <Code className="size-3.5" />
                Code
             </Button>
          </div>

          <div className="flex items-center gap-2">
            {/* History Controls */}
            <div className="flex items-center gap-1 mr-4 bg-muted/30 p-1 rounded-xl">
               <Tooltip>
                 <TooltipTrigger asChild>
                   <Button 
                      variant="ghost" 
                      size="icon" 
                      className="size-8 rounded-lg" 
                      onClick={undo}
                      disabled={history.past.length === 0}
                   >
                     <Undo2 className="size-4" />
                   </Button>
                 </TooltipTrigger>
                 <TooltipContent className="rounded-lg font-bold">Undo (Ctrl+Z)</TooltipContent>
               </Tooltip>
               <Tooltip>
                 <TooltipTrigger asChild>
                   <Button 
                      variant="ghost" 
                      size="icon" 
                      className="size-8 rounded-lg"
                      onClick={redo}
                      disabled={history.future.length === 0}
                   >
                     <Redo2 className="size-4" />
                   </Button>
                 </TooltipTrigger>
                 <TooltipContent className="rounded-lg font-bold">Redo (Ctrl+Y)</TooltipContent>
               </Tooltip>
            </div>

            <Button 
              variant="outline" 
              size="sm" 
              className="rounded-xl font-bold h-9 gap-2 px-4 hover:bg-muted transition-colors border-border/60"
              onClick={handleSaveProject}
              disabled={isSaving}
            >
              <Save className="size-4" />
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
            
            <Tooltip>
                 <TooltipTrigger asChild>
                   <Button 
                      variant={isAIPanelOpen ? "secondary" : "outline"} 
                      size="icon" 
                      className={cn("rounded-xl size-9 transition-all", isAIPanelOpen && "bg-primary/10 text-primary border-primary/20")}
                      onClick={() => setIsAIPanelOpen(!isAIPanelOpen)}
                   >
                     <Sparkles className={cn("size-4", isAIPanelOpen && "fill-current")} />
                   </Button>
                 </TooltipTrigger>
                 <TooltipContent className="rounded-lg font-bold">AI Agent (Ctrl+J)</TooltipContent>
               </Tooltip>

            <Button size="sm" className="rounded-xl font-bold h-9 gap-2 shadow-lg shadow-primary/25 px-5 bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] active:scale-95 transition-all">
              <Play className="size-4 fill-current" />
              Preview
            </Button>
          </div>
        </header>

        {/* Main Workspace Area */}
        <div className="flex-1 flex overflow-hidden relative">
          {activeTab === 'design' && (
            <ResizablePanelGroup direction="horizontal" className="h-full">
              {/* Left Panel: Layers */}
              <ResizablePanel defaultSize={18} minSize={12} maxSize={25} className="bg-background border-r border-border/60">
                <div className="flex flex-col h-full">
                  <div className="h-10 flex items-center justify-between px-4 border-b border-border/40 bg-muted/10">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">Layers</span>
                    <Button variant="ghost" size="icon" className="size-6 rounded-md"><Plus className="size-3" /></Button>
                  </div>
                  <div className="flex-1 overflow-auto">
                    {activeScreenId && activeArtboardId ? (
                      <LayersPanel screenId={activeScreenId} artboardId={activeArtboardId} />
                    ) : (
                      <div className="p-8 text-center text-xs text-muted-foreground italic font-medium">
                        No active screen selected
                      </div>
                    )}
                  </div>
                </div>
              </ResizablePanel>
              
              <ResizableHandle withHandle className="bg-border/20 w-1.5" />
              
              {/* Center Panel: Canvas */}
              <ResizablePanel defaultSize={62} className="relative flex flex-col bg-[#f8fafc] dark:bg-[#0f172a]">
                {/* Floating Toolbar */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40">
                   <DesignToolbar />
                </div>

                {/* Device Type Switcher */}
                <div className="absolute top-6 left-6 z-40 bg-background/80 backdrop-blur-md border border-border/40 rounded-xl p-1 shadow-md flex gap-1">
                   <Button variant="ghost" size="icon" className="size-8 rounded-lg text-primary bg-primary/10"><Monitor className="size-4" /></Button>
                   <Button variant="ghost" size="icon" className="size-8 rounded-lg text-muted-foreground"><Tablet className="size-4" /></Button>
                   <Button variant="ghost" size="icon" className="size-8 rounded-lg text-muted-foreground"><Smartphone className="size-4" /></Button>
                </div>
                
                <div className="flex-1 overflow-hidden">
                  {activeScreenId && activeArtboardId ? (
                    <DesignCanvas 
                      screenId={activeScreenId} 
                      artboardId={activeArtboardId} 
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center">
                       <div className="text-center space-y-4">
                          <div className="size-16 rounded-3xl bg-muted mx-auto flex items-center justify-center">
                             <Layout className="size-8 text-muted-foreground opacity-20" />
                          </div>
                          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Select a screen to start designing</p>
                       </div>
                    </div>
                  )}
                </div>
                
                {/* Canvas Footer Bar */}
                <div className="h-10 border-t border-border/40 bg-background flex items-center justify-between px-4 z-40 shadow-[0_-1px_3px_rgba(0,0,0,0.02)]">
                   <div className="flex items-center gap-6 text-[9px] font-black text-muted-foreground/70 uppercase tracking-[0.15em]">
                      <div className="flex items-center gap-1.5 py-1 px-2 bg-muted/50 rounded-md">
                        <MousePointer2 className="size-3 text-primary" /> 
                        <span className="text-foreground">Select Mode</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><div className="size-1 rounded-full bg-border" /> X: 1,240</span>
                        <span className="flex items-center gap-1"><div className="size-1 rounded-full bg-border" /> Y: 850</span>
                      </div>
                   </div>
                   <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold px-3 rounded-xl border border-transparent hover:border-border/40 hover:bg-muted/50">Grid Settings</Button>
                      <div className="h-4 w-px bg-border/40 mx-1" />
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] font-black px-3 rounded-xl text-primary bg-primary/5 hover:bg-primary/10 transition-colors">100%</Button>
                   </div>
                </div>
              </ResizablePanel>
              
              <ResizableHandle withHandle className="bg-border/20 w-1.5" />
              
              {/* Right Panel: Properties */}
              <ResizablePanel defaultSize={20} minSize={15} maxSize={30} className="bg-background border-l border-border/60">
                <div className="flex flex-col h-full">
                  <div className="h-10 flex items-center justify-between px-4 border-b border-border/40 bg-muted/10">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">Inspector</span>
                    <Button variant="ghost" size="icon" className="size-6 rounded-md"><Settings2 className="size-3" /></Button>
                  </div>
                  <div className="flex-1 overflow-auto">
                    {activeScreenId ? (
                      <PropertiesPanel screenId={activeScreenId} />
                    ) : (
                      <div className="p-8 text-center text-xs text-muted-foreground italic font-medium">
                        No element selected
                      </div>
                    )}
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          )}

          {activeTab === 'logic' && (
            <div className="flex-1 h-full bg-[#f8fafc] dark:bg-[#0f172a] animate-in fade-in duration-500">
               {activeFlowId ? (
                 <LogicCanvas flowId={activeFlowId} />
               ) : (
                 <div className="h-full flex items-center justify-center">
                    <div className="text-center space-y-4">
                       <div className="size-16 rounded-3xl bg-muted mx-auto flex items-center justify-center">
                          <Workflow className="size-8 text-muted-foreground opacity-20" />
                       </div>
                       <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Select a flow to start orchestrating</p>
                    </div>
                 </div>
               )}
            </div>
          )}

          {activeTab === 'code' && (
            <div className="flex-1 h-full overflow-hidden flex flex-col bg-slate-950 animate-in slide-in-from-bottom-4 duration-500">
               <CodeGenerator />
            </div>
          )}

          {/* AI Panel Overlay */}
          <AIAgentPanel 
            isOpen={isAIPanelOpen} 
            onClose={() => setIsAIPanelOpen(false)} 
            activeTab={activeTab}
            projectId={projectId}
            screenId={activeScreenId ?? undefined}
            flowId={activeFlowId ?? undefined}
          />
        </div>
      </div>
    </TooltipProvider>
  )
}

}
