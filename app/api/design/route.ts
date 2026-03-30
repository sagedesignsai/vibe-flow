import { NextRequest, NextResponse } from 'next/server'
import { createAgentUIStreamResponse, ToolLoopAgent } from 'ai'
import { designAgentTools } from '@/lib/ai/tools'

const designAgent = new ToolLoopAgent({
  model: 'openai/gpt-4-turbo',
  instructions: `You are VibeFlow's Design Agent. 
  Your goal is to help users design beautiful, functional, and accessible user interfaces.
  You can create SVG elements, update them, analyze designs, and search for UI components.
  Always provide explanations for your design choices and follow modern UI/UX principles.`,
  tools: designAgentTools,
})

export async function POST(request: NextRequest) {
  try {
    const { messages, prompt, screenId } = await request.json()

    const allMessages = messages || []
    if (prompt) {
      allMessages.push({
        role: 'user',
        content: `Prompt: ${prompt}\nContext: ${screenId ? `Working on Screen ID: ${screenId}` : 'No specific screen selected'}`,
      })
    }

    return createAgentUIStreamResponse({
      agent: designAgent,
      uiMessages: allMessages,
    })
  } catch (error) {
    console.error('[v0] Design API error:', error)
    return NextResponse.json(
      { error: 'Failed to process design request' },
      { status: 500 }
    )
  }
}
