"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface User {
  id: string; name: string | null; email: string; role: string; image: string | null; preferenceCategory: string | null;
}

interface AuthContextType {
  user: User | null; loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: { name: string; email: string; password: string; phone?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { checkSession(); }, []);

  async function checkSession() {
    try {
      const res = await fetch("/api/auth/session");
      if (res.ok) { const data = await res.json(); if (data.user) setUser(data.user); }
    } catch {} finally { setLoading(false); }
  }

  async function login(email: string, password: string) {
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (res.ok && data.user) { setUser(data.user); return { success: true }; }
      return { success: false, error: data.error || "Login failed" };
    } catch { return { success: false, error: "Network error" }; }
  }

  async function signup(data: { name: string; email: string; password: string; phone?: string }) {
    try {
      const res = await fetch("/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await res.json();
      if (res.ok && result.user) { setUser(result.user); return { success: true }; }
      return { success: false, error: result.error || "Signup failed" };
    } catch { return { success: false, error: "Network error" }; }
  }

  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); setUser(null); }
  function updateUser(data: Partial<User>) { setUser((prev) => prev ? { ...prev, ...data } : null); }

  return <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
