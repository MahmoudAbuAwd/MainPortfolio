# Portfolio restyle: white + lime ("Soft glow & rounded")

Date: 2026-12-23
Status: approved by Mahmoud 2026-12-23 (photo short links stay)

## Intent and why

Mahmoud now works with the Ministry of Interior of Jordan and with senior
government leadership. The current site (abuawd.com) is styled as a retro
CRT television: boot screen, knobs, sound effects, pixel font, glowing
amber text, "CH 02" labels, TV test-pattern colour bars. To that audience
it reads as playful, "like for children". He wants visitors to see a
capable, experienced AI engineer who is excellent at his work.

He does **not** want a stiff, formal look (navy/serif was rejected as
"too formal"). He wants something modern and confident, in **white and
lime green**, the lime used by the Kawkab website.

## Chosen look: option B, "Soft glow & rounded"

Picked from mockups (`.superpowers/brainstorm/.../white-lime.html`, option B):

- White page background; light gray `#F5F5F7` for alternate bands and cards.
- Ink `#1D1D1F` for text; muted `#6E6E73` for secondary text; lines `#D2D2D7`.
- Lime `#CEF600` as the single accent: filled buttons, highlight pills
  behind short phrases, filled panels (the hero "At a glance" panel is solid
  lime with ink text and ink progress bars), small icon tiles.
- **Lime is never used as text colour on white** (unreadable). Text on lime
  is always ink.
- A soft radial lime glow in the top-right corner of the hero only.
- Rounded shapes: cards ~18-20px radius, buttons ~12px radius, pills fully
  rounded.
- Font: **Satoshi** (400/500/700) for everything, headings and body; 700 is
  the heaviest weight (the Kawkab folder has no 900 file; Claude's call).
  Local woff2 files copied from the Kawkab project (`src/fonts/satoshi/`),
  loaded with `next/font/local`. A monospace (JetBrains Mono, already loaded)
  may stay only for tiny code-like details, if any; no pixel font anywhere.
- Primary buttons: ink fill with white text ("Download résumé"), secondary:
  lime fill with ink text ("Get in touch"), as in the mockup.
- Light theme only.

## Goals

- Every page restyled in the look above: home, blog index, blog post,
  resources, contact, plus the footer, the chatbot widget and the 404 page
  if one exists.
- Keep the current **layout**: same pages, same sections in the same order,
  same arrangement within sections (hero: name/text/buttons left, "At a
  glance" panel right; skills rows; project card grid; experience timeline;
  certifications carousel; GitHub activity; contact call-to-action).
- Keep all current **content** and text as it is (this is a design change,
  not a copy rewrite).
- Feel: modern, calm, confident, polished interactions (subtle hover lifts,
  smooth fade-ins on scroll), fast, readable on phone and desktop.

## Non-goals

- No copy rewrite, no new sections, no removed sections.
- No change to the blog content, résumé, certificates, API routes or the
  chatbot's behaviour.
- No dark mode.

## Anti-goals (fails even if it "works")

- Anything that still feels like a toy or a gimmick: TV/CRT/terminal
  metaphors, pixel or retro fonts, glow-on-text effects, scanlines, noise,
  sound, boot/loading screens.
- Stiff corporate/government look (navy, serif, gold).
- The personal photo appearing anywhere on the site. It is reachable only at
  `/photo`, `/headshot`, `/personal-photo` (already shipped).
- Looking like a copy of the Kawkab company website. Same lime and font are
  fine; layout and components stay the portfolio's own.

## What gets removed

- The TV frame (`components/tv-frame.tsx`), knobs (`tv-knob.tsx`), audio
  (`lib/tv-audio.ts`), boot screen, power-on effect, tint/brightness/volume
  controls, channel display, SMPTE colour bars, "CH 0x" subtitles, "On air"
  badges, `crt-*` / `terminal-*` / `tv-*` styling, VT323 font.
- `app/tv.css` replaced by plain styling for the new look.

## Navigation (replaces the channel knob)

The channel knob was also how people moved between pages and sections. It
is replaced by a clean sticky top bar: name on the left, links on the right
(Home sections About / Skills / Projects / Experience, then Blog,
Resources, Contact). On phones it collapses to a menu button opening a
simple sheet. Existing `components/floating-nav.tsx` and
`components/scroll-progress.tsx` may be reused or reworked; builder's call.

## Constraints

- Next.js app router, Tailwind, framer-motion, shadcn/ui components already
  in the repo; keep using them. No new heavy dependencies.
- Pages currently size themselves to the TV screen (`100cqh`, a scroll
  container ref from `useTV()`); these must move to normal page scrolling
  (`100svh`, window scroll) once the frame is gone.
- Theme colours are CSS variables (`--pal-*`, `--acc`, `--ok`, `--hair`)
  consumed by Tailwind classes across ~24 files. Builder may either remap the
  variables to the new palette and then clean up each component, or replace
  the class names; either way the end result must not leave TV-specific
  class names or effects behind.
- `layout.tsx` metadata: `themeColor` and `colorScheme` must change to the
  light theme. Keep SEO, analytics and structured data intact, except the
  photo (see "No photo anywhere" below).

## No photo anywhere (decided by Mahmoud)

No photo of Mahmoud is used by the site at all, including what other sites
and search engines pick up:

- The link preview image (OpenGraph + Twitter card), currently
  `public/imggg.png` (an older headshot), is replaced by a new 1200x630
  image with **no photo**: white background, soft lime glow, "Mahmoud
  AbuAwd" in Satoshi Bold, an "AI / ML Engineer" lime pill, "abuawd.com".
  It may be a static file in `public/` or generated with Next's
  `opengraph-image`; builder's call.
- `image` is removed from the JSON-LD `Person` data.
- `imggg.png` is no longer referenced (deleting the file is the builder's
  call).
- The chatbot avatar `public/ai-avatar.jpg` is an abstract 3D head, not his
  photo, so it stays.
- Accessibility: text contrast at least WCAG AA; visible focus rings (ink
  outline); respect `prefers-reduced-motion`.

## Approaches considered

1. **Restyle the existing pages** (chosen): keep every page and component,
   strip the TV layer, restyle each component in the new look. Keeps layout
   and content exactly; touches ~24 files.
2. **Colour swap only**: change the theme variables to white/lime. Fast, but
   the TV frame, pixel font and glow effects would remain, so it would still
   feel childish. Rejected.
3. **Rebuild from scratch** reusing the data. Cleanest code, but most work
   and most likely to drift from the current layout he wants to keep.
   Rejected.

## Decided by Mahmoud

- Restyle, keep the layout and content.
- White + lime `#CEF600` (Kawkab lime), option B "Soft glow & rounded".
- No photo anywhere: not on the pages, not in the link preview, not in the
  search engine data.

## My calls (Claude), open to correction

- Satoshi for all text; light theme only.
- Sticky top bar navigation replacing the knob.
- Lime glow only in the hero, not repeated on every section.
- Section subtitles "CH 0x" dropped; section titles stay.
- "On air" badge for current roles becomes a small "Current" pill.

## Left to the builder

- Exact spacing, sizes, hover and motion details within the look above.
- How the chatbot widget is restyled, as long as it matches the look.
- Whether to remap theme variables or rewrite class names.
- Cleanup of now-unused components and styles.
