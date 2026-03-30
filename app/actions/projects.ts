'use server';

import { db } from '@/lib/db';
import { projects, screens, elements, logic_flows, code_versions, activity_logs } from '@/lib/db/schema';
import { auth } from '@/auth';
import { eq, and } from 'drizzle-orm';
import { v4 as uuid } from 'crypto';

export async function createProject(name: string, description?: string) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: 'Unauthorized' };
    }

    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    const projectId = uuid();

    const result = await db
      .insert(projects)
      .values({
        id: projectId,
        user_id: session.user.id,
        name,
        description: description || null,
        slug,
        status: 'draft',
      })
      .returning();

    const project = result[0];

    // Log activity
    await db.insert(activity_logs).values({
      user_id: session.user.id,
      action: 'project.create',
      resource_type: 'project',
      resource_id: projectId,
      metadata: { name, timestamp: new Date().toISOString() },
    });

    return { success: true, project };
  } catch (error) {
    console.error('[Projects] Create error:', error);
    return { error: 'Failed to create project' };
  }
}

export async function updateProject(
  projectId: string,
  data: { name?: string; description?: string; status?: string }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: 'Unauthorized' };
    }

    // Verify ownership
    const project = await db
      .select()
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.user_id, session.user.id)))
      .limit(1);

    if (!project.length) {
      return { error: 'Project not found' };
    }

    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.status) updateData.status = data.status;
    updateData.updated_at = new Date();

    const result = await db
      .update(projects)
      .set(updateData)
      .where(eq(projects.id, projectId))
      .returning();

    // Log activity
    await db.insert(activity_logs).values({
      user_id: session.user.id,
      action: 'project.update',
      resource_type: 'project',
      resource_id: projectId,
      metadata: { ...data, timestamp: new Date().toISOString() },
    });

    return { success: true, project: result[0] };
  } catch (error) {
    console.error('[Projects] Update error:', error);
    return { error: 'Failed to update project' };
  }
}

export async function deleteProject(projectId: string) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: 'Unauthorized' };
    }

    // Verify ownership
    const project = await db
      .select()
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.user_id, session.user.id)))
      .limit(1);

    if (!project.length) {
      return { error: 'Project not found' };
    }

    await db.delete(projects).where(eq(projects.id, projectId));

    // Log activity
    await db.insert(activity_logs).values({
      user_id: session.user.id,
      action: 'project.delete',
      resource_type: 'project',
      resource_id: projectId,
      metadata: { name: project[0].name, timestamp: new Date().toISOString() },
    });

    return { success: true };
  } catch (error) {
    console.error('[Projects] Delete error:', error);
    return { error: 'Failed to delete project' };
  }
}

export async function getProjectById(projectId: string) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: 'Unauthorized' };
    }

    const project = await db
      .select()
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.user_id, session.user.id)))
      .limit(1);

    if (!project.length) {
      return { error: 'Project not found' };
    }

    return { success: true, project: project[0] };
  } catch (error) {
    console.error('[Projects] Get error:', error);
    return { error: 'Failed to fetch project' };
  }
}

export async function getUserProjects() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: 'Unauthorized' };
    }

    const userProjects = await db
      .select()
      .from(projects)
      .where(eq(projects.user_id, session.user.id));

    return { success: true, projects: userProjects };
  } catch (error) {
    console.error('[Projects] List error:', error);
    return { error: 'Failed to fetch projects' };
  }
}
