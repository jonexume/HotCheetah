"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Compass, Layers, Crown, Zap, ArrowRight } from "lucide-react";

export default function DiscoverPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tiers, setTiers] = useState<any[]>([]);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } fetchTiers(); }, [user, loading]);
  async function fetchTiers() { const res = await fetch("/api/tiers"); const data = await res.json(); if (data.tiers) setTiers(data.tiers); }

  const tierColors: Record<string, string> = { "elite-bespoke": "from-amber-500 to-orange-600", "premium-standard": "from-blue-500 to-indigo-600", "mini": "from-emerald-500 to-teal-600", "digital-twin": "from-purple-500 to-pink-600", "membership": "from-rose-500 to-red-600" };
  const quickActions = [
    { icon: Compass, label: "Animals", href: "/animals", color: "text-emerald-400" },
    { icon: Layers, label: "Builds", href: "/builds", color: "text-blue-400" },
    { icon: Crown, label: "Premium", href: "/memberships", color: "text-amber-400" },
    { icon: Zap, label: "Chassis", href: "/chassis", color: "text-purple-400" },
  ];

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  return (
    <AppShell showSettings>
      <div className="px-4 py-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><h2 className="text-2xl font-bold text-white">Hello, {user?.name?.split(" ")[0] || "Explorer"} 👋</h2><p className="text-zinc-400 text-sm mt-1">Ready to discover your perfect companion?</p></motion.div>
        <div className="grid grid-cols-4 gap-3">{quickActions.map((a, i) => (<motion.div key={a.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}><Link href={a.href} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"><a.icon className={`w-5 h-5 ${a.color}`} /><span className="text-[10px] text-zinc-400 text-center">{a.label}</span></Link></motion.div>))}</div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card variant="premium" className="p-5"><div className="flex items-center justify-between"><div><h3 className="font-bold text-white mb-1">Start a New Build</h3><p className="text-xs text-zinc-400">Choose your tier and begin configuring</p></div><Link href="/chassis"><Button size="sm" variant="primary"><ArrowRight className="w-4 h-4" /></Button></Link></div></Card>
        </motion.div>
        <div><h3 className="text-lg font-bold text-white mb-3">Product Tiers</h3><div className="space-y-3">{tiers.map((tier, i) => (<motion.div key={tier.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}><Link href={`/chassis?tier=${tier.slug}`}><Card className="p-4 hover:border-zinc-700 transition-colors cursor-pointer"><div className="flex items-center gap-4"><div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tierColors[tier.slug] || "from-zinc-600 to-zinc-700"} flex items-center justify-center flex-shrink-0`}><span className="text-white font-bold text-xs">{tier.name.split(" ").map((w: string) => w[0]).join("")}</span></div><div className="flex-1 min-w-0"><div className="flex items-center gap-2"><h4 className="font-semibold text-white text-sm">{tier.name}</h4>{tier.slug === "elite-bespoke" && <Badge variant="premium">Elite</Badge>}</div><p className="text-xs text-zinc-400 truncate">{tier.description}</p><p className="text-xs text-amber-400 mt-0.5">{tier.price_range}</p></div><ArrowRight className="w-4 h-4 text-zinc-600 flex-shrink-0" /></div></Card></Link></motion.div>))}</div></div>
        <div><h3 className="text-lg font-bold text-white mb-3">Featured Creature</h3><Card variant="premium" className="overflow-hidden"><div className="relative h-40 bg-gradient-to-br from-purple-900/50 to-amber-900/50 flex items-center justify-center"><span className="text-6xl">🔥</span><Badge variant="mythical" className="absolute top-3 right-3">Mythical</Badge></div><CardContent className="pt-4"><h4 className="font-bold text-white">Phoenix</h4><p className="text-xs text-zinc-400 mt-1">Immortal firebird of rebirth - the ultimate legendary companion</p><Link href="/animals"><Button size="sm" variant="secondary" className="mt-3">Explore Creatures</Button></Link></CardContent></Card></div>
      </div>
    </AppShell>
  );
}
