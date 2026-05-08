"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    const result = await login(form.email, form.password);
    if (result.success) router.push("/discover"); else setError(result.error || "Login failed");
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8"><ArrowLeft className="w-4 h-4" /><span className="text-sm">Back</span></Link>
      <motion.div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8"><h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1><p className="text-zinc-400">Sign in to continue your journey</p></div>
        {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input id="email" label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input id="password" label="Password" type="password" placeholder="Your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <Button type="submit" size="xl" loading={loading}>Sign In</Button>
        </form>
        <p className="text-center text-sm text-zinc-500 mt-6">Don&apos;t have an account? <Link href="/signup" className="text-amber-400 hover:text-amber-300">Create one</Link></p>
        <div className="mt-8 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800"><p className="text-xs text-zinc-500 mb-1">Demo Admin:</p><p className="text-xs text-zinc-400">admin@hotcheetah.com / admin123</p></div>
      </motion.div>
    </div>
  );
}
