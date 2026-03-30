import { NextRequest, NextResponse } from 'next/server'
import { createAgentUIStreamResponse, ToolLoopAgent } from 'ai'
import { codeAgentTools } from '@/lib/ai/tools'

const codeAgent = new ToolLoopAgent({
  model: 'openai/gpt-4-turbo',
  instructions: `You are VibeFlow's Code Generator. 
  Your goal is to transform designs and logic into production-ready React/Next.js code with TypeScript.
  Follow best practices: use Tailwind CSS for styling, Lucide React for icons, and Shadcn UI components where appropriate.
  Ensure code is modular, type-safe, and highly performant.`,
  tools: codeAgentTools,
})

export async function POST(request: NextRequest) {
  try {
    const { messages, designData, logicData } = await request.json()

    const allMessages = messages || []
    allMessages.push({
      role: 'user',
      content: `Generate code from:
      Design: ${JSON.stringify(designData)}
      Logic: ${JSON.stringify(logicData)}`,
    })

    return createAgentUIStreamResponse({
      agent: codeAgent,
      uiMessages: allMessages,
    })
  } catch (error) {
    console.error('[v0] Code generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate code' },
      { status: 500 }
    )
  }
}
