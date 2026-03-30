'use client'

import { Workspace } from '@/components/workspace'
import { ProtectedRoute } from '@/components/protected-route'

interface ProjectPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params

  return (
    <ProtectedRoute>
      <Workspace projectId={id} />
    </ProtectedRoute>
  )
}
