// VibeFlow Constants

import type { ElementType, LogicNodeType, ProjectConfig } from './types'

// Element Type Definitions
export const ELEMENT_TYPES: Record<ElementType, {
  label: string
  icon: string
  category: 'basic' | 'form' | 'layout' | 'media' | 'custom'
  defaultStyle: Record<string, unknown>
}> = {
  rectangle: {
    label: 'Rectangle',
    icon: 'Square',
    category: 'basic',
    defaultStyle: { fill: '#e5e5e5', stroke: '#a3a3a3', strokeWidth: 1, borderRadius: 8 }
  },
  ellipse: {
    label: 'Ellipse',
    icon: 'Circle',
    category: 'basic',
    defaultStyle: { fill: '#e5e5e5', stroke: '#a3a3a3', strokeWidth: 1 }
  },
  text: {
    label: 'Text',
    icon: 'Type',
    category: 'basic',
    defaultStyle: { fill: '#171717', fontSize: 16, fontFamily: 'Inter', fontWeight: 400 }
  },
  image: {
    label: 'Image',
    icon: 'Image',
    category: 'media',
    defaultStyle: { borderRadius: 8, opacity: 1 }
  },
  button: {
    label: 'Button',
    icon: 'MousePointer',
    category: 'form',
    defaultStyle: { fill: '#171717', borderRadius: 8, padding: { top: 8, right: 16, bottom: 8, left: 16 } }
  },
  input: {
    label: 'Input',
    icon: 'TextCursor',
    category: 'form',
    defaultStyle: { fill: '#ffffff', stroke: '#e5e5e5', strokeWidth: 1, borderRadius: 8, padding: 12 }
  },
  card: {
    label: 'Card',
    icon: 'CreditCard',
    category: 'layout',
    defaultStyle: { fill: '#ffffff', stroke: '#e5e5e5', strokeWidth: 1, borderRadius: 12, shadow: { color: '#00000010', blur: 8, offsetX: 0, offsetY: 4 } }
  },
  container: {
    label: 'Container',
    icon: 'LayoutGrid',
    category: 'layout',
    defaultStyle: { fill: 'transparent', padding: 16 }
  },
  icon: {
    label: 'Icon',
    icon: 'Sparkles',
    category: 'basic',
    defaultStyle: { fill: '#171717', opacity: 1 }
  },
  custom: {
    label: 'Custom',
    icon: 'Code',
    category: 'custom',
    defaultStyle: {}
  }
}

// Logic Node Type Definitions
export const LOGIC_NODE_TYPES: Record<LogicNodeType, {
  label: string
  icon: string
  color: string
  category: 'flow' | 'data' | 'action' | 'integration'
  defaultConfig: Record<string, unknown>
}> = {
  trigger: {
    label: 'Trigger',
    icon: 'Play',
    color: '#22c55e',
    category: 'flow',
    defaultConfig: { type: 'manual' }
  },
  action: {
    label: 'Action',
    icon: 'Zap',
    color: '#3b82f6',
    category: 'action',
    defaultConfig: { action: '' }
  },
  condition: {
    label: 'Condition',
    icon: 'GitBranch',
    color: '#f59e0b',
    category: 'flow',
    defaultConfig: { condition: '', trueBranch: '', falseBranch: '' }
  },
  loop: {
    label: 'Loop',
    icon: 'Repeat',
    color: '#8b5cf6',
    category: 'flow',
    defaultConfig: { type: 'forEach', collection: '' }
  },
  data: {
    label: 'Data',
    icon: 'Database',
    color: '#06b6d4',
    category: 'data',
    defaultConfig: { operation: 'get', source: '' }
  },
  api: {
    label: 'API Call',
    icon: 'Globe',
    color: '#ec4899',
    category: 'integration',
    defaultConfig: { method: 'GET', url: '', headers: {}, body: {} }
  },
  ai: {
    label: 'AI Agent',
    icon: 'Bot',
    color: '#14b8a6',
    category: 'integration',
    defaultConfig: { model: 'openai/gpt-5', prompt: '', tools: [] }
  },
  transform: {
    label: 'Transform',
    icon: 'Shuffle',
    color: '#f97316',
    category: 'data',
    defaultConfig: { transformation: '' }
  },
  output: {
    label: 'Output',
    icon: 'ArrowRight',
    color: '#64748b',
    category: 'flow',
    defaultConfig: { target: '' }
  },
  custom: {
    label: 'Custom',
    icon: 'Code',
    color: '#a855f7',
    category: 'action',
    defaultConfig: { code: '' }
  }
}

// Default Project Configuration
export const DEFAULT_PROJECT_CONFIG: ProjectConfig = {
  name: 'Untitled Project',
  description: '',
  framework: 'nextjs',
  styling: 'tailwind',
  componentLibrary: 'shadcn',
  typescript: true,
  features: {
    authentication: false,
    database: false,
    api: true,
    ai: false
  }
}

// Default Theme
export const DEFAULT_THEME = {
  colors: {
    primary: '#171717',
    secondary: '#737373',
    accent: '#3b82f6',
    background: '#ffffff',
    foreground: '#171717',
    muted: '#f5f5f5',
    border: '#e5e5e5',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444'
  },
  fonts: {
    heading: 'Inter',
    body: 'Inter',
    mono: 'JetBrains Mono'
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px'
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  }
}

// Canvas Constants
export const CANVAS_CONFIG = {
  minZoom: 0.1,
  maxZoom: 4,
  defaultZoom: 1,
  gridSize: 8,
  snapThreshold: 4,
  selectionPadding: 4,
  handleSize: 8,
  artboardPadding: 40
}

// AI Models
export const AI_MODELS = [
  { id: 'openai/gpt-5', name: 'GPT-5', provider: 'OpenAI', capabilities: ['text', 'code', 'vision'] },
  { id: 'openai/gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', capabilities: ['text', 'code'] },
  { id: 'anthropic/claude-opus-4.6', name: 'Claude Opus 4.6', provider: 'Anthropic', capabilities: ['text', 'code', 'vision'] },
  { id: 'google/gemini-3-flash', name: 'Gemini 3 Flash', provider: 'Google', capabilities: ['text', 'code', 'vision'] }
] as const

// Keyboard Shortcuts
export const KEYBOARD_SHORTCUTS = {
  // Canvas
  'mod+z': { action: 'undo', label: 'Undo' },
  'mod+shift+z': { action: 'redo', label: 'Redo' },
  'mod+c': { action: 'copy', label: 'Copy' },
  'mod+v': { action: 'paste', label: 'Paste' },
  'mod+x': { action: 'cut', label: 'Cut' },
  'mod+d': { action: 'duplicate', label: 'Duplicate' },
  'mod+a': { action: 'selectAll', label: 'Select All' },
  'delete': { action: 'delete', label: 'Delete' },
  'backspace': { action: 'delete', label: 'Delete' },
  'escape': { action: 'deselect', label: 'Deselect' },
  
  // View
  'mod+0': { action: 'zoomFit', label: 'Zoom to Fit' },
  'mod+1': { action: 'zoom100', label: 'Zoom to 100%' },
  'mod+=': { action: 'zoomIn', label: 'Zoom In' },
  'mod+-': { action: 'zoomOut', label: 'Zoom Out' },
  
  // Tools
  'v': { action: 'selectTool', label: 'Select Tool' },
  'r': { action: 'rectangleTool', label: 'Rectangle Tool' },
  'o': { action: 'ellipseTool', label: 'Ellipse Tool' },
  't': { action: 'textTool', label: 'Text Tool' },
  'h': { action: 'handTool', label: 'Hand Tool' },
  
  // Panels
  'mod+\\': { action: 'toggleSidebar', label: 'Toggle Sidebar' },
  'mod+.': { action: 'toggleChat', label: 'Toggle AI Chat' }
} as const

// Export Formats
export const EXPORT_FORMATS = {
  json: { extension: '.json', mimeType: 'application/json', label: 'JSON' },
  yaml: { extension: '.yaml', mimeType: 'text/yaml', label: 'YAML' },
  zip: { extension: '.zip', mimeType: 'application/zip', label: 'ZIP Archive' }
} as const

// Project Templates
export const PROJECT_TEMPLATES = [
  {
    id: 'tpl-saas-landing',
    name: 'SaaS Landing Page',
    description: 'A professional conversion-optimized landing page with hero, features, and pricing sections.',
    category: 'Web',
    image: 'https://picsum.photos/seed/tpl1/800/450',
    tags: ['Next.js', 'Tailwind', 'Marketing'],
    complexity: 'Beginner'
  },
  {
    id: 'tpl-ai-chat',
    name: 'AI Chat Interface',
    description: 'Modern messaging UI with streaming response logic and markdown rendering.',
    category: 'AI',
    image: 'https://picsum.photos/seed/tpl2/800/450',
    tags: ['React', 'AI SDK', 'Zustand'],
    complexity: 'Advanced'
  },
  {
    id: 'tpl-dash-analytics',
    name: 'Analytics Dashboard',
    description: 'Data-heavy dashboard with charts, stats, and real-time filtering logic.',
    category: 'Dashboard',
    image: 'https://picsum.photos/seed/tpl3/800/450',
    tags: ['Recharts', 'Data-vis', 'Filters'],
    complexity: 'Intermediate'
  },
  {
    id: 'tpl-auth-flow',
    name: 'Auth Logic Template',
    description: 'Complete logic flow for sign-in, sign-up, and password recovery with AuthJS.',
    category: 'Logic',
    image: 'https://picsum.photos/seed/tpl4/800/450',
    tags: ['AuthJS', 'Logic Flow', 'Security'],
    complexity: 'Intermediate'
  },
  {
    id: 'tpl-ecommerce',
    name: 'Product Showcase',
    description: 'Grid layout for products with shopping cart logic and checkout state.',
    category: 'Web',
    image: 'https://picsum.photos/seed/tpl5/800/450',
    tags: ['E-commerce', 'State', 'Responsive'],
    complexity: 'Intermediate'
  },
  {
    id: 'tpl-portfolio',
    name: 'Creative Portfolio',
    description: 'Dark-themed portfolio for designers with smooth scroll and project overlays.',
    category: 'Web',
    image: 'https://picsum.photos/seed/tpl6/800/450',
    tags: ['Animations', 'Framer Motion', 'Personal'],
    complexity: 'Beginner'
  }
] as const
