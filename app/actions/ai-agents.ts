'use server'

import { ToolLoopAgent, createAgentUIStreamResponse, tool, convertToModelMessages, Output } from 'ai'
import { z } from 'zod'
import yaml from 'js-yaml'

// Design Agent - Converts natural language to SVG elements
const designAgent = new ToolLoopAgent({
  model: 'openai/gpt-4-turbo',
  instructions: `You are VibeFlow's Design Agent. Your role is to:
1. Parse user descriptions into structured UI components
2. Generate accurate SVG representations of screens and layouts
3. Suggest component hierarchies and styling
4. Handle responsive design considerations
Always respond with JSON-compatible structured data.`,
  tools: {
    createSVGElement: tool({
      description: 'Create an SVG element from user description',
      inputSchema: z.object({
        type: z.enum(['rect', 'text', 'circle', 'image', 'group']),
        properties: z.record(z.any()),
        children: z.array(z.any()).optional(),
      }),
      execute: async (input) => {
        return {
          success: true,
          element: input,
        }
      },
    }),
    suggestComponentLayout: tool({
      description: 'Suggest a component layout structure',
      inputSchema: z.object({
        description: z.string(),
        componentType: z.string(),
      }),
      execute: async (input) => {
        return {
          layout: 'flex',
          direction: 'column',
          components: [],
        }
      },
    }),
  },
})

// Logic Agent - Converts natural language to logic nodes
const logicAgent = new ToolLoopAgent({
  model: 'openai/gpt-4-turbo',
  instructions: `You are VibeFlow's Logic Agent. Your role is to:
1. Parse user instructions into executable logic flows
2. Generate node-based workflow definitions
3. Map data flows between nodes
4. Validate logic sequences
Always respond with structured node and edge definitions.`,
  tools: {
    createLogicNode: tool({
      description: 'Create a logic node from instruction',
      inputSchema: z.object({
        type: z.enum(['data', 'logic', 'action', 'api', 'ai']),
        label: z.string(),
        config: z.record(z.any()),
      }),
      execute: async (input) => {
        return {
          id: `node-${Date.now()}`,
          ...input,
        }
      },
    }),
    validateLogicFlow: tool({
      description: 'Validate a logic flow configuration',
      inputSchema: z.object({
        nodes: z.array(z.any()),
        edges: z.array(z.any()),
      }),
      execute: async (input) => {
        return {
          valid: true,
          issues: [],
        }
      },
    }),
  },
})

// Code Generator Agent - Converts design + logic to code
const codeAgent = new ToolLoopAgent({
  model: 'openai/gpt-4-turbo',
  instructions: `You are VibeFlow's Code Generator Agent. Your role is to:
1. Transform design screens into React/Next.js components
2. Convert logic flows into executable functions and server actions
3. Generate type-safe TypeScript code
4. Create proper module structure and exports
Always generate production-ready, well-structured code.`,
  tools: {
    generateComponent: tool({
      description: 'Generate a React component from design',
      inputSchema: z.object({
        screenId: z.string(),
        designData: z.any(),
        componentName: z.string(),
      }),
      execute: async (input) => {
        return {
          componentName: input.componentName,
          filePath: `components/${input.componentName}.tsx`,
        }
      },
    }),
    generateServerAction: tool({
      description: 'Generate a server action from logic',
      inputSchema: z.object({
        logicFlowId: z.string(),
        flowData: z.any(),
        actionName: z.string(),
      }),
      execute: async (input) => {
        return {
          actionName: input.actionName,
          filePath: `app/actions/${input.actionName}.ts`,
        }
      },
    }),
  },
})

export async function generateDesignFromPrompt(
  prompt: string,
  previousMessages?: any[]
) {
  const messages = previousMessages || []
  messages.push({
    role: 'user',
    content: prompt,
  })

  return createAgentUIStreamResponse({
    agent: designAgent,
    uiMessages: messages,
  })
}

export async function generateLogicFromPrompt(
  prompt: string,
  previousMessages?: any[]
) {
  const messages = previousMessages || []
  messages.push({
    role: 'user',
    content: prompt,
  })

  return createAgentUIStreamResponse({
    agent: logicAgent,
    uiMessages: messages,
  })
}

export async function generateCodeFromDesign(
  designData: any,
  logicData: any,
  previousMessages?: any[]
) {
  const messages = previousMessages || []
  messages.push({
    role: 'user',
    content: `Generate React components and server actions from this design and logic:
Design: ${JSON.stringify(designData)}
Logic: ${JSON.stringify(logicData)}`,
  })

  return createAgentUIStreamResponse({
    agent: codeAgent,
    uiMessages: messages,
  })
}

export async function parseNaturalLanguageToNodes(instruction: string) {
  const result = await generateLogicFromPrompt(instruction)
  return result
}

export async function validateProjectSchema(projectData: any): Promise<boolean> {
  try {
    // Validate required fields
    if (!projectData.id || !projectData.name) return false
    if (!Array.isArray(projectData.screens)) return false
    if (!Array.isArray(projectData.logicFlows)) return false

    // Validate screens
    for (const screen of projectData.screens) {
      if (!screen.id || !screen.name || !screen.elements) return false
    }

    // Validate logic flows
    for (const flow of projectData.logicFlows) {
      if (!flow.id || !Array.isArray(flow.nodes) || !Array.isArray(flow.edges)) {
        return false
      }
    }

    return true
  } catch {
    return false
  }
}
