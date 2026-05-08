"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuth } from "@/lib/context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SplashPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => { if (!loading && user) router.push("/discover"); }, [user, loading, router]);

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute top-1/4 -left-20 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 4, repeat: Infinity }} />
        <motion.div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[140px]" animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity }} />
      </div>
      <motion.div className="relative z-10 text-center max-w-sm" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <motion.div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-orange-500/30" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}>
          <span className="text-4xl font-black text-white">HC</span>
        </motion.div>
        <motion.h1 className="text-4xl font-black mb-3 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>HotCheetah</motion.h1>
        <motion.p className="text-zinc-400 text-lg mb-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>Luxury Robotic Companions</motion.p>
        <motion.p className="text-zinc-500 text-sm mb-10 leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>Configure your dream robotic animal. Swipe through exotic creatures, customize every detail, and bring your vision to life.</motion.p>
        <motion.div className="space-y-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          <Link href="/signup"><Button size="xl" variant="primary">Get Started</Button></Link>
          <Link href="/login" className="block"><Button size="xl" variant="ghost">I already have an account</Button></Link>
        </motion.div>
        <motion.p className="text-xs text-zinc-600 mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>From digital companions to elite bespoke creations</motion.p>
      </motion.div>
    </div>
  );
}
