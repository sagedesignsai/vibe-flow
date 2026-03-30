'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Layout, 
  Workflow, 
  Code, 
  Sparkles,
  User,
  Building2,
  Rocket,
  Paintbrush
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [role, setStep1Data] = useState('')
  const [goal, setStep2Data] = useState('')
  const [isFinishing, setIsFinishing] = useState(false)
  const router = useRouter()

  const totalSteps = 3
  const progress = (step / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      finishOnboarding()
    }
  }

  const finishOnboarding = async () => {
    setIsFinishing(true)
    // Simulate updating user profile/onboarding status
    await new Promise(resolve => setTimeout(resolve, 2000))
    toast.success('Workspace prepared!')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col items-center justify-center p-6 selection:bg-primary/20 text-foreground">
      <div className="w-full max-w-2xl space-y-8 animate-in fade-in duration-700">
        
        {/* Header */}
        <div className="text-center space-y-4">
           <div className="size-14 rounded-2xl bg-primary flex items-center justify-center mx-auto shadow-lg shadow-primary/20 mb-6">
              <Zap className="size-8 text-primary-foreground fill-current" />
           </div>
           <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tight uppercase italic">
                Welcome to VibeFlow
              </h1>
              <p className="text-muted-foreground font-medium">Let's personalize your creative environment.</p>
           </div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
           <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-1">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
           </div>
           <Progress value={progress} className="h-1.5 rounded-full bg-muted border border-border/40" />
        </div>

        {/* Step Content */}
        <div className="mt-10 min-h-[400px]">
           {step === 1 && (
             <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                   <h2 className="text-2xl font-bold tracking-tight">What's your primary role?</h2>
                   <p className="text-muted-foreground text-sm font-medium">We'll tailor the interface to your workflow.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {[
                     { id: 'designer', title: 'Product Designer', desc: 'Focus on visual aesthetics and UI/UX.', icon: Paintbrush },
                     { id: 'engineer', title: 'Software Engineer', desc: 'Focus on clean code and logic architecture.', icon: Code },
                     { id: 'founder', title: 'Founder / Builder', desc: 'Shipping full-stack MVPs rapidly.', icon: Rocket },
                     { id: 'agency', title: 'Agency / Team', desc: 'Collaborative client deliveries.', icon: Building2 }
                   ].map((item) => (
                     <Card 
                        key={item.id}
                        className={`cursor-pointer transition-all duration-300 rounded-3xl border-2 hover:shadow-xl ${role === item.id ? 'border-primary bg-primary/5 shadow-lg scale-[1.02]' : 'border-transparent hover:border-border/60 bg-muted/30'}`}
                        onClick={() => setStep1Data(item.id)}
                     >
                        <CardContent className="p-6 flex items-start gap-4">
                           <div className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${role === item.id ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground border'}`}>
                              <item.icon className="size-5" />
                           </div>
                           <div>
                              <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                           </div>
                        </CardContent>
                     </Card>
                   ))}
                </div>
             </div>
           )}

           {step === 2 && (
             <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                <div className="text-center mb-8">
                   <h2 className="text-2xl font-bold tracking-tight">What are you building first?</h2>
                   <p className="text-muted-foreground text-sm font-medium">This helps us suggest the right templates.</p>
                </div>
                <div className="space-y-3">
                   {[
                     { id: 'saas', title: 'SaaS Platform', icon: Layout },
                     { id: 'ai', title: 'AI-Powered Agent', icon: Sparkles },
                     { id: 'internal', title: 'Internal Tooling', icon: Workflow },
                     { id: 'marketing', title: 'High-Convert Landing', icon: Zap }
                   ].map((item) => (
                     <div 
                        key={item.id}
                        className={`flex items-center justify-between p-5 cursor-pointer transition-all duration-300 rounded-[2rem] border-2 ${goal === item.id ? 'border-primary bg-primary/5 shadow-lg' : 'border-transparent bg-muted/30 hover:bg-muted/50'}`}
                        onClick={() => setStep2Data(item.id)}
                     >
                        <div className="flex items-center gap-4">
                           <div className={`size-10 rounded-xl flex items-center justify-center ${goal === item.id ? 'bg-primary/10 text-primary' : 'bg-background text-muted-foreground border'}`}>
                              <item.icon className="size-5" />
                           </div>
                           <span className="font-bold text-sm uppercase tracking-tighter">{item.title}</span>
                        </div>
                        {goal === item.id && <CheckCircle2 className="size-5 text-primary fill-current" />}
                     </div>
                   ))}
                </div>
             </div>
           )}

           {step === 3 && (
             <div className="space-y-10 animate-in zoom-in-95 duration-500 text-center flex flex-col items-center justify-center py-10">
                <div className="space-y-4">
                   <div className="size-20 rounded-[2.5rem] bg-green-500/10 border-2 border-green-500/20 flex items-center justify-center mx-auto shadow-xl">
                      <CheckCircle2 className="size-10 text-green-500" />
                   </div>
                   <div className="space-y-2">
                      <h2 className="text-3xl font-black uppercase tracking-tight">You're All Set!</h2>
                      <p className="text-muted-foreground font-medium">Your customized workspace is ready for your first project.</p>
                   </div>
                </div>

                <div className="p-6 rounded-[2rem] bg-muted/30 border border-border/40 max-w-sm w-full">
                   <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                      <span>Ready to Launch</span>
                      <Sparkles className="size-3" />
                   </div>
                   <ul className="space-y-3 text-left">
                      {[
                        "Visual Canvas Optimised",
                        "AI Logic Engine Online",
                        "Next.js Export Configured"
                      ].map((t, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm font-bold">
                           <div className="size-1.5 rounded-full bg-primary" />
                           {t}
                        </li>
                      ))}
                   </ul>
                </div>
             </div>
           )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-8 border-t border-border/40">
           <Button 
              variant="ghost" 
              className="rounded-full px-6 font-bold text-muted-foreground"
              onClick={() => step > 1 && setStep(step - 1)}
              disabled={step === 1 || isFinishing}
           >
              Back
           </Button>
           
           <Button 
              size="lg" 
              className="rounded-full px-10 font-bold gap-2 shadow-xl shadow-primary/20"
              onClick={handleNext}
              disabled={isFinishing || (step === 1 && !role) || (step === 2 && !goal)}
           >
              {isFinishing ? (
                <div className="flex items-center gap-2">
                   <Zap className="size-4 animate-pulse fill-current" />
                   Preparation...
                </div>
              ) : step === totalSteps ? (
                "Enter Workspace"
              ) : (
                <>
                  Continue
                  <ArrowRight className="size-4" />
                </>
              )}
           </Button>
        </div>
      </div>
    </div>
  )
}
