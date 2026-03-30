'use client'

import { useState } from 'react'
import { 
  Key, 
  Plus, 
  Copy, 
  Trash2, 
  RefreshCcw, 
  ShieldAlert, 
  Terminal,
  Code,
  ExternalLink,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2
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
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { toast } from 'sonner'

export default function APIKeysPage() {
  const [keys, setKeys] = useState([
    { id: '1', name: 'Production App', key: 'vf_live_xxxxxxxxxxxxxxxxxxxx', created: 'Mar 10, 2026', lastUsed: '2 hours ago' },
    { id: '2', name: 'Staging/Dev', key: 'vf_test_xxxxxxxxxxxxxxxxxxxx', created: 'Jan 15, 2026', lastUsed: 'Never' }
  ])
  const [showKey, setShowKey] = useState<string | null>(null)

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key)
    toast.success('API key copied to clipboard')
  }

  const handleCreateKey = () => {
    toast.success('Key creation logic would go here')
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">API Keys</h1>
          <p className="text-muted-foreground">Securely manage your programmatic access to VibeFlow services.</p>
        </div>
        
        <Button onClick={handleCreateKey} className="rounded-xl font-bold h-11 px-6 shadow-lg shadow-primary/20">
           <Plus className="mr-2 size-4" />
           Create New Key
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card className="md:col-span-2 border-none shadow-sm bg-background rounded-3xl overflow-hidden">
            <CardHeader className="p-8 pb-4">
               <CardTitle>Your Active Keys</CardTitle>
               <CardDescription>Programmatic keys for CI/CD and custom integrations.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
               <Table>
                  <TableHeader className="bg-muted/30">
                     <TableRow>
                        <TableHead className="px-8 font-black uppercase text-[9px] tracking-widest">Name</TableHead>
                        <TableHead className="font-black uppercase text-[9px] tracking-widest">Secret Key</TableHead>
                        <TableHead className="font-black uppercase text-[9px] tracking-widest">Last Used</TableHead>
                        <TableHead className="text-right px-8 font-black uppercase text-[9px] tracking-widest">Actions</TableHead>
                     </TableRow>
                  </TableHeader>
                  <TableBody>
                     {keys.map((k) => (
                       <TableRow key={k.id} className="hover:bg-muted/10">
                          <TableCell className="px-8 py-5 font-bold text-sm">
                             <div className="flex items-center gap-2">
                                <Key className="size-3.5 text-primary" />
                                {k.name}
                             </div>
                          </TableCell>
                          <TableCell>
                             <div className="flex items-center gap-2 font-mono text-[11px] bg-muted/50 px-2 py-1 rounded-lg border border-border/40 max-w-[180px] overflow-hidden">
                                <span className="truncate">{showKey === k.id ? k.key : k.key.replace(/./g, '•')}</span>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="size-6 shrink-0"
                                  onClick={() => setShowKey(showKey === k.id ? null : k.id)}
                                >
                                   {showKey === k.id ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                                </Button>
                             </div>
                          </TableCell>
                          <TableCell className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                             {k.lastUsed}
                          </TableCell>
                          <TableCell className="text-right px-8">
                             <div className="flex items-center justify-end gap-1">
                                <Button variant="ghost" size="icon" className="size-8" onClick={() => handleCopy(k.key)}>
                                   <Copy className="size-3.5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="size-8 text-destructive hover:bg-destructive/10">
                                   <Trash2 className="size-3.5" />
                                </Button>
                             </div>
                          </TableCell>
                       </TableRow>
                     ))}
                  </TableBody>
               </Table>
            </CardContent>
         </Card>

         <div className="space-y-6">
            <Card className="border-none shadow-sm bg-slate-950 text-white rounded-3xl overflow-hidden relative">
               <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Terminal className="size-24" />
               </div>
               <CardHeader className="p-6">
                  <CardTitle className="text-sm font-black uppercase tracking-widest text-blue-400">Integration Hub</CardTitle>
                  <CardDescription className="text-slate-400 text-xs mt-2">
                     Use our CLI or SDK to fetch generated code directly.
                  </CardDescription>
               </CardHeader>
               <CardContent className="p-6 pt-0 space-y-4">
                  <div className="space-y-2">
                     <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">Installation</p>
                     <div className="bg-white/5 border border-white/10 rounded-xl p-3 font-mono text-[10px] flex items-center justify-between group">
                        <span className="text-blue-200">npm install @vibeflow/cli</span>
                        <Copy className="size-3 opacity-0 group-hover:opacity-100 cursor-pointer" />
                     </div>
                  </div>
                  <Button variant="outline" className="w-full border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold h-10 rounded-xl text-xs">
                     Read Docs <ExternalLink className="ml-2 size-3" />
                  </Button>
               </CardContent>
            </Card>

            <div className="p-6 rounded-3xl bg-yellow-500/5 border border-yellow-500/20 flex flex-col gap-3">
               <div className="flex items-center gap-2">
                  <ShieldAlert className="size-4 text-yellow-600" />
                  <span className="text-xs font-black uppercase tracking-tight text-yellow-700">Security Notice</span>
               </div>
               <p className="text-[10px] font-medium text-yellow-800/70 leading-relaxed">
                  Never share your API keys or commit them to public repositories. 
                  Regenerate keys immediately if you suspect a breach.
               </p>
            </div>
         </div>
      </div>

      <div className="p-10 rounded-[3rem] bg-muted/20 border-2 border-dashed border-border/60 text-center space-y-6">
         <div className="size-16 rounded-[2rem] bg-background mx-auto flex items-center justify-center shadow-xl">
            <Code className="size-8 text-primary" />
         </div>
         <div className="space-y-2">
            <h2 className="text-2xl font-black uppercase tracking-tight">Need a custom endpoint?</h2>
            <p className="text-muted-foreground font-medium max-w-lg mx-auto">
               Webhook support and custom API endpoints are currently in developer preview.
               Join our early access list to get notified.
            </p>
         </div>
         <Button className="rounded-full px-10 h-12 font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20">
            Join Waitlist
         </Button>
      </div>
    </div>
  )
}
