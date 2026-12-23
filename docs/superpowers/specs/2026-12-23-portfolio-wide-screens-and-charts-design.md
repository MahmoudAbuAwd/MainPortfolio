# Portfolio v2: wide screens, bolder lime, real-data charts

Date: 2026-12-23
Status: approved by Mahmoud 2026-12-23 ("YES")
Builds on: `2026-12-23-portfolio-restyle-design.md` (white + lime, Satoshi, no photo).

## Why

On a 24-inch screen (1920px) the content sits in a narrow middle column with
inconsistent widths (hero ~1260px, others 1680px, experience/CTA ~1024px).
Mahmoud also finds the page too plain: mostly white and black, some sections
boring. He wants it creative, lime used confidently, and charts.

## Decided

- **Width:** one shared container for every section on every page: fluid side
  padding, max width ~1600px (`max-w-[100rem]`), consistent left/right edges.
  Type scales fluidly with `clamp()` so large screens are not laptop-sized.
  Remove the root font-size bumps at 1800/2200px (replaced by fluid sizing).
- **Colour rhythm:** sections alternate white, alt-gray, lime and ink:
  - lime **stats band** under the hero: big count-up numbers (Projects 15+,
    Certifications 30+, Open-source PRs 30+, years building AI since 2023).
  - lime **marquee** strip of skills (ink text), slow, paused under reduced motion.
  - **Experience** and the **CTA** on ink with lime accents.
  - lime marker highlight under "AbuAwd" in the hero.
- **Charts, real data only (no invented skill percentages):**
  - Experience: Gantt-style timeline, one bar per role across the years from
    the existing role dates; concurrent MOI + Kawkab roles visible.
  - Certifications: cumulative growth area chart by month (from the existing
    certificate dates) and a bar chart of certificates by issuer.
  - GitHub: language donut from the live GitHub data.
- **Projects:** first project (MedGANs) as a large featured lime card, rest in
  a grid, richer hover.
- Keep: all copy, layout order of sections, no photo, chatbot, short links.
- Library: Recharts (already a dependency) or hand-rolled SVG; follow the
  dataviz skill.

## Left to the builder

Exact chart styling within the palette, motion details, marquee speed.
