# TrendzMaster

Entertainment discovery website for movies, dramas, web series and entertainment news.

## Production architecture

- Cloudflare Pages + Pages Worker (_worker.js)
- Cloudflare D1 for content, admin sessions, categories, channels, episodes, comments and site settings
- Cloudflare R2 bucket trendzmaster-posters for uploaded media
- GitHub repository: trendzmaster/trendzmaster

## Admin workspace

Open /admin on the production site. On first setup, create the owner password (minimum 12 characters). Keep it private and do not commit it to source control.

The workspace includes Overview, Movies, Dramas, Web Series, News, Featured, Episodes, SEO Studio, Categories, Channel Heads, Comments & Ratings, Media Library and Settings.

Images uploaded through the admin image picker are stored in R2. The current admin uploader accepts JPG, PNG, WEBP and AVIF up to 8 MB per file. Images are indexed in Media Library; deleting an image that is still used by content is blocked.

Visitor comments are saved as pending and must be approved in Comments & Ratings before appearing publicly.

## Database migrations

- migrations/0002_content_fields.sql — year, featured and owner session tables.
- migrations/0003_admin_cms_modules.sql — SEO, draft/publish status, categories, channels, episodes, moderated comments, media library and site settings.

Both migrations are applied to the production D1 database.

## Local frontend preview

The original Next.js app remains in app/. Its static preview can be built with Node.js 20.9+:

    npm install
    npm run dev
    npm run build

The deployed production routes are currently served by the Pages Worker in _worker.js; deploy Worker changes through the Cloudflare Pages project configuration.

## R2 note

The current public r2.dev bucket URL is suitable for testing. For a high-traffic production media origin, connect a custom domain to the bucket when the site's domain setup is ready.
