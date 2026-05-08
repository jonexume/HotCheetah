import { NextResponse } from "next/server";
import { initializeDb, getDb, generateId } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/auth";
import { seedDatabase } from "@/lib/seed";
import { calculateBuildProgress } from "@/lib/utils";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const builds = db.prepare(`SELECT bc.*, pt.name as tier_name, c.name as chassis_name, ao.name as animal_name FROM build_configurations bc LEFT JOIN product_tiers pt ON bc.tier_id = pt.id LEFT JOIN chassis c ON bc.chassis_id = c.id LEFT JOIN animal_options ao ON bc.animal_id = ao.id WHERE bc.user_id = ? ORDER BY bc.updated_at DESC`).all(user.id);
    return NextResponse.json({ builds });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function POST(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await request.json();
    const id = generateId();
    const build = { id, user_id: user.id, tier_id: body.tierId, chassis_id: body.chassisId || null, animal_id: body.animalId || null, name: body.name || "Untitled Build", status: "draft", speech: body.speech || null, build_type: body.buildType || null, body_movement: body.bodyMovement || null, exterior_finish: body.exteriorFinish || null, personality: body.personality || null, sound_profile: body.soundProfile || null, intelligence: body.intelligence || null, autonomy: body.autonomy || null, safety_mode: body.safetyMode || null, signature_upgrade: body.signatureUpgrade || null };
    const progress = calculateBuildProgress(build);
    db.prepare(`INSERT INTO build_configurations (id,user_id,tier_id,chassis_id,animal_id,name,status,speech,build_type,body_movement,exterior_finish,personality,sound_profile,intelligence,autonomy,safety_mode,signature_upgrade,progress) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(build.id, build.user_id, build.tier_id, build.chassis_id, build.animal_id, build.name, build.status, build.speech, build.build_type, build.body_movement, build.exterior_finish, build.personality, build.sound_profile, build.intelligence, build.autonomy, build.safety_mode, build.signature_upgrade, progress);
    return NextResponse.json({ build: { ...build, progress }, id });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}

export async function PUT(request: Request) {
  try {
    initializeDb(); seedDatabase(); const db = getDb();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await request.json();
    if (!body.id) return NextResponse.json({ error: "Build ID required" }, { status: 400 });
    const existing = db.prepare("SELECT * FROM build_configurations WHERE id = ? AND user_id = ?").get(body.id, user.id) as any;
    if (!existing) return NextResponse.json({ error: "Build not found" }, { status: 404 });
    const updated = { ...existing, ...body };
    const progress = calculateBuildProgress(updated);
    db.prepare(`UPDATE build_configurations SET chassis_id=?,animal_id=?,name=?,status=?,speech=?,build_type=?,body_movement=?,exterior_finish=?,personality=?,sound_profile=?,intelligence=?,autonomy=?,safety_mode=?,signature_upgrade=?,progress=?,updated_at=datetime('now') WHERE id=? AND user_id=?`).run(body.chassisId??existing.chassis_id, body.animalId??existing.animal_id, body.name??existing.name, body.status??existing.status, body.speech??existing.speech, body.buildType??existing.build_type, body.bodyMovement??existing.body_movement, body.exteriorFinish??existing.exterior_finish, body.personality??existing.personality, body.soundProfile??existing.sound_profile, body.intelligence??existing.intelligence, body.autonomy??existing.autonomy, body.safetyMode??existing.safety_mode, body.signatureUpgrade??existing.signature_upgrade, progress, body.id, user.id);
    return NextResponse.json({ success: true, progress });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
