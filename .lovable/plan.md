
# Revised Animation Plan — 3 Phases, Ends at Phase 3

## Guiding rules (apply to every phase)

- **Smoothness is priority 1.** Lenis handles all page scrolling. Every animation is scroll-driven, hover-driven, or one-shot on mount — **no always-on RAF loops** anywhere (cursor included).
- **Library split:**
  - **Lenis** → global smooth scroll, hooked into GSAP ScrollTrigger's ticker.
  - **GSAP + ScrollTrigger + DrawSVGPlugin** → all scroll-linked work: pins, zoom rhythm, parallax, wave dividers, reveals tied to scroll position.
  - **Framer Motion** → component entrances (scale-pop cards, hero text), hover states, tab crossfades, layout transitions. Not used for scroll parallax.
- **Cursor is de-emphasized.** The existing `BubbleCursor.tsx` will be simplified into a lightweight, one-shot-per-move droplet only (no continuous bubble spawner, no RAF pool). It stays as background flavor, not a signature effect.
- **Motion budget per section:** at most one scroll-linked animation + card/text reveals. No section stacks multiple heavy effects.
- **Reduced-motion:** full experience regardless (per earlier answer).

---

## Phase 1 — Foundation & scroll spine

Goal: get the smooth-scroll + animation pipeline right, strip the cursor, and land hero + card entrances so every later phase just plugs in.

1. **Install & wire libraries**
   - Add `lenis`, `gsap` (with ScrollTrigger + DrawSVGPlugin).
   - Create `src/lib/smooth-scroll.tsx` — Lenis provider mounted in `__root.tsx`, synced to GSAP ticker, registers ScrollTrigger plugins once.
   - Keep existing `src/lib/motion-presets.ts` (Framer presets: `scalePop`, `heroLine`, `staggerContainer`, `revealFromZoom`).

2. **Strip the cursor down**
   - Rewrite `BubbleCursor.tsx`: remove the 120-particle pool, remove the RAF loop, remove click ripples.
   - Replace with a CSS-transform-only spring droplet that follows pointer via `pointermove` (throttled), plus a subtle trailing dot. No canvas, no bubbles spawner, no boost hook.
   - Auto-hide on touch devices.

3. **Hero text reveal** (keep — already choreographed with `heroLine` + `staggerContainer`).

4. **Site-wide card entrance** (Framer)
   - Apply `scalePop` (0.92 → 1, overshoot ease) via a shared `<RevealCard>` wrapper to: Bundle grid (4), Safety cards (3), Footer cards (3), Feature strip items.
   - Uses `whileInView` with `once: true, margin: "-15%"`.

**Phase 1 exit criteria:** Lenis smooth-scroll live, cursor reduced to background flavor, hero + all card grids animate in with consistent scale-pop.

---

## Phase 2 — Signature scroll moments (GSAP)

Goal: the two "wow" scroll beats + the parallax + DrawSVG dividers. All scroll-linked, no idle motion.

1. **Story (Hero No.1) zoom rhythm** — GSAP ScrollTrigger pin
   - Pin section ~120vh. Scrub-linked timeline: bg image scale 1 → 1.15 → 1.0, subtle Y parallax on foreground text, starburst crossfade in during zoom-out beat. Pin releases cleanly into next section.

2. **Sustainability Water sphere parallax** — GSAP ScrollTrigger scrub
   - Sphere image: Y translate + slow rotate tied to scroll progress across section. Copy fades in at 30% progress. No idle spin, no bubble boost (cursor is de-emphasized now).

3. **Multi-layer parallax on Story background** — GSAP ScrollTrigger
   - Background image and foreground text layer move at different scroll rates (subtle, ~15% delta) to give depth without heavy motion.

4. **DrawSVG wave dividers** — GSAP DrawSVGPlugin
   - Add hand-drawn SVG wave paths between: Sustainability Water → India, India → Safety, Safety → Promise.
   - Each path draws 0% → 100% as its divider enters viewport (scrub, not one-shot). Stroke uses brand green.
   - New file `src/components/WaveDivider.tsx`, reusable.

5. **Stock-Up (Hero No.1 shop panel) reveal** — GSAP
   - Clip-path + scale reveal tied to scroll entry, mirrors Experience section rhythm.

**Phase 2 exit criteria:** two signature moments feel intentional, three wave dividers draw on scroll, story has depth, no jank on Lenis scroll.

---

## Phase 3 — Component polish & QA (final phase)

Goal: finish the smaller in-UI motion, polish hovers, verify smoothness, ship.

1. **Flavours tab switch** (Framer)
   - Crossfade + subtle Y between tab panels via `AnimatePresence` + `mode="wait"`. Small scale on the price number when it updates.

2. **Experience ingredient icons** (Framer)
   - `whileInView` elastic pop-in staggered across 6 icons. On hover: gentle lift + subtle glow (transform + filter only, no per-frame JS).

3. **Feature strip** (Framer)
   - Icon nudge on hover (translateY -2px, 180ms). Minimal — this section stays quiet.

4. **Footer polish** (Framer)
   - Newsletter input focus glow (CSS + Framer focus variant). Footer cards already covered by Phase 1 scale-pop.

5. **Full-site QA pass**
   - Lenis + ScrollTrigger sync check (no drift, no double-scroll).
   - Confirm zero setInterval / requestAnimationFrame loops running when idle (DevTools performance).
   - Touch-device check: cursor hidden, all scroll animations still fire.
   - Mobile perf pass on Story pin + DrawSVG dividers (fall back to non-pinned scrub on <768px if pin feels heavy).
   - Bundle size check after adding GSAP plugins.

**Phase 3 exit criteria:** every section from the reference has its intended motion, idle CPU is flat, Lenis scroll is smooth on desktop and mobile. **Plan ends here.**

---

## Technical notes

- **File additions:** `src/lib/smooth-scroll.tsx`, `src/components/WaveDivider.tsx`, `src/components/RevealCard.tsx`. Rewrite of `src/components/BubbleCursor.tsx`.
- **File edits:** `src/routes/__root.tsx` (Lenis provider), the 8 section components under `src/components/sections/` for their respective animations.
- **Packages to add:** `lenis`, `gsap` (GSAP ships DrawSVGPlugin in the free trial builds via CDN or the club plugin — if unavailable, we'll substitute with a hand-rolled `stroke-dasharray` animation driven by ScrollTrigger, which gives the same visual result with zero license concern).
- **No changes to:** branding, colors, typography, layout, section order, copy, hero video, product artwork.

---

## Before I build — one confirmation

The **DrawSVG plugin** is a paid GSAP Club plugin. If you don't have a GSAP Club license, I'll implement the wave dividers using `stroke-dasharray` + `stroke-dashoffset` animated by ScrollTrigger — visually identical, no license needed. **Should I use the dasharray fallback by default?** (Reply "yes fallback" or "I have GSAP Club" and I'll proceed with Phase 1.)
