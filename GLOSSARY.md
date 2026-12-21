# Glossary

Canonical terms and conventions for **Notes by SMhd**.

## Content

- **Post (Leaf Bundle or Standalone Markdown)**: A published article under `content/posts/`. Image-bearing posts use a Leaf Bundle (`content/posts/<slug>/index.md` plus colocated WebP images); text-only posts may use a standalone markdown file (`content/posts/<slug>.md`) with identical resulting URLs. All main blog content lives in the `posts` section (`mainSections = ['posts']`).
- **Draft**: A post with `draft = true` in front matter (the default in `archetypes/default.md`). Built locally via `make dev` (`--buildDrafts`), excluded from production builds on GitHub Pages.
- **Section / Utility Pages**: Non-post top-level content pages wired into `config/_default/menus.toml`: `about_me` (with `comments = false`). The legacy `search` and `archives` utility pages are retired and redirect to `/` via Hugo `aliases`.
- **Front Matter**: The TOML (`+++`) metadata block at the top of each post. Core fields: `title`, `date` (Gregorian ISO-8601), `draft`, and optional `categories` and `description` (SEO/OG only). Optional flags: `image` (for OG/Twitter cards only — never rendered as a forced hero banner), `math = true` (conditionally loads KaTeX CSS/JS via `layouts/partials/math.html`; Goldmark passthrough itself is enabled globally in `config/_default/hugo.toml`), `toc = false` (opts a long post out of the collapsible `<details>` table of contents), and `comments = false` (opts out of Giscus, which is already scoped to `posts`). `tags` and `keywords` are retired and must not be added.
- **Slug Convention**: English ASCII `kebab-case` names for new posts and categories, even though article content is Persian (`fa-IR`, RTL). Avoid `snake_case` for new entries (two legacy posts under `content/posts/` still use `snake_case` and keep their names to preserve canonical URLs and Giscus pathname mappings).

## Taxonomy

- **Category (Category Bundle)**: A fixed, curated taxonomy term defined as a directory under `content/categories/<slug>/` without cover images. Exactly four categories exist: `life` (`زندگی`), `thoughts` (`تفکر`), `learning` (`یادگیری`), and `science` (`علم و فناوری`). Legacy category URLs (`book`, `health`, `lifestyle`, `personal-growth`, `philosophy`, `productivity`, `technology`, `tutorial`) redirect to their consolidated category via Hugo `aliases`.
- **Tags**: Disabled completely in `config/_default/hugo.toml` (`[taxonomies]` defines `category = 'categories'` only). Zero tag pages are generated.

## Site & Infrastructure

- **Canonical Site URL / Language**: `https://notesbysmhd.ir/` configured as a single-language Persian (`fa-IR`, `rtl`) site in `config/_default/hugo.toml`.
- **Custom Minimal Theme**: Zero-dependency Hugo templates in `layouts/`, native CSS in `assets/css/main.css` (using the single `static/fonts/IRANSansXV.woff2` variable font and warm paper light/dark palettes), and minimal vanilla JS in `assets/js/theme.js` (flash-free light/dark toggle synced with Giscus). No theme submodule, no Sass, no Node bundler.
- **Jalali Date Formatting**: Front matter keeps Gregorian ISO-8601 dates for SEO/JSON-LD/RSS; pure Hugo partials (`layouts/partials/jalali.html`, `layouts/partials/persian-digits.html`, and `layouts/partials/post-groups.html`) convert dates to Jalali strings and group homepage/category archives by Jalali year.
- **Comments (Giscus)**: GitHub Discussions-backed comment threads configured in `config/_default/params.toml`, mapped by `pathname` to the `Announcements` category on `SMhdAsadi/notes-by-smhd` with `lang = 'fa'` and dynamic theme synchronization via `postMessage`.
- **Analytics**: Handled externally via Cloudflare Web Analytics auto-injection in the Cloudflare Dashboard for `notesbysmhd.ir`. **Zero analytics scripts, beacon tokens, or tracking configs belong in this repository.**
- **Production Build vs. Local Dev**: Local dev runs `make dev` (`hugo server --buildDrafts --cleanDestinationDir`). Production builds run `make build` (`hugo --gc --minify`). CI deploys from `main` via `.github/workflows/hugo.yaml` using pinned Hugo extended `0.172.4` and `TZ: Asia/Tehran` (PRs targeting `main` run the build job without deploying).
- **Obsidian Vault Config**: `content/.obsidian/` holds the Obsidian configuration used to author and edit files under `content/`. Agents should leave `content/.obsidian/` untouched unless explicitly asked to change it.
