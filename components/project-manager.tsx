import { useState } from 'react'
import { useProjects } from '@/lib/hooks/use-projects'
import { Project } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Trash2, Download } from 'lucide-react'

export function ProjectManager() {
  const { projects, isLoading, createProject, deleteProject } = useProjects()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleCreateProject = async () => {
    try {
      const newProject = await createProject({
        name: `Project ${Date.now()}`,
        description: 'New VibeFlow Project',
        screens: [],
        logicFlows: [],
        variables: {},
        theme: {},
      })
      setSelectedProject(newProject)
    } catch (error) {
      console.error('[v0] Create project failed:', error)
    }
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await deleteProject(id)
      if (selectedProject?.id === id) {
        setSelectedProject(null)
      }
    } catch (error) {
      console.error('[v0] Delete project failed:', error)
    }
  }

  if (isLoading) {
    return <div className="p-8 text-center">Loading projects...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Projects</h2>
          <p className="text-sm text-muted-foreground">
            Manage your VibeFlow projects
          </p>
        </div>
        <Button onClick={handleCreateProject} className="gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="pt-8 text-center">
            <p className="text-muted-foreground">No projects yet</p>
            <Button onClick={handleCreateProject} className="mt-4">
              Create First Project
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.id}
              className={`cursor-pointer transition-all ${
                selectedProject?.id === project.id
                  ? 'ring-2 ring-primary'
                  : 'hover:shadow-lg'
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <CardHeader>
                <CardTitle className="line-clamp-1">{project.name}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>
                    Screens: {project.screens?.length || 0}
                  </div>
                  <div>
                    Flows: {project.logicFlows?.length || 0}
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteProject(project.id)
                      }}
                      className="flex-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
