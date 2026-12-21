# Glossary

Canonical terms and conventions for **Notes by SMhd**.

## Content

- **Post (Leaf Bundle)**: A published article under `content/posts/<slug>/` containing `index.md` plus its colocated images (e.g., WebP). All main blog content lives in the `posts` section (`mainSections = ['posts']`).
- **Draft**: A post with `draft = true` in front matter (the default in `archetypes/default.md`). Built locally via `npm start` (`--buildDrafts`), excluded from production builds on GitHub Pages.
- **Section / Utility Pages**: Non-post top-level content pages wired into `config/_default/menus.toml`: `search`, `archives`, and `about_me`.
- **Front Matter**: The TOML (`+++`) metadata block at the top of each post (`date`, `draft`, `title`, `description`, `categories`, `keywords`, `tags`, `image`). Prefer TOML over YAML to stay consistent with existing content and archetypes.
- **Slug Convention**: English ASCII `kebab-case` directory names for new posts and categories, even though article content is Persian (`fa-IR`, RTL). Avoid `snake_case` for new entries (two legacy posts under `content/posts/` still use `snake_case` and should keep their names unless URL redirects and Giscus pathname mappings are intentionally updated).

## Taxonomy

- **Category (Category Bundle)**: A fixed, curated taxonomy term defined as a directory under `content/categories/<slug>/` (currently: `book`, `health`, `lifestyle`, `personal-growth`, `philosophy`, `productivity`, `science`, `technology`, `tutorial`). Weighted `200` in `config/_default/related.toml` for related-post ranking.
- **Tag**: A freeform taxonomy label declared in post front matter (no curated bundle directory). Weighted `100` in `config/_default/related.toml` and surfaced in the homepage tag-cloud widget (limit `10`).

## Site & Infrastructure

- **Canonical Site URL / Language**: `https://notesbysmhd.ir/` configured as a single-language Persian (`fa-IR`, `rtl`) site in `config/_default/hugo.toml`.
- **Stack Theme Submodule**: The `themes/hugo-theme-stack` Git submodule (declared in `.gitmodules`). Site-level customizations live outside the submodule in `assets/scss/` and `layouts/partials/head/custom.html`.
- **Comments (Giscus)**: GitHub Discussions-backed comment threads configured in `config/_default/params.toml`, mapped by `pathname` to the `Announcements` category on `SMhdAsadi/notes-by-smhd` with `lang = 'fa'`.
- **Production Build vs. Local Dev**: Local dev runs `npm start` (`hugo server --buildDrafts --cleanDestinationDir`). Production deploys from `main` via `.github/workflows/hugo.yaml` using pinned Hugo extended `0.142.0`, Dart Sass, recursive submodules, and `--gc --minify`.
- **Obsidian Vault Config**: `content/.obsidian/` holds the Obsidian configuration used to author and edit files under `content/`. Agents should leave `content/.obsidian/` untouched unless explicitly asked to change it.
