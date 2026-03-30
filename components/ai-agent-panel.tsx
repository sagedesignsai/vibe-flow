'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Sparkles, X, Send, Command, History, MessageSquare, Zap, Bot, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Agent, 
  AgentHeader, 
  AgentContent, 
  PromptInput,
  Message,
  MessageContent,
  Conversation
} from '@/components/ai-elements'
import { cn } from '@/lib/utils'
import { useAIStore } from '@/lib/stores'
import { toast } from 'sonner'

interface AIAgentPanelProps {
  isOpen: boolean
  onClose: () => void
  activeTab: 'design' | 'logic' | 'code'
  projectId: string
  screenId?: string
  flowId?: string
}

export function AIAgentPanel({ 
  isOpen, 
  onClose, 
  activeTab, 
  projectId,
  screenId,
  flowId
}: AIAgentPanelProps) {
  const [input, setInput] = useState('')
  const { 
    sessions, 
    activeSessionId, 
    createSession, 
    addMessage, 
    isStreaming, 
    setIsStreaming,
    setActiveAgent,
    clearSession
  } = useAIStore()
  
  // Ensure a session exists for this project
  useEffect(() => {
    if (!activeSessionId) {
      createSession(projectId)
    }
    setActiveAgent(activeTab === 'design' ? 'design' : activeTab === 'logic' ? 'logic' : 'code')
  }, [projectId, activeSessionId, createSession, activeTab, setActiveAgent])

  const activeSession = activeSessionId ? sessions[activeSessionId] : null
  const messages = activeSession?.messages || []
  
  const handleSend = async () => {
    if (!input.trim() || !activeSessionId) return
    
    const currentInput = input
    setInput('')
    
    addMessage(activeSessionId, { 
      role: 'user', 
      content: currentInput,
      agentType: activeTab === 'design' ? 'design' : activeTab === 'logic' ? 'logic' : 'code'
    })
    
    setIsStreaming(true)
    
    try {
      const endpoint = activeTab === 'design' 
        ? '/api/design' 
        : activeTab === 'logic' 
        ? '/api/logic' 
        : '/api/generate-code'
        
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: currentInput,
          messages: messages,
          screenId,
          flowId,
          projectId
        })
      })
      
      if (!response.ok) throw new Error('API request failed')
      
      // Simulation of AI response (stream handling would go here)
      setTimeout(() => {
        addMessage(activeSessionId, { 
          role: 'assistant', 
          content: `I've analyzed your request for the ${activeTab} and I'm generating the appropriate updates using the ${activeTab} toolset.`,
          agentType: activeTab === 'design' ? 'design' : activeTab === 'logic' ? 'logic' : 'code'
        })
        setIsStreaming(false)
      }, 1500)
      
    } catch (error) {
      console.error('AI Agent Error:', error)
      toast.error('Failed to communicate with AI Agent')
      setIsStreaming(false)
    }
  }

  const handleClearChat = useCallback(() => {
    if (activeSessionId) {
      clearSession(activeSessionId)
      toast.success('Conversation cleared')
    }
  }, [activeSessionId, clearSession])

  return (
    <div 
      className={cn(
        "fixed right-0 top-14 bottom-0 w-80 bg-background border-l border-border/60 z-40 transition-transform duration-300 ease-in-out shadow-2xl",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="flex flex-col h-full bg-background/50 backdrop-blur-xl">
        {/* Header */}
        <div className="h-12 flex items-center justify-between px-4 border-b border-border/40 bg-muted/20">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Zap className="size-3.5 fill-current" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-foreground">
              {activeTab} Agent
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="size-8 rounded-xl text-muted-foreground hover:text-destructive" onClick={handleClearChat}>
              <Trash2 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" className="size-8 rounded-xl" onClick={onClose}>
              <X className="size-4" />
            </Button>
          </div>
        </div>

        {/* Chat Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            {messages.length === 0 ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="size-16 rounded-3xl bg-muted/50 flex items-center justify-center text-primary/40 animate-pulse">
                  <Bot className="size-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-widest">IA Co-Pilot</h3>
                  <p className="text-xs text-muted-foreground max-w-[200px]">
                    I can help you build your {activeTab} components and workflows.
                  </p>
                </div>
              </div>
            ) : (
              <Conversation>
                {messages.map((m, i) => (
                  <Message key={i} from={m.role}>
                    <MessageContent>
                      {m.content}
                    </MessageContent>
                  </Message>
                ))}
                {isStreaming && (
                  <div className="flex items-center gap-2 text-muted-foreground animate-pulse ml-2 py-4">
                    <div className="size-1.5 rounded-full bg-primary" />
                    <div className="size-1.5 rounded-full bg-primary delay-75" />
                    <div className="size-1.5 rounded-full bg-primary delay-150" />
                    <span className="text-[10px] font-black uppercase tracking-widest ml-2">Thinking...</span>
                  </div>
                )}
              </Conversation>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-border/40 bg-background/80 backdrop-blur-md">
          <div className="relative">
            <textarea
              className="w-full bg-muted/30 border border-border/60 rounded-2xl p-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none min-h-[100px] font-medium leading-relaxed"
              placeholder={`Ask the ${activeTab} agent...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
            />
            <Button 
                size="icon" 
                className="absolute bottom-3 right-3 rounded-xl size-9 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-transform active:scale-90"
                onClick={handleSend}
                disabled={isStreaming || !input.trim()}
            >
              <Send className="size-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between mt-3 px-1 text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground/60">
             <div className="flex items-center gap-2">
                <Command className="size-2.5" />
                <span>Shift + Enter for new line</span>
             </div>
             <div className="flex items-center gap-1">
                <div className="size-1.5 rounded-full bg-green-500" />
                <span>AI Connected</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
