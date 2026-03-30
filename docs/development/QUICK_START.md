# VibeFlow Quick Start Guide

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Navigate to `http://localhost:3000` to begin.

## Key API Endpoints

All endpoints return JSON unless otherwise specified.

### Design Generation
```bash
curl -X POST http://localhost:3000/api/design \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a login form", "messages": []}'
```

### Logic Generation
```bash
curl -X POST http://localhost:3000/api/logic \
  -H "Content-Type: application/json" \
  -d '{"prompt": "If user logged in, show dashboard", "messages": []}'
```

### Code Generation
```bash
curl -X POST http://localhost:3000/api/generate-code \
  -H "Content-Type: application/json" \
  -d '{"designData": {...}, "logicData": {...}, "messages": []}'
```

### Project Management
```bash
# List projects
curl http://localhost:3000/api/projects

# Create project
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"id": "proj-1", "name": "My Project", "screens": [], "logicFlows": []}'

# Get specific project
curl "http://localhost:3000/api/projects?id=proj-1"

# Update project
curl -X PUT http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"id": "proj-1", "name": "Updated Name", ...}'

# Delete project
curl -X DELETE "http://localhost:3000/api/projects?id=proj-1"
```

### Export
```bash
# Export as JSON
curl -X POST http://localhost:3000/api/export \
  -H "Content-Type: application/json" \
  -d '{"projectId": "proj-1", "format": "json"}'

# Export as YAML
curl -X POST http://localhost:3000/api/export \
  -H "Content-Type: application/json" \
  -d '{"projectId": "proj-1", "format": "yaml"}'
```

## Using React Hooks

### Project Management
```typescript
import { useProjects, useProject, useExportProject } from '@/lib/hooks'

function MyComponent() {
  const { projects, createProject, updateProject, deleteProject } = useProjects()
  const { project } = useProject('proj-1')
  const { exportProject } = useExportProject()

  return (
    <div>
      {/* Implementation */}
    </div>
  )
}
```

### AI Operations
```typescript
import { useDesignAI, useLogicAI, useCodeGeneration } from '@/lib/hooks'

function AIComponent() {
  const { streamDesign, messages } = useDesignAI({
    onComplete: (msgs) => console.log('Design complete'),
  })
  
  const { streamLogic } = useLogicAI()
  const { generateCode } = useCodeGeneration()

  return (
    <div>
      {/* Implementation */}
    </div>
  )
}
```

## UI Components Reference

### Design Canvas
```typescript
import { DesignCanvas } from '@/components/design-canvas'

<DesignCanvas />
```

Features:
- Real-time SVG rendering
- Element selection and manipulation
- Properties panel for live editing
- Layers management
- Grid snapping

### Logic Canvas
```typescript
import { LogicCanvas } from '@/components/logic-canvas'

<LogicCanvas />
```

Features:
- Node-based workflow editor
- 5 node types (data, logic, action, API, AI)
- Drag-and-drop nodes
- Edge connections with conditions
- Validation and cycle detection

### Code Generator
```typescript
import { CodeGenerator } from '@/components/code-generator'

<CodeGenerator />
```

Features:
- Design & logic summary
- Code generation with AI
- Live preview
- Copy and download

## Project Schema

### Project Object
```typescript
interface Project {
  id: string                          // Unique identifier
  name: string                        // Project name
  description: string                 // Project description
  screens: Screen[]                   // UI screens/artboards
  logicFlows: LogicFlow[]            // Workflow definitions
  variables: Record<string, any>     // Global project variables
  theme: ThemeConfig                 // Design theme settings
  createdAt: string                  // ISO timestamp
  updatedAt: string                  // ISO timestamp
}

interface Screen {
  id: string
  name: string
  width: number
  height: number
  elements: UIElement[]              // SVG elements
}

interface LogicFlow {
  id: string
  name: string
  nodes: LogicNode[]
  edges: LogicEdge[]
}
```

## Common Patterns

### Creating a Project
```typescript
const { createProject } = useProjects()

const newProject = await createProject({
  name: 'My App',
  description: 'A sample app',
  screens: [],
  logicFlows: [],
  variables: {},
  theme: {},
})
```

### Generating Design from Text
```typescript
const { streamDesign } = useDesignAI({
  onChunk: (chunk) => console.log('Chunk:', chunk),
  onComplete: (messages) => console.log('Done', messages),
  onError: (error) => console.error(error),
})

await streamDesign('Create a modern navigation bar')
```

### Exporting Project
```typescript
const { exportProject } = useExportProject()

await exportProject('proj-1', 'json')  // Downloads project-proj-1.json
await exportProject('proj-1', 'yaml')  // Downloads project-proj-1.yaml
```

## Debugging

Enable debug logging:
```typescript
// In any component
console.log('[v0] Debug message:', data)
```

All debug statements are prefixed with `[v0]` for easy filtering.

## Troubleshooting

### Project not loading
- Check browser console for errors
- Verify project ID in URL
- Clear browser cache

### Design elements not rendering
- Ensure element coordinates are valid
- Check SVG type is supported (rect, text, circle, image, group)
- Verify width/height > 0

### Logic flow errors
- Use validateLogicFlow() to check flow integrity
- Use detectCycles() to check for circular dependencies
- Ensure all referenced nodes exist

### AI streaming not working
- Check network tab for SSE connection
- Verify API endpoint is accessible
- Check browser supports EventSource API

## File Organization

- `app/` - Next.js routes and API
- `components/` - React components
- `lib/types/` - TypeScript interfaces
- `lib/stores/` - Zustand state
- `lib/hooks/` - React hooks
- `lib/utils/` - Utility functions
- `lib/constants.ts` - App constants

## Best Practices

1. **Always use hooks**: Don't fetch directly in components
2. **Type everything**: Use TypeScript interfaces
3. **Validate data**: Check schema before storing
4. **Stream responses**: Use SSE for long-running operations
5. **Handle errors**: All async functions should have try/catch
6. **Optimize renders**: Use Zustand selectors to prevent unnecessary re-renders

---

For more detailed information, see `VIBEFLOW_ARCHITECTURE.md`
