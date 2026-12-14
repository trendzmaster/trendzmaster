import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminSession, verifyAdminPassword } from "@/lib/admin-auth";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const allowedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!allowedEmail || !process.env.ADMIN_PASSWORD_HASH || !process.env.ADMIN_SESSION_SECRET) return NextResponse.json({ error: "Admin login is not configured yet." }, { status: 503 });
  let body: { email?: unknown; password?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (email.length > 254 || password.length < 1 || password.length > 1024) return NextResponse.json({ error: "Invalid email or password." }, { status: 400 });
  const [validEmail, validPassword] = [email === allowedEmail, await verifyAdminPassword(password)];
  if (!validEmail || !validPassword) return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  const session = createAdminSession(allowedEmail);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, session.token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: session.maxAge });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
