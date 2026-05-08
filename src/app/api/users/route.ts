import { NextResponse } from "next/server";
import { initializeDb, getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const userData = db.prepare("SELECT id,name,email,phone,image,role,preference_category,created_at FROM users WHERE id = ?").get(user.id);
    const addresses = db.prepare("SELECT * FROM addresses WHERE user_id = ?").all(user.id);
    return NextResponse.json({ user: userData, addresses });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function PUT(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await request.json();
    const updates: string[] = []; const params: any[] = [];
    if (body.name !== undefined) { updates.push("name = ?"); params.push(body.name); }
    if (body.phone !== undefined) { updates.push("phone = ?"); params.push(body.phone); }
    if (body.preferenceCategory !== undefined) { updates.push("preference_category = ?"); params.push(body.preferenceCategory); }
    if (updates.length > 0) { updates.push("updated_at = datetime('now')"); params.push(user.id); db.prepare(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`).run(...params); }
    return NextResponse.json({ success: true });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
