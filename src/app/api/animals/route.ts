import { NextResponse } from "next/server";
import { initializeDb, getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    let query = "SELECT * FROM animal_options WHERE is_available = 1";
    const params: any[] = [];
    if (category) { query += " AND category = ?"; params.push(category); }
    query += " ORDER BY sort_order ASC";
    const animals = db.prepare(query).all(...params);
    return NextResponse.json({ animals });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
