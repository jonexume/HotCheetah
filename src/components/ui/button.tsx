"use client";
import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "premium";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, children, disabled, ...props }, ref) => (
    <button
      ref={ref} disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        { "bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-400 hover:to-orange-500 shadow-lg shadow-orange-500/25": variant === "primary",
          "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 border border-zinc-700": variant === "secondary",
          "bg-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/50": variant === "ghost",
          "bg-red-600 text-white hover:bg-red-500": variant === "danger",
          "bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white hover:opacity-90 shadow-lg shadow-purple-500/25": variant === "premium" },
        { "px-3 py-1.5 text-xs": size === "sm", "px-4 py-2.5 text-sm": size === "md",
          "px-6 py-3 text-base": size === "lg", "px-8 py-4 text-lg w-full": size === "xl" },
        className
      )}
      {...props}
    >
      {loading && <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>}
      {children}
    </button>
  )
);
Button.displayName = "Button";
