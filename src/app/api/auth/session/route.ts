import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/auth";
import { initializeDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try { initializeDb(); seedDatabase(); const user = getSessionFromRequest(request); return NextResponse.json({ user: user || null }); }
  catch { return NextResponse.json({ user: null }); }
}
