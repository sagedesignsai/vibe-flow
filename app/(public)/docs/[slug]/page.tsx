'use client'

import { useParams } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Terminal, 
  Code, 
  Layout, 
  Workflow,
  Cpu,
  Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const DOCS_CONTENT: Record<string, any> = {
  'quick-start': {
    title: 'Quick Start Guide',
    badge: 'Basics',
    description: 'Learn how to create your first VibeFlow project and generate code in minutes.',
    content: (
      <div className="space-y-10">
        <section className="space-y-4">
          <h2 className="text-3xl font-black tracking-tight">1. Create a Project</h2>
          <p className="text-muted-foreground leading-relaxed">
            Head over to your <code className="bg-muted px-1.5 py-0.5 rounded text-primary">Dashboard</code> and click 
            the <strong>"New Project"</strong> button. Give your project a name and description. VibeFlow will 
            automatically initialize a default screen and an empty logic flow for you.
          </p>
          <div className="p-6 rounded-3xl bg-muted/30 border border-border/40">
             <div className="flex items-center gap-3 text-sm font-bold text-primary mb-2">
                <Info className="size-4" /> Pro Tip
             </div>
             <p className="text-xs text-muted-foreground italic">
                You can also start from a template in the Templates gallery to see pre-configured logic in action.
             </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-black tracking-tight">2. Design Your Interface</h2>
          <p className="text-muted-foreground leading-relaxed">
            Use the <strong>Visual Canvas</strong> to drag and drop elements. You can add rectangles, 
            buttons, inputs, and text. Use the <strong>Inspector</strong> on the right to customize 
            colors, spacing, and typography.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
             <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <span className="text-[10px] font-black uppercase text-primary tracking-widest block mb-2">V-Shortcut</span>
                <p className="text-sm font-bold">Select Tool</p>
             </div>
             <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <span className="text-[10px] font-black uppercase text-primary tracking-widest block mb-2">R-Shortcut</span>
                <p className="text-sm font-bold">Rectangle Tool</p>
             </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-black tracking-tight">3. Orchestrate Logic</h2>
          <p className="text-muted-foreground leading-relaxed">
            Switch to the <strong>Logic</strong> tab. Here, you'll see a node-based editor. 
            Connect triggers (like a button click) to actions (like an API call or state update).
          </p>
          <div className="flex items-center gap-4 p-6 rounded-3xl bg-slate-900 text-white">
             <Workflow className="size-8 text-blue-400 shrink-0" />
             <p className="text-sm font-medium leading-relaxed">
                Connect the <span className="text-blue-400 font-bold">"On Click"</span> handle of your button to a 
                <span className="text-purple-400 font-bold">"Request"</span> node to fetch data.
             </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-black tracking-tight">4. Synthesize Code</h2>
          <p className="text-muted-foreground leading-relaxed">
            Once your design and logic are ready, hit the <strong>Code</strong> tab. Click 
            <strong>"Synthesize App"</strong>. Our AI will analyze your visual and logic structures 
            to produce clean, modular React code.
          </p>
          <Button className="rounded-full px-8 font-bold gap-2">
             Go to Dashboard <ArrowRight className="size-4" />
          </Button>
        </section>
      </div>
    )
  },
  'logic-basics': {
    title: 'Logic Basics',
    badge: 'Core Engine',
    description: 'Understanding the reactive graph system that powers VibeFlow applications.',
    content: (
      <div className="space-y-10">
        <p className="text-lg text-muted-foreground leading-relaxed">
          VibeFlow uses a <strong>Reactive Directed Acyclic Graph (RDAG)</strong> to represent 
          your application logic. This means that data flows in one direction and 
          updates propagate automatically when state changes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
             { title: 'Triggers', desc: 'Events that start a flow, like clicks or page loads.', icon: Zap, color: 'text-yellow-500' },
             { title: 'Actions', desc: 'Operations that perform work, like navigating or math.', icon: Cpu, color: 'text-blue-500' },
             { title: 'State', desc: 'Persistent data that can be read or modified by nodes.', icon: Database, color: 'text-purple-500' }
           ].map((node, i) => (
             <div key={i} className="p-6 rounded-[2rem] border border-border/40 bg-muted/20">
                <node.icon className={`size-6 ${node.color} mb-4`} />
                <h4 className="font-black text-sm uppercase tracking-tight mb-2">{node.title}</h4>
                <p className="text-xs text-muted-foreground font-medium leading-relaxed">{node.desc}</p>
             </div>
           ))}
        </div>

        <section className="space-y-6">
           <h2 className="text-3xl font-black tracking-tight">Connecting Nodes</h2>
           <p className="text-muted-foreground leading-relaxed">
              Every node has **input** and **output** ports. To create a connection, simply 
              click and drag from an output port to an input port. 
           </p>
           <ul className="space-y-4">
              {[
                "Source handles are on the right side of nodes.",
                "Target handles are on the left side of nodes.",
                "Red handles indicate error paths.",
                "Green handles indicate success paths."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-bold">
                   <CheckCircle2 className="size-4 text-green-500" />
                   {item}
                </li>
              ))}
           </ul>
        </section>
      </div>
    )
  }
}

export default function DocDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  
  const doc = DOCS_CONTENT[slug]

  if (!doc) {
    return (
      <div className="py-20 text-center space-y-6">
         <div className="size-20 rounded-[2.5rem] bg-muted mx-auto flex items-center justify-center">
            <Book className="size-10 text-muted-foreground opacity-20" />
         </div>
         <div className="space-y-2">
            <h1 className="text-3xl font-black uppercase tracking-tight">Topic Not Found</h1>
            <p className="text-muted-foreground font-medium">The documentation page you are looking for doesn't exist yet.</p>
         </div>
         <Button asChild variant="outline" className="rounded-full px-8 font-bold border-muted">
            <Link href="/docs">Back to Documentation</Link>
         </Button>
      </div>
    )
  }

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-4">
        <Badge variant="outline" className="h-6 px-3 text-[10px] font-black uppercase tracking-widest bg-primary/5 text-primary border-primary/10">
          {doc.badge}
        </Badge>
        <h1 className="text-5xl font-black tracking-tight leading-tight uppercase">
          {doc.title}
        </h1>
        <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl italic">
          {doc.description}
        </p>
      </div>

      <Separator className="opacity-40" />

      <div className="mt-10">
        {doc.content}
      </div>
    </div>
  )
}

function Separator({ className }: { className?: string }) {
  return <div className={`h-px w-full bg-border ${className}`} />
}

function Book(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M8 7h6" />
      <path d="M8 11h8" />
    </svg>
  )
}
