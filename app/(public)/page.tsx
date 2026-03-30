import Link from 'next/link';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { 
  Star, 
  ArrowRight, 
  Zap, 
  Code, 
  Palette, 
  Workflow, 
  CheckCircle2,
  Download,
  Github,
  Twitter
} from 'lucide-react';

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Zap className="size-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight">VibeFlow</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#features" className="text-muted-foreground transition-colors hover:text-foreground">Features</Link>
            <Link href="#showcase" className="text-muted-foreground transition-colors hover:text-foreground">Showcase</Link>
            <Link href="#pricing" className="text-muted-foreground transition-colors hover:text-foreground">Pricing</Link>
            <Link href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">FAQ</Link>
          </nav>

          <div className="flex items-center gap-3">
            {session ? (
              <Link href="/dashboard">
                <Button variant="default" className="rounded-full px-5">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/signin" className="hidden sm:block">
                  <Button variant="ghost" className="rounded-full text-sm">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button variant="default" className="rounded-full px-6 shadow-sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
          <div className="container relative z-10 mx-auto px-4 text-center">
            <div className="mx-auto mb-8 flex max-w-fit items-center justify-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 backdrop-blur-sm">
              <Badge variant="secondary" className="rounded-full px-2 py-0">NEW</Badge>
              <span className="text-xs font-medium tracking-tight">AI-Powered Logic Canvas is now in Beta</span>
              <ArrowRight className="size-3 text-muted-foreground" />
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              Design & Ship Code at <br className="hidden sm:block" />
              <span className="text-primary italic">The Speed of Thought</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
              VibeFlow seamlessly merges visual design, complex logic flows, and 
              AI-driven code generation. Build production-ready apps in minutes.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={session ? "/dashboard" : "/signup"}>
                <Button size="lg" className="h-12 rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/20">
                  {session ? "Open Dashboard" : "Start Building for Free"}
                  <Zap className="ml-2 size-4 fill-current" />
                </Button>
              </Link>
              <Link href="#showcase">
                <Button size="lg" variant="outline" className="h-12 rounded-full px-8 text-base font-medium">
                  View Showcase
                </Button>
              </Link>
            </div>

            {/* App Store Style Rating */}
            <div className="mt-12 flex items-center justify-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="size-8 rounded-full border-2 border-background bg-muted overflow-hidden ring-2 ring-background">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-start text-left">
                <div className="flex items-center gap-0.5 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium text-muted-foreground">Trusted by 2,000+ builders</span>
              </div>
            </div>
          </div>

          {/* Device Mockup / Screenshot Section */}
          <div className="container mt-20 px-4">
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border bg-muted shadow-2xl transition-transform hover:scale-[1.01] duration-500">
              <div className="flex h-8 items-center gap-1.5 border-b bg-muted/80 px-4">
                <div className="size-2.5 rounded-full bg-red-400" />
                <div className="size-2.5 rounded-full bg-yellow-400" />
                <div className="size-2.5 rounded-full bg-green-400" />
              </div>
              <div className="aspect-[16/9] bg-slate-950 overflow-hidden">
                {/* Simulated Interface */}
                <div className="flex h-full">
                  <div className="w-16 border-r bg-slate-900/50 p-3 space-y-4">
                     <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center"><Palette className="size-5 text-primary" /></div>
                     <div className="size-10 rounded-lg bg-slate-800 flex items-center justify-center"><Workflow className="size-5 text-slate-400" /></div>
                     <div className="size-10 rounded-lg bg-slate-800 flex items-center justify-center"><Code className="size-5 text-slate-400" /></div>
                  </div>
                  <div className="flex-1 p-6 relative">
                    <div className="flex items-center justify-between mb-8">
                       <div className="h-4 w-32 rounded bg-slate-800" />
                       <div className="flex gap-2">
                         <div className="h-8 w-24 rounded bg-primary" />
                         <div className="h-8 w-8 rounded bg-slate-800" />
                       </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                       <div className="h-40 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                         <div className="h-4 w-1/2 rounded bg-slate-800 mb-2" />
                         <div className="h-2 w-full rounded bg-slate-800/50 mb-1" />
                         <div className="h-2 w-2/3 rounded bg-slate-800/50" />
                       </div>
                       <div className="h-40 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                         <div className="h-4 w-1/2 rounded bg-slate-800 mb-2" />
                         <div className="h-2 w-full rounded bg-slate-800/50 mb-1" />
                         <div className="h-2 w-2/3 rounded bg-slate-800/50" />
                       </div>
                       <div className="h-40 rounded-xl border border-primary/30 bg-primary/5 p-4 ring-1 ring-primary/20">
                         <div className="h-4 w-1/2 rounded bg-primary/20 mb-2" />
                         <div className="h-2 w-full rounded bg-primary/10 mb-1" />
                         <div className="h-2 w-2/3 rounded bg-primary/10" />
                       </div>
                    </div>
                    {/* Floating Cursor Simulation */}
                    <div className="absolute top-1/2 left-1/2 animate-bounce">
                       <div className="flex items-center gap-2 rounded-full bg-primary px-3 py-1 shadow-lg">
                         <Zap className="size-3 text-white fill-current" />
                         <span className="text-[10px] font-bold text-white uppercase tracking-wider">AI Thinking</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Engineered for Excellence</h2>
              <p className="mt-4 text-lg text-muted-foreground">Everything you need to go from idea to production-ready app.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Palette,
                  title: "Design Canvas",
                  description: "Precision-grade visual editor for creating high-fidelity SVG assets and UI components.",
                  color: "bg-blue-500/10 text-blue-500"
                },
                {
                  icon: Workflow,
                  title: "Logic Flows",
                  description: "Powerful node-based orchestration to define app behavior without writing boilerplate.",
                  color: "bg-purple-500/10 text-purple-500"
                },
                {
                  icon: Code,
                  title: "Smart Code Gen",
                  description: "Proprietary AI models translate your visual maps into clean, production-ready React code.",
                  color: "bg-green-500/10 text-green-500"
                },
                {
                  icon: Zap,
                  title: "Live Preview",
                  description: "Experience your changes instantly with a hot-reloading environment that never slows you down.",
                  color: "bg-yellow-500/10 text-yellow-500"
                }
              ].map((f, i) => (
                <Card key={i} className="group border-none bg-background shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader>
                    <div className={`size-12 rounded-2xl flex items-center justify-center mb-2 ${f.color}`}>
                      <f.icon className="size-6" />
                    </div>
                    <CardTitle className="text-xl">{f.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{f.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase Carousel */}
        <section id="showcase" className="py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Built with VibeFlow</h2>
                <p className="mt-4 text-muted-foreground text-lg italic">"VibeFlow transformed our design-to-code workflow, cutting delivery time by 60%."</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full"><Download className="size-4" /></Button>
              </div>
            </div>

            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {[1, 2, 3, 4, 5].map((i) => (
                  <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="overflow-hidden border-none shadow-sm hover:ring-2 hover:ring-primary transition-all duration-300">
                        <div className="aspect-video bg-muted relative group">
                          <img 
                             src={`https://picsum.photos/seed/vibe${i}/800/450`} 
                             alt={`Project ${i}`}
                             className="object-cover transition-transform group-hover:scale-105 duration-700"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                             <Button size="sm" variant="secondary" className="rounded-full">Preview</Button>
                             <Button size="sm" className="rounded-full">Get Code</Button>
                          </div>
                        </div>
                        <CardContent className="p-5">
                          <h4 className="font-bold">Digital Workspace App v{i}.0</h4>
                          <p className="text-xs text-muted-foreground mt-1">Generated 2h ago • React + Tailwind</p>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="-left-12 size-10" />
                <CarouselNext className="-right-12 size-10" />
              </div>
            </Carousel>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-primary text-primary-foreground overflow-hidden">
           <div className="container mx-auto px-4 text-center">
              <div className="flex justify-center mb-8">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="size-6 fill-current text-yellow-400" />)}
                </div>
              </div>
              <blockquote className="text-3xl md:text-5xl font-bold tracking-tight mb-10 max-w-4xl mx-auto italic">
                "The most fluid design experience I've ever had. It's like my brain is connected directly to the browser."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-14 rounded-full border-2 border-primary-foreground/20 overflow-hidden">
                  <img src="https://i.pravatar.cc/150?u=sarah" alt="CEO" />
                </div>
                <div className="text-left">
                  <p className="font-bold">Sarah Jenkins</p>
                  <p className="text-primary-foreground/70 text-sm">Lead Designer, TechFlow</p>
                </div>
              </div>
           </div>
        </section>

        {/* Pricing/FAQ Section */}
        <section id="faq" className="py-24 container mx-auto px-4">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
             <div>
                <h2 className="text-3xl font-extrabold mb-6">Frequently Asked <span className="text-primary">Questions</span></h2>
                <p className="text-muted-foreground mb-10">Everything you need to know about VibeFlow and how it works.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Is the generated code production ready?</AccordionTrigger>
                    <AccordionContent>
                      Yes. We generate TypeScript-first React code using Tailwind CSS for styling. The architecture follows industry best practices like modularity and proper state management.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Can I import my existing Figma designs?</AccordionTrigger>
                    <AccordionContent>
                      Figma import is currently in private alpha. Join our Discord to get early access to the migration tools.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>What tech stack is supported?</AccordionTrigger>
                    <AccordionContent>
                      Currently we specialize in Next.js, React, and Tailwind CSS. Support for Vue and Svelte is on our 2026 roadmap.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
             </div>
             
             <div className="bg-muted p-8 md:p-12 rounded-3xl border">
                <h3 className="text-2xl font-bold mb-4">Start your journey today</h3>
                <p className="text-muted-foreground mb-8 text-lg">Free for individuals, scalable for teams.</p>
                
                <ul className="space-y-4 mb-10">
                   {[
                     "Unlimited design projects",
                     "AI Code export (10/mo)",
                     "Logic Flow visualizer",
                     "Community Support"
                   ].map((t, i) => (
                     <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="size-5 text-green-500 fill-current" />
                        <span className="font-medium">{t}</span>
                     </li>
                   ))}
                </ul>
                
                <Link href="/signup">
                  <Button size="lg" className="w-full h-14 rounded-2xl text-lg font-bold">
                    Create Free Account
                  </Button>
                </Link>
                <p className="text-center mt-4 text-xs text-muted-foreground uppercase tracking-widest font-bold">No credit card required</p>
             </div>
           </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2.5 mb-6">
                <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                  <Zap className="size-4 fill-current" />
                </div>
                <span className="text-lg font-bold tracking-tight">VibeFlow</span>
              </Link>
              <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
                Empowering creators to build beautiful, functional applications with the power of AI and visual design.
              </p>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon" className="rounded-full"><Twitter className="size-4" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><Github className="size-4" /></Button>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 uppercase text-[10px] tracking-widest text-muted-foreground">Product</h5>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="/dashboard" className="hover:text-primary">Design Canvas</Link></li>
                <li><Link href="/dashboard" className="hover:text-primary">Logic Editor</Link></li>
                <li><Link href="/dashboard" className="hover:text-primary">AI Generator</Link></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 uppercase text-[10px] tracking-widest text-muted-foreground">Company</h5>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="/" className="hover:text-primary">About Us</Link></li>
                <li><Link href="/" className="hover:text-primary">Careers</Link></li>
                <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 uppercase text-[10px] tracking-widest text-muted-foreground">Resources</h5>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="/docs" className="hover:text-primary">Documentation</Link></li>
                <li><Link href="/docs" className="hover:text-primary">Support</Link></li>
                <li><Link href="/docs" className="hover:text-primary">API Status</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-medium">
            <p>© 2026 VibeFlow. All rights reserved.</p>
            <div className="flex gap-8">
              <Link href="/terms">Terms of Service</Link>
              <Link href="/settings">Cookie Settings</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
