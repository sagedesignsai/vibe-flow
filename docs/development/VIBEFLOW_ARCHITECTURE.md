# VibeFlow - AI-Powered Visual Design & Code Generation Platform

## Overview

VibeFlow is a comprehensive visual design and code generation platform that empowers developers and designers to create production-ready applications through visual interfaces, AI-assisted workflows, and intelligent code generation. It combines three powerful canvases: Design Canvas for UI/UX, Logic Canvas for workflow definitions, and Code Generator for automated component generation.

## Architecture

### Core Components

#### 1. **Design Canvas** (`components/design-canvas/`)
- **SVG Renderer**: Real-time SVG rendering engine with element management
- **Canvas Grid**: Interactive grid-based drawing surface with snapping
- **Toolbar**: Shape creation, text tools, and design utilities
- **Layers Panel**: Hierarchical element organization and visibility control
- **Properties Panel**: Real-time property editing with live preview

#### 2. **Logic Canvas** (`components/logic-canvas/`)
- **Custom Nodes**: Data, Logic, Action, API, and AI node types
- **Custom Edges**: Connections with conditions and data flow visualization
- **Node Palette**: Drag-and-drop node creation interface
- **Node Config Panel**: Advanced node configuration with AI-assisted input
- ReactFlow-powered canvas for professional workflow design

#### 3. **AI Agent System** (`lib/ai/` & `app/actions/`)
- **Design Agent**: Converts natural language to SVG elements
- **Logic Agent**: Transforms instructions into executable flows
- **Code Generator Agent**: Produces React/TypeScript components
- Uses AI SDK v6 with ToolLoopAgent for sophisticated AI orchestration

#### 4. **Project Management** (`app/api/projects/` & `lib/hooks/`)
- CRUD operations for project persistence
- SWR-based client-side data fetching and caching
- Export/Import functionality (JSON/YAML formats)

### State Management

**Zustand-based stores** (`lib/stores/`):
- `project-store`: Project metadata, screens, logic flows
- `canvas-store`: Design elements, selected items, view state
- `ai-store`: AI conversation history, generation status

### Type System

Complete TypeScript interfaces (`lib/types/`):
- `Project`, `Screen`, `UIElement` for design
- `LogicNode`, `LogicEdge`, `LogicFlow` for workflows
- `AIMessage`, `ToolCall` for AI operations
- Full schema validation and runtime type checking

## Key Features

### 1. Real-Time Design Canvas
- Drag-and-drop element creation (rectangles, text, circles, images)
- Grid-snapping and alignment tools
- Responsive canvas with zoom/pan controls
- Layer hierarchy with drag-to-reorder support
- Real-time property editing with immediate visual feedback

### 2. Logic Flow Editor
- Node-based workflow design using ReactFlow v12+
- 5 node types with specialized configurations
- Condition-based edge connections
- AI-assisted node generation from natural language
- Cycle detection and flow validation

### 3. AI-Powered Generation
- Natural language to design: "Create a login form" → SVG elements
- Natural language to logic: "If user logged in, show dashboard" → Node flow
- Smart code generation: Design + Logic → React components
- Context-aware suggestions and auto-completion

### 4. Code Generation Pipeline
- Component generation with TypeScript support
- Server action generation for backend logic
- Tailwind CSS integration for styling
- Module-based file structure
- Production-ready output

## API Routes

### Design API (`/api/design`)
```typescript
POST /api/design
Body: { messages: UIMessage[], prompt: string }
Returns: SSE stream of design suggestions
```

### Logic API (`/api/logic`)
```typescript
POST /api/logic
Body: { messages: UIMessage[], prompt: string }
Returns: SSE stream of logic flow suggestions
```

### Code Generation API (`/api/generate-code`)
```typescript
POST /api/generate-code
Body: { designData, logicData, messages }
Returns: SSE stream of generated code
```

### Projects API (`/api/projects`)
```typescript
GET /api/projects [?id=projectId]
POST /api/projects
PUT /api/projects
DELETE /api/projects?id=projectId
```

### Export API (`/api/export`)
```typescript
POST /api/export
Body: { projectId, format: 'json' | 'yaml' }
Returns: File download
```

## Client Hooks

### `useProjects()`
```typescript
const { projects, isLoading, error, createProject, updateProject, deleteProject } = useProjects()
```

### `useProject(projectId)`
```typescript
const { project, isLoading, error, refetch } = useProject(projectId)
```

### `useDesignAI(options)`
```typescript
const { messages, isLoading, error, streamDesign, clearMessages } = useDesignAI()
```

### `useLogicAI(options)`
```typescript
const { messages, isLoading, error, streamLogic } = useLogicAI()
```

### `useCodeGeneration(options)`
```typescript
const { isGenerating, error, generateCode } = useCodeGeneration()
```

## Utility Functions

### SVG Utilities (`lib/utils/svg.ts`)
- `generateSVGFromElement()`: Convert element to SVG string
- `generateSVG()`: Render full canvas to SVG
- `parseSVGToElements()`: Extract elements from SVG
- `validateElementPosition()`: Check bounds
- `snapToGrid()`: Align to grid

### Logic Utilities (`lib/utils/logic.ts`)
- `convertToFlowNodes()`: Transform logic nodes for ReactFlow
- `convertToFlowEdges()`: Transform connections
- `validateLogicFlow()`: Check flow integrity
- `detectCycles()`: Identify circular dependencies

### Code Generation Utilities (`lib/utils/code-gen.ts`)
- `generateComponentName()`: Create valid React component names
- `generateFileName()`: Create valid file names
- `generateTypeScriptInterface()`: Create type definitions
- `generateTailwindClasses()`: Build Tailwind class strings
- Boilerplate generators for components and server actions

## Project Schema

Projects export to JSON/YAML with complete configuration:

```typescript
interface Project {
  id: string
  name: string
  description: string
  screens: Screen[]
  logicFlows: LogicFlow[]
  variables: Record<string, any>
  theme: ThemeConfig
  createdAt: string
  updatedAt: string
}
```

## Development

### Dependencies
- `ai@^6.0.0` - Vercel AI SDK with ToolLoopAgent
- `@ai-sdk/react@^3.0.0` - React hooks for AI
- `@xyflow/react@^12.5.0` - React Flow v12
- `zustand@^5.0.5` - State management
- `swr@^2.3.3` - Data fetching
- `js-yaml@^4.1.0` - YAML parsing
- `shadcn/ui` - Component library
- `tailwindcss@^4` - Styling

### File Structure
```
app/
  actions/          # Server actions for AI agents
    ai-agents.ts
  api/              # API routes
    design/
    logic/
    generate-code/
    projects/
    export/
  projects/[id]/    # Project workspace
    page.tsx
  page.tsx          # Home/projects page
  layout.tsx        # Root layout

components/
  design-canvas/    # SVG-based design interface
  logic-canvas/     # ReactFlow-based logic editor
  project-manager.tsx
  code-generator.tsx
  workspace.tsx

lib/
  types/            # TypeScript interfaces
  stores/           # Zustand stores
  hooks/            # React hooks
  utils/            # Utilities
  constants.ts      # App constants
  ai/               # AI configurations
```

## Getting Started

1. **Create a Project**: Click "New Project" to create a workspace
2. **Design UI**: Use Design Canvas to create visual layouts
3. **Define Logic**: Use Logic Canvas to create workflows
4. **Generate Code**: Use Code Generator to output React components
5. **Export**: Download JSON/YAML for version control

## Production Considerations

- Replace in-memory project storage with database (Supabase, Postgres, etc.)
- Implement authentication and authorization
- Add rate limiting for AI API calls
- Set up proper error logging and monitoring
- Implement project versioning and history
- Add collaborative features for team workflows
- Consider self-hosted AI models for sensitive projects

## Performance Optimization

- Canvas rendering uses virtual SVG with lazy loading
- Logic flows use React Flow's built-in optimization
- SWR provides intelligent caching and deduplication
- Zustand ensures minimal re-renders with selective subscriptions
- Code generation streams results for responsive UI

---

**VibeFlow** - Bridging Design & Code through AI
