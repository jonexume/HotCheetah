"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { Check, Crown, Star, Zap } from "lucide-react";

const tierIcons: Record<string, any> = { standard: Star, premium: Crown, elite: Zap };
const tierColors: Record<string, string> = { standard: "from-blue-500 to-blue-600", premium: "from-purple-500 to-pink-600", elite: "from-amber-500 to-orange-600" };

export default function MembershipsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [plans, setPlans] = useState<any[]>([]);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } fetchPlans(); }, [user, loading]);
  async function fetchPlans() { const res = await fetch("/api/memberships"); const data = await res.json(); if (data.plans) setPlans(data.plans); }

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  return (
    <AppShell title="Memberships" showBack backHref="/discover">
      <div className="px-4 py-6 space-y-6">
        <div><h2 className="text-2xl font-bold text-white mb-1">Unlock More</h2><p className="text-sm text-zinc-400">Choose a membership for exclusive features</p></div>
        <div className="space-y-4">{plans.map((plan, i) => {
          const Icon = tierIcons[plan.tier] || Star;
          const features = JSON.parse(plan.features || "[]");
          const isPopular = plan.tier === "premium";
          return (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}>
              <Card variant={isPopular ? "premium" : "default"} className="relative">
                {isPopular && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><Badge variant="premium">Most Popular</Badge></div>}
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3"><div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tierColors[plan.tier]} flex items-center justify-center`}><Icon className="w-5 h-5 text-white" /></div><div><h3 className="font-bold text-white">{plan.name}</h3><p className="text-xs text-zinc-400">{plan.description}</p></div></div>
                  <div className="mb-4"><span className="text-3xl font-black text-white">{plan.price}</span></div>
                  <ul className="space-y-2">{features.map((f: string, fi: number) => <li key={fi} className="flex items-center gap-2 text-sm text-zinc-300"><Check className="w-4 h-4 text-emerald-400 flex-shrink-0" /><span>{f}</span></li>)}</ul>
                </CardContent>
                <CardFooter><Button size="lg" variant={isPopular ? "primary" : "secondary"} className="w-full" onClick={() => alert(`"${plan.name}" subscription flow (demo)`)}>Choose Plan</Button></CardFooter>
              </Card>
            </motion.div>
          );
        })}</div>
        <div className="mt-8"><h3 className="text-lg font-bold text-white mb-3">Upgrade Packs</h3><div className="grid grid-cols-2 gap-3">{[{ name: "Voice Pack", price: "$49", desc: "Premium voices" }, { name: "Motion Pack", price: "$79", desc: "Advanced movement" }, { name: "Skin Pack", price: "$39", desc: "Exclusive finishes" }, { name: "Intelligence+", price: "$99", desc: "Enhanced AI" }].map((p, i) => <Card key={i} className="p-3"><h4 className="font-semibold text-white text-sm">{p.name}</h4><p className="text-xs text-zinc-400 mt-0.5">{p.desc}</p><p className="text-amber-400 font-bold text-sm mt-2">{p.price}</p></Card>)}</div></div>
      </div>
    </AppShell>
  );
}
