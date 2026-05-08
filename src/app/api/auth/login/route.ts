import { NextResponse } from "next/server";
import { initializeDb } from "@/lib/db";
import { getUserByEmail, verifyPassword, createSessionToken } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";

export async function POST(request: Request) {
  try {
    initializeDb(); seedDatabase();
    const { email, password } = await request.json();
    if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    const user = getUserByEmail(email);
    if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    const token = createSessionToken(user);
    const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, image: user.image, preferenceCategory: user.preference_category } });
    response.cookies.set("hc_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 7*24*60*60, path: "/" });
    return response;
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
