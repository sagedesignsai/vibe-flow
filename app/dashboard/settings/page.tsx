'use client'

import { useSession } from 'next-auth/react'
import { 
  User, 
  Settings, 
  CreditCard, 
  Bell, 
  Shield, 
  Zap, 
  Plus, 
  Github, 
  Globe,
  Mail,
  Lock,
  Smartphone,
  Palette,
  Cloud
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

export default function SettingsPage() {
  const { data: session } = useSession()

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and workspace preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-background/50 border p-1 rounded-xl h-11 w-full sm:w-auto justify-start inline-flex">
          <TabsTrigger value="profile" className="rounded-lg px-6 font-bold text-xs gap-2 data-[state=active]:shadow-sm">
            <User className="size-3.5" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="workspace" className="rounded-lg px-6 font-bold text-xs gap-2 data-[state=active]:shadow-sm">
            <Palette className="size-3.5" />
            Workspace
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-lg px-6 font-bold text-xs gap-2 data-[state=active]:shadow-sm">
            <CreditCard className="size-3.5" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg px-6 font-bold text-xs gap-2 data-[state=active]:shadow-sm">
            <Shield className="size-3.5" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="border-none shadow-sm bg-background rounded-2xl overflow-hidden">
            <CardHeader className="pb-4">
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>This is how other users will see you on the platform.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="size-20 border-4 border-background shadow-xl">
                  <AvatarImage src={`https://avatar.vercel.sh/${session?.user?.email}`} />
                  <AvatarFallback className="text-xl font-black bg-primary/10 text-primary">
                    {session?.user?.name?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" className="rounded-xl h-9 font-bold text-xs">Change Avatar</Button>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>

              <Separator className="opacity-50" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                  <Input id="name" defaultValue={session?.user?.name || ''} className="rounded-xl h-11 border-muted bg-muted/20 focus:bg-background transition-all" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Email Address</Label>
                  <Input id="email" defaultValue={session?.user?.email || ''} readOnly className="rounded-xl h-11 bg-muted/50 border-transparent opacity-70" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Bio</Label>
                <textarea 
                  id="bio" 
                  placeholder="Tell us about yourself..." 
                  className="w-full rounded-xl border border-muted bg-muted/20 p-3 min-h-[100px] text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                />
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 px-6 py-4 flex justify-end gap-3 border-t">
               <Button variant="ghost" className="rounded-xl font-bold">Discard</Button>
               <Button className="rounded-xl font-bold px-8 shadow-lg shadow-primary/20">Save Changes</Button>
            </CardFooter>
          </Card>

          <Card className="border-none shadow-sm bg-background rounded-2xl overflow-hidden">
            <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
              <CardDescription>Manage your third-party logins and integrations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               {[
                 { name: "GitHub", icon: Github, status: "Connected", handle: "@alexrivera" },
                 { name: "Google", icon: Globe, status: "Not connected", handle: "-" }
               ].map((acc, i) => (
                 <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-border/40 bg-muted/10">
                    <div className="flex items-center gap-4">
                       <div className="size-10 rounded-xl bg-background flex items-center justify-center border shadow-sm">
                          <acc.icon className="size-5" />
                       </div>
                       <div>
                          <p className="text-sm font-bold">{acc.name}</p>
                          <p className="text-xs text-muted-foreground">{acc.handle}</p>
                       </div>
                    </div>
                    <Button variant={acc.status === "Connected" ? "outline" : "default"} size="sm" className="rounded-lg font-bold text-xs h-8">
                       {acc.status === "Connected" ? "Disconnect" : "Connect"}
                    </Button>
                 </div>
               ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workspace" className="space-y-6">
           <Card className="border-none shadow-sm bg-background rounded-2xl overflow-hidden">
              <CardHeader>
                <CardTitle>General Preferences</CardTitle>
                <CardDescription>Customise your VibeFlow experience.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                       <p className="text-sm font-bold">Dark Mode</p>
                       <p className="text-xs text-muted-foreground font-medium">Switch between light and dark themes.</p>
                    </div>
                    <Switch />
                 </div>
                 <Separator className="opacity-50" />
                 <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                       <p className="text-sm font-bold">Cloud Sync</p>
                       <p className="text-xs text-muted-foreground font-medium">Automatically sync projects to our secure cloud.</p>
                    </div>
                    <Switch defaultChecked />
                 </div>
                 <Separator className="opacity-50" />
                 <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                       <p className="text-sm font-bold">AI Autocomplete</p>
                       <p className="text-xs text-muted-foreground font-medium">Enable real-time logic suggestions while designing.</p>
                    </div>
                    <Switch defaultChecked />
                 </div>
              </CardContent>
           </Card>

           <Card className="border-none shadow-sm bg-background rounded-2xl overflow-hidden border-l-4 border-l-yellow-500">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                   <Zap className="size-4 fill-current text-yellow-500" />
                   <CardTitle className="text-lg">Developer Tools</CardTitle>
                </div>
                <CardDescription>Advanced options for professional builders.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Default Export Language</Label>
                    <div className="grid grid-cols-3 gap-2">
                       {['TypeScript', 'JavaScript', 'Tailwind CSS'].map(lang => (
                         <Button key={lang} variant={lang === 'TypeScript' ? 'secondary' : 'outline'} className="rounded-xl h-10 font-bold text-xs border-muted">
                            {lang}
                         </Button>
                       ))}
                    </div>
                 </div>
              </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
           <Card className="border-none shadow-sm bg-primary text-primary-foreground rounded-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Zap className="size-32 fill-current" />
              </div>
              <CardHeader>
                <Badge className="w-fit bg-white/20 text-white border-none font-black uppercase text-[10px]">Current Plan</Badge>
                <CardTitle className="text-3xl font-black uppercase tracking-tight mt-2">VibeFlow Pro</CardTitle>
                <CardDescription className="text-primary-foreground/70 font-bold">$19 / month &middot; Monthly billing</CardDescription>
              </CardHeader>
              <CardContent className="pb-8">
                 <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="size-4 fill-current text-white" />
                    <span>Unlimited AI Generations</span>
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold mt-2">
                    <CheckCircle2 className="size-4 fill-current text-white" />
                    <span>Custom Logic Flow Nodes</span>
                 </div>
              </CardContent>
              <CardFooter className="bg-white/5 border-t border-white/10 px-6 py-4 flex justify-between items-center">
                 <p className="text-[10px] font-black uppercase tracking-widest">Next billing date: April 24, 2026</p>
                 <Button variant="secondary" className="rounded-xl font-bold bg-white text-primary hover:bg-white/90">Upgrade Plan</Button>
              </CardFooter>
           </Card>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-sm bg-background rounded-2xl overflow-hidden">
                 <CardHeader>
                    <CardTitle className="text-lg">Payment Method</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <div className="flex items-center gap-4 p-4 rounded-2xl border border-border/40 bg-muted/10">
                       <div className="size-10 rounded-xl bg-background flex items-center justify-center border shadow-sm">
                          <CreditCard className="size-5" />
                       </div>
                       <div>
                          <p className="text-sm font-bold">Visa ending in 4242</p>
                          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Expires 12/28</p>
                       </div>
                    </div>
                 </CardContent>
                 <CardFooter className="px-6 py-4 flex justify-end">
                    <Button variant="ghost" size="sm" className="font-bold text-primary">Update</Button>
                 </CardFooter>
              </Card>

              <Card className="border-none shadow-sm bg-background rounded-2xl overflow-hidden">
                 <CardHeader>
                    <CardTitle className="text-lg">Usage Summary</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                          <span>AI Tokens</span>
                          <span>85%</span>
                       </div>
                       <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-500" style={{ width: '85%' }} />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                          <span>Storage</span>
                          <span>12%</span>
                       </div>
                       <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: '12%' }} />
                       </div>
                    </div>
                 </CardContent>
              </Card>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
