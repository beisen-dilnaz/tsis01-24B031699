<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project scope

This repository contains Dilnaz Beisenova’s static academic personal portfolio for Software Engineering TSIS #01. It must remain a single page with exactly eight main content sections and complete English, Russian and Kazakh translations. Do not add authentication, databases, backend services, analytics, invented contact details or a non-functional form.

## Architecture conventions

- Keep routing in TanStack Start; the portfolio is rendered by `src/routes/index.tsx` through `src/components/portfolio/Portfolio.tsx`.
- Keep all user-facing translations in `src/lib/portfolio-content.ts`. Add a key to all three language objects together and use `kk`, never `kz`.
- Keep language state in `LanguageProvider.tsx`; language switching must not reload the page and must update `document.documentElement.lang`.
- Keep global design tokens and motion rules in `src/styles.css`. Use semantic color utilities rather than hardcoded color values in components.
- Keep supplied photograph URLs in `src/lib/portfolio-photos.ts`. Do not substitute stock or generated people for the student’s real photographs.
- Do not edit generated router files. Do not add server functions or Supabase integration for this static brief.

## Acceptance criteria

- Preserve exactly these section identifiers: intro, education, subjects, activities, projects, plans, contact and privacy.
- Preserve `data-testid="lang-en"`, `lang-ru`, `lang-kk` and `menu` in the rendered DOM.
- English is the default. Every language switch updates all visible copy, the HTML language code and local storage.
- Navigation, mobile menu, GitHub link, keyboard focus, reduced motion and responsive layouts must remain operable.
- Do not invent grades, certificates, project statistics, outcomes, achievements, teacher feedback, checkpoints or published URLs.
- Keep `submission.json` accurate. Leave unknown URLs empty and record actual limitations.
- Update `docs/requirements.csv`, `docs/tests.csv` and related documentation whenever required behavior changes.

## Testing instructions

Run focused automated tests after behavior changes:

```sh
bunx vitest run src/test/portfolio.test.tsx src/test/app-routing.test.tsx --maxWorkers=2
```

Run the full suite and production build before release:

```sh
bun run test
bun run build
```

Use browser verification for the central flow: load `/`, check all eight sections, switch EN → RU → KK, reload to verify persistence, open/close the mobile menu, follow the GitHub link safely, check every rendered image alternative, and verify no horizontal overflow at 375 px. Record only executed results and genuine evidence in `docs/tests.csv` and `docs/evidence/`.
