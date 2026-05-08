import { NextResponse } from "next/server";
import { initializeDb, getDb, generateId } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ submissions: db.prepare(`SELECT cr.*, bc.name as build_name FROM concierge_requests cr LEFT JOIN build_configurations bc ON cr.build_id = bc.id WHERE cr.user_id = ? ORDER BY cr.created_at DESC`).all(user.id) });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function POST(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { buildId, type, notes } = await request.json();
    if (!type) return NextResponse.json({ error: "Type required" }, { status: 400 });
    const validTypes = ["quote","preorder","concierge","digital_activation","waitlist","lease","upgrade"];
    if (!validTypes.includes(type)) return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    const id = generateId();
    db.prepare("INSERT INTO concierge_requests (id,user_id,build_id,type,notes) VALUES (?,?,?,?,?)").run(id, user.id, buildId||null, type, notes||null);
    if (buildId) db.prepare("UPDATE build_configurations SET status='submitted' WHERE id=?").run(buildId);
    return NextResponse.json({ id, success: true });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
