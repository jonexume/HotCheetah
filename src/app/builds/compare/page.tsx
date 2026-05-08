"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";

export default function ComparePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [builds, setBuilds] = useState<any[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } if (user) fetchBuilds(); }, [user, loading]);
  async function fetchBuilds() { const res = await fetch("/api/builds"); const data = await res.json(); if (data.builds) setBuilds(data.builds); }

  function toggleSelect(id: string) { setSelected(prev => prev.includes(id) ? prev.filter(s => s !== id) : prev.length < 2 ? [...prev, id] : prev); }

  const compareBuilds = builds.filter(b => selected.includes(b.id));
  const fields = [{ key: "tier_name", label: "Tier" }, { key: "chassis_name", label: "Chassis" }, { key: "animal_name", label: "Animal" }, { key: "speech", label: "Speech" }, { key: "build_type", label: "Build Type" }, { key: "body_movement", label: "Movement" }, { key: "exterior_finish", label: "Finish" }, { key: "personality", label: "Personality" }, { key: "intelligence", label: "Intelligence" }, { key: "safety_mode", label: "Safety" }];

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  return (
    <AppShell title="Compare Builds" showBack backHref="/builds">
      <div className="px-4 py-6 space-y-4">
        {selected.length < 2 ? (<>
          <p className="text-sm text-zinc-400">Select 2 builds to compare ({selected.length}/2)</p>
          <div className="space-y-2">{builds.map(b => (
            <motion.button key={b.id} whileTap={{ scale: 0.97 }} onClick={() => toggleSelect(b.id)} className={`w-full p-4 rounded-xl border text-left transition-all ${selected.includes(b.id) ? "border-amber-500 bg-amber-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"}`}>
              <h4 className="font-medium text-white">{b.name}</h4><p className="text-xs text-zinc-400 mt-0.5">{b.tier_name} • {b.animal_name || "No animal"}</p>
            </motion.button>
          ))}</div>
        </>) : (<div>
          <div className="grid grid-cols-2 gap-2 mb-4">{compareBuilds.map(b => <Card key={b.id} className="p-3 text-center"><h4 className="font-semibold text-white text-xs truncate">{b.name}</h4><Badge variant="default" className="mt-1 text-[10px]">{b.status}</Badge></Card>)}</div>
          <Card className="divide-y divide-zinc-800">{fields.map(f => <div key={f.key} className="grid grid-cols-3 px-3 py-2.5 text-xs"><span className="text-zinc-500 font-medium">{f.label}</span><span className="text-white text-center capitalize">{(compareBuilds[0]?.[f.key] || "—").replace(/_/g, " ")}</span><span className="text-white text-center capitalize">{(compareBuilds[1]?.[f.key] || "—").replace(/_/g, " ")}</span></div>)}</Card>
          <button onClick={() => setSelected([])} className="w-full mt-4 py-2 text-sm text-zinc-400 hover:text-white">Change selection</button>
        </div>)}
      </div>
    </AppShell>
  );
}
