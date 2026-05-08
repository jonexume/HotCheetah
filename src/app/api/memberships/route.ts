import { NextResponse } from "next/server";
import { initializeDb, getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";

export async function GET() {
  try { initializeDb(); seedDatabase(); return NextResponse.json({ plans: getDb().prepare("SELECT * FROM membership_plans WHERE is_active = 1 ORDER BY sort_order ASC").all() }); }
  catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
