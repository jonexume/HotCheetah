"use client";
import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";

export function Header({ title, showBack = false, showSettings = false, backHref }: { title?: string; showBack?: boolean; showSettings?: boolean; backHref?: string }) {
  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/50">
      <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          {showBack && <Link href={backHref || "/discover"} className="p-1.5 -ml-1.5 rounded-lg hover:bg-zinc-800"><ArrowLeft className="w-5 h-5 text-zinc-300" /></Link>}
          {title ? <h1 className="text-lg font-bold text-white">{title}</h1> : (
            <Link href="/discover" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center"><span className="text-white font-black text-sm">HC</span></div>
              <span className="text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">HotCheetah</span>
            </Link>
          )}
        </div>
        {showSettings && <Link href="/profile" className="p-2 rounded-lg hover:bg-zinc-800"><Settings className="w-5 h-5 text-zinc-400" /></Link>}
      </div>
    </header>
  );
}
