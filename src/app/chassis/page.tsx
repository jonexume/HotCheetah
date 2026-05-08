"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { SwipeDeck } from "@/components/swipe/SwipeDeck";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Wrapper() { return <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>}><Content /></Suspense>; }

const gradients: Record<string, string> = { quadruped: "from-amber-900/60 via-zinc-900 to-zinc-950", serpentine: "from-emerald-900/60 via-zinc-900 to-zinc-950", avian: "from-sky-900/60 via-zinc-900 to-zinc-950" };

function Content() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [chassis, setChassis] = useState<any[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [tiers, setTiers] = useState<any[]>([]);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } fetchTiers(); }, [user, loading]);
  useEffect(() => { if (selectedTier) fetchChassis(); }, [selectedTier]);

  async function fetchTiers() { const res = await fetch("/api/tiers"); const data = await res.json(); if (data.tiers) { setTiers(data.tiers); const tp = searchParams.get("tier"); if (tp) { const t = data.tiers.find((t: any) => t.slug === tp); if (t) setSelectedTier(t.id); } } }
  async function fetchChassis() { const res = await fetch(`/api/chassis?tierId=${selectedTier}`); const data = await res.json(); if (data.chassis) setChassis(data.chassis); }

  const deckItems = chassis.map(c => ({ id: c.id, title: c.name, subtitle: `${c.category} • ${c.size}`, description: c.description, badges: [{ label: c.category, variant: "default" as any }, ...(c.is_premium ? [{ label: "Premium", variant: "premium" as any }] : [])], gradient: gradients[c.category] || "from-zinc-800 via-zinc-900 to-black" }));

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  if (!selectedTier) return (
    <AppShell title="Select Your Tier" showBack backHref="/discover">
      <div className="px-4 py-6 space-y-3"><p className="text-zinc-400 text-sm mb-4">Choose a tier to see available chassis frames</p>
        {tiers.map(tier => (<motion.button key={tier.id} whileTap={{ scale: 0.97 }} onClick={() => setSelectedTier(tier.id)} className="w-full p-4 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-zinc-700 text-left transition-all"><h3 className="font-semibold text-white">{tier.name}</h3><p className="text-xs text-zinc-400 mt-1">{tier.description}</p><p className="text-xs text-amber-400 mt-1">{tier.price_range}</p></motion.button>))}
      </div>
    </AppShell>
  );

  return (
    <AppShell title="Choose Chassis" showBack backHref="/discover">
      <div className="px-4 py-4 h-[calc(100vh-140px)] relative">
        {chassis.length > 0 ? (<><SwipeDeck items={deckItems} onSwipeLeft={() => {}} onSwipeRight={(id) => setSelected(id)} emptyMessage="You've seen all chassis!" />
          {selected && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-4 left-4 right-4"><Button size="xl" onClick={() => router.push(`/customize?chassis=${selected}&tier=${selectedTier}`)}>Continue with Selection</Button></motion.div>}
        </>) : (<div className="flex items-center justify-center h-full"><div className="animate-pulse text-zinc-500">Loading chassis...</div></div>)}
      </div>
    </AppShell>
  );
}
