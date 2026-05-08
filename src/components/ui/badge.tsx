"use client";
import { cn } from "@/lib/utils";

interface BadgeProps { children: React.ReactNode; variant?: "default" | "premium" | "mythical" | "rare" | "success" | "warning"; className?: string; }

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold", {
      "bg-zinc-700 text-zinc-200": variant === "default",
      "bg-gradient-to-r from-amber-500 to-orange-500 text-white": variant === "premium",
      "bg-gradient-to-r from-purple-500 to-pink-500 text-white": variant === "mythical",
      "bg-blue-500/20 text-blue-300 border border-blue-500/30": variant === "rare",
      "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30": variant === "success",
      "bg-amber-500/20 text-amber-300 border border-amber-500/30": variant === "warning",
    }, className)}>{children}</span>
  );
}
