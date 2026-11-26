# CLAUDE.md

## Overview

Personal CV / portfolio website for José André Pereira, served via GitHub Pages
at `josepereira1.github.io`. Single-page site (hero, about, skills, experience,
timeline, projects, speaking, education, blog placeholder, footer) with a
GitHub repos grid fetched live from the GitHub API. No build step, no
framework — plain HTML5, hand-written CSS (dark theme, CSS variables), and
vanilla JS. No Bootstrap, no jQuery.

## Tech stack

- **HTML5** — single page, `index.html`, all content + a large inline `<style>` block.
- **Google Fonts** (CDN) — Inter (body) and JetBrains Mono (labels/meta).
- **Font Awesome 6.5.1** (CDN) — icons.
- **Vanilla JS** — `js/app.js`, no libraries.
- **GitHub Pages** for hosting (no build, deploy = push to `master`).

## Structure

- `index.html` — the whole page: nav, hero, about, skills, experience timeline,
  projects (featured cards + live GitHub repos grid), speaking, education,
  blog placeholder, footer. Styling is all inline `<style>` in the `<head>`.
- `js/app.js` — all site JS:
  - `fetchRepos(sort)` / `renderRepos()` — fetches `api.github.com/users/josepereira1/repos`,
    paginates 9 per page into `#repos-container` / `#repos-pagination`.
  - `sortRepos(btn)` — re-sorts repos (`created` / `full_name` / `updated`), called from
    the sort buttons' `onclick`.
  - `initScrollSpy()` — highlights the active nav link via `IntersectionObserver`.
  - `initHamburger()` — mobile nav toggle.
  - `initProjectCards()` — makes `.proj-card[data-href]` cards clickable.
  - `setYear()` — footer copyright year.
  - All wired up on `DOMContentLoaded` (no `<body onload>`).
- `images/favicon.svg` — tab favicon, a "JAP." monogram matching the nav logo
  style (JetBrains Mono on the site's dark background/accent colors).
- `images/apple-touch-icon.png` (180×180) — iOS "Add to Home Screen" icon;
  same "JAP." monogram, raster since Safari doesn't accept SVG here.
- `images/og-image.png` (1200×630) — social share preview image (Open Graph /
  Twitter card), referenced by absolute URL in the `<head>` `og:image` /
  `twitter:image` meta tags. Regenerate both PNGs by rendering the matching
  HTML snippet in headless Chrome at the target `--window-size` and
  `--screenshot`-ing it, since there's no local SVG/image rasterizer installed.
- `CV_JoseAndrePereira.pdf` — current résumé, linked from the nav and hero
  (download link). `old_CV_JoseAndrePereira.pdf` is kept as a reference copy
  of the previous version — update it (or create a new `old_` copy) when the
  CV changes again, and keep the website content (About, Skills, Experience,
  Projects, Education) in sync with whatever the current CV says, since
  they're meant to tell the same story.
- `README.md`, `LICENSE`, `.gitignore`.

## How it works

On `DOMContentLoaded`, `js/app.js` sets the footer year, wires up the hamburger
menu and project-card clicks, starts the scroll-spy observer, and calls
`fetchRepos('created')` to populate the live GitHub repos grid (sortable via
the three buttons above it). The "Personal Projects" featured cards above the
GitHub grid are static HTML, not fetched.

## Conventions & gotchas

- **No build/test tooling.** Edit files directly; open `index.html` in a browser
  to preview. Deploy by committing to `master` (GitHub Pages).
- The GitHub API call in `js/app.js` is **unauthenticated** (60 req/hr/IP
  limit) — there's no `dev` flag to bypass it anymore, so avoid repeatedly
  reloading while iterating on the repos grid.
- Content and copy (About Me text, skills tags, experience bullets, project
  cards) live directly in `index.html` — there's no separate config/data file.
- Section numbering in the `section-label` comments (`// 01. about`, `// 02. skills`, …)
  should stay sequential if sections are added/reordered.
- All external assets come from CDNs — no `node_modules`, no package manager.

## Personal links referenced

GitHub, LinkedIn, Credly, Stack Overflow, and email (in nav, hero, and footer).
About Me mentions the Integrated Master's in Software Engineering at
University of Minho and current role as Backend Software Engineer at KCS IT
(prior roles: Celfocus, ITSector, Devoteam, CGI — see Experience timeline).
Update these in `index.html` (and the CV PDFs) if details change.
