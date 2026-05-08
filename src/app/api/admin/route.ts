import { NextResponse } from "next/server";
import { initializeDb, getDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user || user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const { searchParams } = new URL(request.url);
    const resource = searchParams.get("resource");
    switch (resource) {
      case "users": return NextResponse.json({ users: db.prepare("SELECT id,name,email,role,preference_category,created_at FROM users ORDER BY created_at DESC").all() });
      case "builds": return NextResponse.json({ builds: db.prepare(`SELECT bc.*,u.name as user_name,u.email as user_email,pt.name as tier_name,ao.name as animal_name FROM build_configurations bc LEFT JOIN users u ON bc.user_id=u.id LEFT JOIN product_tiers pt ON bc.tier_id=pt.id LEFT JOIN animal_options ao ON bc.animal_id=ao.id ORDER BY bc.updated_at DESC`).all() });
      case "submissions": return NextResponse.json({ submissions: db.prepare(`SELECT cr.*,u.name as user_name,u.email as user_email,bc.name as build_name FROM concierge_requests cr LEFT JOIN users u ON cr.user_id=u.id LEFT JOIN build_configurations bc ON cr.build_id=bc.id ORDER BY cr.created_at DESC`).all() });
      case "tiers": return NextResponse.json({ tiers: db.prepare("SELECT * FROM product_tiers ORDER BY sort_order ASC").all() });
      case "animals": return NextResponse.json({ animals: db.prepare("SELECT * FROM animal_options ORDER BY sort_order ASC").all() });
      case "chassis": return NextResponse.json({ chassis: db.prepare("SELECT c.*,pt.name as tier_name FROM chassis c LEFT JOIN product_tiers pt ON c.tier_id=pt.id ORDER BY c.sort_order ASC").all() });
      case "stats": {
        const s = (q: string) => (db.prepare(q).get() as any).count;
        return NextResponse.json({ stats: { userCount: s("SELECT COUNT(*) as count FROM users"), buildCount: s("SELECT COUNT(*) as count FROM build_configurations"), submissionCount: s("SELECT COUNT(*) as count FROM concierge_requests"), pendingCount: s("SELECT COUNT(*) as count FROM concierge_requests WHERE status='pending'") } });
      }
      default: return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
    }
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function PUT(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user || user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const { resource, id, ...data } = await request.json();
    if (resource === "animal") {
      if (data.is_available !== undefined) db.prepare("UPDATE animal_options SET is_available=? WHERE id=?").run(data.is_available?1:0, id);
      if (data.is_premium !== undefined) db.prepare("UPDATE animal_options SET is_premium=? WHERE id=?").run(data.is_premium?1:0, id);
    } else if (resource === "chassis") {
      if (data.is_available !== undefined) db.prepare("UPDATE chassis SET is_available=? WHERE id=?").run(data.is_available?1:0, id);
    } else if (resource === "submission") {
      if (data.status) db.prepare("UPDATE concierge_requests SET status=?,updated_at=datetime('now') WHERE id=?").run(data.status, id);
    }
    return NextResponse.json({ success: true });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
