'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Book, 
  Search, 
  ChevronRight, 
  Layout, 
  Workflow, 
  Code, 
  Cpu, 
  Zap, 
  Palette,
  Layers,
  Sparkles,
  Terminal,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const DOCS_NAVIGATION = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Introduction', href: '/docs', icon: Book },
      { title: 'Quick Start', href: '/docs/quick-start', icon: Zap },
      { title: 'Installation', href: '/docs/installation', icon: Terminal },
    ],
  },
  {
    title: 'Visual Canvas',
    items: [
      { title: 'Overview', href: '/docs/canvas-overview', icon: Layout },
      { title: 'Elements & Tools', href: '/docs/elements', icon: Palette },
      { title: 'Artboards & Screens', href: '/docs/artboards', icon: Layers },
    ],
  },
  {
    title: 'Logic Orchestration',
    items: [
      { title: 'Flow Basics', href: '/docs/logic-basics', icon: Workflow },
      { title: 'Node Reference', href: '/docs/nodes', icon: Cpu },
      { title: 'Triggers & Events', href: '/docs/triggers', icon: Sparkles },
    ],
  },
  {
    title: 'Code Generation',
    items: [
      { title: 'AI Synthesis', href: '/docs/ai-codegen', icon: Code },
      { title: 'Export Options', href: '/docs/export', icon: Code },
      { title: 'Best Practices', href: '/docs/best-practices', icon: Book },
    ],
  },
]

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="container mx-auto px-4 md:px-6 py-10 flex flex-col md:flex-row gap-12 max-w-7xl animate-in fade-in duration-500">
      {/* Left Sidebar: Navigation */}
      <aside className="md:w-64 shrink-0 space-y-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            placeholder="Search documentation..." 
            className="pl-9 h-10 rounded-xl bg-muted/30 border-transparent focus:bg-background transition-all shadow-sm"
          />
        </div>

        <nav className="space-y-8">
          {DOCS_NAVIGATION.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-2">
                {section.title}
              </h4>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.href}>
                      <Link 
                        href={item.href}
                        className={cn(
                          "group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-bold transition-all",
                          isActive 
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        )}
                      >
                        <item.icon className={cn("size-4", isActive ? "text-primary-foreground" : "text-muted-foreground/60 group-hover:text-primary")} />
                        {item.title}
                        {isActive && <div className="ml-auto size-1.5 rounded-full bg-white animate-pulse" />}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-6 rounded-3xl bg-slate-950 text-white relative overflow-hidden shadow-xl ring-1 ring-white/5">
           <div className="absolute top-0 right-0 p-4 opacity-10">
              <Sparkles className="size-16" />
           </div>
           <Badge className="bg-blue-500 text-white border-none font-black text-[8px] uppercase mb-3">Community</Badge>
           <p className="text-xs font-bold leading-relaxed mb-4">Need help? Join 2,000+ builders on Discord.</p>
           <Button size="sm" className="w-full bg-white text-slate-900 hover:bg-slate-100 rounded-lg font-black text-[10px] uppercase tracking-wider">
              Join Discord
           </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-20">
        <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-pre:bg-slate-900 prose-pre:rounded-2xl prose-pre:border prose-pre:border-white/5 shadow-none">
          {children}
        </div>
        
        {/* Quick Footer Navigation */}
        <div className="mt-16 pt-8 border-t border-border/40 flex items-center justify-between">
           <Link href="/docs" className="flex flex-col items-start gap-1 group">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">Previous</span>
              <span className="text-sm font-bold">Introduction</span>
           </Link>
           <Link href="/docs/quick-start" className="flex flex-col items-end gap-1 group">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">Next</span>
              <span className="text-sm font-bold flex items-center gap-2">Quick Start <ChevronRight className="size-4" /></span>
           </Link>
        </div>
      </main>

      {/* Right Sidebar: Table of Contents */}
      <aside className="hidden lg:block w-48 shrink-0">
        <div className="sticky top-24 space-y-6">
           <div className="space-y-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-2">On this page</h4>
              <ul className="space-y-3 border-l border-border/40 pl-4 py-1">
                 {['Overview', 'Key Features', 'Workflow', 'Video Guide'].map(item => (
                   <li key={item}>
                      <Link href="#" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors">{item}</Link>
                   </li>
                 ))}
              </ul>
           </div>
           
           <Separator className="opacity-40" />
           
           <div className="flex flex-col gap-3">
              <Link href="#" className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-2">
                 <Github className="size-3.5" /> Edit this page
              </Link>
              <Link href="#" className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-2">
                 <ExternalLink className="size-3.5" /> GitHub Repo
              </Link>
           </div>
        </div>
      </aside>
    </div>
  )
}

function Github(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-4.5-2-7-2" />
    </svg>
  )
}
