# Notes by SMhd

Source code and writing for [notesbysmhd.ir](https://notesbysmhd.ir/), a minimalist Persian personal blog about life, learning, thoughts, and technology.

New posts are also shared on [Telegram](https://t.me/NotesBySMhd) and via [RSS](https://notesbysmhd.ir/index.xml).

## Highlights

- **Zero-dependency Hugo theme:** Custom templates in `layouts/`, native CSS in `assets/css/main.css`, and minimal vanilla JS. No theme submodules, no Sass, no Node bundler.
- **Persian-first typography & palette:** RTL layout with the `IRANSansXV` variable font, warm paper light/dark themes, and pure-Hugo Jalali date formatting and archive grouping.
- **One-tap likes:** Lightweight heart counter powered by a same-origin Cloudflare Worker and D1 database (`/api/likes`).
- **Optional math:** Conditional KaTeX loading for posts with `math = true` in front matter.

## Local Development

Requires [Hugo (extended)](https://gohugo.io/).

```bash
# Start local dev server (includes drafts)
make dev

# Production build
make build
```

## Project Structure

- `content/posts/` — Articles (leaf bundles for posts with images, standalone Markdown for text-only posts)
- `content/categories/` — Four curated categories (`life`, `thoughts`, `learning`, `science`)
- `layouts/` — Hugo templates, Jalali date helpers, and SEO/OG partials
- `assets/` — Native CSS, theme toggle JS, likes client JS, and brand mark
- `static/` — Favicons, web manifest, `IRANSansXV.woff2`, and default OG card
- `worker/` — Cloudflare Worker + D1 likes API (see [worker/README.md](worker/README.md))

## Deployment

Pushes to `main` build and deploy automatically to GitHub Pages via `.github/workflows/hugo.yaml`.
