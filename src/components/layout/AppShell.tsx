"use client";
import { MobileNav } from "./MobileNav";
import { Header } from "./Header";

export function AppShell({ children, title, showBack = false, showNav = true, showSettings = true, backHref }: { children: React.ReactNode; title?: string; showBack?: boolean; showNav?: boolean; showSettings?: boolean; backHref?: string }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Header title={title} showBack={showBack} showSettings={showSettings} backHref={backHref} />
      <main className="max-w-lg mx-auto pb-20">{children}</main>
      {showNav && <MobileNav />}
    </div>
  );
}
