"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/context";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

export default function Wrapper() { return <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>}><Content /></Suspense>; }

const steps = [
  { key: "animal", title: "Choose Your Creature", subtitle: "Select the animal type", options: null },
  { key: "speech", title: "Speech & Voice", subtitle: "How should it communicate?", options: [
    { value: "silent", label: "Silent Mode", desc: "Pure visual presence" },
    { value: "reactive", label: "Reactive Sounds", desc: "Contextual sounds" },
    { value: "basic_speech", label: "Basic Speech", desc: "Pre-programmed responses" },
    { value: "full_voice", label: "Full Conversational", desc: "AI-powered conversation" },
    { value: "custom_voice", label: "Custom Voice Pack", desc: "Bespoke voice" },
  ]},
  { key: "buildType", title: "Build Type", subtitle: "Primary purpose?", options: [
    { value: "showpiece", label: "Showpiece Luxury", desc: "Gallery-quality finish" },
    { value: "performance", label: "Performance Mobility", desc: "Speed and agility" },
    { value: "indoor", label: "Indoor Companion", desc: "Home optimized" },
    { value: "outdoor", label: "Outdoor Adventure", desc: "Weather-resistant" },
    { value: "collector", label: "Collector Edition", desc: "Limited numbered edition" },
    { value: "family", label: "Family-Safe", desc: "Child-safe materials" },
  ]},
  { key: "bodyMovement", title: "Body Movement", subtitle: "How should it move?", options: [
    { value: "smooth", label: "Smooth & Elegant", desc: "Fluid graceful patterns" },
    { value: "athletic", label: "Athletic & Agile", desc: "Quick responsive" },
    { value: "guard", label: "Guard Stance", desc: "Imposing patrol" },
    { value: "birdlike", label: "Birdlike Precision", desc: "Sharp precise" },
    { value: "reptilian", label: "Reptilian Slither", desc: "Serpentine motion" },
    { value: "mythical", label: "Dramatic Mythical", desc: "Theatrical awe-inspiring" },
  ]},
  { key: "exteriorFinish", title: "Exterior Finish", subtitle: "Choose the visual finish", options: [
    { value: "matte_black", label: "Matte Black", desc: "Stealth sophistication" },
    { value: "brushed_titanium", label: "Brushed Titanium", desc: "Industrial elegance" },
    { value: "gold_accent", label: "Gold Accent", desc: "Luxury gold details" },
    { value: "carbon_fiber", label: "Carbon Fiber", desc: "Performance look" },
    { value: "custom_paint", label: "Custom Paint", desc: "Bespoke color scheme" },
  ]},
  { key: "personality", title: "Personality Profile", subtitle: "Define its temperament", options: [
    { value: "loyal_guardian", label: "Loyal Guardian", desc: "Protective and watchful" },
    { value: "playful_companion", label: "Playful Companion", desc: "Energetic and fun" },
    { value: "stoic_presence", label: "Stoic Presence", desc: "Calm and commanding" },
    { value: "curious_explorer", label: "Curious Explorer", desc: "Adventurous" },
    { value: "regal_predator", label: "Regal Predator", desc: "Majestic and powerful" },
  ]},
  { key: "intelligence", title: "Intelligence Level", subtitle: "How smart?", options: [
    { value: "basic", label: "Basic Reactive", desc: "Simple stimulus-response" },
    { value: "adaptive", label: "Adaptive Learning", desc: "Learns from interactions" },
    { value: "advanced_ai", label: "Advanced AI", desc: "Complex decision-making" },
    { value: "sentient_class", label: "Sentient Class", desc: "Near-autonomous" },
  ]},
  { key: "safetyMode", title: "Safety Mode", subtitle: "Safety parameters", options: [
    { value: "maximum", label: "Maximum Safety", desc: "All safety features" },
    { value: "standard", label: "Standard", desc: "Balanced" },
    { value: "performance", label: "Performance Mode", desc: "Reduced limiters" },
    { value: "exhibition", label: "Exhibition Only", desc: "Display mode" },
  ]},
];

function Content() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [animals, setAnimals] = useState<any[]>([]);
  const [config, setConfig] = useState<Record<string, string>>({ chassis: searchParams.get("chassis") || "", tier: searchParams.get("tier") || "" });

  useEffect(() => { if (!loading && !user) { router.push("/login"); return; } fetchAnimals(); }, [user, loading]);
  async function fetchAnimals() { const res = await fetch("/api/animals"); const data = await res.json(); if (data.animals) setAnimals(data.animals); }

  const current = steps[step];
  const progress = Math.round(((step + 1) / steps.length) * 100);

  function nextStep() { if (step < steps.length - 1) setStep(step + 1); else saveBuild(); }
  function prevStep() { if (step > 0) setStep(step - 1); }

  async function saveBuild() {
    const res = await fetch("/api/builds", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tierId: config.tier, chassisId: config.chassis, animalId: config.animal, name: `Build ${new Date().toLocaleDateString()}`, speech: config.speech, buildType: config.buildType, bodyMovement: config.bodyMovement, exteriorFinish: config.exteriorFinish, personality: config.personality, intelligence: config.intelligence, safetyMode: config.safetyMode }) });
    const data = await res.json();
    if (data.id) router.push(`/summary?id=${data.id}`);
  }

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="animate-pulse text-zinc-500">Loading...</div></div>;

  return (
    <AppShell title="Customize" showBack backHref="/chassis">
      <div className="px-4 py-4">
        <Progress value={progress} showLabel className="mb-6" />
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }}>
            <h2 className="text-xl font-bold text-white mb-1">{current.title}</h2><p className="text-sm text-zinc-400 mb-4">{current.subtitle}</p>
            <div className="space-y-2 max-h-[55vh] overflow-y-auto">
              {current.key === "animal" ? animals.map(a => (
                <motion.button key={a.id} whileTap={{ scale: 0.97 }} onClick={() => setConfig(p => ({ ...p, animal: a.id }))} className={`w-full p-4 rounded-xl border text-left transition-all ${config.animal === a.id ? "border-amber-500 bg-amber-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"}`}>
                  <div className="flex items-center justify-between"><div><h4 className="font-medium text-white">{a.name}</h4><p className="text-xs text-zinc-400 mt-0.5">{a.description}</p></div>{config.animal === a.id && <Check className="w-5 h-5 text-amber-500 flex-shrink-0" />}</div>
                </motion.button>
              )) : current.options?.map(opt => (
                <motion.button key={opt.value} whileTap={{ scale: 0.97 }} onClick={() => setConfig(p => ({ ...p, [current.key]: opt.value }))} className={`w-full p-4 rounded-xl border text-left transition-all ${config[current.key] === opt.value ? "border-amber-500 bg-amber-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"}`}>
                  <div className="flex items-center justify-between"><div><h4 className="font-medium text-white">{opt.label}</h4><p className="text-xs text-zinc-400">{opt.desc}</p></div>{config[current.key] === opt.value && <Check className="w-5 h-5 text-amber-500 flex-shrink-0" />}</div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-3 mt-6">
          {step > 0 && <Button variant="secondary" size="lg" onClick={prevStep} className="flex-1"><ChevronLeft className="w-4 h-4 mr-1" /> Back</Button>}
          <Button size="lg" onClick={nextStep} disabled={!config[current.key]} className="flex-1">{step === steps.length - 1 ? "Save Build" : "Next"}{step < steps.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}</Button>
        </div>
      </div>
    </AppShell>
  );
}
