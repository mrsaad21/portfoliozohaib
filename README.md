# Zohaib Islam: Video Editor Portfolio

React + Vite + Tailwind CSS v3 + Framer Motion + Lucide icons.

## Run it

Requires Node 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Where things live

| What | Where |
| --- | --- |
| All text, skills, workflow steps, showreel, contact links | `src/data/site.js` |
| Every portfolio video | `src/data/projects.js` |
| Videos / posters / hover previews | `public/videos`, `public/thumbnails`, `public/previews` |
| Colors and fonts | `tailwind.config.js` |
| SEO tags and JSON-LD | `index.html` |

## Add a video

1. Put the raw `.mp4` in `source-videos/`.
2. Run `npm run optimize` (needs [ffmpeg](https://ffmpeg.org) installed). For each file it creates:
   - a compressed MP4 in `public/videos/` (720x1280, or 1280x720 for landscape, with `faststart`)
   - a poster in `public/thumbnails/`
   - a 4-second muted preview in `public/previews/`

   It then prints a ready-to-paste entry. Re-run with `--force` to redo files already processed.
3. Paste the entry into the array in `src/data/projects.js`. Fill in `title`, `category`, `tags`, `description` (what is visible in the video), `contribution` (what you did) and, only if you are sure, `tools`.
4. Set `featured: true` on up to three vertical videos to show them in the hero.
5. Delete the placeholder entries once you have real projects. A category with no entries still gets a placeholder card automatically.

**YouTube / Vimeo:** use the link as `video`, e.g. `video: 'https://youtu.be/XXXXXXXXXXX'`. YouTube thumbnails are filled in automatically; for Vimeo supply a `thumbnail`. Embeds have no hover preview.

**Landscape videos:** add `aspect: '16/9'`.

**Showreel:** fill in `showreel.video`, `showreel.poster` and `showreel.duration` in `src/data/site.js`.

**Contact links:** add your LinkedIn and YouTube URLs under `contact` in `src/data/site.js`.

## Performance notes

- Posters use `loading="lazy"`; hover/loop previews are not downloaded until a card is hovered (desktop) or scrolled into view (touch).
- The full video is fetched only when the player opens.
- Previews are not autoplayed for visitors who prefer reduced motion.

## Deploy

The build output is static (`dist/`), so any static host works.

- **Vercel:** import the repo, framework preset *Vite*, build `npm run build`, output `dist`.
- **Netlify:** build `npm run build`, publish directory `dist`.
- **Cloudflare Pages:** same settings as Netlify.

Before launch, for better SEO and sharing: add a canonical URL and an `og:image` (1200x630) to `index.html`, and a `sitemap.xml` plus a `Sitemap:` line in `public/robots.txt`.
