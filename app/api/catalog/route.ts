import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const base = process.env.ESSKAYPLAY_API_URL;
  if (!base) return NextResponse.json({ titles: [] }, { headers: { "Cache-Control": "no-store" } });
  try {
    const response = await fetch(new URL("/api/titles", base), { cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "Catalog service unavailable" }, { status: 502 });
    const data = await response.json();
    return NextResponse.json(data, { headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" } });
  } catch {
    return NextResponse.json({ error: "Catalog service unavailable" }, { status: 502 });
  }
}
