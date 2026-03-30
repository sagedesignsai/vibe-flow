import { Badge } from '@/components/ui/badge'
import { Zap, ArrowRight, Play, Layout, Workflow, Code } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DocsPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <Badge variant="outline" className="h-6 px-3 text-[10px] font-black uppercase tracking-widest bg-primary/5 text-primary border-primary/10">
          Documentation
        </Badge>
        <h1 className="text-5xl font-black tracking-tight leading-tight">
          Welcome to <span className="text-primary italic">VibeFlow</span>
        </h1>
        <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
          The ultimate guide to building high-fidelity visual designs and orchestrating 
          complex application logic with AI-powered code generation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
         {[
           {
             title: 'Quick Start Guide',
             desc: 'Learn the fundamentals of VibeFlow in less than 5 minutes.',
             icon: Play,
             href: '/docs/quick-start',
             color: 'text-blue-500',
             bg: 'bg-blue-500/10'
           },
           {
             title: 'Canvas Editor',
             desc: 'Master the visual canvas and advanced design tools.',
             icon: Layout,
             href: '/docs/canvas-overview',
             color: 'text-purple-500',
             bg: 'bg-purple-500/10'
           },
           {
             title: 'Logic Orchestration',
             desc: 'Deep dive into node-based behavior and flow definition.',
             icon: Workflow,
             href: '/docs/logic-basics',
             color: 'text-green-500',
             bg: 'bg-green-500/10'
           },
           {
             title: 'AI Synthesis',
             desc: 'Understand how our models transform visuals into React code.',
             icon: Code,
             href: '/docs/ai-codegen',
             color: 'text-orange-500',
             bg: 'bg-orange-500/10'
           }
         ].map((card, i) => (
           <Link key={i} href={card.href} className="group block p-8 rounded-[2rem] bg-muted/30 border border-transparent hover:border-border/60 hover:bg-background hover:shadow-xl transition-all duration-500">
              <div className={`size-12 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                 <card.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                {card.title}
                <ArrowRight className="size-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground font-medium leading-relaxed">{card.desc}</p>
           </Link>
         ))}
      </div>

      <div className="mt-20 p-10 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 p-12 opacity-10">
            <Zap className="size-64 fill-current" />
         </div>
         <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl font-black uppercase tracking-tight mb-4">New to VibeFlow?</h2>
            <p className="text-slate-400 font-medium leading-relaxed mb-8">
               Watch our introductory video to see how you can go from a blank canvas 
               to a functional Next.js application in record time.
            </p>
            <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-8 font-bold h-12">
               Watch Tutorial
            </Button>
         </div>
      </div>

      <section className="space-y-6 pt-10">
         <h2 className="text-2xl font-black uppercase tracking-tight">Key Concepts</h2>
         <div className="space-y-4">
            <div className="p-6 rounded-2xl border border-border/40 bg-background shadow-sm">
               <h4 className="font-bold text-lg mb-2">Atomic Elements</h4>
               <p className="text-muted-foreground leading-relaxed italic">
                  Everything in VibeFlow is an element. Rectangles, buttons, and inputs are all 
                  primitive nodes that carry both visual styles and logic bindings.
               </p>
            </div>
            <div className="p-6 rounded-2xl border border-border/40 bg-background shadow-sm">
               <h4 className="font-bold text-lg mb-2">Reactive Logic</h4>
               <p className="text-muted-foreground leading-relaxed italic">
                  Logic flows are not just scripts; they are reactive graphs. When a trigger 
                  node fires, state propagates through your orchestrator in real-time.
               </p>
            </div>
         </div>
      </section>
    </div>
  )
}
