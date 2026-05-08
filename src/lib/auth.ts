import { getDb, generateId } from "./db";
import bcrypt from "bcryptjs";

export interface UserSession {
  id: string;
  name: string | null;
  email: string;
  role: string;
  image: string | null;
  preferenceCategory: string | null;
}

export function createUser(data: { name: string; email: string; password: string; phone?: string }) {
  const db = getDb();
  const id = generateId();
  const passwordHash = bcrypt.hashSync(data.password, 12);
  db.prepare("INSERT INTO users (id,name,email,phone,password_hash) VALUES (?,?,?,?,?)").run(id, data.name, data.email, data.phone || null, passwordHash);
  return { id, name: data.name, email: data.email };
}

export function getUserByEmail(email: string) {
  return getDb().prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
}

export function getUserById(id: string) {
  return getDb().prepare("SELECT * FROM users WHERE id = ?").get(id) as any;
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compareSync(password, hash);
}

export function createSessionToken(user: any): string {
  const session = {
    user: { id: user.id, name: user.name, email: user.email, role: user.role, image: user.image, preferenceCategory: user.preference_category },
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  return Buffer.from(JSON.stringify(session)).toString("base64");
}

export function validateSession(token: string): UserSession | null {
  try {
    const payload = JSON.parse(Buffer.from(token, "base64").toString());
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload.user;
  } catch { return null; }
}

export function getSessionFromRequest(request: Request): UserSession | null {
  const cookie = request.headers.get("cookie");
  if (!cookie) return null;
  const match = cookie.match(/hc_session=([^;]+)/);
  if (!match) return null;
  return validateSession(match[1]);
}
