# TrendzMaster

Responsive entertainment discovery website for movies, dramas, web series and entertainment news.

## Stack
- Next.js 16, React 19, TypeScript
- Cloudflare Pages static export (initial frontend deployment)
- Cloudflare D1 database provisioned separately for the upcoming CMS integration

## Local development
Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

## Build for Cloudflare Pages

```bash
npm run build
``

The static site is generated in `out/`. Cloudflare Pages build settings: build command `npm run build`, output directory `out`, production branch `main`.

## Admin panel status
The `/admin` route is currently a frontend preview only. Do not use it to manage real content yet. Production launch still requires secure owner authentication and D1-backed CRUD API (for example Cloudflare Pages Functions or a Workers/OpenNext deployment). Never commit credentials or secrets.
