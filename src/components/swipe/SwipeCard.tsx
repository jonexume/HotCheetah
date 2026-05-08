"use client";
import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Heart, X, Info } from "lucide-react";

interface SwipeCardProps {
  id: string; title: string; subtitle?: string; description: string;
  badges?: { label: string; variant?: "default" | "premium" | "mythical" | "rare" }[];
  onSwipeLeft: (id: string) => void; onSwipeRight: (id: string) => void;
  onTap?: (id: string) => void; isTop?: boolean; gradient?: string;
}

export function SwipeCard({ id, title, subtitle, description, badges = [], onSwipeLeft, onSwipeRight, onTap, isTop = false, gradient }: SwipeCardProps) {
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x > 100) { setExitDirection("right"); onSwipeRight(id); }
    else if (info.offset.x < -100) { setExitDirection("left"); onSwipeLeft(id); }
  };

  return (
    <motion.div
      className={cn("absolute inset-0 cursor-grab active:cursor-grabbing", !isTop && "pointer-events-none")}
      style={{ x, rotate, opacity }}
      drag={isTop ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.7}
      onDragEnd={handleDragEnd}
      animate={exitDirection ? { x: exitDirection === "right" ? 500 : -500, opacity: 0, transition: { duration: 0.3 } } : {}}
    >
      <div className={cn("relative w-full h-full rounded-3xl overflow-hidden border border-zinc-700/50 shadow-2xl bg-gradient-to-br", gradient || "from-zinc-800 via-zinc-900 to-black")} onClick={() => onTap?.(id)}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-orange-600 rounded-full blur-[80px]" />
        </div>
        <motion.div className="absolute top-8 right-8 z-20 border-4 border-emerald-400 rounded-xl px-4 py-2 rotate-12" style={{ opacity: likeOpacity }}>
          <span className="text-2xl font-black text-emerald-400">LIKE</span>
        </motion.div>
        <motion.div className="absolute top-8 left-8 z-20 border-4 border-red-400 rounded-xl px-4 py-2 -rotate-12" style={{ opacity: nopeOpacity }}>
          <span className="text-2xl font-black text-red-400">NOPE</span>
        </motion.div>
        <div className="relative z-10 flex flex-col h-full justify-end p-6">
          {badges.length > 0 && <div className="flex flex-wrap gap-2 mb-3">{badges.map((b, i) => <Badge key={i} variant={b.variant || "default"}>{b.label}</Badge>)}</div>}
          <h2 className="text-3xl font-bold text-white mb-1">{title}</h2>
          {subtitle && <p className="text-amber-400 font-medium text-sm mb-2">{subtitle}</p>}
          <p className="text-zinc-300 text-sm leading-relaxed line-clamp-3">{description}</p>
          <div className="flex items-center justify-center gap-8 mt-6">
            <button className="w-14 h-14 rounded-full bg-zinc-800/80 border border-red-500/30 flex items-center justify-center hover:bg-red-500/20 transition-colors" onClick={(e) => { e.stopPropagation(); onSwipeLeft(id); }}><X className="w-6 h-6 text-red-400" /></button>
            <button className="w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-600 flex items-center justify-center hover:bg-zinc-700 transition-colors" onClick={(e) => { e.stopPropagation(); onTap?.(id); }}><Info className="w-5 h-5 text-zinc-300" /></button>
            <button className="w-14 h-14 rounded-full bg-zinc-800/80 border border-emerald-500/30 flex items-center justify-center hover:bg-emerald-500/20 transition-colors" onClick={(e) => { e.stopPropagation(); onSwipeRight(id); }}><Heart className="w-6 h-6 text-emerald-400" /></button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
