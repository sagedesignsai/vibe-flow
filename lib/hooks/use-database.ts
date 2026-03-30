'use client'

import useSWR from 'swr'
import { useCallback } from 'react'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useDatabase() {
  // Projects
  const { data: projects, mutate: mutateProjects, isLoading: isLoadingProjects } = useSWR(
    '/api/projects',
    fetcher,
    { revalidateOnFocus: false }
  )

  const createProject = useCallback(
    async (name: string, description?: string) => {
      try {
        const response = await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, description }),
        })

        if (!response.ok) throw new Error('Failed to create project')

        const newProject = await response.json()
        await mutateProjects()
        return newProject
      } catch (error) {
        console.error('Create project error:', error)
        throw error
      }
    },
    [mutateProjects]
  )

  const updateProject = useCallback(
    async (projectId: string, data: any) => {
      try {
        const response = await fetch(`/api/projects/${projectId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })

        if (!response.ok) throw new Error('Failed to update project')

        await mutateProjects()
        return await response.json()
      } catch (error) {
        console.error('Update project error:', error)
        throw error
      }
    },
    [mutateProjects]
  )

  const deleteProject = useCallback(
    async (projectId: string) => {
      try {
        const response = await fetch(`/api/projects/${projectId}`, {
          method: 'DELETE',
        })

        if (!response.ok) throw new Error('Failed to delete project')

        await mutateProjects()
      } catch (error) {
        console.error('Delete project error:', error)
        throw error
      }
    },
    [mutateProjects]
  )

  return {
    projects: projects || [],
    isLoadingProjects,
    createProject,
    updateProject,
    deleteProject,
  }
}
