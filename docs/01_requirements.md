# 01 — Requirements and acceptance criteria

## Scope

A static, single-page academic portfolio for Dilnaz Beisenova (Student ID 24B031699), KBTU Information Systems, year 3, group Thu, 14 - 17. It contains exactly eight main content sections and supports English, Russian and Kazakh. Authentication, databases, a contact form and analytics are intentionally excluded.

## Functional requirements

- **FR-01:** Render Introduction, Education, Academic subjects, Interests and activities, Current semester projects, Future plans, Contact and Privacy, with `data-section` values intro, education, subjects, activities, projects, plans, contact and privacy.
- **FR-02:** Default to English and expose EN, RU and KK controls with the exact required test IDs.
- **FR-03:** Translate all portfolio content immediately when a language is selected, without a page reload.
- **FR-04:** Set `document.documentElement.lang` to `en`, `ru` or `kk`; never use `kz`.
- **FR-05:** Save the selected language in local storage and restore it on a subsequent visit.
- **FR-06:** Provide accessible desktop navigation and an operable mobile menu with `data-testid="menu"`.
- **FR-07:** Link each navigation item to its corresponding section.
- **FR-08:** Link Contact to exactly https://github.com/beisen-dilnaz and do not invent other contact channels.
- **FR-09:** Present the supplied education, subject, activity, project and future-plan content without invented grades, results or achievements.
- **FR-10:** Display the supplied photographs with translated alternative text once source files and publishing permissions are available.

## Non-functional requirements

- **NFR-01:** Use semantic HTML, UTF-8, a responsive viewport declaration and meaningful metadata.
- **NFR-02:** Support keyboard operation, visible focus states, accessible names and a skip link.
- **NFR-03:** Avoid horizontal scrolling at 375 px and adapt to mobile, tablet and desktop widths.
- **NFR-04:** Use warm cream/beige, muted olive and charcoal with serif headings and sans-serif body text.
- **NFR-05:** Respect reduced-motion preferences and keep entrance animation subtle.
- **NFR-06:** Load external resources over HTTPS and avoid broken media.
- **NFR-07:** Require no authentication or backend and include no unnecessary tracking.
- **NFR-08:** Keep the project installable, testable, buildable and deployable with the documented commands.

## User stories and acceptance criteria

### US-01 — Review the portfolio

As a lecturer, I want all required sections in one page so that I can review the assignment efficiently.

- **AC-01:** Exactly eight main sections exist with the required identifiers and meaningful visible content.
- **AC-02:** The first visit displays English content, the student’s name and `lang="en"`.

### US-02 — Read in Russian

As a Russian-speaking reviewer, I want immediate Russian content so that I can evaluate all information in Russian.

- **AC-03:** Selecting RU updates navigation, descriptions, subjects, projects and other content and sets `lang="ru"` without reloading.

### US-03 — Read in Kazakh

As a Kazakh-speaking reviewer, I want complete Kazakh content with the correct ISO code.

- **AC-04:** Selecting KK updates visible content and sets `lang="kk"`, never `kz`.
- **AC-12:** Kazakh-specific and Cyrillic characters render correctly in the translated interface.

### US-04 — Keep my language choice

As a returning visitor, I want my language choice remembered so that I do not need to select it again.

- **AC-05:** A selection is saved locally and restored after unmounting and rendering the site again.

### US-05 — Navigate on any device

As a mobile or keyboard user, I want working navigation so that I can reach every section.

- **AC-06:** The mobile menu toggle exposes its state, opens navigation and closes with Escape.
- **AC-07:** Navigation includes anchors for all eight sections and visible focus styles are provided.

### US-06 — Verify academic work and privacy

As a reviewer, I want accurate project links and clear privacy information so that I can trust the submission.

- **AC-08:** GitHub points to the supplied HTTPS profile and opens with safe external-link attributes.
- **AC-09:** The privacy section states the academic purpose and data practices; no contact form collects information.
- **AC-10:** Every configured photograph has non-empty translated alternative text and a non-empty source.
- **AC-11:** GymFlow technologies are exactly Lovable, Supabase and PostgreSQL, and both project contribution statements match the brief.

## Development iterations

### Iteration 1 — Structure and academic content

Implement the static page, eight sections, supplied content, responsive editorial styling, navigation and GitHub link. Establish metadata, accessibility and repository documentation.

### Iteration 2 — Multilingual behavior and verification

Implement the three-language content model, local persistence, correct document language codes, mobile menu behavior, automated tests, browser verification and evidence recording. Integrate real photographs when their files and permissions are supplied.

## Traceability

`docs/requirements.csv` is the machine-readable requirements list. `docs/tests.csv` maps one executed or planned test to every acceptance criterion; result fields are updated only after execution.
