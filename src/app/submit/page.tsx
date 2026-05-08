"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { Check, MessageSquare, ShoppingCart, Clock, Zap, Sparkles, TrendingUp } from "lucide-react";

export default function Wrapper() { return <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>}><Content /></Suspense>; }

const types = [
  { value: "quote", label: "Request Quote", desc: "Get a detailed price estimate", icon: MessageSquare, color: "text-blue-400" },
  { value: "preorder", label: "Preorder", desc: "Reserve your production spot", icon: ShoppingCart, color: "text-emerald-400" },
  { value: "concierge", label: "Concierge Consultation", desc: "Schedule a 1-on-1 session", icon: Sparkles, color: "text-amber-400" },
  { value: "digital_activation", label: "Digital Activation", desc: "Activate digital twin now", icon: Zap, color: "text-purple-400" },
  { value: "waitlist", label: "Join Waitlist", desc: "Be notified when available", icon: Clock, color: "text-cyan-400" },
  { value: "lease", label: "Lease Interest", desc: "Explore leasing options", icon: TrendingUp, color: "text-pink-400" },
  { value: "upgrade", label: "Future Upgrade", desc: "Start now, upgrade later", icon: TrendingUp, color: "text-orange-400" },
];

function Content() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const buildId = searchParams.get("buildId");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    if (!selectedType) return;
    setSubmitting(true);
    const res = await fetch("/api/submissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ buildId, type: selectedType, notes }) });
    if (res.ok) setSuccess(true);
    setSubmitting(false);
  }

  if (success) return (
    <AppShell title="Submitted" showBack backHref="/builds">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="px-4 py-16 text-center">
        <div className="w-20 h-20 mx-auto bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center mb-6"><Check className="w-10 h-10 text-emerald-400" /></div>
        <h2 className="text-2xl font-bold text-white mb-2">Submission Received!</h2><p className="text-zinc-400 mb-8">Our team will review within 24-48 hours.</p>
        <Button onClick={() => router.push("/builds")} size="xl" variant="secondary">Back to Builds</Button>
      </motion.div>
    </AppShell>
  );

  return (
    <AppShell title="Submit Build" showBack backHref={buildId ? `/summary?id=${buildId}` : "/builds"}>
      <div className="px-4 py-6 space-y-4">
        <p className="text-sm text-zinc-400">How would you like to proceed?</p>
        <div className="space-y-2">{types.map(type => (
          <motion.button key={type.value} whileTap={{ scale: 0.97 }} onClick={() => setSelectedType(type.value)} className={`w-full p-4 rounded-xl border text-left transition-all ${selectedType === type.value ? "border-amber-500 bg-amber-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"}`}>
            <div className="flex items-center gap-3"><type.icon className={`w-5 h-5 ${type.color} flex-shrink-0`} /><div className="flex-1"><h4 className="font-medium text-white text-sm">{type.label}</h4><p className="text-xs text-zinc-400">{type.desc}</p></div>{selectedType === type.value && <Check className="w-4 h-4 text-amber-500 flex-shrink-0" />}</div>
          </motion.button>
        ))}</div>
        <div><label className="block text-sm font-medium text-zinc-300 mb-1.5">Notes (optional)</label><textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any special requests..." className="w-full px-4 py-3 bg-zinc-900/80 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none h-24" /></div>
        <Button size="xl" onClick={handleSubmit} disabled={!selectedType} loading={submitting}>Submit Request</Button>
      </div>
    </AppShell>
  );
}
