import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
async function authorized() {
 const jar = await cookies();
 return verifyAdminSession(jar.get(ADMIN_COOKIE)?.value) && Boolean(process.env.ESSKAYPLAY_API_URL && process.env.ESSKAYPLAY_API_SECRET);
}
async function call(path: string, method: string, body?: BodyInit) {
 const headers = new Headers({ Authorization: "Bearer " + process.env.ESSKAYPLAY_API_SECRET });
 if (body && !(body instanceof FormData)) headers.set("Content-Type", "application/json");
 const res = await fetch(new URL(path, process.env.ESSKAYPLAY_API_URL), { method, headers, body, cache: "no-store" });
 const data = await res.json().catch(() => ({ error: "Invalid API response" }));
 return NextResponse.json(data, { status: res.status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(req:Request) { if (!await authorized()) return NextResponse.json({error:"Unauthorized"},{status:401}); const url=new URL(req.url); return call("/api/admin/media"+(url.searchParams.get("cursor")?"?cursor="+encodeURIComponent(url.searchParams.get("cursor")!):""),"GET"); }
