import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/context";

export const metadata: Metadata = {
  title: "HotCheetah - Luxury Robotic Companions",
  description: "Configure your dream robotic animal companion. Swipe, customize, and order.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-white antialiased font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
