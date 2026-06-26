# CLAUDE.md

## Overview

Personal CV / portfolio website for José Pereira, served via GitHub Pages at
`josepereira1.github.io`. It's a single static page with an "About me" section
and a table of GitHub projects fetched live from the GitHub API. No build step,
no framework — plain HTML, Bootstrap, and vanilla JS + jQuery.

## Tech stack

- **HTML5** — single page, `index.html`.
- **Bootstrap 4.3.1** (CDN) for layout and styling.
- **jQuery 3.5.1** (CDN) for DOM manipulation and AJAX.
- **Vanilla JS** for app logic.
- **GitHub Pages** for hosting (no build, deploy = push to `master`).

## Structure

- `index.html` — the whole page. Loads scripts at the bottom; `<body onload>`
  calls `updateAboutMe()` and `loadProjects('created')`.
- `js/app.js` — site-specific logic: `updateAboutMe()` computes age from DOB
  (`1997-06-19`) and injects it into `#age`.
- `js/loadit-js/` — vendored "loadit" library (https://github.com/bakincode/loadit)
  that renders a paginated table of GitHub repos:
  - `variables.js` — **config lives here**: `githubUsername`, `maxProjectsPerPage`,
    CSS classes, download icon, and a `dev` flag to skip API calls during local work.
  - `app.js` — fetches `api.github.com/users/<user>/repos?sort=<comparator>`.
  - `projects-content.js` / `projects-table.js` — build the table body per page.
  - `projects-pagination.js` — pagination controls.
  - `utils.js` — date formatting (`parseDate`).
- `images/` — favicon.
- `README.md`, `LICENSE`, `.gitignore`.

## How it works

On load the page calls the GitHub REST API for José's public repos, sorts them
by the chosen comparator (`created`, `full_name`, `updated`), and renders 6 per
page (`maxProjectsPerPage`) into `#projectsTable` with client-side pagination.
Each row links to the repo; the last column links to a zipball download. The
three buttons re-sort by re-fetching with a different comparator.

## Conventions & gotchas

- **No build/test tooling.** Edit files directly; open `index.html` in a browser
  to preview. Deploy by committing to `master` (GitHub Pages).
- **Config goes in `js/loadit-js/variables.js`**, not scattered in code.
- The GitHub API is **unauthenticated** (60 req/hr/IP limit). Set `dev = true`
  in `variables.js` to avoid burning the quota while working on layout.
- `loadit-js/` is a third-party library — prefer not to modify it; change behavior
  via its config variables or `js/app.js` instead.
- Two elements share `id="message"` in `index.html` (invalid HTML but harmless
  here); be careful if selecting by that id.
- All external libs come from CDNs — no `node_modules`, no package manager.

## Personal links referenced

GitHub, LinkedIn, Credly, StackExchange (in the nav). Bio mentions Master's in
Software Engineering at University of Minho and Backend Developer at Celfocus.
Update these in `index.html` if details change.
