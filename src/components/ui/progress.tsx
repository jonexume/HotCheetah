"use client";
import { cn } from "@/lib/utils";

export function Progress({ value, className, showLabel = false }: { value: number; className?: string; showLabel?: boolean }) {
  return (
    <div className={cn("space-y-1", className)}>
      {showLabel && <div className="flex justify-between text-xs text-zinc-400"><span>Progress</span><span>{value}%</span></div>}
      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  );
}
