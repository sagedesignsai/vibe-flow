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
  Filter,
  ArrowRight,
  List,
  LayoutGrid,
  Edit3,
  Copy,
  Archive,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getUserProjects, createProject, deleteProject } from '@/app/actions/projects';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

interface Project {
  id: string;
  name: string;
  description: string | null;
  status: string;
  created_at: Date;
  updated_at: Date;
}

export default function ProjectsPage() {
  const { data: session, status } = useSession();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') {
      loadProjects();
    }
  }, [status]);

  async function loadProjects() {
    try {
      setIsLoading(true);
      const result = await getUserProjects();
      if (result.success) {
        setProjects(result.projects || []);
      }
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
        toast.success('Project created');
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
        toast.success(`Project deleted`);
      }
    } catch (error) {
      toast.error('Failed to delete');
    }
  }

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
           <Skeleton className="h-10 w-48" />
           <Skeleton className="h-10 w-32 rounded-full" />
        </div>
        <Skeleton className="h-12 w-full rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[1, 2, 3].map(i => <Skeleton key={i} className="h-64 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My Projects</h1>
          <p className="text-muted-foreground">You have {projects.length} active projects in your workspace.</p>
        </div>
        
        <div className="flex items-center gap-2">
           <div className="bg-muted/50 p-1 rounded-xl border flex items-center gap-1">
              <Button 
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
                size="icon" 
                className="size-8 rounded-lg"
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid className="size-4" />
              </Button>
              <Button 
                variant={viewMode === 'table' ? 'secondary' : 'ghost'} 
                size="icon" 
                className="size-8 rounded-lg"
                onClick={() => setViewMode('table')}
              >
                <List className="size-4" />
              </Button>
           </div>
           <Button onClick={() => setIsDialogOpen(true)} className="rounded-full px-6 font-bold shadow-lg shadow-primary/20">
             <Plus className="mr-2 size-4" />
             New Project
           </Button>
        </div>
      </div>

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
         <Button variant="outline" size="sm" className="rounded-xl h-10 px-4 font-bold border-muted">
            <Filter className="mr-2 size-4" />
            Filter
         </Button>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="group border-none shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-background overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-2">
                     <Zap className="size-5 fill-current" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <MoreVertical className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xl">
                      <DropdownMenuItem asChild>
                         <Link href={`/dashboard/projects/${project.id}`} className="flex items-center">
                            <ExternalLink className="mr-2 size-4" />
                            Open Editor
                         </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem><Copy className="mr-2 size-4" /> Duplicate</DropdownMenuItem>
                      <DropdownMenuItem><Archive className="mr-2 size-4" /> Archive</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => handleDeleteProject(project.id, project.name)}
                        className="text-destructive focus:bg-destructive/10"
                      >
                        <Trash2 className="mr-2 size-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{project.name}</CardTitle>
                <CardDescription className="line-clamp-2 min-h-10">
                  {project.description || "No description provided."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-6">
                   <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      <Clock className="size-3" />
                      <span>{new Date(project.updated_at).toLocaleDateString()}</span>
                   </div>
                   <Badge variant="outline" className="rounded-full bg-muted/50 border-transparent text-[10px] uppercase font-bold tracking-widest">
                      {project.status}
                   </Badge>
                </div>
                <Link href={`/dashboard/projects/${project.id}`}>
                  <Button className="w-full rounded-xl font-bold h-11">
                    Manage Project
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="bg-background rounded-2xl border shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="w-[400px] font-bold uppercase text-[10px] tracking-widest px-6">Project Name</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest">Last Updated</TableHead>
                <TableHead className="text-right px-6 font-bold uppercase text-[10px] tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow key={project.id} className="group cursor-pointer hover:bg-muted/20 transition-colors">
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <Zap className="size-4 fill-current" />
                       </div>
                       <div>
                          <p className="font-bold text-sm leading-none mb-1">{project.name}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">{project.description || 'No description'}</p>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-full bg-muted/50 border-transparent text-[9px] uppercase font-black tracking-widest px-2">
                       {project.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium text-muted-foreground">
                    {new Date(project.updated_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right px-6">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <Button variant="ghost" size="icon" className="size-8 rounded-lg" asChild>
                          <Link href={`/dashboard/projects/${project.id}`}>
                             <Edit3 className="size-4" />
                          </Link>
                       </Button>
                       <Button 
                          variant="ghost" 
                          size="icon" 
                          className="size-8 rounded-lg text-destructive hover:bg-destructive/10"
                          onClick={() => handleDeleteProject(project.id, project.name)}
                       >
                          <Trash2 className="size-4" />
                       </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Create Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">New Project</DialogTitle>
            <DialogDescription>Setup a fresh workspace for your ideas.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-bold">Name</label>
              <Input 
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Awesome App"
                className="rounded-xl h-11"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-bold">Description</label>
              <Input 
                value={newProjectDesc}
                onChange={(e) => setNewProjectDesc(e.target.value)}
                placeholder="Briefly describe your project"
                className="rounded-xl h-11"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsDialogOpen(false)} className="rounded-xl h-11">Cancel</Button>
            <Button onClick={handleCreateProject} disabled={isCreating || !newProjectName.trim()} className="rounded-xl h-11 px-8 font-bold">
               {isCreating ? <Loader2 className="size-4 animate-spin" /> : <Zap className="size-4 fill-current mr-2" />}
               Create Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
