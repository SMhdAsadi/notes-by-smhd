# Redesign & Modernization Roadmap

Comprehensive roadmap for transforming **Notes by SMhd** (`notesbysmhd.ir`) from a legacy multi-column, thumbnail-driven `hugo-theme-stack` site into a minimal, single-column, text-first personal blog with a custom Hugo theme, simplified taxonomy, and modernized build/deploy pipeline.

This document is the source of truth for breaking the overhaul into specs and implementation tickets later.

---

## 1. Vision & Guiding Principles

- **Reader-first, text-first:** Attract readers who come specifically to read writing—no visual clutter, thumbnail grids, cards, sidebars, or explore-style widgets.
- **Low-friction publishing from Obsidian:** Publishing a new note should require only a few front-matter fields and zero image hunting, tag brainstorming, or SEO keyword stuffing.
- **Zero unnecessary dependencies:** Own the theme completely with plain Hugo templates and modern native CSS—no Git theme submodule, no Sass compiler, no Node build pipeline, and near-zero client-side JavaScript.
- **Safe modernization:** Preserve all existing post URLs, inline images, math formatting, and Giscus comment threads while cleaning up technical debt accumulated over the past year.

---

## 2. Locked-in Product & Design Decisions

### Layout & Visual Direction
- **Single-column editorial layout:** Centered reading column (~`65ch` / 650–720px max width) with generous whitespace. No sidebars, no tag cloud, no widget boxes.
- **Minimal chrome:**
  - **Header:** Site title + minimal navigation (`نوشته‌ها` / homepage, `دربارهٔ من`, light/dark theme toggle).
  - **Footer:** Quiet links to Telegram, X, GitHub, and RSS.
- **Homepage:**
  - Short 2–3 line personal introduction at the top with a link to `دربارهٔ من`.
  - Very subtle, low-contrast category links above the post list so readers can filter by topic if they want without drawing visual attention away from the writing.
  - Strictly **single-line post list** grouped by Jalali year (`۱۴۰۴`, `۱۴۰۳`, `۱۴۰۰`): **title + Jalali date only**. No thumbnails, no cards, and **no descriptions** on the homepage.
- **Color palette & dark mode:**
  - Support both **light and dark modes**: follow system `prefers-color-scheme` by default, with a manual toggle persisted in `localStorage` and applied before first paint (no flash of wrong theme).
  - Paper-inspired warm off-white background (e.g., `#FAF9F6`) with charcoal ink (e.g., `#1C1C1C`) in light mode; calm warm dark surfaces (avoiding pure `#000000`) in dark mode; a single understated accent color for links and subtle highlights.
- **Typography:**
  - Keep **IRANSansX** (`IRANSansXV` variable font + Regular/Bold fallbacks), upgraded from `.woff` to `.woff2`.
  - Tuned Persian reading cadence (`17px–18px` body size, `~1.85–1.95` line-height, clear paragraph spacing, balanced heading scale).
  - Clean styling for `blockquote` (used in 8 existing posts) and proper bidirectional handling for inline English phrases inside Persian text.
- **Dates:**
  - Keep standard ISO-8601 Gregorian dates in TOML front matter (for Hugo sorting, RSS, sitemaps, and SEO).
  - Render human-readable **Jalali (Persian) dates** in templates (e.g., `۲۳ مرداد ۱۴۰۴`) and group lists by Jalali year.

### Content, Media & Features
- **Images:**
  - Never display thumbnails or cover cards on the homepage or category lists.
  - No mandatory hero banner above post content.
  - Inline markdown images inside existing posts remain supported with clean responsive styling, `loading="lazy"`, `decoding="async"`, and explicit dimensions via a Hugo Image Render Hook to prevent layout shift.
  - Front matter `image` becomes strictly optional and is used only for OpenGraph / Twitter sharing cards, with a clean default fallback OG image when omitted.
- **Table of Contents (TOC):**
  - Instead of a sidebar TOC, render an understated collapsible `<details>` block at the top of longer posts (e.g., above a word-count threshold or when headings exceed a minimum count).
- **Search:**
  - Remove search completely (`content/search/index.md` and menu link).
- **Comments:**
  - Keep **Giscus** (`SMhdAsadi/notes-by-smhd`, `Announcements` category, `mapping = 'pathname'`, `lang = 'fa'`).
  - Sync Giscus theme dynamically when the user toggles light/dark mode.
- **Post footer:**
  - Simple previous/next post navigation, Giscus comments, and a subtle invitation to follow via RSS or Telegram.
- **Analytics:**
  - Remove Google Analytics (`G-Y85TL9NNSB`) from `config/_default/hugo.toml`.
  - Use **Cloudflare Web Analytics** instead (either via Cloudflare proxy auto-injection in the dashboard or via a minimal configurable beacon snippet).
- **Math rendering:**
  - Preserve LaTeX math support for posts with `math = true` (currently `how-to-think-like-a-programmer`) using Hugo Goldmark `passthrough` and conditional KaTeX asset loading so non-math pages ship zero math JS/CSS.
- **SEO & RSS:**
  - Implement clean `<head>` metadata in the custom theme: `meta description`, `canonical`, OpenGraph, Twitter Card, and `BlogPosting` JSON-LD.
  - Provide a full-content RSS feed (`index.xml`) rather than truncated summaries.

### Taxonomy & Authoring
- **Remove `tags` and `keywords` completely:** Eliminates ~196 thin tag pages and removes pre-publish SEO keyword friction.
- **Consolidate 9 categories into 4 broad categories** (assign 1 category per post, max 2):

| Slug | Persian Label | Scope / Merged Legacy Categories |
| --- | --- | --- |
| `life` | زندگی | `lifestyle`, `health`, personal stories & annual reviews |
| `thoughts` | تفکر | `philosophy`, reflective essays |
| `learning` | یادگیری | `personal-growth`, `productivity`, `book`, `tutorial` |
| `science` | علم و فناوری | `science`, `technology` |

- **Obsidian authoring flow:**
  - Minimal TOML front matter in `archetypes/default.md`: `title`, `date`, `draft`, optional `categories`, and optional `description` (used only for SEO/OG, never rendered in the homepage list).
  - Support both leaf bundles (`content/posts/<slug>/index.md`, when a post includes images) and standalone files (`content/posts/<slug>.md`, for text-only posts). Both resolve to the exact same URL in Hugo.
  - Leave `content/.obsidian/` untouched.

---

## 3. Repository Audit & Technical Debt Findings

Baseline snapshot audited at commit `797e0d8` (16 published posts, 9 categories, 196 unique tags):

1. **Broken fallback font paths (`assets/scss/custom.scss`):** Lines 10–18 reference `/fonts/IRANSansXV-Regular.woff` and `/fonts/IRANSansXV-Bold.woff`, while the actual files in `static/fonts/` are `IRANSansX-Regular.woff` and `IRANSansX-Bold.woff` (no `V`).
2. **Invalid nested `<head>` markup (`layouts/partials/head/custom.html`):** Wraps favicon/manifest links inside `<head>...</head>`, which is injected inside the theme's `<head>`, producing invalid nested `<head>` tags.
3. **Duplicate empty homepage widget (`config/_default/params.toml`):** Lines 39–41 contain two consecutive `[[widgets.homepage]]` entries.
4. **Tracked build lock file (`.hugo_build.lock`):** Currently committed in git even though it is ignored in `.gitignore`; remove from git index (`git rm --cached .hugo_build.lock`).
5. **Unoptimized static assets:**
   - Fonts in `static/fonts/` are `.woff` (`IRANSansXV.woff` is ~115 KB) instead of `.woff2`.
   - `static/favicon.svg` is **102 KB** (should be optimized or re-exported to <3 KB).
6. **Outdated Hugo version:** Pinned at `v0.142.0` (Jan 2025) both locally and in `.github/workflows/hugo.yaml`; latest upstream release is `v0.172.x`.
7. **CI/CD issues & overhead (`.github/workflows/hugo.yaml`):**
   - `TZ: America/Los_Angeles` instead of `Asia/Tehran` (can delay posts timestamped in `+03:30`).
   - `sudo snap install dart-sass` adds CI latency and is unnecessary with native CSS.
   - `submodules: recursive` becomes unnecessary after removing `themes/hugo-theme-stack`.
   - Unused Node.js dependency install step (`package.json` has zero dependencies, only 3 Hugo CLI scripts; `.gitignore` is a 185-line Node template).
   - Verify and bump GitHub Actions (`actions/checkout`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) to latest stable versions.
8. **Taxonomy bloat:** 9 categories for 16 posts (including 1-post `book` and 0-category `what-happened-to-me-in-1403`) plus 196 unique tags copied from bilingual `keywords`.
9. **Empty About page:** `content/about_me/index.md` currently contains placeholder text (`همش خالیه 😔`).
10. **Clean theme detachment verified:** Zero Stack-specific shortcodes exist across all 16 posts. Content features actually used: standard markdown images (14 posts), blockquotes (8 posts), LaTeX math (1 post: `how-to-think-like-a-programmer`).

---

## 4. Constraints & Preservation Rules

- **Do not change existing post URLs:** Preserve all 16 post directory slugs—including legacy `snake_case` slugs (`how_to_protect_your_eyes_from_the_computer` and `the_best_and_most_effective_way_to_learn`)—so external links, search engine indexing, and Giscus `pathname`-mapped comment threads remain intact.
- **Redirect retired URLs:** Add Hugo `aliases` (or Cloudflare Redirect Rules) for merged/removed category URLs (`/categories/book/`, `/categories/health/`, `/categories/lifestyle/`, `/categories/personal-growth/`, `/categories/philosophy/`, `/categories/productivity/`, `/categories/technology/`, `/categories/tutorial/`), `/search/`, and `/archives/` (if retired in favor of the homepage) so old links do not 404.
- **Keep `content/.obsidian/` untouched.**
- **Sync documentation after changes:** Update `GLOSSARY.md` once the Stack submodule, tags, search page, and Hugo version have changed.

---

## 5. Suggested Post-to-Category Migration Map

Draft mapping for the 16 existing posts (review and adjust during Phase 2):

| Post Slug | New Categories |
| --- | --- |
| `atomic-habits-small-changes-big-results` | `['learning']` |
| `confusion` | `['thoughts']` |
| `do-not-start-your-day-with-your-phone-and-social-media` | `['life']` |
| `heaven-and-hell-a-reality-to-scare-people` | `['thoughts']` |
| `how-to-think-like-a-programmer` | `['science', 'learning']` |
| `how-to-type-like-a-typist` | `['learning']` |
| `how_to_protect_your_eyes_from_the_computer` | `['life']` |
| `lucid-dreaming-experiencing-a-new-world` | `['science']` |
| `the-evolution-of-numbers` | `['science']` |
| `the_best_and_most_effective_way_to_learn` | `['learning']` |
| `what-happened-to-me-in-1403` | `['life']` |
| `when-cause-and-effect-switch-places` | `['thoughts']` |
| `why-doesnt-coffee-work-like-it-used-to` | `['life']` |
| `why-not-drinking-soda-offends` | `['life']` |
| `why-should-you-start-walking-today` | `['life']` |
| `why-we-procrastinate` | `['learning']` |

---

## 6. Execution Phases

### Phase 1: Infrastructure, Tooling & Static Assets
- [x] Upgrade Hugo locally and pin the latest stable `0.172.x` in `.github/workflows/hugo.yaml`.
- [x] Fix CI timezone (`TZ: Asia/Tehran`), update GitHub Actions versions, and remove unused Node install steps.
- [x] Untrack `.hugo_build.lock` from git.
- [x] Trim `.gitignore` and decide whether to keep minimal `package.json` Hugo scripts or replace with a `Makefile`/`justfile`.
- [x] Replace `static/fonts/IRANSansX*.woff` with `.woff2` files and verify variable + fallback font files match CSS declarations.
- [x] Optimize or replace `static/favicon.svg` (102 KB → <3 KB) and verify favicon/webmanifest assets.
- [x] Remove Google Analytics from `config/_default/hugo.toml` and configure Cloudflare Web Analytics (auto-inject via Cloudflare dashboard or minimal Hugo config token).

### Phase 2: Taxonomy Simplification & Content Migration
- [x] Configure `[taxonomies]` in `config/_default/hugo.toml` to keep only `category = 'categories'` (disabling `tags`).
- [x] Replace the 9 legacy `content/categories/*` image bundles with the 4 new categories (`life`, `thoughts`, `learning`, `science`) without category cover images.
- [x] Migrate front matter across all 16 posts: apply the 4-category mapping, remove `tags` and `keywords`, keep `description` for SEO/OG only, and preserve `date`/`title`/`image`/`math`.
- [x] Remove `content/search/index.md` and `content/archives/index.md` (if homepage serves as the full archive), updating `config/_default/menus.toml`.
- [x] Add redirects (`aliases` or Cloudflare Redirect Rules) for retired category, search, and archive URLs.
- [x] Simplify `archetypes/default.md` to minimal Obsidian-friendly TOML front matter.

### Phase 3: Custom Minimal Hugo Theme
- [x] Remove `themes/hugo-theme-stack` Git submodule, `.gitmodules`, `theme = 'hugo-theme-stack'`, `assets/scss/custom.scss`, `layouts/partials/head/custom.html`, and Stack-only config (`params.toml` widgets, `related.toml`).
- [x] Remove `sudo snap install dart-sass` and `submodules: recursive` from `.github/workflows/hugo.yaml`.
- [x] Build core Hugo layouts (`baseof.html`, `home.html`, `single.html`, `taxonomy.html`/`term.html`, `404.html`) with semantic HTML5 and RTL (`dir="rtl"`, `lang="fa-IR"`).
- [x] Implement Jalali date formatting and Jalali-year grouping in Hugo templates.
- [x] Build modern native CSS (single-column `65ch`, paper light/dark palette, IRANSansX typography, RTL/bidi inline rules, blockquote styling, responsive tables/code blocks, subtle muted category strip above the homepage list, strict single-line `title + date` rows).
- [x] Implement flash-free light/dark theme toggle synced with `prefers-color-scheme`, `localStorage`, and Giscus.
- [x] Implement collapsible `<details>` TOC partial for long posts.
- [x] Implement Hugo Image Render Hook (`loading="lazy"`, `decoding="async"`, responsive sizing, explicit `width`/`height`).
- [x] Configure Goldmark `passthrough` and conditional KaTeX partial for `math = true` posts.
- [x] Implement Giscus comments partial and previous/next post navigation.
- [x] Implement SEO/OpenGraph/Twitter Card/JSON-LD partials (with default fallback OG image) and full-content RSS template (`index.xml`).

### Phase 4: Content Polish, QA & Documentation
- [x] Write concise homepage introduction copy and complete `content/about_me/index.md`.
- [x] End-to-end visual and functional QA across all 16 posts (desktop & mobile, light & dark modes, image-heavy posts, blockquote posts, and the LaTeX math post).
- [x] Audit HTML validity (no nested `<head>`), Lighthouse scores, RSS feed output, OpenGraph cards, redirects for retired URLs, and Giscus comment preservation on existing post paths.
- [x] Update `GLOSSARY.md` to reflect the custom theme, 4-category taxonomy, removed tags/search, and updated tooling.
