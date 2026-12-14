import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const key = process.env.OMDB_API_KEY;
  if (!key) return NextResponse.json({ error: "IMDb metadata is not configured. Add OMDB_API_KEY in Vercel environment variables." }, { status: 503 });
  const { id } = await params;
  if (!/^tt\d{5,12}$/.test(id)) return NextResponse.json({ error: "Enter a valid IMDb ID, for example tt1234567." }, { status: 400 });
  try {
    const response = await fetch(`https://www.omdbapi.com/?i=${encodeURIComponent(id)}&apikey=${encodeURIComponent(key)}`, { next: { revalidate: 86400 } });
    const data = await response.json();
    if (!response.ok || data.Response === "False") return NextResponse.json({ error: data.Error || "IMDb title not found." }, { status: 404 });
    return NextResponse.json({
      imdb_id: id,
      title: data.Title || "",
      year: data.Year || "",
      released: data.Released || "",
      rated: data.Rated || "",
      runtime: data.Runtime || "",
      genre: data.Genre || "",
      director: data.Director || "",
      actors: data.Actors || "",
      plot: data.Plot || "",
      poster: data.Poster && data.Poster !== "N/A" ? data.Poster : "",
      imdb_rating: data.imdbRating && data.imdbRating !== "N/A" ? data.imdbRating : "",
      imdb_votes: data.imdbVotes && data.imdbVotes !== "N/A" ? data.imdbVotes : "",
      language: data.Language || "",
      country: data.Country || "",
    }, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
  } catch {
    return NextResponse.json({ error: "IMDb metadata service is temporarily unavailable." }, { status: 502 });
  }
}
