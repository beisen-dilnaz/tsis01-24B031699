# 06 — Deployment and submission

## Current status

No published website URL has been supplied or claimed. `submission.json` therefore keeps `site_url` and `vibe_project_url` empty. The repository URL is the required https://github.com/beisen-dilnaz/tsis01-24B031699 and the requested release tag is `v1.0`.

## Pre-deployment checklist

1. Confirm copyright and permission to publish the four supplied photographs, especially recognizable people in group images.
2. Review EN, RU and KK text and correct any unnatural wording.
3. Run `bun run test` and resolve every failure.
4. Create a production build with `bun run build`.
5. Verify `/` in a browser at mobile and desktop widths, including language persistence and the GitHub link.
6. Check `LICENSES.md`, `submission.json` and the evidence records for accuracy.

## Deployment

This TanStack Start project is configured for the Lovable deployment environment. Use the project’s Publish action in Lovable, then open the resulting HTTPS URL and repeat the central browser checks. No database, environment secret or server-side API is required for the portfolio itself.

For another standards-compatible host, install dependencies with `bun install`, run `bun run build`, and follow that host’s TanStack Start deployment procedure. Do not assume a static-only host supports the framework’s server output without an appropriate adapter.

## After publishing

- Put the actual published HTTPS URL into `submission.json` as `site_url`.
- Keep `vibe_project_url` empty unless the original Bolt.new project URL is known.
- Create the `v1.0` release tag only when the repository is ready for submission.
- Record the deployment URL and date in `docs/evidence/` after verifying it.
- Do not convert an unverified preview URL into a claimed published URL.
