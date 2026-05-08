import { NextResponse } from "next/server";
import { initializeDb } from "@/lib/db";
import { createUser, getUserByEmail, createSessionToken } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";

export async function POST(request: Request) {
  try {
    initializeDb(); seedDatabase();
    const { name, email, password, phone } = await request.json();
    if (!name || !email || !password) return NextResponse.json({ error: "Name, email, and password required" }, { status: 400 });
    if (password.length < 6) return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    const existing = getUserByEmail(email);
    if (existing) return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    const user = createUser({ name, email, password, phone });
    const fullUser = getUserByEmail(email);
    const token = createSessionToken(fullUser);
    const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: "user", image: null, preferenceCategory: null } });
    response.cookies.set("hc_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 7*24*60*60, path: "/" });
    return response;
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
