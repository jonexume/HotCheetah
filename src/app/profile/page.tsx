"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/context";
import { motion } from "framer-motion";
import { User, Mail, Phone, LogOut, Shield } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const { user, loading, logout, updateUser } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } if (user) { setForm({ name: user.name || "", phone: "" }); fetchProfile(); } }, [user, loading]);
  async function fetchProfile() { const res = await fetch("/api/users"); const data = await res.json(); if (data.user) setForm({ name: data.user.name || "", phone: data.user.phone || "" }); }
  async function handleSave() { setSaving(true); await fetch("/api/users", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); updateUser({ name: form.name }); setEditing(false); setSaving(false); }
  async function handleLogout() { await logout(); router.push("/"); }

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  return (
    <AppShell title="Profile" showBack backHref="/discover">
      <div className="px-4 py-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mb-3"><span className="text-2xl font-bold text-white">{user?.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "?"}</span></div>
          <h2 className="text-xl font-bold text-white">{user?.name || "User"}</h2><p className="text-sm text-zinc-400">{user?.email}</p>
          <div className="flex justify-center gap-2 mt-2"><Badge>{user?.role}</Badge>{user?.preferenceCategory && <Badge variant="premium">{user.preferenceCategory}</Badge>}</div>
        </motion.div>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-white">Personal Info</h3><button onClick={() => setEditing(!editing)} className="text-xs text-amber-400 hover:text-amber-300">{editing ? "Cancel" : "Edit"}</button></div>
          {editing ? (<div className="space-y-3"><Input id="name" label="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><Input id="phone" label="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /><Button size="md" onClick={handleSave} loading={saving}>Save</Button></div>
          ) : (<div className="space-y-3"><div className="flex items-center gap-3 text-sm"><User className="w-4 h-4 text-zinc-500" /><span className="text-zinc-300">{user?.name || "Not set"}</span></div><div className="flex items-center gap-3 text-sm"><Mail className="w-4 h-4 text-zinc-500" /><span className="text-zinc-300">{user?.email}</span></div><div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4 text-zinc-500" /><span className="text-zinc-300">{form.phone || "Not set"}</span></div></div>)}
        </Card>
        {user?.role === "admin" && <Link href="/admin"><Card className="p-4 border-amber-500/30 hover:border-amber-500/50 transition-colors cursor-pointer"><div className="flex items-center gap-3"><Shield className="w-5 h-5 text-amber-400" /><div><h4 className="font-semibold text-white text-sm">Admin Dashboard</h4><p className="text-xs text-zinc-400">Manage users, builds, submissions</p></div></div></Card></Link>}
        <Button variant="danger" size="lg" className="w-full" onClick={handleLogout}><LogOut className="w-4 h-4 mr-2" />Sign Out</Button>
      </div>
    </AppShell>
  );
}
