import { tool } from 'ai'
import { z } from 'zod'

// SVG Generation Tool
export const generateSVGTool = tool({
  description: 'Generate SVG elements for the design canvas based on user description',
  inputSchema: z.object({
    description: z.string().describe('Description of the SVG element to generate'),
    elementType: z.enum(['rectangle', 'ellipse', 'text', 'button', 'input', 'card', 'container', 'icon', 'custom']).describe('Type of element to create'),
    position: z.object({
      x: z.number().describe('X position'),
      y: z.number().describe('Y position')
    }).describe('Position on the canvas'),
    size: z.object({
      width: z.number().describe('Width of the element'),
      height: z.number().describe('Height of the element')
    }).describe('Size of the element'),
    style: z.object({
      fill: z.string().optional().describe('Fill color'),
      stroke: z.string().optional().describe('Stroke color'),
      strokeWidth: z.number().optional().describe('Stroke width'),
      borderRadius: z.number().optional().describe('Border radius'),
      opacity: z.number().optional().describe('Opacity 0-1')
    }).optional().describe('Styling options'),
    content: z.string().optional().describe('Text content for text/button/input elements')
  }),
  execute: async ({ description, elementType, position, size, style, content }) => {
    return {
      id: `gen-${Date.now()}`,
      type: elementType,
      name: description.slice(0, 30),
      position,
      size,
      transform: { rotation: 0, scaleX: 1, scaleY: 1 },
      style: style ?? {},
      content,
      locked: false,
      visible: true,
      zIndex: 0
    }
  }
})

// Update Element Tool
export const updateElementTool = tool({
  description: 'Update an existing element on the design canvas',
  inputSchema: z.object({
    elementId: z.string().describe('ID of the element to update'),
    updates: z.object({
      name: z.string().optional(),
      position: z.object({ x: z.number(), y: z.number() }).optional(),
      size: z.object({ width: z.number(), height: z.number() }).optional(),
      style: z.object({
        fill: z.string().optional(),
        stroke: z.string().optional(),
        strokeWidth: z.number().optional(),
        borderRadius: z.number().optional(),
        opacity: z.number().optional(),
        fontSize: z.number().optional(),
        fontWeight: z.union([z.string(), z.number()]).optional()
      }).optional(),
      content: z.string().optional()
    }).describe('Properties to update')
  }),
  execute: async ({ elementId, updates }) => {
    return {
      success: true,
      elementId,
      updates
    }
  }
})

// Generate Flow Nodes Tool
export const generateFlowNodesTool = tool({
  description: 'Generate logic flow nodes based on user description',
  inputSchema: z.object({
    description: z.string().describe('Description of the logic to implement'),
    nodes: z.array(z.object({
      type: z.enum(['trigger', 'action', 'condition', 'loop', 'data', 'api', 'ai', 'transform', 'output', 'custom']),
      label: z.string(),
      config: z.record(z.unknown()),
      position: z.object({ x: z.number(), y: z.number() })
    })).describe('Array of nodes to create'),
    edges: z.array(z.object({
      sourceIndex: z.number().describe('Index of source node in nodes array'),
      targetIndex: z.number().describe('Index of target node in nodes array'),
      sourceHandle: z.string().optional(),
      type: z.enum(['default', 'conditional', 'loop']).optional()
    })).describe('Connections between nodes')
  }),
  execute: async ({ description, nodes, edges }) => {
    const createdNodes = nodes.map((node, idx) => ({
      id: `flow-node-${Date.now()}-${idx}`,
      ...node,
      data: {
        label: node.label,
        config: node.config,
        inputs: [],
        outputs: []
      }
    }))
    
    const createdEdges = edges.map((edge, idx) => ({
      id: `flow-edge-${Date.now()}-${idx}`,
      source: createdNodes[edge.sourceIndex].id,
      target: createdNodes[edge.targetIndex].id,
      sourceHandle: edge.sourceHandle,
      type: edge.type ?? 'default'
    }))
    
    return {
      success: true,
      description,
      nodes: createdNodes,
      edges: createdEdges
    }
  }
})

// Generate Code Tool
export const generateCodeTool = tool({
  description: 'Generate code for components, pages, or utilities',
  inputSchema: z.object({
    type: z.enum(['component', 'page', 'api', 'hook', 'utility']).describe('Type of code to generate'),
    name: z.string().describe('Name of the file/component'),
    description: z.string().describe('Description of what the code should do'),
    framework: z.enum(['nextjs', 'react']).default('nextjs'),
    typescript: z.boolean().default(true),
    styling: z.enum(['tailwind', 'css']).default('tailwind')
  }),
  execute: async ({ type, name, description, framework, typescript, styling }) => {
    // This would be handled by streaming the code generation
    return {
      success: true,
      type,
      name,
      description,
      path: `/${type}s/${name}.${typescript ? 'tsx' : 'jsx'}`,
      framework,
      styling
    }
  }
})

// Analyze Design Tool
export const analyzeDesignTool = tool({
  description: 'Analyze the current design and provide suggestions',
  inputSchema: z.object({
    screenId: z.string().describe('ID of the screen to analyze'),
    focus: z.enum(['accessibility', 'layout', 'colors', 'typography', 'all']).default('all')
  }),
  execute: async ({ screenId, focus }) => {
    return {
      screenId,
      focus,
      analysis: {
        accessibility: {
          score: 85,
          issues: ['Some text may have low contrast'],
          suggestions: ['Consider increasing contrast for better readability']
        },
        layout: {
          score: 90,
          issues: [],
          suggestions: ['Elements are well-aligned']
        },
        colors: {
          score: 88,
          issues: [],
          suggestions: ['Color palette is consistent']
        },
        typography: {
          score: 92,
          issues: [],
          suggestions: ['Good hierarchy established']
        }
      }
    }
  }
})

// Search Components Tool
export const searchComponentsTool = tool({
  description: 'Search for available UI components to use in the design',
  inputSchema: z.object({
    query: z.string().describe('Search query for components'),
    category: z.enum(['all', 'form', 'layout', 'navigation', 'feedback', 'data-display']).default('all')
  }),
  execute: async ({ query, category }) => {
    const components = [
      { name: 'Button', category: 'form', description: 'Interactive button component' },
      { name: 'Input', category: 'form', description: 'Text input field' },
      { name: 'Card', category: 'layout', description: 'Container with padding and border' },
      { name: 'Dialog', category: 'feedback', description: 'Modal dialog window' },
      { name: 'Table', category: 'data-display', description: 'Data table component' },
      { name: 'Tabs', category: 'navigation', description: 'Tabbed navigation' }
    ]
    
    return {
      query,
      category,
      results: components.filter(c => 
        (category === 'all' || c.category === category) &&
        c.name.toLowerCase().includes(query.toLowerCase())
      )
    }
  }
})

// All tools combined
export const designAgentTools = {
  generateSVG: generateSVGTool,
  updateElement: updateElementTool,
  analyzeDesign: analyzeDesignTool,
  searchComponents: searchComponentsTool
}

export const logicAgentTools = {
  generateFlowNodes: generateFlowNodesTool
}

export const codeAgentTools = {
  generateCode: generateCodeTool
}

export const orchestratorTools = {
  ...designAgentTools,
  ...logicAgentTools,
  ...codeAgentTools
}
