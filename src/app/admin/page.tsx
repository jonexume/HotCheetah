"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context";
import { Users, Layers, MessageSquare, BarChart3, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";

type Tab = "stats" | "users" | "builds" | "submissions" | "animals" | "chassis";

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("stats");
  const [data, setData] = useState<any>(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => { if (!loading && (!user || user.role !== "admin")) { router.push("/discover"); return; } if (user) fetchData(tab); }, [user, loading, tab]);
  async function fetchData(resource: string) { setFetching(true); const res = await fetch(`/api/admin?resource=${resource}`); setData(await res.json()); setFetching(false); }
  async function updateResource(resource: string, id: string, updates: any) { await fetch("/api/admin", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ resource, id, ...updates }) }); fetchData(tab); }

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  const tabs: { key: Tab; label: string; icon: any }[] = [{ key: "stats", label: "Overview", icon: BarChart3 }, { key: "users", label: "Users", icon: Users }, { key: "builds", label: "Builds", icon: Layers }, { key: "submissions", label: "Requests", icon: MessageSquare }, { key: "animals", label: "Animals", icon: Layers }, { key: "chassis", label: "Chassis", icon: Layers }];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/50"><div className="flex items-center justify-between px-4 py-3 max-w-4xl mx-auto"><div className="flex items-center gap-3"><Link href="/profile" className="p-1.5 rounded-lg hover:bg-zinc-800"><ArrowLeft className="w-5 h-5 text-zinc-300" /></Link><h1 className="text-lg font-bold text-white">Admin Dashboard</h1></div><button onClick={() => fetchData(tab)} className="p-2 rounded-lg hover:bg-zinc-800"><RefreshCw className={`w-4 h-4 text-zinc-400 ${fetching ? "animate-spin" : ""}`} /></button></div></header>
      <div className="border-b border-zinc-800 overflow-x-auto"><div className="flex gap-1 px-4 max-w-4xl mx-auto">{tabs.map(t => <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${tab === t.key ? "border-amber-500 text-amber-400" : "border-transparent text-zinc-500 hover:text-zinc-300"}`}><t.icon className="w-3.5 h-3.5" />{t.label}</button>)}</div></div>
      <main className="max-w-4xl mx-auto px-4 py-6">
        {fetching && !data ? <div className="text-center py-12 text-zinc-500">Loading...</div> : (<>
          {tab === "stats" && data?.stats && <div className="grid grid-cols-2 gap-3">{[{ label: "Users", value: data.stats.userCount, color: "text-blue-400" }, { label: "Builds", value: data.stats.buildCount, color: "text-emerald-400" }, { label: "Submissions", value: data.stats.submissionCount, color: "text-purple-400" }, { label: "Pending", value: data.stats.pendingCount, color: "text-amber-400" }].map(s => <Card key={s.label} className="p-4"><p className="text-xs text-zinc-500">{s.label}</p><p className={`text-2xl font-bold ${s.color}`}>{s.value}</p></Card>)}</div>}
          {tab === "users" && data?.users && <div className="space-y-2">{data.users.map((u: any) => <Card key={u.id} className="p-3"><div className="flex items-center justify-between"><div><h4 className="font-medium text-white text-sm">{u.name || "Unknown"}</h4><p className="text-xs text-zinc-400">{u.email}</p></div><div className="flex items-center gap-2"><Badge>{u.role}</Badge>{u.preference_category && <Badge variant="premium">{u.preference_category}</Badge>}</div></div></Card>)}</div>}
          {tab === "builds" && data?.builds && <div className="space-y-2">{data.builds.length === 0 ? <p className="text-center py-8 text-zinc-500">No builds</p> : data.builds.map((b: any) => <Card key={b.id} className="p-3"><div className="flex items-center justify-between"><div><h4 className="font-medium text-white text-sm">{b.name}</h4><p className="text-xs text-zinc-400">{b.user_name} • {b.tier_name}</p></div><Badge variant={b.status==="submitted"?"success":"warning"}>{b.status}</Badge></div></Card>)}</div>}
          {tab === "submissions" && data?.submissions && <div className="space-y-2">{data.submissions.length === 0 ? <p className="text-center py-8 text-zinc-500">No submissions</p> : data.submissions.map((s: any) => <Card key={s.id} className="p-3"><div className="flex items-center justify-between mb-2"><div><h4 className="font-medium text-white text-sm capitalize">{s.type.replace("_"," ")}</h4><p className="text-xs text-zinc-400">{s.user_name}</p></div><Badge variant={s.status==="pending"?"warning":"success"}>{s.status}</Badge></div>{s.status==="pending"&&<div className="flex gap-2"><Button size="sm" variant="primary" onClick={()=>updateResource("submission",s.id,{status:"approved"})}>Approve</Button><Button size="sm" variant="ghost" onClick={()=>updateResource("submission",s.id,{status:"cancelled"})}>Reject</Button></div>}</Card>)}</div>}
          {tab === "animals" && data?.animals && <div className="space-y-2">{data.animals.map((a: any) => <Card key={a.id} className="p-3"><div className="flex items-center justify-between"><div><div className="flex items-center gap-2"><h4 className="font-medium text-white text-sm">{a.name}</h4><Badge variant={a.rarity==="mythical"?"mythical":a.rarity==="rare"?"rare":"default"}>{a.rarity}</Badge></div><p className="text-xs text-zinc-400">{a.category}</p></div><div className="flex items-center gap-2"><button onClick={()=>updateResource("animal",a.id,{is_premium:!a.is_premium})} className={`text-xs px-2 py-1 rounded ${a.is_premium?"bg-amber-500/20 text-amber-400":"bg-zinc-800 text-zinc-500"}`}>{a.is_premium?"Premium":"Standard"}</button><button onClick={()=>updateResource("animal",a.id,{is_available:!a.is_available})} className={`text-xs px-2 py-1 rounded ${a.is_available?"bg-emerald-500/20 text-emerald-400":"bg-red-500/20 text-red-400"}`}>{a.is_available?"Active":"Hidden"}</button></div></div></Card>)}</div>}
          {tab === "chassis" && data?.chassis && <div className="space-y-2">{data.chassis.map((c: any) => <Card key={c.id} className="p-3"><div className="flex items-center justify-between"><div><h4 className="font-medium text-white text-sm">{c.name}</h4><p className="text-xs text-zinc-400">{c.tier_name} • {c.category}</p></div><button onClick={()=>updateResource("chassis",c.id,{is_available:!c.is_available})} className={`text-xs px-2 py-1 rounded ${c.is_available?"bg-emerald-500/20 text-emerald-400":"bg-red-500/20 text-red-400"}`}>{c.is_available?"Active":"Hidden"}</button></div></Card>)}</div>}
        </>)}
      </main>
    </div>
  );
}
