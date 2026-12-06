# Dilnaz Beisenova — TSIS #01 Portfolio

Multilingual academic personal portfolio for **Dilnaz Beisenova**, Student ID **24B031699**, KBTU Information Systems, year 3, group **Thu, 14 - 17**.

Required repository name: **tsis01-24B031699**.

## Overview

The website is a responsive single-page portfolio with exactly eight main sections:

1. Introduction
2. Education
3. Academic subjects
4. Interests and activities
5. Current semester projects
6. Future plans
7. Contact
8. Privacy

All visible portfolio content is available in English (`en`), Russian (`ru`) and Kazakh (`kk`). Language changes are immediate, the selected language is stored locally, and the document language attribute is updated. The only external contact link is the supplied GitHub profile.

## Technologies

- React 19 and TypeScript
- TanStack Start / TanStack Router
- Tailwind CSS 4
- Lucide icons
- Google Fonts: Instrument Serif and Manrope
- Vitest and Testing Library

This is a static frontend. It has no authentication, database, backend service, contact form, analytics or tracking integration.

## Installation

Prerequisites: a current Node.js LTS release and [Bun](https://bun.sh/).

```sh
git clone https://github.com/beisen-dilnaz/tsis01-24B031699.git
cd tsis01-24B031699
bun install
```

## Development

```sh
bun run dev
```

Open the local URL printed by Vite. The platform development environment uses port 8080.

## Verification and production build

```sh
bun run test
bun run build
```

Run the development server for browser checks. The browser checklist and executed results are documented in `docs/04_testing.md` and `docs/tests.csv`.

## Features

- Eight semantic content sections with the university’s required `data-section` attributes
- EN/RU/KK switcher with exact `data-testid` attributes
- Correct HTML `lang` values and local language persistence
- Accessible desktop and mobile navigation, keyboard focus styles, Escape handling and skip link
- Responsive editorial layout at mobile, tablet and desktop sizes
- Reduced-motion support
- Education timeline, subject portfolio, interest cards, current academic projects and future plans
- Safe HTTPS GitHub external link
- Clear privacy statement and no personal-data form
- Unique route metadata and descriptive image alternative text

## Project structure

```text
src/
  components/portfolio/   Language provider, reveal behavior and page UI
  lib/                    Translations, section identifiers and photograph configuration
  routes/                 Root document and single-page route
  test/                   Automated routing and portfolio tests
docs/                     Requirements, content, design, tests and diagrams
ai/                       AI-assistance review notes
submission/               Submission checklist
submission.json           Required submission metadata
```

## Photographs

The site uses the four student-supplied photographs: KBTU (`IMG_2799.jpeg`), Reading (`IMG_0017.jpeg`), Hiking (`IMG_2770.jpeg`) and Volunteering (`IMG_2771.jpeg`). They are optimized as WebP, served through Lovable Assets and configured in `src/lib/portfolio-photos.ts`. The bookstore image retains its original upright orientation. Before public release, confirm permission from the photographer and recognizable people in the group photographs; see `LICENSES.md`.

## Submission and deployment

`submission.json` intentionally leaves `site_url` and `vibe_project_url` blank because those values were not supplied. Update `site_url` only after deployment. The original prototype platform is recorded as Bolt.new, as required; this implementation was developed in Lovable. See `docs/06_deployment.md`.

## Known limitations

- Publishing permission for the student-supplied group photographs should be confirmed before public release.
- The language preference depends on browser local storage; if storage is blocked, switching still works for the current visit.
- Google Fonts requires network access; local serif and sans-serif fallbacks are provided.
- No published website URL is claimed in this version.
