'use client'

import { useState } from 'react'
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  Zap, 
  Layout, 
  Bot, 
  Database, 
  Workflow,
  Plus,
  Info,
  Clock,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { PROJECT_TEMPLATES } from '@/lib/constants'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { createProject } from '@/app/actions/projects'

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [isUsing, setIsUsing] = useState<string | null>(null)
  const router = useRouter()

  const categories = ['All', 'Web', 'AI', 'Dashboard', 'Logic']

  const filteredTemplates = PROJECT_TEMPLATES.filter(tpl => {
    const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tpl.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'All' || tpl.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const handleUseTemplate = async (template: typeof PROJECT_TEMPLATES[number]) => {
    try {
      setIsUsing(template.id)
      const result = await createProject(`${template.name} (from Template)`, template.description)
      if (result.success && result.project) {
        toast.success(`Project created from ${template.name}`)
        router.push(`/dashboard/projects/${result.project.id}`)
      } else {
        toast.error('Failed to create project')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsUsing(null)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">AI Templates</h1>
          <p className="text-muted-foreground">Jumpstart your workflow with pre-built blueprints.</p>
        </div>
        
        <div className="bg-primary/10 rounded-2xl p-4 flex items-center gap-4 border border-primary/20">
           <div className="size-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
              <Sparkles className="size-5 fill-current" />
           </div>
           <div>
              <p className="text-xs font-black uppercase tracking-widest text-primary">Template Engine v2.0</p>
              <p className="text-[10px] font-bold text-muted-foreground">Updated 24h ago with 12 new flows</p>
           </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
         <div className="relative flex-1 w-full">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
           <Input 
              placeholder="Search blueprints, logic flows, or UI components..." 
              className="pl-9 h-11 rounded-xl border-border/60 bg-background shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
         </div>
         <div className="flex items-center gap-1 p-1 bg-muted/50 border rounded-xl w-full md:w-auto overflow-x-auto">
            {categories.map(cat => (
              <Button 
                key={cat}
                variant={activeCategory === cat ? 'secondary' : 'ghost'}
                size="sm"
                className={`rounded-lg h-9 px-4 font-bold text-xs transition-all ${activeCategory === cat ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map((tpl) => (
          <Card key={tpl.id} className="group border-none shadow-sm hover:shadow-2xl transition-all duration-500 bg-background overflow-hidden flex flex-col h-full">
            <div className="aspect-video relative overflow-hidden">
               <img 
                 src={tpl.image} 
                 alt={tpl.name}
                 className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="secondary" className="rounded-full font-bold shadow-lg" onClick={() => handleUseTemplate(tpl)}>
                     Preview Template
                  </Button>
               </div>
               <div className="absolute top-3 left-3">
                  <Badge className="bg-background/80 backdrop-blur-md text-foreground border-none font-bold text-[9px] uppercase tracking-widest px-2 py-1">
                     {tpl.category}
                  </Badge>
               </div>
            </div>
            
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex gap-1">
                    {tpl.tags.slice(0, 2).map(tag => (
                      <Badge key={tag} variant="outline" className="text-[8px] font-black uppercase tracking-tighter bg-muted/50 border-transparent">
                         {tag}
                      </Badge>
                    ))}
                 </div>
                 <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <Clock className="size-3" />
                    {tpl.complexity}
                 </div>
              </div>
              <CardTitle className="text-xl font-black group-hover:text-primary transition-colors">{tpl.name}</CardTitle>
              <CardDescription className="line-clamp-2 text-sm font-medium leading-relaxed mt-2 italic">
                "{tpl.description}"
              </CardDescription>
            </CardHeader>
            
            <CardContent className="flex-1" />
            
            <CardFooter className="pt-0 p-6">
              <Button 
                onClick={() => handleUseTemplate(tpl)} 
                disabled={isUsing === tpl.id}
                className="w-full rounded-xl font-bold h-11 shadow-lg shadow-primary/10 group-hover:shadow-primary/20 transition-all"
              >
                {isUsing === tpl.id ? (
                  <span className="flex items-center gap-2">
                    <Zap className="size-4 animate-pulse fill-current" />
                    Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Use Blueprint
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="py-24 text-center">
           <div className="size-20 rounded-3xl bg-muted mx-auto flex items-center justify-center mb-6">
              <Search className="size-10 text-muted-foreground opacity-20" />
           </div>
           <h3 className="text-xl font-bold">No blueprints found</h3>
           <p className="text-muted-foreground mt-2">Try adjusting your search or category filters.</p>
           <Button variant="outline" className="mt-6 rounded-full" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>
              Reset Filters
           </Button>
        </div>
      )}

      {/* Community Contribution Banner */}
      <div className="mt-16 p-8 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 p-12 opacity-10">
            <Bot className="size-48" />
         </div>
         <div className="relative z-10 max-w-2xl">
            <Badge className="bg-blue-500 text-white border-none font-black uppercase text-[10px] mb-4">CONTRIBUTE</Badge>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-4">Share your blueprints <br /> with the community</h2>
            <p className="text-slate-400 font-medium leading-relaxed mb-8">
               Created something amazing? Contribute your design systems and logic flows to our 
               community library and help 2,000+ other builders ship faster.
            </p>
            <div className="flex gap-4">
               <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-bold px-8">Submit Template</Button>
               <Button variant="ghost" className="text-white hover:bg-white/10 rounded-xl font-bold">Learn More <ExternalLink className="ml-2 size-4" /></Button>
            </div>
         </div>
      </div>
    </div>
  )
}
