"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Compass, Layers, User, Crown } from "lucide-react";

const navItems = [
  { href: "/discover", icon: Home, label: "Home" },
  { href: "/animals", icon: Compass, label: "Discover" },
  { href: "/builds", icon: Layers, label: "Builds" },
  { href: "/memberships", icon: Crown, label: "Premium" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800">
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors", isActive ? "text-amber-400" : "text-zinc-500 hover:text-zinc-300")}>
              <item.icon className="w-5 h-5" /><span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
