import { NextRequest, NextResponse } from 'next/server'
import { createAgentUIStreamResponse, ToolLoopAgent } from 'ai'
import { logicAgentTools } from '@/lib/ai/tools'

const logicAgent = new ToolLoopAgent({
  model: 'openai/gpt-4-turbo',
  instructions: `You are VibeFlow's Logic Agent. 
  Your goal is to help users orchestrate complex business logic, data transformations, and API integrations.
  You can generate logic flow nodes and edges based on user descriptions.
  Ensure that the flows you generate are logical, efficient, and handle potential errors.`,
  tools: logicAgentTools,
})

export async function POST(request: NextRequest) {
  try {
    const { messages, prompt, flowId } = await request.json()

    const allMessages = messages || []
    if (prompt) {
      allMessages.push({
        role: 'user',
        content: `Prompt: ${prompt}\nContext: ${flowId ? `Working on Flow ID: ${flowId}` : 'No specific flow selected'}`,
      })
    }

    return createAgentUIStreamResponse({
      agent: logicAgent,
      uiMessages: allMessages,
    })
  } catch (error) {
    console.error('[v0] Logic API error:', error)
    return NextResponse.json(
      { error: 'Failed to process logic request' },
      { status: 500 }
    )
  }
}
