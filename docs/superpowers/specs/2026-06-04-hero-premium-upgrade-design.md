# Hero Premium Upgrade — Design Spec

**Date:** 2026-06-04
**Project:** `ali-nasser-portfolio` (Next.js 15 · React 19 · Framer Motion 11 · Tailwind 3)
**Scope:** Refine the existing hero into a premium, interactive "cloud engineer who builds complete systems" experience. Refinement, **not** a redesign.

---

## Ground truth

- Live theme is **light monochrome editorial**: paper `#E9E7E2`, ink `#1A1A1A`, muted `#5F5C57`, silver grays. Gold/warm tokens are intentionally neutralized to ink. **No gold, no neon, no RGB.**
- Fonts: **Syne** (`font-editorial`, the ALI NASSER headline), **Space Grotesk** (`font-display`, headings), **Inter** (`font-sans`, body).
- A `PageLoader` runs first → the hero's `base = 2.2s` entrance delay waits for it.
- Existing reusable assets: `glass` / `glass-strong` (frosted white), `shadow-portrait`, `shadow-glow`, `grid-fade` bg, `pulse-glow` keyframe, `ease-luxe`, and a `MagneticButton` that already has magnetic motion + a ripple bloom.
- `Hero.tsx` is live (imported in `app/page.tsx`). `HeroVisual.tsx` is **dead code** (imported nowhere) — left as-is, flagged.

## Locked decisions

1. **Tech tags = labeled nodes of the architecture system** (not decorative floating chips). AWS + Cloud Infrastructure render as slightly more prominent glass chips at the frame edge with magnetic hover. On **mobile** (`lg:hidden`), the same `techNodes` array renders as a compact inline glass-badge row (since the architecture viz is desktop-only).
2. **Architecture visualization = desktop only.** Mobile keeps the clean full-bleed portrait + text.
3. **Wow-moment = pure monochrome.** "Active" reads via ink-darkening, scale, soft bloom, opacity, and packet acceleration — never color.

## KEEP EXACTLY (untouched)

ALI NASSER kinetic headline + its per-char blur reveal & hover-lift · the portrait + frame/edge-blends · the light editorial palette · spacing philosophy · `container-wide` layout · availability pulse · scroll indicator · mobile full-bleed portrait treatment · the visual hierarchy (1 ALI NASSER, 2 Portrait, 3 Positioning, 4 Roles, 5 Architecture, 6 Metrics, 7 CTAs, 8 Tech tags).

---

## Features

### 1. Positioning statement (replaces the tagline)
> "Building complete software systems — from frontend experiences to cloud infrastructure and deployment."

Space Grotesk **medium**, `max-w-[44ch]`, foreground ink (brighter than the old muted tagline). Becomes the dominant supporting line.

### 2. Rotating role system — `RotatingRole.tsx` (new)
Roles (editable array in `profile.ts`): **Cloud Engineer · Backend Developer · AI-Augmented Developer · Automation Enthusiast · Software Builder**. Cycles every **3.5s** via `AnimatePresence mode="wait"`: enter `{opacity:0, y:12, blur:8px}` → `{opacity:1, y:0, blur:0}` → exit `{y:-12, blur:8px}`, spring. Fixed-height line (no layout shift). Reduced-motion → crossfade only (no blur/slide). Interval cleared on unmount.

### 3. Engineering architecture visualization — `ArchitectureBackdrop.tsx` (new, desktop only)
SVG cloud-architecture diagram behind the portrait, radial-masked into the paper at **~12% opacity**:
- 6–8 service nodes laid like a real system (edge/client → API gateway → service cluster → data/storage → cloud root). Nodes carry the tech labels (AWS, Cloud Infrastructure, Backend, AI Integration, Automation) — these *are* the tech tags.
- **Ambient:** nodes pulse softly on staggered timers; packets travel the connection paths continuously; lines at low ink opacity. Continuous, 60fps.
- **Packets use CSS `offset-path` with a CSS-variable speed** (`--packet-speed`) — no per-frame React state → zero re-renders.
- Takes an `active: boolean` prop (driven by portrait hover).

### 4. Signature wow — "System Activity Mode" (portrait hover)
On hover (500–800ms ease): layer opacity 12% → ~26% · nodes darken + scale + soft ink-bloom · packets accelerate (flip the CSS speed var) · secondary service paths fade in · whole diagram scales 1 → 1.03 from center. Reverses smoothly on leave.

### 5. Hero metrics — `HeroMetrics.tsx` (new)
Three glass cards in the text column (after roles, before CTAs):
- **4+** — Professional Trainings
- **Cloud** — Scholarship Recipient
- **Full-Stack** — System Builder

Staggered reveal (**150ms** apart), hover-lift (`y:-4` + shadow), and a **count-up** on numeric values ("4+"). Reduced-motion shows final value instantly.

### 6. Portrait — dial tilt down + depth
Reduce tilt **±10° → ±4°** (the "3–5° max"). Add subtle layered parallax (architecture backdrop drifts opposite the tilt for depth). Mobile tilt stays disabled.

### 7. CTA buttons
Extend `MagneticButton` (already magnetic + ripple) with **micro-scale** (`whileHover 1.03 / whileTap 0.97`, spring) + **soft monochrome glow** on hover, via an **opt-in `emphasis` prop** so other site buttons are unchanged.

### 8. Entrance choreography (threaded into existing `base` delay)
architecture fades in → ALI NASSER → positioning → roles → portrait → tech nodes → metrics (staggered) → CTAs. Timings tunable; reduced-motion collapses them.

---

## File plan

**New**
- `app/components/hero/ArchitectureBackdrop.tsx`
- `app/components/hero/RotatingRole.tsx`
- `app/components/hero/HeroMetrics.tsx`
- (maybe) a small `TechNode` helper inside `ArchitectureBackdrop.tsx`

**Modified**
- `app/components/hero/Hero.tsx` — orchestration (positioning, roles, metrics, architecture mount, hover→active wiring, tilt ±4°, mobile-only tech badges, remove old 4 floating nodes, re-timed entrance)
- `app/data/profile.ts` — add `positioning`, `rotatingRoles`, `techNodes`, `metrics` (keep existing `tagline`/`subtext` fields to avoid breaking other components)
- `app/components/ui/MagneticButton.tsx` — opt-in `emphasis` prop
- (maybe) `tailwind.config.ts` — 1–2 keyframes if needed for packet/node motion

**Out of scope:** the rest of the page; `HeroVisual.tsx` dead code.

## Performance / accessibility

- Transforms + opacity only; packets via CSS offset-path (no re-renders).
- Architecture gated to desktop + `!reduced` (static faint fallback when reduced).
- Reserved heights for rotating role + metrics → no layout shift.
- Keyboard/focus-safe; respects `prefers-reduced-motion`.

## Verification

- `npx tsc --noEmit` clean, `npm run lint` clean.
- Visual check on `localhost:3000` at ≥1024px (architecture/tilt/wow) and narrow (clean mobile).
- Confirm no console errors / hydration warnings.
