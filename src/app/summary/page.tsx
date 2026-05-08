"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { Share2, Copy, Send } from "lucide-react";
import Link from "next/link";

export default function Wrapper() { return <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>}><Content /></Suspense>; }

function Content() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const buildId = searchParams.get("id");
  const [build, setBuild] = useState<any>(null);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } if (buildId) fetchBuild(); }, [user, loading, buildId]);
  async function fetchBuild() { const res = await fetch("/api/builds"); const data = await res.json(); if (data.builds) { const found = data.builds.find((b: any) => b.id === buildId); if (found) setBuild(found); } }

  if (loading || !build) return <AppShell title="Build Summary" showBack backHref="/builds"><div className="flex items-center justify-center h-64"><div className="animate-pulse text-zinc-500">Loading build...</div></div></AppShell>;

  const details = [{ label: "Tier", value: build.tier_name }, { label: "Chassis", value: build.chassis_name || "Not selected" }, { label: "Animal", value: build.animal_name || "Not selected" }, { label: "Speech", value: build.speech || "Not set" }, { label: "Build Type", value: build.build_type || "Not set" }, { label: "Movement", value: build.body_movement || "Not set" }, { label: "Finish", value: build.exterior_finish || "Not set" }, { label: "Personality", value: build.personality || "Not set" }, { label: "Intelligence", value: build.intelligence || "Not set" }, { label: "Safety", value: build.safety_mode || "Not set" }];

  return (
    <AppShell title="Build Summary" showBack backHref="/builds">
      <div className="px-4 py-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card variant="premium" className="p-5"><div className="flex items-center justify-between mb-3"><h2 className="text-xl font-bold text-white">{build.name}</h2><Badge variant={build.status === "submitted" ? "success" : "warning"}>{build.status}</Badge></div><Progress value={build.progress} showLabel /></Card>
        </motion.div>
        <div><h3 className="text-lg font-bold text-white mb-3">Configuration</h3><Card className="divide-y divide-zinc-800">{details.map((item, i) => <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center justify-between px-4 py-3"><span className="text-sm text-zinc-400">{item.label}</span><span className="text-sm text-white font-medium capitalize">{item.value?.replace(/_/g, " ")}</span></motion.div>)}</Card></div>
        <div className="space-y-3">
          <Link href={`/submit?buildId=${build.id}`}><Button size="xl" variant="primary"><Send className="w-4 h-4 mr-2" />Submit for Review</Button></Link>
          <div className="flex gap-3"><Button size="lg" variant="secondary" className="flex-1" onClick={() => alert("Build duplicated!")}><Copy className="w-4 h-4 mr-1" /> Duplicate</Button><Button size="lg" variant="secondary" className="flex-1" onClick={() => alert("Share link copied!")}><Share2 className="w-4 h-4 mr-1" /> Share</Button></div>
        </div>
      </div>
    </AppShell>
  );
}
