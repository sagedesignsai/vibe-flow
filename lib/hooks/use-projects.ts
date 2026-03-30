import { useCallback, useState } from 'react'
import useSWR from 'swr'
import { Project } from '@/lib/types'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useProjects() {
  const { data, error, isLoading, mutate } = useSWR('/api/projects', fetcher)

  const createProject = useCallback(
    async (project: Omit<Project, 'id'>) => {
      const id = `project-${Date.now()}`
      const newProject: Project = {
        ...project,
        id,
        metadata: {
          ...project.metadata,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          version: '1.0.0'
        },
      }

      try {
        const response = await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProject),
        })

        if (!response.ok) throw new Error('Failed to create project')

        await mutate()
        return newProject
      } catch (error) {
        console.error('[v0] Create project error:', error)
        throw error
      }
    },
    [mutate]
  )

  const updateProject = useCallback(
    async (project: Project) => {
      try {
        const response = await fetch('/api/projects', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(project),
        })

        if (!response.ok) throw new Error('Failed to update project')

        await mutate()
        return project
      } catch (error) {
        console.error('[v0] Update project error:', error)
        throw error
      }
    },
    [mutate]
  )

  const deleteProject = useCallback(
    async (projectId: string) => {
      try {
        const response = await fetch(`/api/projects?id=${projectId}`, {
          method: 'DELETE',
        })

        if (!response.ok) throw new Error('Failed to delete project')

        await mutate()
      } catch (error) {
        console.error('[v0] Delete project error:', error)
        throw error
      }
    },
    [mutate]
  )

  return {
    projects: (data || []) as Project[],
    isLoading,
    error,
    createProject,
    updateProject,
    deleteProject,
  }
}

export function useProject(projectId: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `/api/projects?id=${projectId}` : null,
    fetcher
  )
  const { updateProject } = useProjects()

  return {
    project: data as Project | undefined,
    isLoading,
    error,
    updateProject,
    refetch: mutate,
  }
}

export function useExportProject() {
  const [isExporting, setIsExporting] = useState(false)

  const exportProject = useCallback(
    async (projectId: string, format: 'json' | 'yaml' = 'json') => {
      setIsExporting(true)
      try {
        const response = await fetch('/api/export', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId, format }),
        })

        if (!response.ok) throw new Error('Failed to export project')

        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `project-${projectId}.${format === 'yaml' ? 'yaml' : 'json'}`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      } catch (error) {
        console.error('[v0] Export error:', error)
        throw error
      } finally {
        setIsExporting(false)
      }
    },
    []
  )

  return { exportProject, isExporting }
}
