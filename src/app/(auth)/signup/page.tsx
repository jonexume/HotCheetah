"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    const result = await signup(form);
    if (result.success) router.push("/onboarding"); else setError(result.error || "Signup failed");
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8"><ArrowLeft className="w-4 h-4" /><span className="text-sm">Back</span></Link>
      <motion.div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8"><h1 className="text-3xl font-bold text-white mb-2">Create Account</h1><p className="text-zinc-400">Join HotCheetah and design your dream companion</p></div>
        {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input id="name" label="Full Name" placeholder="Enter your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input id="email" label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input id="phone" label="Phone (optional)" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input id="password" label="Password" type="password" placeholder="At least 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <Button type="submit" size="xl" loading={loading}>Create Account</Button>
        </form>
        <p className="text-center text-sm text-zinc-500 mt-6">Already have an account? <Link href="/login" className="text-amber-400 hover:text-amber-300">Sign in</Link></p>
      </motion.div>
    </div>
  );
}
