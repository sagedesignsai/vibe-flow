'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, ArrowLeft, RefreshCcw, Zap } from 'lucide-react';

export default function AuthErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const errorMessages: Record<string, string> = {
    CredentialsSignin: 'Invalid email or password',
    AccessDenied: 'Access denied',
    OAuthSignin: 'OAuth signin failed',
    OAuthCallback: 'OAuth callback failed',
    EmailSigninEmail: 'Email signin failed',
    Callback: 'Callback failed',
    Verification: 'Verification failed',
  };

  const message = error ? errorMessages[error] || 'An error occurred' : 'An error occurred';

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">System Error</h1>
        <p className="text-muted-foreground font-medium">We encountered a problem during authentication.</p>
      </div>

      <div className="grid gap-6 text-center py-8">
        <div className="size-20 rounded-full bg-destructive/10 border-2 border-destructive/20 mx-auto flex items-center justify-center shadow-lg shadow-destructive/10">
           <AlertCircle className="size-10 text-destructive" />
        </div>
        
        <Alert variant="destructive" className="rounded-2xl bg-destructive/5 border-destructive/20 text-destructive text-left p-4">
          <AlertDescription className="font-bold flex items-center gap-2">
             <RefreshCcw className="size-4 animate-spin-slow" />
             {message}
          </AlertDescription>
        </Alert>

        <div className="grid gap-3 mt-4">
          <Link href="/signin">
            <Button size="lg" className="w-full h-12 rounded-2xl font-bold shadow-lg shadow-primary/20">
              Try Again
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="lg" className="w-full h-12 rounded-2xl font-bold text-muted-foreground">
              <ArrowLeft className="mr-2 size-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-muted/30 border border-border/40 text-center">
         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3">Still having issues?</p>
         <Button variant="outline" size="sm" className="rounded-lg h-8 px-4 font-bold text-xs border-muted">
            Contact Support
         </Button>
      </div>
    </div>
  );
}
