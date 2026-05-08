"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SwipeCard } from "./SwipeCard";

interface DeckItem { id: string; title: string; subtitle?: string; description: string; badges?: { label: string; variant?: "default" | "premium" | "mythical" | "rare" }[]; gradient?: string; }

export function SwipeDeck({ items, onSwipeLeft, onSwipeRight, onTap, onEmpty, emptyMessage = "No more options!" }: {
  items: DeckItem[]; onSwipeLeft: (id: string) => void; onSwipeRight: (id: string) => void; onTap?: (id: string) => void; onEmpty?: () => void; emptyMessage?: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = (id: string, dir: "left" | "right") => {
    if (dir === "right") onSwipeRight(id); else onSwipeLeft(id);
    setTimeout(() => { setCurrentIndex((prev) => { const next = prev + 1; if (next >= items.length) onEmpty?.(); return next; }); }, 300);
  };

  if (currentIndex >= items.length) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center h-full text-center px-8">
        <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center mb-4"><span className="text-3xl">✨</span></div>
        <h3 className="text-xl font-bold text-white mb-2">All Done!</h3>
        <p className="text-zinc-400">{emptyMessage}</p>
      </motion.div>
    );
  }

  const visibleCards = items.slice(currentIndex, currentIndex + 3);

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-0 left-0 right-0 z-30 px-4 pt-2">
        <div className="flex gap-1">{items.map((_, i) => <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < currentIndex ? "bg-amber-500" : i === currentIndex ? "bg-amber-500/50" : "bg-zinc-700"}`} />)}</div>
        <p className="text-xs text-zinc-500 text-center mt-1">{currentIndex + 1} / {items.length}</p>
      </div>
      <AnimatePresence>
        {visibleCards.reverse().map((item, i) => {
          const actualIndex = currentIndex + (visibleCards.length - 1 - i);
          return (
            <motion.div key={item.id} className="absolute inset-0" style={{ zIndex: items.length - actualIndex, scale: 1 - (actualIndex - currentIndex) * 0.05, y: (actualIndex - currentIndex) * 8 }}>
              <SwipeCard {...item} isTop={actualIndex === currentIndex} onSwipeLeft={(id) => handleSwipe(id, "left")} onSwipeRight={(id) => handleSwipe(id, "right")} onTap={onTap} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
