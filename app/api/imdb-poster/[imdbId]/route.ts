import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const revalidate = 86400;

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number: string) => String.fromCodePoint(Number(number)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function imageFromHtml(html: string): string | null {
  // IMDb can change the order of attributes in meta tags, so parse each tag
  // instead of relying on one fixed attribute order.
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaTags) {
    const property = tag.match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (!property || !["og:image", "og:image:url", "twitter:image"].includes(property)) continue;
    const content = tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i)?.[1];
    if (content) {
      const image = decodeHtml(content);
      if (/^https:\/\//i.test(image)) return image;
    }
  }

  // Some IMDb responses expose the poster in JSON-LD even when social meta
  // tags are missing. Handle both a string and an array of image URLs.
  const scripts = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi) || [];
  for (const script of scripts) {
    const json = script.replace(/^<script\b[^>]*>/i, "").replace(/<\/script>$/i, "");
    try {
      const data = JSON.parse(json);
      const candidates = [data?.image, data?.thumbnailUrl, data?.primaryImageOfPage?.url];
      for (const candidate of candidates) {
        const image = typeof candidate === "string" ? candidate : Array.isArray(candidate) ? candidate.find((v) => typeof v === "string") : candidate?.url;
        if (typeof image === "string" && /^https:\/\//i.test(image)) return decodeHtml(image);
      }
    } catch {
      // Ignore malformed JSON-LD and continue checking other metadata.
    }
  }
  return null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ imdbId: string }> },
) {
  const { imdbId } = await params;
  if (!/^tt\d{5,12}$/.test(imdbId)) {
    return NextResponse.json({ error: "Invalid IMDb ID" }, { status: 400 });
  }

  try {
    const response = await fetch(`https://www.imdb.com/title/${imdbId}/`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(12000),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "IMDb returned an unavailable response", upstreamStatus: response.status },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const poster = imageFromHtml(await response.text());
    if (!poster) {
      return NextResponse.json(
        { error: "IMDb page loaded but no poster metadata was found" },
        { status: 404, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.redirect(poster, {
      status: 302,
      headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown upstream error";
    return NextResponse.json({ error: "IMDb poster fetch failed", detail: message }, {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
