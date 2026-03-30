import { NextRequest, NextResponse } from 'next/server'
import { Screen, UIElement } from '@/lib/types'
import yaml from 'js-yaml'

export async function POST(request: NextRequest) {
  try {
    const { projectId, format = 'json' } = await request.json()

    if (!projectId) {
      return NextResponse.json(
        { error: 'Project ID required' },
        { status: 400 }
      )
    }

    // Mock project export (in production, fetch from database)
    const projectData = {
      id: projectId,
      name: 'Exported Project',
      version: '1.0.0',
      screens: [],
      logicFlows: [],
      variables: {},
      theme: {},
    }

    if (format === 'yaml') {
      const yamlContent = yaml.dump(projectData, { indent: 2 })
      return new NextResponse(yamlContent, {
        status: 200,
        headers: {
          'Content-Type': 'application/x-yaml',
          'Content-Disposition': `attachment; filename="project-${projectId}.yaml"`,
        },
      })
    }

    // Default JSON format
    return NextResponse.json(projectData, {
      status: 200,
      headers: {
        'Content-Disposition': `attachment; filename="project-${projectId}.json"`,
      },
    })
  } catch (error) {
    console.error('[v0] Export error:', error)
    return NextResponse.json(
      { error: 'Failed to export project' },
      { status: 500 }
    )
  }
}
