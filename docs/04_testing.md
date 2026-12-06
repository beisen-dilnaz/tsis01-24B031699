# 04 — Testing and verification

## Test date and environment

Executed on **2026-12-06 (UTC)** in the project sandbox using Vitest 4.1.12, jsdom, Testing Library and Playwright Chromium against the live local preview at `http://localhost:8080`. These results apply to the current implementation, not to an unpublished or previously deployed version.

## Automated tests

Command executed:

```sh
bunx vitest run src/test/portfolio.test.tsx src/test/app-routing.test.tsx --maxWorkers=2
```

Final result: **2 test files passed, 13 tests passed, 0 failed**. Twelve portfolio tests map directly to AC-01 through AC-12; the additional test verifies that `/` matches a real route rather than the not-found route.

An earlier run had two failed assertions because a navigation role query matched both desktop and mobile navigation and a Kazakh major label correctly occurred in several sections. The selectors were made intentionally specific and the complete suite was rerun successfully. These were test-query corrections, not claimed application fixes.

## Browser end-to-end flow

The executed Chromium script performed the following:

1. Opened `/` and verified the meaningful page title.
2. Counted exactly eight `main section[data-section]` elements in the required order, each with meaningful text.
3. Found `lang-en`, `lang-ru` and `lang-kk` in the rendered DOM.
4. Switched EN → RU → KK and verified visible content plus `document.documentElement.lang` after each switch.
5. Reloaded after selecting KK, waited for hydration and confirmed that KK was restored and marked pressed.
6. Activated the Projects navigation link and verified `#projects`.
7. Clicked GitHub and observed a new page at `https://github.com/beisen-dilnaz`.
8. Opened the mobile menu at 375 px, verified `aria-expanded`, and closed it with Escape.
9. Recorded no console errors, page errors or HTTP error responses in the central flow.

See `docs/evidence/browser-report.json` for the machine-readable result.

## Responsive matrix

EN, RU and KK were each checked at **375, 390, 768, 1024 and 1440 px**: 15 combinations. Every combination retained all eight sections and had `document.documentElement.scrollWidth` and `document.body.scrollWidth` equal to the viewport width. No horizontal overflow was detected. See `docs/evidence/responsive-report.json`.

## Images and accessibility evidence

All four photographs were scrolled into view and decoded in Chromium:

- KBTU: 1320 × 1590, loaded, non-empty alternative text
- Reading: 900 × 1600, loaded, original upright orientation verified visually
- Hiking: 960 × 816, loaded, non-empty alternative text
- Volunteering: 1280 × 960, loaded, non-empty alternative text

The first Tab press focused the skip link targeting `#main-content`; its visible top position was 16 px. Reduced-motion mode was enabled for stable evidence captures, also exercising the static reduced-motion presentation. See `docs/evidence/evidence-report.json` and the PNG files.

## Production build

The platform’s latest inspected production build log entry at **2026-12-06T17:32:07Z** reports **`build OK`**. The build was not represented as a manual local command; the actual platform build signal was inspected in `/tmp/observability/build-errors.log`.

## Traceability and limitations

`docs/tests.csv` contains 12 acceptance test cases with actual outcomes and evidence. Every AC-01–AC-12 criterion is covered. No teacher feedback, supervision checkpoint or published-site check is claimed. Publishing permission for recognizable people in the supplied group photographs remains a human pre-release check; native-speaker review of Russian and Kazakh is also recommended.
