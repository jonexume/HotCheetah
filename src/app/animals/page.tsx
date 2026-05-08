"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { SwipeDeck } from "@/components/swipe/SwipeDeck";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const categoryGradients: Record<string, string> = { mammal: "from-amber-900/80 via-zinc-900 to-zinc-950", mythical_mammal: "from-purple-900/80 via-zinc-900 to-zinc-950", reptile: "from-emerald-900/80 via-zinc-900 to-zinc-950", bird: "from-sky-900/80 via-zinc-900 to-zinc-950", mythical_bird: "from-orange-900/80 via-zinc-900 to-zinc-950" };
const rarityVariant: Record<string, "default" | "rare" | "mythical" | "premium"> = { common: "default", rare: "rare", legendary: "premium", mythical: "mythical" };

export default function AnimalsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [animals, setAnimals] = useState<any[]>([]);
  const [liked, setLiked] = useState<string[]>([]);
  const [showDetail, setShowDetail] = useState<any>(null);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } fetchAnimals(); }, [user, loading]);
  async function fetchAnimals() { const res = await fetch("/api/animals"); const data = await res.json(); if (data.animals) setAnimals(data.animals); }

  const deckItems = animals.map((a) => ({ id: a.id, title: a.name, subtitle: `${a.category.replace("_", " ")} • ${a.sub_category}`, description: a.description, badges: [{ label: a.rarity, variant: rarityVariant[a.rarity] || "default" as any }, ...(a.is_premium ? [{ label: "Premium", variant: "premium" as any }] : [])], gradient: categoryGradients[a.category] || "from-zinc-800 via-zinc-900 to-black" }));

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  return (
    <AppShell title="Discover Animals" showBack backHref="/discover">
      <div className="px-4 py-4 h-[calc(100vh-140px)] relative">
        {animals.length > 0 ? (<SwipeDeck items={deckItems} onSwipeLeft={() => {}} onSwipeRight={(id) => setLiked(p => [...p, id])} onTap={(id) => setShowDetail(animals.find(a => a.id === id))} emptyMessage="You've seen all creatures!" />) : (<div className="flex items-center justify-center h-full"><div className="animate-pulse text-zinc-500">Loading creatures...</div></div>)}
        {liked.length > 0 && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-700 rounded-full px-4 py-2"><span className="text-sm text-zinc-300">❤️ {liked.length} liked</span></motion.div>}
      </div>
      {showDetail && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center" onClick={() => setShowDetail(null)}>
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} className="w-full max-w-lg bg-zinc-900 rounded-t-3xl p-6 max-h-[70vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-1 bg-zinc-700 rounded-full mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white text-center">{showDetail.name}</h2>
            <div className="flex justify-center gap-2 mt-2"><Badge variant={rarityVariant[showDetail.rarity] || "default"}>{showDetail.rarity}</Badge><Badge>{showDetail.category.replace("_", " ")}</Badge></div>
            <p className="text-zinc-400 text-center mt-3">{showDetail.description}</p>
            <button onClick={() => setShowDetail(null)} className="w-full mt-4 py-3 rounded-xl bg-zinc-800 text-zinc-300 font-medium hover:bg-zinc-700 transition-colors">Close</button>
          </motion.div>
        </motion.div>
      )}
    </AppShell>
  );
}
