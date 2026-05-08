import { NextResponse } from "next/server";
import { initializeDb } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/auth";
import { getRecommendations } from "@/lib/recommendations";
import { seedDatabase } from "@/lib/seed";

export async function GET(request: Request) {
  try {
    initializeDb(); seedDatabase();
    const user = getSessionFromRequest(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const recommendations = getRecommendations({ userId: user.id, preferenceCategory: user.preferenceCategory || undefined });
    return NextResponse.json({ recommendations });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
