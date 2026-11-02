# Interaction design audit

Reviewed locally on 2 Nov 2026 at 375, 768, 1280, and 1920. Routes: `/`, `/build`, `/connect`, `/modernize`, `/lead`, `/ai`, `/offers`, `/services`, `/about`, `/contact`, `/birmingham-software-consulting`.

The warm ink / bone / amber system is the right foundation. It is not an all-black template and it is not a cream-and-serif card site. The gap was pacing and interaction, not the palette. Inner pages, especially Connect and Offers, read as stacked text. Motion was limited to a hero rise and a small image parallax.

Scores before the fixes, 1–5:

| Area | Score | Note |
| --- | --- | --- |
| Hierarchy and density | 2 | Pillar and offer pages were one long measure of body copy. |
| Motion | 2 | Almost no feedback beyond color hovers. |
| Wayfinding | 3 | Nav, breadcrumbs, and a real CTA existed. Active state was a thin underline. |
| Typography | 3 | Display type was strong. Wrapped headlines at 375 were tight at line-height 0.92. |
| Accessibility | 4 | Landmarks, focus rings, and reduced-motion posters were already in place. |
| Performance | 4 | Poster-first video and an inlined headline font. Mobile loops stay off under 768px. |

## High

1. **Connect and Offers were text walls.** Pains, deliverables, and six identical bordered offer cards had the same rhythm, so nothing was a landmark. Before: a column of paragraphs and a card grid. After: numbered pain rows, a Connect diagram of the five systems into one record (neutral marks, not vendor logos), and offers set as an editorial index instead of cards.

2. **No sequence to “how an engagement works.”** The four steps were a flat list, the same on every page. Before: four short rows. After: a scroll sequence. The step in the center of the viewport is marked `aria-current="step"`, and the title stays sticky on large screens.

3. **Navigation did not answer “where am I, and what happens if I hover.”** Before: a static underline on the current page only. After: a 180ms underline on hover, amber underline on the current page, and a short page-enter move (skipped on the first load and when reduced motion is on). The header is named `site-header` so a view transition would hold it still. React’s `<ViewTransition>` is documented for this Next version, but the installed `react` package does not export it, so the enter uses the Web Animations API instead of a library.

## Medium

4. **Display type collided when a headline wrapped on a phone.** Before: line-height 0.92 at every width. After: 0.98 and a slightly looser tracking under 768px. Body blocks that explain an offer stay near 62 characters.

5. **The footer was a link column.** Before: three columns of small links. After: the practice line in display type, the five practices as a row, then the secondary links and the email.

6. **Buttons changed color with no transition.** Before: an instant fill swap. After: 180ms background change, removed when reduced motion is requested.

7. **Offer summaries on the home page were a three-column card grid.** That is the pattern this site is not supposed to look like. After: one index, one offer per row.

## Low, left as they are

- Hero loops stay decorative and `aria-hidden`, with a poster, `preload="none"`, and no file on small screens, reduced motion, or Save-Data. Adding visible controls would fight the poster-first performance budget.
- No custom cursor and no magnetic buttons. Both fail on touch and read as decoration.
- The page measure stays near 1120–1280px. Stretching lines to 1920 would make the type harder to read, not more enterprise.

## After

Hierarchy 4. Motion 4. Wayfinding 4. Typography 4. Accessibility stays 4 (focus, landmarks, reduced motion, and contrast on ink, bone, and amber are unchanged). Performance stays on the same poster-first path. The site should feel paced: a diagram, a sticky sequence, an index of offers, then the next action.
