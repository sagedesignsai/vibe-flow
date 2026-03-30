'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Trash2, 
  ExternalLink, 
  Clock, 
  Zap, 
  Code, 
  FolderKanban,
  LayoutDashboard,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Empty, 
  EmptyContent, 
  EmptyDescription, 
  EmptyHeader, 
  EmptyMedia, 
  EmptyTitle 
} from '@/components/ui/empty';
import { Skeleton } from '@/components/ui/skeleton';
import { getUserProjects, createProject, deleteProject } from '@/app/actions/projects';
import { toast } from 'sonner';

interface Project {
  id: string;
  name: string;
  description: string | null;
  status: string;
  created_at: Date;
  updated_at: Date;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/signin');
      return;
    }

    if (status === 'authenticated') {
      loadProjects();
    }
  }, [status, router]);

  async function loadProjects() {
    try {
      setIsLoading(true);
      const result = await getUserProjects();
      if (result.success) {
        setProjects(result.projects || []);
      } else {
        toast.error(result.error || 'Failed to load projects');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCreateProject() {
    if (!newProjectName.trim()) return;

    try {
      setIsCreating(true);
      const result = await createProject(newProjectName, newProjectDesc);
      if (result.success && result.project) {
        setProjects([result.project, ...projects]);
        setIsDialogOpen(false);
        setNewProjectName('');
        setNewProjectDesc('');
        toast.success('Project created successfully');
      } else {
        toast.error(result.error || 'Failed to create project');
      }
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDeleteProject(projectId: string, projectName: string) {
    try {
      const result = await deleteProject(projectId);
      if (result.success) {
        setProjects(projects.filter((p) => p.id !== projectId));
        toast.success(`Project "${projectName}" deleted`);
      } else {
        toast.error(result.error || 'Failed to delete project');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    }
  }

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (status === 'loading' || (status === 'authenticated' && isLoading)) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-32 rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
        </div>
        
        <div className="space-y-4">
          <Skeleton className="h-10 w-full rounded-xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-48 rounded-2xl" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight">Overview</h1>
          <p className="text-muted-foreground">Manage your visual designs and code generation projects.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full shadow-lg shadow-primary/20 h-11 px-6 font-bold">
              <Plus className="mr-2 size-4" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Create Project</DialogTitle>
              <DialogDescription>
                Set up a new workspace for your design and logic flows.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label className="text-sm font-bold">Project Name</label>
                <Input 
                  placeholder="E.g. My Awesome App" 
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  disabled={isCreating}
                  className="rounded-xl h-11"
                  autoFocus
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-bold">Description (Optional)</label>
                <Input 
                  placeholder="What are you building?" 
                  value={newProjectDesc}
                  onChange={(e) => setNewProjectDesc(e.target.value)}
                  disabled={isCreating}
                  className="rounded-xl h-11"
                />
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)} 
                className="rounded-xl h-11"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateProject} 
                disabled={isCreating || !newProjectName.trim()}
                className="rounded-xl h-11 px-8 font-bold"
              >
                {isCreating ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Zap className="mr-2 size-4 fill-current" />}
                Create Project
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Projects", value: projects.length, icon: FolderKanban, color: "text-blue-500", bg: "bg-blue-500/10" },
          { title: "Active Screens", value: "0", icon: LayoutDashboard, color: "text-purple-500", bg: "bg-purple-500/10" },
          { title: "AI Generations", value: "0", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
          { title: "Code Exports", value: "0", icon: Code, color: "text-green-500", bg: "bg-green-500/10" }
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm overflow-hidden bg-background group hover:ring-2 hover:ring-primary/20 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{stat.title}</p>
                  <h3 className="text-3xl font-extrabold tracking-tight">{stat.value}</h3>
                </div>
                <div className={`size-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                   <stat.icon className="size-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-[10px] font-bold text-green-500">
                 <CheckCircle2 className="size-3" />
                 <span>UP TO DATE</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Projects List/Grid */}
      <div className="space-y-6">
        <div className="flex items-center gap-4 bg-background/50 backdrop-blur-sm p-2 rounded-2xl border">
           <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
             <Input 
                placeholder="Search projects..." 
                className="pl-9 h-10 border-none bg-transparent shadow-none focus-visible:ring-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
             />
           </div>
           <div className="hidden sm:flex items-center gap-1">
             <Button variant="ghost" size="sm" className="rounded-lg font-bold">All</Button>
             <Button variant="ghost" size="sm" className="rounded-lg text-muted-foreground">Recent</Button>
             <Button variant="ghost" size="sm" className="rounded-lg text-muted-foreground">Drafts</Button>
           </div>
        </div>

        {filteredProjects.length === 0 ? (
          <Empty className="py-20 border-2 border-dashed rounded-3xl bg-muted/20">
            <EmptyMedia variant="icon">
              <FolderKanban className="size-10 text-muted-foreground" />
            </EmptyMedia>
            <EmptyHeader>
              <EmptyTitle className="text-2xl">No projects found</EmptyTitle>
              <EmptyDescription>
                {searchQuery ? `No results for "${searchQuery}"` : "Get started by creating your first project."}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
               {!searchQuery && (
                 <Button onClick={() => setIsDialogOpen(true)} className="rounded-full px-8">
                   Create My First Project
                 </Button>
               )}
            </EmptyContent>
          </Empty>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="group border-none shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-background overflow-hidden"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform">
                       <Zap className="size-5 fill-current" />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground">
                          <MoreVertical className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-xl">
                        <DropdownMenuItem asChild>
                           <Link href={`/dashboard/projects/${project.id}`} className="flex items-center">
                              <ExternalLink className="mr-2 size-4" />
                              View Project
                           </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                           <Zap className="mr-2 size-4" />
                           Quick Preview
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => handleDeleteProject(project.id, project.name)}
                          className="text-destructive focus:bg-destructive/10"
                        >
                          <Trash2 className="mr-2 size-4" />
                          Delete Project
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{project.name}</CardTitle>
                  <CardDescription className="line-clamp-2 min-h-10">
                    {project.description || "No description provided for this project."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-6">
                     <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                        <Clock className="size-3" />
                        <span>Updated {new Date(project.updated_at).toLocaleDateString()}</span>
                     </div>
                     <Badge variant="outline" className="rounded-full bg-muted/50 border-transparent text-[10px] uppercase font-bold tracking-widest">
                        {project.status}
                     </Badge>
                  </div>
                  <Link href={`/dashboard/projects/${project.id}`}>
                    <Button className="w-full rounded-xl font-bold h-11 group-hover:shadow-md transition-all">
                      Open Editor
                      <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
