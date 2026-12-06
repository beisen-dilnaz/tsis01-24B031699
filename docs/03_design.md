# 03 — Design system and decisions

## Visual direction

The portfolio uses an editorial academic style rather than a corporate landing-page pattern. Warm cream and beige surfaces, muted olive accents, charcoal typography, thin borders, generous whitespace and rounded media frames create a calm personal tone. Instrument Serif provides expressive headings; Manrope keeps body copy legible. Decorative elements are limited to typography, rules, a subtle academic grid and functional icons.

All color values are semantic OKLCH tokens in `src/styles.css`. Components consume utilities such as `bg-background`, `bg-primary`, `text-foreground` and `border-border`; no hardcoded color utilities are used in page components.

## Layout

- Sticky navigation with direct links to all eight sections
- Full-viewport introduction with asymmetric typography and a KBTU visual
- Academic identity strip for student details
- Linear education timeline and three-column subject portfolio
- Three interest cards with a staggered desktop rhythm
- High-contrast current-semester project panels
- Numbered future-plan list, prominent GitHub call to action and plain-language privacy list
- Mobile menu below `lg`, two-column interest layout transitions at `md`, and fluid display typography

## Design decisions and trade-offs

### Decision 1: One long page with anchor navigation

**Choice:** Keep all eight sections on `/` and use in-page anchors.

**Benefit:** Matches the single-page brief, makes language changes instantaneous across the whole portfolio and lets a reviewer scan everything without route changes.

**Trade-off:** The page is long and individual sections do not have separate URLs suitable for social previews. A multi-route structure would improve deep linking but was intentionally not chosen.

### Decision 2: Local language state and local storage

**Choice:** Use React context and one local-storage preference, with no account or server.

**Benefit:** Switching is immediate, persistence works across visits and the privacy footprint is minimal.

**Trade-off:** Preferences do not synchronise between devices and storage-restricted browsers only retain the selection for the current visit. Server persistence would add unnecessary complexity and personal-data considerations.

### Decision 3: Content object shared by all sections

**Choice:** Define a common typed content shape for EN, RU and KK.

**Benefit:** TypeScript exposes missing translation fields, and every section switches consistently from the same state.

**Trade-off:** Adding a new sentence requires editing three objects, which is more work than untranslated shared copy but ensures the whole site remains multilingual.

### Decision 4: Student-supplied photographs, not stock imagery

**Choice:** Integrate the four supplied real photographs as optimized WebP assets and describe their visible contents accurately in three languages.

**Benefit:** Makes the portfolio personal, avoids falsely presenting another person or generated scene as Dilnaz and avoids stock-photo licensing ambiguity.

**Trade-off:** Group photographs require permission from recognizable people as well as the photographer. That permission is not independently verified and remains an explicit pre-publication check.

### Decision 5: Progressive, reduced-motion-aware entrances

**Choice:** Use small opacity/translation transitions and disable them for reduced-motion preferences.

**Benefit:** Adds polish without interfering with reading or keyboard navigation.

**Trade-off:** IntersectionObserver requires a fallback for older browsers and test environments; the component displays content immediately when the API is unavailable.

## Accessibility

Semantic section headings, lists, figures, navigation and definition lists communicate structure. Interactive controls have accessible names, focus indicators and sufficient target sizes. The mobile toggle exposes `aria-expanded` and `aria-controls`; Escape closes it. A skip link appears on focus. Motion is optional and reduced-motion users receive static content.
