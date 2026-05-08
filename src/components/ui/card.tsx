"use client";
import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> { variant?: "default" | "premium" | "glass"; }

export function Card({ className, variant = "default", children, ...props }: CardProps) {
  return (
    <div className={cn("rounded-2xl overflow-hidden", {
      "bg-zinc-900 border border-zinc-800": variant === "default",
      "bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 border border-amber-500/20 shadow-lg shadow-amber-500/5": variant === "premium",
      "bg-zinc-900/60 backdrop-blur-xl border border-zinc-700/50": variant === "glass",
    }, className)} {...props}>{children}</div>
  );
}

export function CardContent({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 pb-5", className)} {...props}>{children}</div>;
}

export function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 pb-5 pt-3 border-t border-zinc-800", className)} {...props}>{children}</div>;
}
