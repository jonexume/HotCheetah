"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context";
import { Sparkles, Shield, Smartphone, Ghost, Users } from "lucide-react";

const categories = [
  { id: "Exotic", icon: Sparkles, title: "Exotic", description: "Rare creatures - reptiles, predators, unique species", gradient: "from-emerald-500 to-teal-600" },
  { id: "Mythical", icon: Ghost, title: "Mythical", description: "Legendary creatures - Phoenix, Dire Wolf, and more", gradient: "from-purple-500 to-pink-600" },
  { id: "Compact", icon: Smartphone, title: "Compact", description: "Smaller, desk-friendly companions", gradient: "from-blue-500 to-cyan-600" },
  { id: "DigitalTwin", icon: Shield, title: "Digital Twin", description: "Virtual-first with digital progression", gradient: "from-indigo-500 to-violet-600" },
  { id: "Family", icon: Users, title: "Family", description: "Safe, gentle companions for families", gradient: "from-amber-500 to-orange-600" },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();
  const { updateUser } = useAuth();

  async function handleContinue() {
    if (step === 0) { setStep(1); }
    else if (step === 1 && selected) {
      await fetch("/api/users", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ preferenceCategory: selected }) });
      updateUser({ preferenceCategory: selected });
      setStep(2);
    } else if (step === 2) { router.push("/discover"); }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col px-6 py-8">
      <div className="flex justify-center gap-2 mb-8">{[0,1,2].map(i => <div key={i} className={`w-2 h-2 rounded-full ${i <= step ? "bg-amber-500" : "bg-zinc-700"}`} />)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="flex-1 flex flex-col max-w-sm mx-auto w-full">
          {step === 0 && (<><div className="mb-6"><h1 className="text-2xl font-bold text-white mb-1">Welcome to HotCheetah</h1><p className="text-zinc-400">Let&apos;s find your perfect robotic companion</p></div>
            <div className="flex-1 flex flex-col justify-center space-y-4">
              <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800"><h3 className="font-semibold text-white mb-2">Swipe to Discover</h3><p className="text-sm text-zinc-400">Explore chassis frames and animal types with swipe interactions</p></div>
              <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800"><h3 className="font-semibold text-white mb-2">Customize Everything</h3><p className="text-sm text-zinc-400">From speech to movement, make every aspect uniquely yours</p></div>
              <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800"><h3 className="font-semibold text-white mb-2">Multiple Tiers</h3><p className="text-sm text-zinc-400">From digital companions ($99) to elite bespoke ($250K+)</p></div>
            </div></>)}
          {step === 1 && (<><div className="mb-6"><h1 className="text-2xl font-bold text-white mb-1">What excites you most?</h1><p className="text-zinc-400">This helps us curate your experience</p></div>
            <div className="flex-1 space-y-3">{categories.map(cat => (
              <motion.button key={cat.id} whileTap={{ scale: 0.97 }} onClick={() => setSelected(cat.id)} className={`w-full p-4 rounded-2xl border text-left transition-all ${selected === cat.id ? "border-amber-500 bg-amber-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center flex-shrink-0`}><cat.icon className="w-5 h-5 text-white" /></div>
                  <div><h3 className="font-semibold text-white">{cat.title}</h3><p className="text-xs text-zinc-400 mt-0.5">{cat.description}</p></div>
                </div>
              </motion.button>
            ))}</div></>)}
          {step === 2 && (<div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6"><Sparkles className="w-10 h-10 text-white" /></motion.div>
            <h2 className="text-xl font-bold text-white mb-2">Perfect!</h2><p className="text-zinc-400 text-sm">We&apos;ve personalized your experience. Start exploring.</p>
          </div>)}
        </motion.div>
      </AnimatePresence>
      <div className="mt-6 max-w-sm mx-auto w-full">
        <Button size="xl" onClick={handleContinue} disabled={step === 1 && !selected}>{step === 2 ? "Start Exploring" : "Continue"}</Button>
        {step === 0 && <button onClick={() => router.push("/discover")} className="w-full mt-3 text-center text-sm text-zinc-500 hover:text-zinc-300">Skip onboarding</button>}
      </div>
    </div>
  );
}
