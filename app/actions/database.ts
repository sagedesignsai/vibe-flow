'use server'

import { db } from '@/lib/db/client'
import { projects, screens, elements, logic_flows, logic_nodes, logic_edges, activity_logs } from '@/lib/db/schema'
import { eq, and, desc } from 'drizzle-orm'
import { auth } from '@/auth'

// Projects
export async function getProjects(userId: string) {
  try {
    return await db
      .select()
      .from(projects)
      .where(eq(projects.user_id, userId))
      .orderBy(desc(projects.updated_at))
  } catch (error) {
    console.error('Get projects error:', error)
    throw new Error('Failed to fetch projects')
  }
}

export async function getProject(projectId: string) {
  try {
    const result = await db
      .select()
      .from(projects)
      .where(eq(projects.id, projectId))
      .limit(1)
    return result[0]
  } catch (error) {
    console.error('Get project error:', error)
    throw new Error('Failed to fetch project')
  }
}

export async function createProject(
  name: string,
  description?: string
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    const result = await db
      .insert(projects)
      .values({
        user_id: session.user.id,
        name,
        description,
        status: 'draft',
      })
      .returning()

    await logActivity(session.user.id, 'project.create', 'project', result[0].id)
    return result[0]
  } catch (error) {
    console.error('Create project error:', error)
    throw new Error('Failed to create project')
  }
}

export async function updateProject(
  projectId: string,
  data: { name?: string; description?: string; status?: string; thumbnail?: string }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    const result = await db
      .update(projects)
      .set({ ...data, updated_at: new Date() })
      .where(and(eq(projects.id, projectId), eq(projects.user_id, session.user.id)))
      .returning()

    await logActivity(session.user.id, 'project.update', 'project', projectId)
    return result[0]
  } catch (error) {
    console.error('Update project error:', error)
    throw new Error('Failed to update project')
  }
}

export async function deleteProject(projectId: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    await db
      .delete(projects)
      .where(and(eq(projects.id, projectId), eq(projects.user_id, session.user.id)))

    await logActivity(session.user.id, 'project.delete', 'project', projectId)
  } catch (error) {
    console.error('Delete project error:', error)
    throw new Error('Failed to delete project')
  }
}

// Screens
export async function getScreens(projectId: string) {
  try {
    return await db
      .select()
      .from(screens)
      .where(eq(screens.project_id, projectId))
      .orderBy(desc(screens.created_at))
  } catch (error) {
    console.error('Get screens error:', error)
    throw new Error('Failed to fetch screens')
  }
}

export async function getScreen(screenId: string) {
  try {
    const result = await db
      .select()
      .from(screens)
      .where(eq(screens.id, screenId))
      .limit(1)
    return result[0]
  } catch (error) {
    console.error('Get screen error:', error)
    throw new Error('Failed to fetch screen')
  }
}

export async function createScreen(
  projectId: string,
  name: string,
  type: 'component' | 'page' | 'modal' = 'component'
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    const result = await db
      .insert(screens)
      .values({
        project_id: projectId,
        name,
        type,
      })
      .returning()

    await logActivity(session.user.id, 'screen.create', 'screen', result[0].id)
    return result[0]
  } catch (error) {
    console.error('Create screen error:', error)
    throw new Error('Failed to create screen')
  }
}

export async function updateScreen(
  screenId: string,
  data: {
    name?: string
    width?: number
    height?: number
    grid_size?: number
  }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    const result = await db
      .update(screens)
      .set({ ...data, updated_at: new Date() })
      .where(eq(screens.id, screenId))
      .returning()

    await logActivity(session.user.id, 'screen.update', 'screen', screenId)
    return result[0]
  } catch (error) {
    console.error('Update screen error:', error)
    throw new Error('Failed to update screen')
  }
}

export async function deleteScreen(screenId: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    await db.delete(screens).where(eq(screens.id, screenId))

    await logActivity(session.user.id, 'screen.delete', 'screen', screenId)
  } catch (error) {
    console.error('Delete screen error:', error)
    throw new Error('Failed to delete screen')
  }
}

// Elements
export async function getElements(screenId: string) {
  try {
    return await db
      .select()
      .from(elements)
      .where(eq(elements.screen_id, screenId))
      .orderBy(elements.z_index)
  } catch (error) {
    console.error('Get elements error:', error)
    throw new Error('Failed to fetch elements')
  }
}

export async function createElement(
  screenId: string,
  type: string,
  props: any
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    const result = await db
      .insert(elements)
      .values({
        screen_id: screenId,
        type,
        props,
        position: { x: 0, y: 0 },
        size: { width: 100, height: 100 },
      })
      .returning()

    return result[0]
  } catch (error) {
    console.error('Create element error:', error)
    throw new Error('Failed to create element')
  }
}

export async function updateElement(
  elementId: string,
  data: any
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    const result = await db
      .update(elements)
      .set({ ...data, updated_at: new Date() })
      .where(eq(elements.id, elementId))
      .returning()

    return result[0]
  } catch (error) {
    console.error('Update element error:', error)
    throw new Error('Failed to update element')
  }
}

export async function deleteElement(elementId: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    await db.delete(elements).where(eq(elements.id, elementId))
  } catch (error) {
    console.error('Delete element error:', error)
    throw new Error('Failed to delete element')
  }
}

// Activity Logging
async function logActivity(
  userId: string,
  action: string,
  resourceType: string,
  resourceId: string
) {
  try {
    await db.insert(activity_logs).values({
      user_id: userId,
      action: action as any,
      resource_type: resourceType,
      resource_id: resourceId,
    })
  } catch (error) {
    console.error('Log activity error:', error)
  }
}
