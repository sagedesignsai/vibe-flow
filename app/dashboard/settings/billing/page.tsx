'use client'

import { 
  CreditCard, 
  CheckCircle2, 
  Zap, 
  ArrowRight, 
  Download,
  ShieldCheck,
  Globe,
  Clock,
  ExternalLink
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
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function BillingPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Billing & Plans</h1>
        <p className="text-muted-foreground">Manage your subscription and view your payment history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Current Plan Summary */}
         <Card className="lg:col-span-2 border-none shadow-sm bg-background rounded-3xl overflow-hidden flex flex-col">
            <CardHeader className="p-8 pb-4">
               <div className="flex items-center justify-between mb-4">
                  <Badge className="bg-primary/10 text-primary border-none font-black uppercase text-[10px]">Your Workspace</Badge>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Since March 2026</span>
               </div>
               <CardTitle className="text-4xl font-black uppercase tracking-tight">VibeFlow Pro</CardTitle>
               <CardDescription className="text-base font-medium mt-2">
                  Comprehensive tools for professional builders and creative teams.
               </CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-4 flex-1">
               <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                     {[
                       "Unlimited AI Synthesis",
                       "Custom Logic Node Engine",
                       "Priority Generation Queue",
                       "Advanced SVG Exports"
                     ].map((f, i) => (
                       <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="size-5 text-green-500 fill-current" />
                          <span className="font-bold text-sm">{f}</span>
                       </div>
                     ))}
                  </div>
                  <div className="bg-muted/30 rounded-2xl p-6 border border-border/40">
                     <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Billing Cycle</p>
                     <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-3xl font-black">$19</span>
                        <span className="text-sm font-bold text-muted-foreground">/mo</span>
                     </div>
                     <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                        Next charge of <span className="text-foreground font-bold">$19.00</span> on April 24, 2026.
                     </p>
                  </div>
               </div>
            </CardContent>
            <CardFooter className="p-8 pt-0 flex gap-3">
               <Button className="rounded-xl font-bold h-11 px-8 shadow-lg shadow-primary/20">Manage Subscription</Button>
               <Button variant="outline" className="rounded-xl font-bold h-11 border-muted">Change Plan</Button>
            </CardFooter>
         </Card>

         {/* Usage Metrics */}
         <Card className="border-none shadow-sm bg-slate-900 text-white rounded-3xl overflow-hidden flex flex-col">
            <CardHeader className="p-8">
               <div className="size-12 rounded-2xl bg-blue-500 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                  <Zap className="size-6 fill-current" />
               </div>
               <CardTitle className="text-xl font-black uppercase tracking-tight">Usage Limits</CardTitle>
               <CardDescription className="text-slate-400 font-medium">Your resources this month.</CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8 space-y-8 flex-1">
               <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                     <span>AI Tokens</span>
                     <span className="text-blue-400">8.2k / 10k</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-500 rounded-full" style={{ width: '82%' }} />
                  </div>
               </div>
               
               <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                     <span>Exports</span>
                     <span className="text-green-400">45 / 100</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                     <div className="h-full bg-green-500 rounded-full" style={{ width: '45%' }} />
                  </div>
               </div>

               <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <ShieldCheck className="size-5 text-blue-400" />
                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-relaxed">
                     Enterprise security features enabled
                  </p>
               </div>
            </CardContent>
         </Card>
      </div>

      {/* Invoices */}
      <div className="space-y-4 pt-4">
         <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black uppercase tracking-tight">Invoice History</h2>
            <Button variant="link" className="font-bold text-primary">View All Invoices</Button>
         </div>
         
         <div className="bg-background rounded-3xl border shadow-sm overflow-hidden">
            <Table>
               <TableHeader className="bg-muted/30">
                  <TableRow>
                     <TableHead className="font-black uppercase text-[9px] tracking-[0.2em] px-8">Invoice ID</TableHead>
                     <TableHead className="font-black uppercase text-[9px] tracking-[0.2em]">Amount</TableHead>
                     <TableHead className="font-black uppercase text-[9px] tracking-[0.2em]">Status</TableHead>
                     <TableHead className="font-black uppercase text-[9px] tracking-[0.2em]">Date</TableHead>
                     <TableHead className="text-right px-8 font-black uppercase text-[9px] tracking-[0.2em]">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {[
                    { id: 'INV-2026-001', amount: '$19.00', status: 'Paid', date: 'Mar 24, 2026' },
                    { id: 'INV-2026-002', amount: '$19.00', status: 'Paid', date: 'Feb 24, 2026' },
                    { id: 'INV-2026-003', amount: '$19.00', status: 'Paid', date: 'Jan 24, 2026' }
                  ].map((inv) => (
                    <TableRow key={inv.id} className="hover:bg-muted/20 transition-colors">
                       <TableCell className="px-8 py-5 font-bold text-sm">{inv.id}</TableCell>
                       <TableCell className="font-black text-sm">{inv.amount}</TableCell>
                       <TableCell>
                          <Badge variant="outline" className="bg-green-500/5 text-green-600 border-green-200/50 font-black text-[9px] uppercase px-2 py-0.5">
                             {inv.status}
                          </Badge>
                       </TableCell>
                       <TableCell className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{inv.date}</TableCell>
                       <TableCell className="text-right px-8">
                          <Button variant="ghost" size="icon" className="size-9 rounded-xl hover:bg-primary/5">
                             <Download className="size-4" />
                          </Button>
                       </TableCell>
                    </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>
      </div>

      {/* External Integration Info */}
      <div className="p-8 rounded-[2.5rem] bg-muted/30 border-2 border-dashed border-border/60 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="flex items-center gap-6">
            <div className="size-16 rounded-3xl bg-background flex items-center justify-center shadow-xl border border-border/40">
               <Globe className="size-8 text-primary" />
            </div>
            <div>
               <h3 className="text-lg font-black uppercase tracking-tight">External Payouts</h3>
               <p className="text-sm text-muted-foreground font-medium max-w-sm">
                  Connecting to Stripe for automated billing management and secure transactions.
               </p>
            </div>
         </div>
         <Button variant="outline" className="rounded-full px-8 font-black text-[10px] uppercase tracking-widest h-12 bg-background shadow-md">
            Configure Gateway <ExternalLink className="ml-2 size-3" />
         </Button>
      </div>
    </div>
  )
}
