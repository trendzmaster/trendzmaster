# Esskay Play

A premium, public OTT-style streaming discovery platform.

## Project direction

- Brand: Esskay Play
- Interface: English
- Visual system: cinematic black and purple
- Homepage: featured cinematic hero with horizontal content rails
- Content types: movies, dramas, and web series
- Public viewing: no viewer account required
- Engagement: comments and ratings (moderated)
- Continue watching: browser-local progress, subject to player support
- Admin: one owner account only, protected separately from public routes

## Stack

- Next.js 16 + React 19 + TypeScript
- Vercel for frontend hosting
- Cloudflare Workers for the API layer
- Cloudflare D1 for content metadata and user-generated data
- Cloudflare R2 for posters, thumbnails, and artwork
- Authorized third-party iframe providers for video playback

Actual video files are not stored in D1. Only authorized embed URLs and content metadata are stored.

## Local development

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Available checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Repository notes

- The homepage currently uses clearly illustrative sample catalogue data.
- No real videos are embedded yet. Playback becomes available after authorized embed sources are managed through the owner dashboard.
- Admin authentication, Worker API, D1 schema, R2 upload flow, comments, ratings, and watch-history persistence are planned as subsequent implementation steps.
- Never commit secrets, passwords, API tokens, Cloudflare account IDs, or production database identifiers.
- The Price-List repository is a separate project and must not be modified as part of Esskay Play.
