'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { signUpUser } from '@/app/actions/auth';
import { signIn } from 'next-auth/react';

export default function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      setIsLoading(false);
      return;
    }

    try {
      const result = await signUpUser(email, password, name);

      if (result.error) {
        setError(result.error);
      } else if (result.success) {
        setSuccess(true);

        // Auto sign in after signup
        setTimeout(async () => {
          await signIn('credentials', {
            email,
            password,
            redirect: false,
          });
          router.push('/dashboard');
          router.refresh();
        }, 1500);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 py-8 animate-in fade-in zoom-in-95">
        <div className="flex size-20 items-center justify-center rounded-full bg-green-500/10 border-2 border-green-500/20 shadow-lg shadow-green-500/10">
          <CheckCircle2 className="size-10 text-green-500" />
        </div>
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight">Welcome Aboard!</h2>
          <p className="text-muted-foreground font-medium">
            Your account has been created successfully. <br />
            Redirecting to your workspace...
          </p>
        </div>
        <div className="w-full max-w-xs h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary animate-progress-fill" style={{ width: '100%' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Create Workspace</h1>
        <p className="text-muted-foreground">Join 2,000+ builders on VibeFlow</p>
      </div>

      <div className="grid gap-6">
        {error && (
          <Alert variant="destructive" className="rounded-xl bg-destructive/5 border-destructive/20 text-destructive">
            <AlertCircle className="size-4" />
            <AlertDescription className="font-medium">{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Alex Rivera"
              disabled={isLoading}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-11 rounded-xl bg-muted/50 border-transparent focus:bg-background transition-all"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@company.com"
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-11 rounded-xl bg-muted/50 border-transparent focus:bg-background transition-all"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                disabled={isLoading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 rounded-xl bg-muted/50 border-transparent focus:bg-background transition-all"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                disabled={isLoading}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="h-11 rounded-xl bg-muted/50 border-transparent focus:bg-background transition-all"
              />
            </div>
          </div>
          
          <Button disabled={isLoading} size="lg" className="w-full h-12 rounded-xl text-base font-bold shadow-lg shadow-primary/20 mt-2">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Get Started"
            )}
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground font-bold tracking-widest">Or sign up with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <Button variant="outline" className="h-11 rounded-xl font-semibold">
              Google
           </Button>
           <Button variant="outline" className="h-11 rounded-xl font-semibold">
              GitHub
           </Button>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground font-medium">
        Already have an account?{' '}
        <Link href="/signin" className="text-primary font-bold hover:underline transition-all">
          Sign in
        </Link>
      </p>
    </div>
  );
}
