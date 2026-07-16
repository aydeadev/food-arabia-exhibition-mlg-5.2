# Task: Rebuild 3 lost component files (journey-split, programme-preview, final-cta)

## Agent: main (rebuild task)

## Summary
Rebuilt 3 component files for the Food Arabia Exhibition website according to the detailed spec provided. All 3 files previously existed (older versions) and were overwritten with the new premium editorial designs.

## Files written

### 1. `/home/z/my-project/src/components/site/journey-split.tsx`
- "Join Us" section with 3 wide pointy rectangular cards (`aspect-[3/4]`, no rounded corners, `bg-ink`).
- Local `SwappingImage` component defined inline — cross-fades through 3 images per card every 3s, images do NOT zoom on hover.
- Rest state: image + gradient overlay + title at bottom-left.
- Hover state: per-card accent overlay (`bg-brand` / `bg-ink` / `bg-brand-dark`) slides up from bottom (`translate-y-full → 0`, 500ms) containing title (top), description + 3 benefits (middle), and a white button (bottom) with `ArrowUpRight` group-hover animation.
- Cards: "Become a Visitor" (visitor modal), "Become an Exhibitor" (exhibitor modal), "Become a Speaker" (contact modal).
- Uses `visitorBenefits` & `exhibitorBenefits` from `@/lib/content`; speaker benefits hardcoded per spec.
- Card image arrays per spec.
- Section heading: eyebrow "Join Us", title "Choose your path at Food Arabia", description as specified.

### 2. `/home/z/my-project/src/components/site/programme-preview.tsx`
Two exports:

**`ProgrammePreview`**
- Section bg `bg-background`, left-aligned heading (eyebrow "Conference Programme", title "Ten themes shaping the future of food").
- Full-width 16:9 video player, pointy corners, `bg-ink`, poster `/images/experiences/conference.png`.
- Play button with `animate-pulse-ring` brand-red circle; scales up on hover. Image scales slightly on hover.
- Bottom overlay text "Food Arabia 2026" / "Conference highlights".
- On click: opens local video modal with "Conference film coming soon" + "Register for updates" CTA (CTA calls `openModal("visitor")`).
- Below video: 2-column layout — left has description + 6 pointy theme chips; right has meta row (date / hours / formats) with `md:border-l md:border-border md:pl-12` divider + "View Full Programme" button (`openModal("programme")`).
- All arrow buttons use the `ArrowUpRight` group-hover pattern.

**`BrochureBanner`**
- Full-width banner `h-[240px] md:h-[280px]` with background `/images/event-film.png` + gradient `from-ink via-ink/80 to-ink/40`.
- Content: "Event Brochure" eyebrow, "Your gateway to MENA's expansive food & beverage markets" title, "Download Event Brochure" button (`openModal("brochure")`) with `ArrowUpRight` hover.

### 3. `/home/z/my-project/src/components/site/final-cta.tsx`
- Compact "Stay Informed" section: `bg-brand text-white py-12 md:py-14`.
- 2-column grid: left has eyebrow (white/70), title (text-xl/2xl), description; right has email form.
- Email input `bg-white/10 border-white/25`; Subscribe button `bg-ink hover:bg-black` with `ArrowRight` (translate-x on hover).
- Success state: `bg-white/10` block with `CheckCircle2` icon + organizer name from `siteConfig`.
- POSTs to `/api/newsletter` with `{ email, source: "final-cta" }`.

## Design rules followed
- ALL corners pointy (no rounded / rounded-lg / rounded-xl). Only `rounded-full` used on circular play buttons (circles are not corners).
- All ArrowUpRight buttons use the exact pattern: `<span className="relative inline-flex h-5 w-5 items-center justify-center"><ArrowUpRight className="h-4 w-4 absolute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>`
- `"use client"` directives where needed (all 3 files use client state / hooks).
- Import paths use `@/` alias.
- Editorial, premium, clean styling — no generic AI flourishes.

## Verification
- Files written via Write tool (overwrote older versions).
- No test files created.
- Lint not run (per instructions).
