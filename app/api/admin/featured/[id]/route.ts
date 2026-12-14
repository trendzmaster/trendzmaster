import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const jar = await cookies();
  if (!verifyAdminSession(jar.get(ADMIN_COOKIE)?.value) ||
      !process.env.ESSKAYPLAY_API_URL || !process.env.ESSKAYPLAY_API_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const response = await fetch(new URL("/api/admin/featured/" + encodeURIComponent(id), process.env.ESSKAYPLAY_API_URL), {
    method: "DELETE",
    headers: { Authorization: "Bearer " + process.env.ESSKAYPLAY_API_SECRET },
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({ error: "Invalid API response" }));
  return NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
}
