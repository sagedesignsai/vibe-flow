import fs from 'fs'
import path from 'path'

const requiredFiles = {
  'Core Infrastructure': [
    'lib/types/project.ts',
    'lib/types/ai.ts',
    'lib/types/index.ts',
    'lib/constants.ts',
    'lib/stores/project-store.ts',
    'lib/stores/canvas-store.ts',
    'lib/stores/ai-store.ts',
    'lib/stores/index.ts',
  ],
  'Design Canvas': [
    'components/design-canvas/svg-renderer.tsx',
    'components/design-canvas/canvas-grid.tsx',
    'components/design-canvas/design-canvas.tsx',
    'components/design-canvas/toolbar.tsx',
    'components/design-canvas/layers-panel.tsx',
    'components/design-canvas/properties-panel.tsx',
    'components/design-canvas/index.ts',
  ],
  'Logic Canvas': [
    'components/logic-canvas/custom-nodes.tsx',
    'components/logic-canvas/custom-edges.tsx',
    'components/logic-canvas/logic-canvas.tsx',
    'components/logic-canvas/node-palette.tsx',
    'components/logic-canvas/node-config-panel.tsx',
    'components/logic-canvas/index.ts',
  ],
  'AI System': [
    'app/actions/ai-agents.ts',
    'app/api/design/route.ts',
    'app/api/logic/route.ts',
    'app/api/generate-code/route.ts',
  ],
  'Project Management': [
    'app/api/projects/route.ts',
    'app/api/export/route.ts',
    'lib/hooks/use-projects.ts',
    'lib/hooks/use-ai.ts',
    'lib/hooks/index.ts',
    'components/project-manager.tsx',
    'components/code-generator.tsx',
  ],
  'App Shell': [
    'components/workspace.tsx',
    'app/page.tsx',
    'app/projects/[id]/page.tsx',
  ],
  'Utilities': [
    'lib/utils/svg.ts',
    'lib/utils/logic.ts',
    'lib/utils/code-gen.ts',
    'lib/utils/index.ts',
  ],
  'Documentation': [
    'VIBEFLOW_ARCHITECTURE.md',
  ],
}

function verifyFiles() {
  const results: Record<string, { present: string[]; missing: string[] }> = {}

  for (const [category, files] of Object.entries(requiredFiles)) {
    results[category] = { present: [], missing: [] }

    for (const file of files) {
      const fullPath = path.join(process.cwd(), file)
      if (fs.existsSync(fullPath)) {
        results[category].present.push(file)
      } else {
        results[category].missing.push(file)
      }
    }
  }

  console.log('\n📋 VibeFlow Setup Verification\n')
  console.log('=' .repeat(60))

  let allPresent = true
  for (const [category, { present, missing }] of Object.entries(results)) {
    const status = missing.length === 0 ? '✅' : '⚠️'
    console.log(`\n${status} ${category} (${present.length}/${present.length + missing.length})`)

    if (missing.length > 0) {
      allPresent = false
      missing.forEach((file) => {
        console.log(`   ❌ ${file}`)
      })
    }
  }

  console.log('\n' + '='.repeat(60))

  if (allPresent) {
    console.log('\n✅ All files present! VibeFlow is ready to run.\n')
    return 0
  } else {
    console.log('\n⚠️  Some files are missing. Please run setup again.\n')
    return 1
  }
}

process.exit(verifyFiles())
