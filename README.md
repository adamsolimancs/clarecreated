# clarecreated

Promo site for [@clarecreated](https://www.instagram.com/clarecreated/): it sends visitors to Clare's
Instagram, TikTok, and YouTube, and to her brand deals. Next.js App Router, Tailwind v4, hosted at
[clarecreated.com](https://clarecreated.com).

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # recipe feed parsing
npm run lint
npm run build
```

## Changing content

Links, handles, follower counts, deals, series, and the contact email are all in
[`app/lib/site.ts`](app/lib/site.ts). Clare's bio is in `app/(pages)/(external)/about/page.tsx`.

Colors and fonts are the tokens at the top of [`app/globals.css`](app/globals.css).

## Where recipes come from

New YouTube videos appear on their own. `app/lib/recipes` reads Clare's public YouTube feeds (no API key)
and refreshes every 30 minutes.

- If the channel feed fails, the last good page stays up.
- If it fails during a build, `/recipes` shows an error with a retry button, and the home page shows
  `favoriteVideos` from `site.ts`.

## Components

```
app/ui
├── components/   Reusable pieces: button, CopyButton, CoverImage, ExternalLink, Skeleton, StatusMessage
├── layout/       SiteShell (header, main, footer)
├── social/       FollowLinks, FollowBand
├── home/         FeedWall, Intro, SeriesSection, DealsSection
├── recipes/      RecipeBrowser (loading, error, empty, filtered), RecipeGrid, RecipeCard, CategoryFilter
└── icons.tsx
```
