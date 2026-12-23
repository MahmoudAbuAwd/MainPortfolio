# Portfolio Restyle (white + lime) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the retro CRT-TV look of abuawd.com with the approved white + lime "Soft glow & rounded" design, keeping every page, section, layout and piece of copy.

**Architecture:** Add a new light design-token layer (Tailwind colours + Satoshi font), swap the `TVFrame` wrapper for a plain `SiteShell` (sticky header, window scrolling, chatbot), then restyle each page/component onto the new tokens. A small grep-based checker (`scripts/check-design.mjs`) is the "test": it fails while any TV/terminal styling remains in the files it is pointed at.

**Tech Stack:** Next.js (app router), React, Tailwind CSS, framer-motion, lucide-react, next/font/local, shadcn/ui.

**Spec:** `docs/superpowers/specs/2026-12-23-portfolio-restyle-design.md`

## Global Constraints

- Palette, exact values: white `#FFFFFF` page; alt `#F5F5F7`; ink `#1D1D1F`; mute `#6E6E73`; line `#D2D2D7`; lime `#CEF600`; lime-soft `#F1FDBF`.
- Lime is **never** a text colour on white/alt. Text on lime is always ink.
- Font: Satoshi 400/500/700 only (700 is the heaviest), for all text. No VT323, no pixel/retro font. JetBrains Mono may remain only for code in blog posts.
- Radii: cards 18–20px (`rounded-[20px]`), buttons 12px (`rounded-xl`), pills full (`rounded-full`).
- Hero is the only place with the lime radial glow.
- Light theme only.
- No photo of Mahmoud anywhere on pages, link preview or JSON-LD. `/photo`, `/headshot`, `/personal-photo` redirects in `next.config.mjs` and `public/Photo.jpg` stay untouched.
- Copy stays as it is, except TV-metaphor strings that must go: "CH 0x" subtitles, "On air" → "Current", "End of broadcast", boot-screen text.
- Layout stays: same pages, same sections in the same order, same arrangement inside sections.
- WCAG AA contrast, visible ink focus ring (`outline: 3px solid #1D1D1F; outline-offset: 3px`), respect `prefers-reduced-motion`.
- **Git: do not commit or push.** Mahmoud commits only when he says so. Each task lists a suggested commit message for when he asks (he wants one small commit per task, no co-author/attribution lines).

## Review Focus

1. **Phone widths (360–414px):** header collapses to a menu button; hero stacks (text, then lime panel); nothing overflows horizontally. Checked in Task 8 at 375px.
2. **Keyboard-only use:** every link/button in the header, mobile menu, certification carousel and chatbot is reachable by Tab, shows the ink focus ring, and Escape closes the mobile menu and the chatbot. Checked in Tasks 2, 6 and 8.
3. **Section links from other pages:** clicking "Projects" in the header while on `/blog` lands on `/#projects` below the sticky header (not hidden under it). Checked in Task 2 (`scroll-margin-top`).
4. **Reduced motion:** with `prefers-reduced-motion: reduce`, no fade/slide animations run and smooth scrolling is off. Checked in Task 2 (`MotionConfig reducedMotion="user"`) and Task 8.
5. **Leftover TV styling in rarely-seen states:** chatbot open/typing/error states, contact-form success modal, blog post code blocks. Covered by the checker over all files in Task 8, plus a visual pass of those states.

---

## File map

- Create `scripts/check-design.mjs`: grep checker (Task 1).
- Create `app/fonts/satoshi/Satoshi-{Regular,Medium,Bold}.woff2`: copied from `C:\Users\MANIA COMPUTER STORE\Desktop\new\Kawkab-new-website\src\fonts\satoshi\` (Task 1).
- Modify `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx` (Tasks 1, 2, 7).
- Create `components/site-shell.tsx`, `components/site-header.tsx` (Task 2).
- Modify `components/scroll-progress.tsx` (Task 2).
- Delete `components/tv-frame.tsx`, `components/tv-knob.tsx`, `components/floating-nav.tsx`, `lib/tv-audio.ts`, `app/tv.css`, `components/theme-toggle.tsx` (Task 2; theme-toggle only if unused).
- Modify `app/page.tsx` (Tasks 3, 4), `components/section-heading.tsx`, `components/skills-showcase.tsx`, `components/project-card.tsx`, `components/timeline.tsx`, `components/ui/github-activity.tsx`, `components/site-footer.tsx`, `components/window-bar.tsx` (Task 4).
- Modify `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/resources/page.tsx`, `app/contact/page.tsx`, `components/contact-form.tsx` (Task 5).
- Modify `components/chatbot.tsx` (Task 6).
- Create `app/opengraph-image.tsx` (Task 7).

---

### Task 1: Design tokens, Satoshi font and the design checker

**Files:**
- Create: `scripts/check-design.mjs`
- Create: `app/fonts/satoshi/Satoshi-Regular.woff2`, `Satoshi-Medium.woff2`, `Satoshi-Bold.woff2`
- Modify: `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx` (fonts only)

**Interfaces:**
- Produces: Tailwind colours `ink`, `mute`, `line`, `alt`, `lime`, `lime-soft`; `font-sans` = Satoshi (CSS var `--font-satoshi`); CLI `node scripts/check-design.mjs [paths...]` (no paths = `app components lib`), exit 1 with `file:line: pattern` lines when a banned pattern is found, exit 0 and prints `design check: clean` otherwise.
- Banned patterns (regex, checked in `.ts/.tsx/.css` files): `\btv-`, `\bcrt-`, `\bosd-`, `font-display`, `\b(text|bg|border|from|to|via|ring|fill|stroke|shadow)-acc\b`, `\bacc/`, `\bpal-\d`, `\bhair/`, `\bterm-(panel|green|amber|dim)`, `terminal-atmosphere`, `cursor-blink`, `smpte`, `VT323`, `cqh`, `useTV`, `imggg`, `WindowBar`, `On air`, `End of broadcast`, `CH 0\d`.

- [ ] **Step 1: Write the checker** `scripts/check-design.mjs` (plain Node, no dependencies; walks dirs recursively, skips `node_modules`, `.next`, `components/ui/*` except `github-activity.tsx`).
- [ ] **Step 2: Run it to see it fail**
  Run: `node scripts/check-design.mjs`
  Expected: exit 1, hundreds of hits (e.g. `app/page.tsx:…: font-display`).
- [ ] **Step 3: Copy the three Satoshi woff2 files** into `app/fonts/satoshi/`.
- [ ] **Step 4: Fonts in `app/layout.tsx`:** replace `VT323` and `IBM_Plex_Sans` with `localFont` Satoshi (weights 400/500/700, `variable: '--font-satoshi'`, `display: 'swap'`); keep `JetBrains_Mono` (`--font-mono`). Body class: `font-sans`.
- [ ] **Step 5: Tokens in `tailwind.config.ts`:** add the six colours with the exact hex values above; `fontFamily.sans: ['var(--font-satoshi)', 'system-ui', 'sans-serif']`; remove `display` and `serif` families; keep `pal`/`hair`/`acc`/`term` for now (Task 8 removes them).
- [ ] **Step 6: `app/globals.css`:** one light `:root` block only (delete `.dark` / `.light` variants and all terminal chrome: `.term-panel`, `.cursor-blink`, `.terminal-atmosphere`). Remap the legacy vars so untouched files stay readable while later tasks run: `--pal-50 … --pal-950` as an ink→white ramp (50 = 29 29 31, 950 = 255 255 255), `--hair: 0 0 0`, `--acc: 29 29 31` (ink, deliberately not lime, so legacy `text-acc` stays legible), `--ok: 29 29 31`. shadcn tokens: background white, foreground ink, primary ink, ring ink, border line, `--radius: 0.75rem`. Add: `::selection { background:#CEF600; color:#1D1D1F }`, global focus-visible ink ring, `html { scroll-behavior:smooth; scroll-padding-top:80px }` inside `@media (prefers-reduced-motion: no-preference)`, and `@layer components` classes `.btn-primary` (ink bg, white text, `rounded-xl`, `px-5 py-3`, font-bold), `.btn-lime` (lime bg, ink text, same shape), `.btn-ghost` (1.5px ink border, same shape), `.card` (white bg, 1px line border, `rounded-[20px]`, hover lift shadow `0 12px 30px rgba(0,0,0,.06)`), `.pill` (alt bg, ink text, `rounded-full`, `px-3 py-1`, text-sm font-medium), `.pill-lime` (lime-soft bg).
- [ ] **Step 7: Verify** `npm run build` succeeds (site still renders in the TV frame; colours now light).
- Suggested commit (only when Mahmoud asks): `Add white and lime design tokens, Satoshi font and design checker`

### Task 2: Replace the TV frame with a plain site shell and header

**Files:**
- Create: `components/site-shell.tsx`, `components/site-header.tsx`
- Modify: `components/scroll-progress.tsx`, `app/layout.tsx`, `app/page.tsx`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/resources/page.tsx`, `app/contact/page.tsx` (only the `100cqh` → `100svh` swaps and removal of `terminal-atmosphere` divs)
- Delete: `components/tv-frame.tsx`, `components/tv-knob.tsx`, `components/floating-nav.tsx`, `lib/tv-audio.ts`, `app/tv.css`; `components/theme-toggle.tsx` if nothing imports it

**Interfaces:**
- Produces: `SiteShell({ children }: { children: ReactNode })`: renders `<MotionConfig reducedMotion="user">`, `<SiteHeader />`, `<ScrollProgress />`, children, `<Chatbot />`. `SiteHeader()`: sticky top bar. `export const NAV_LINKS: { href: string; label: string }[]` in `site-header.tsx` = About `/#about`, Skills `/#skills`, Projects `/#projects`, Experience `/#experience`, Blog `/blog`, Resources `/resources`, Contact `/contact`.
- `ScrollProgress()`: uses window scroll (`useScroll()` with no container); 2px lime bar under the header.

- [ ] **Step 1: Run the checker on the shell files to see it fail**
  Run: `node scripts/check-design.mjs components/floating-nav.tsx components/scroll-progress.tsx app/layout.tsx`
  Expected: exit 1 (`useTV`, `osd-`, `tv.css`).
- [ ] **Step 2: Build `SiteHeader`:** `sticky top-0 z-40`, white at 80% with `backdrop-blur`, bottom border `line` once scrolled > 8px. Left: "Mahmoud AbuAwd" (font-bold, links to `/`). Right (≥ md): `NAV_LINKS`, active page underlined in lime (2px), then a `.btn-primary` small "Résumé" that downloads `/Resume.pdf` (same download behaviour as today). Below md: a menu button (lucide `Menu`/`X`, `aria-expanded`, `aria-controls`) opening a full-width white panel listing the same links + Résumé; closes on link click, on Escape and on route change.
- [ ] **Step 3: Build `SiteShell`** and swap `<TVFrame>` for `<SiteShell>` in `app/layout.tsx`; remove the `./tv.css` import; `ThemeProvider` `forcedTheme="light"`, `defaultTheme="light"`; `viewport.themeColor: '#ffffff'`, `colorScheme: 'light'`.
- [ ] **Step 4: Window scrolling:** replace every `min-h-[100cqh]` with `min-h-[100svh]`; delete `<div className="terminal-atmosphere" …/>` in the pages; add `scroll-mt-20` to each `section`/`header` that has an `id` on the home page.
- [ ] **Step 5: Delete** the TV files listed above; `rg "tv-frame|tv-knob|tv-audio|floating-nav|theme-toggle" app components lib` returns nothing.
- [ ] **Step 6: Run the checker on the shell files**
  Run: `node scripts/check-design.mjs components/site-shell.tsx components/site-header.tsx components/scroll-progress.tsx app/layout.tsx app/globals.css`
  Expected: `design check: clean`.
- [ ] **Step 7: Verify in the browser** (`npm run dev`): no boot screen, page scrolls normally, header sticks; on `/blog` click "Projects" → lands at `/#projects` with the heading visible below the header; at 375px width the menu button opens/closes (also with Escape) and Tab reaches every link with a visible ink ring. `npm run build` passes.
- Suggested commit: `Replace the TV frame with a plain site shell and sticky header`

### Task 3: Home hero and "At a glance" panel (option B)

**Files:**
- Modify: `app/page.tsx` (the `HERO` block, `StatBar`, `socialLinks` rendering; lines ~127–150 and ~290–410 today)

**Interfaces:**
- Consumes: tokens and `.btn-*`, `.pill-lime` from Task 1.

- [ ] **Step 1: Run the checker on the page to see it fail**
  Run: `node scripts/check-design.mjs app/page.tsx` → exit 1.
- [ ] **Step 2: Restyle the hero to the mockup** (`.superpowers/brainstorm/460-1798049458/content/white-lime.html`, option B): white background; a decorative lime radial glow (`radial-gradient(circle, #CEF600 0%, rgba(206,246,0,0) 70%)`, ~640px, opacity .55, top-right, `aria-hidden`, `pointer-events-none`); small muted status line "● Available for work" (keep today's text; the dot ink, not green); name `Mahmoud / AbuAwd` font-bold, `text-[clamp(3.25rem,7vw,6rem)]`, `tracking-[-0.035em]`, `leading-[0.95]`, ink; role line in a `pill-lime`-style block `AI / ML Engineer · Amman, Jordan` (`rounded-[10px]`); lead paragraph mute, `max-w-md`, `text-lg`; buttons: `.btn-primary` "Download résumé" + `.btn-lime` "Get in touch"; social links mute, hover ink with lime underline. Grid stays `lg:grid-cols-[1.25fr_0.75fr]`, stacks below lg.
- [ ] **Step 3: "At a glance" panel:** solid lime (`bg-lime`), `rounded-[20px]`, `p-6`, ink text; title font-bold; `StatBar` track `bg-ink/15` `h-1.5 rounded-full`, fill `bg-ink` (remove the striped background image); key/value rows separated by `border-ink/15`, keys `text-ink/60`.
- [ ] **Step 4: Remove** the SMPTE colour bars block and the `crt-*` classes in the hero.
- [ ] **Step 5: Verify** in the browser at 1440px and 375px against the mockup; panel text contrast ink-on-lime; no horizontal scroll at 375px.
- Suggested commit: `Restyle the home hero and at-a-glance panel in white and lime`

### Task 4: Home sections and footer

**Files:**
- Modify: `app/page.tsx` (About, Skills, Projects, Experience, Certifications, Activity, CTA sections), `components/section-heading.tsx`, `components/skills-showcase.tsx`, `components/project-card.tsx`, `components/timeline.tsx`, `components/ui/github-activity.tsx`, `components/site-footer.tsx`
- Delete: `components/window-bar.tsx` once the CTA and Task 5/6 users are gone (if still imported by contact/chatbot, delete in Task 6)

**Interfaces:**
- Produces: `SectionHeading({ title, eyebrow?, className? })`; `subtitle` prop removed; `eyebrow` optional small muted uppercase label (unused by default). All `subtitle="CH 0x"` call sites drop the prop.

- [ ] **Step 1: Run the checker to see it fail**
  Run: `node scripts/check-design.mjs app/page.tsx components/section-heading.tsx components/skills-showcase.tsx components/project-card.tsx components/timeline.tsx components/ui/github-activity.tsx components/site-footer.tsx` → exit 1.
- [ ] **Step 2: SectionHeading:** h2 font-bold `text-4xl sm:text-5xl tracking-[-0.03em]` ink; a short 40×4px lime bar above the title (`rounded-full`); no dashed rule, no subtitle.
- [ ] **Step 3: Alternate bands:** Skills, Experience and Activity sections get `bg-alt`; About, Projects, Certifications and the CTA stay white. Sections keep their ids, order and inner grids.
- [ ] **Step 4: About:** body text mute `text-lg leading-relaxed`; Highlights list uses a small lime-filled circle with an ink check (lucide `Check`) instead of the green `✓`.
- [ ] **Step 5: Skills rows:** group name font-bold ink; items as `.pill` on white (`bg-white` because the band is alt).
- [ ] **Step 6: ProjectCard:** `.card` p-6; number `01` as a small lime-soft pill; title `text-xl font-bold`; description mute; tags `.pill`; footer row with a `line` top border: "Source code" ink font-medium with `GitBranch` icon, "Live demo" with arrow; hover lift via existing `hoverLift`.
- [ ] **Step 7: Timeline:** period in mute font-medium (no glow); current roles show a `pill-lime` "Current" with a small ink dot (replaces "On air"); title ink font-bold `text-2xl`, company in ink (`at` muted); rows separated by `line`.
- [ ] **Step 8: Certifications carousel:** cards become `.card`, centre card has a 2px lime outline (`ring-2 ring-lime`) and side cards opacity .5; issuer line mute with `FileText`; label font-bold `text-lg`; "Open" ink with icon; arrow buttons `rounded-full` 40px, `border-line`, hover `bg-lime`; counter `01 / 30` ink/mute. The certificate count chip becomes a `.pill`.
- [ ] **Step 9: GitHub activity** (`components/ui/github-activity.tsx`): white cards on the alt band; contribution heat cells use a lime ramp (`#EEF0E6` empty → `#E6F99A` → `#D7F84D` → `#CEF600` → `#9DBA00`), ink text everywhere else; no glow/terminal classes.
- [ ] **Step 10: CTA:** replace the `term-panel` + `WindowBar` with a `rounded-[28px] bg-ink` block, white heading, `text-white/70` body, `.btn-lime` "Get in touch" + white-outline "Download résumé" (`border-white/40 text-white`). This is the one dark block on the page.
- [ ] **Step 11: Footer:** remove "End of broadcast" and `cursor-blink`; heading "Thanks for stopping by." font-bold ink; column labels mute; links ink hover underline lime; bottom row mute `text-sm`, `line` border.
- [ ] **Step 12: Run the checker** on the same files → `design check: clean`.
- [ ] **Step 13: Verify** the whole home page in the browser at 1440px and 375px; Tab through the carousel arrows (focus ring visible); `npm run build` passes.
- Suggested commits (two when Mahmoud asks): `Restyle home sections in white and lime`, `Restyle the footer`

### Task 5: Blog, resources and contact pages

**Files:**
- Modify: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/resources/page.tsx`, `app/contact/page.tsx`, `components/contact-form.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `.card`, `.pill`, `.btn-*` (Tasks 1, 4).

- [ ] **Step 1: Run the checker to see it fail**
  Run: `node scripts/check-design.mjs app/blog app/resources app/contact components/contact-form.tsx` → exit 1.
- [ ] **Step 2: Page headers** (all four pages): same pattern as `SectionHeading` but as `h1` (`text-5xl sm:text-6xl font-bold tracking-[-0.035em]`), mute intro paragraph; no glow, no "CH"/window chrome; page background white with content max-width as today.
- [ ] **Step 3: Blog index and resources:** list items become `.card` with title font-bold, meta (date, reading time, category) as mute text / `.pill`; hover lift.
- [ ] **Step 4: Blog post:** readable article column (`max-w-3xl`), `prose`-like spacing via existing markup: h2 `text-3xl font-bold mt-12`, body ink `text-lg leading-[1.75]`, links ink with lime underline (`decoration-lime decoration-2 underline-offset-4`), inline code `bg-alt rounded px-1.5 font-mono`, code blocks `bg-ink text-white rounded-2xl p-5 font-mono` (the only place JetBrains Mono remains), blockquote `border-l-4 border-lime pl-4`.
- [ ] **Step 5: Contact page + form:** contact info panels as `.card`; inputs `rounded-xl border-line bg-white px-4 min-h-12 focus:border-ink`; labels ink font-medium; submit `.btn-primary`; the success modal as a white `rounded-[20px]` dialog with a lime check circle; remove `WindowBar` usage here.
- [ ] **Step 6: Run the checker** on the same paths → `design check: clean`.
- [ ] **Step 7: Verify** each page at 1440px and 375px; submit the contact form with an empty required field (browser validation still shows) and view the success modal state; `npm run build` passes.
- Suggested commits: `Restyle the blog pages`, `Restyle the resources page`, `Restyle the contact page and form`

### Task 6: Chatbot widget

**Files:**
- Modify: `components/chatbot.tsx`
- Delete: `components/window-bar.tsx` (last user removed here)

**Interfaces:**
- Consumes: tokens from Task 1. Behaviour, API calls and `public/ai-avatar.jpg` unchanged.

- [ ] **Step 1: Run the checker to see it fail:** `node scripts/check-design.mjs components/chatbot.tsx` → exit 1.
- [ ] **Step 2: Restyle:** launcher = 56px `rounded-full bg-ink` with a lime icon and a soft shadow; panel = white `rounded-[20px]` `border-line` shadow `0 20px 50px rgba(0,0,0,.12)`; header = plain row (avatar, "Ask about Mahmoud" style title kept from today's text, close `X`) replacing `WindowBar`; user bubbles `bg-ink text-white rounded-2xl`, assistant bubbles `bg-alt text-ink rounded-2xl`; follow-up suggestions as `.pill` buttons (hover `bg-lime`); input `rounded-xl border-line`, send button `bg-lime text-ink rounded-xl`; typing indicator three ink dots; error text ink on `#FDECEC` with rounded corners.
- [ ] **Step 3: Delete `components/window-bar.tsx`**; `rg WindowBar app components` returns nothing.
- [ ] **Step 4: Run the checker:** → `design check: clean`.
- [ ] **Step 5: Verify:** open the chatbot, send a message, see typing state and reply, click a suggestion; Escape closes it; Tab order stays inside sensible order; at 375px the panel fits the screen.
- Suggested commit: `Restyle the chatbot widget`

### Task 7: Link preview image and search data without a photo

**Files:**
- Create: `app/opengraph-image.tsx`
- Modify: `app/layout.tsx` (metadata + JSON-LD)

**Interfaces:**
- Produces: `export default function Image(): ImageResponse`, `export const size = { width: 1200, height: 630 }`, `export const contentType = 'image/png'`, `export const alt = 'Mahmoud AbuAwd, AI / ML Engineer'` (Next generates `/opengraph-image` and wires it into OpenGraph/Twitter automatically).

- [ ] **Step 1: Run the checker to see it fail:** `node scripts/check-design.mjs app/layout.tsx` → exit 1 (`imggg`).
- [ ] **Step 2: Build the image** with `next/og` `ImageResponse`, loading `app/fonts/satoshi/Satoshi-Bold.woff2` and `-Medium.woff2` via `fs.readFile` (note: `ImageResponse` accepts ttf/otf/woff, **not woff2**; if woff2 fails, convert once to `.ttf` with a one-off `npx` tool or use `Satoshi` from the Kawkab project in ttf form if present; fall back to Inter from Google Fonts as last resort). Layout: white background; lime radial glow top-right; "abuawd.com" mute 26px at top-left; "Mahmoud" / "AbuAwd" ink 92px bold; lime `rounded` pill "AI / ML Engineer" ink 30px bold; line "I design and ship AI products with measurable impact." mute 25px. No photo.
- [ ] **Step 3: Metadata:** remove the explicit `openGraph.images` and `twitter.images` entries pointing at `/imggg.png` (the file convention supplies them); remove `image` from `jsonLd`. Keep everything else.
- [ ] **Step 4: Run the checker:** → `design check: clean`.
- [ ] **Step 5: Verify:** `npm run build`, then open `http://localhost:3000/opengraph-image` and check it matches the description; view page source on `/` and confirm `og:image` points at `/opengraph-image…` and the JSON-LD has no `image`.
- Suggested commit: `Replace the photo link preview with a name-only image`

### Task 8: Remove legacy tokens and final verification

**Files:**
- Modify: `tailwind.config.ts`, `app/globals.css`
- Delete: `public/imggg.png` only if nothing references it (`rg imggg` empty)

- [ ] **Step 1: Run the full checker:** `node scripts/check-design.mjs` → must already be clean; fix any file it names.
- [ ] **Step 2: Remove legacy tokens:** delete `pal`, `hair`, `acc`, `term` from `tailwind.config.ts` and their CSS vars from `globals.css`. Delete `components/reveal.tsx` / `count-up.tsx` only if unused.
- [ ] **Step 3: Build:** `npm run build` → succeeds with no missing-class or import errors.
- [ ] **Step 4: Visual pass** in the browser (chrome-devtools MCP) at 1440×900 and 375×812 on `/`, `/blog`, one blog post, `/resources`, `/contact`, chatbot open: screenshots look like the option-B mockup; no lime text on white; no horizontal scroll; no photo anywhere.
- [ ] **Step 5: Keyboard + motion pass:** Tab through `/` end to end (focus ring always visible); emulate `prefers-reduced-motion: reduce` and confirm sections appear without animation.
- [ ] **Step 6: Confirm untouched:** `/photo`, `/headshot`, `/personal-photo`, `/resume`, `/cv` still redirect (curl 307).
- [ ] **Step 7: Report to Mahmoud** with screenshots; do not commit or push until he says so.
- Suggested commit: `Remove the old terminal colour tokens`
