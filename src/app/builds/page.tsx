"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BuildsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [builds, setBuilds] = useState<any[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } if (user) fetchBuilds(); }, [user, loading]);
  async function fetchBuilds() { const res = await fetch("/api/builds"); const data = await res.json(); if (data.builds) setBuilds(data.builds); setFetching(false); }

  const statusVariant: Record<string, "default" | "success" | "warning" | "premium"> = { draft: "warning", complete: "success", submitted: "premium", archived: "default" };

  if (loading || fetching) return <AppShell title="My Builds" showSettings><div className="flex items-center justify-center h-64"><div className="animate-pulse text-zinc-500">Loading...</div></div></AppShell>;

  return (
    <AppShell title="My Builds" showSettings>
      <div className="px-4 py-6 space-y-4">
        <Link href="/chassis"><Button size="lg" variant="primary" className="w-full"><Plus className="w-4 h-4 mr-2" />Start New Build</Button></Link>
        {builds.length >= 2 && <Link href="/builds/compare"><Button size="lg" variant="secondary" className="w-full">Compare Builds</Button></Link>}
        {builds.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12"><div className="w-16 h-16 mx-auto bg-zinc-800 rounded-full flex items-center justify-center mb-4"><span className="text-2xl">🦾</span></div><h3 className="text-lg font-bold text-white mb-1">No builds yet</h3><p className="text-sm text-zinc-400">Start configuring your dream companion</p></motion.div>
        ) : (<div className="space-y-3">{builds.map((build, i) => (
          <motion.div key={build.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Link href={`/summary?id=${build.id}`}><Card className="p-4 hover:border-zinc-700 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2"><h4 className="font-semibold text-white text-sm">{build.name}</h4><Badge variant={statusVariant[build.status] || "default"}>{build.status}</Badge></div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">{build.tier_name && <span>{build.tier_name}</span>}{build.animal_name && <><span>•</span><span>{build.animal_name}</span></>}</div>
              <Progress value={build.progress} />
            </Card></Link>
          </motion.div>
        ))}</div>)}
      </div>
    </AppShell>
  );
}
