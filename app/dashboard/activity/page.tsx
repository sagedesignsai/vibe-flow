'use client'

import { useState, useEffect } from 'react'
import { 
  History, 
  Search, 
  Filter, 
  Zap, 
  Plus, 
  Settings, 
  Trash2, 
  FileCode, 
  UserPlus, 
  CheckCircle2,
  Clock,
  Layout,
  Workflow
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'

const MOCK_ACTIVITY = [
  {
    id: '1',
    user: { name: 'Alex Rivera', email: 'alex@example.com' },
    action: 'project.create',
    resource: 'Digital Workspace v2',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
    icon: Plus,
    color: 'text-green-500',
    bg: 'bg-green-500/10'
  },
  {
    id: '2',
    user: { name: 'Alex Rivera', email: 'alex@example.com' },
    action: 'element.update',
    resource: 'Main Button',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    icon: Zap,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  {
    id: '3',
    user: { name: 'Alex Rivera', email: 'alex@example.com' },
    action: 'screen.create',
    resource: 'Settings Modal',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
    icon: Layout,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10'
  },
  {
    id: '4',
    user: { name: 'System AI', email: 'ai@vibeflow.dev' },
    action: 'code.generate',
    resource: 'Login Flow Logic',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    icon: FileCode,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10'
  }
]

export default function ActivityPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const getActionLabel = (action: string) => {
    const parts = action.split('.')
    return parts.length > 1 ? `${parts[0]} ${parts[1]}` : action
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Activity Log</h1>
          <p className="text-muted-foreground">Track every change across your VibeFlow projects.</p>
        </div>
        
        <div className="flex items-center gap-2">
           <Button variant="outline" className="rounded-xl font-bold h-10 border-muted">
              Export Log
           </Button>
           <Button className="rounded-xl font-bold h-10 shadow-lg shadow-primary/20">
              Refresh
           </Button>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-background/50 backdrop-blur-sm p-2 rounded-2xl border">
         <div className="relative flex-1">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
           <Input 
              placeholder="Search by project, user, or action..." 
              className="pl-9 h-10 border-none bg-transparent shadow-none focus-visible:ring-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
         </div>
         <Button variant="ghost" size="sm" className="rounded-lg font-bold h-10 px-4">
            <Filter className="mr-2 size-4" />
            Advanced Filter
         </Button>
      </div>

      <div className="space-y-4">
        {MOCK_ACTIVITY.map((item, i) => (
          <Card key={item.id} className="border-none shadow-sm group hover:ring-2 hover:ring-primary/10 transition-all bg-background overflow-hidden">
            <CardContent className="p-0">
               <div className="flex items-center gap-4 p-4">
                  <div className={`size-12 rounded-2xl flex items-center justify-center shrink-0 ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
                     <item.icon className="size-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                     <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                           <span className="font-bold text-sm truncate">{item.user.name}</span>
                           <Badge variant="outline" className="h-4 px-1.5 text-[8px] font-black uppercase tracking-widest bg-muted/50 border-transparent">
                              {getActionLabel(item.action)}
                           </Badge>
                        </div>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                           {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                     </div>
                     <p className="text-sm font-medium text-muted-foreground truncate">
                        Modified <span className="text-foreground font-bold italic">"{item.resource}"</span> in project workspace.
                     </p>
                  </div>

                  <div className="hidden md:flex items-center gap-2 ml-4">
                     <Avatar className="size-8 border-2 border-background shadow-sm">
                        <AvatarImage src={`https://avatar.vercel.sh/${item.user.email}`} />
                        <AvatarFallback className="text-[10px] font-bold">{item.user.name[0]}</AvatarFallback>
                     </Avatar>
                     <Button variant="ghost" size="icon" className="rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <Clock className="size-4" />
                     </Button>
                  </div>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center p-12 border-2 border-dashed rounded-[3rem] bg-muted/20">
         <div className="size-16 rounded-[2rem] bg-background mx-auto flex items-center justify-center shadow-xl mb-6">
            <CheckCircle2 className="size-8 text-green-500" />
         </div>
         <h3 className="text-xl font-bold uppercase tracking-tight">End of current log</h3>
         <p className="text-muted-foreground mt-2 max-w-sm mx-auto font-medium">
            You've reached the end of your recent activity. Older logs are archived automatically every 30 days.
         </p>
         <Button variant="link" className="mt-4 font-black uppercase text-[10px] tracking-[0.2em] text-primary">
            View Archived Logs
         </Button>
      </div>
    </div>
  )
}
