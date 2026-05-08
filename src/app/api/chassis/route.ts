import { NextResponse } from "next/server";
import { initializeDb, getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const { searchParams } = new URL(request.url);
    const tierId = searchParams.get("tierId");
    let query = "SELECT * FROM chassis WHERE is_available = 1";
    const params: any[] = [];
    if (tierId) { query += " AND tier_id = ?"; params.push(tierId); }
    query += " ORDER BY sort_order ASC";
    return NextResponse.json({ chassis: db.prepare(query).all(...params) });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
