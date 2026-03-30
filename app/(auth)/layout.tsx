import Link from 'next/link';
import { Zap, Star, CheckCircle2 } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background font-sans overflow-hidden">
      {/* Form Side */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute top-8 left-8">
           <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Zap className="size-4 fill-current" />
            </div>
            <span className="text-lg font-bold tracking-tight">VibeFlow</span>
          </Link>
        </div>
        
        <div className="w-full max-w-sm">
          {children}
        </div>
        
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>© 2026 VibeFlow. All rights reserved.</p>
        </div>
      </div>

      {/* Visual Side */}
      <div className="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute -top-20 -right-20 size-96 rounded-full bg-white blur-3xl animate-pulse" />
           <div className="absolute top-1/2 left-1/4 size-64 rounded-full bg-white blur-2xl" />
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 backdrop-blur-md mb-8">
            <Star className="size-4 fill-current text-yellow-400" />
            <span className="text-sm font-bold tracking-tight uppercase">Product of the Day</span>
          </div>
          
          <h2 className="text-5xl font-extrabold leading-tight mb-6">
            Build applications <br /> 
            <span className="italic opacity-80">Faster than ever.</span>
          </h2>
          
          <div className="space-y-6 max-w-md">
             {[
               "Visual Canvas with real-time SVG rendering",
               "AI-Powered Logic flow orchestration",
               "Production-ready Next.js code export",
               "Integrated Drizzle & AuthJS patterns"
             ].map((text, i) => (
               <div key={i} className="flex items-center gap-3">
                 <CheckCircle2 className="size-5 text-primary-foreground opacity-60" />
                 <span className="font-medium text-lg text-primary-foreground/90">{text}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="relative z-10">
           <div className="p-8 rounded-3xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-lg">
              <p className="text-xl font-medium italic mb-6 leading-relaxed">
                "VibeFlow has completely changed how we prototype. We went from Figma to a working Next.js app in 30 minutes."
              </p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full border-2 border-primary-foreground/20 overflow-hidden">
                   <img src="https://i.pravatar.cc/150?u=dev" alt="Developer" />
                </div>
                <div>
                   <p className="font-bold">Alex Rivera</p>
                   <p className="text-sm text-primary-foreground/60">Senior Engineer @ Flowstate</p>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
