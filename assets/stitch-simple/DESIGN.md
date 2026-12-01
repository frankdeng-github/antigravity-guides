# Design System: Kestrel Studio Landing Page
**Project ID:** 10726150359901418347

## 1. Visual Theme & Atmosphere
A restrained, gallery-airy architectural studio aesthetic designed for daylight clarity. The interface balances generous warm-alabaster whitespace (Density: 4/10) with confident asymmetric editorial splits (Variance: 7/10) and weighted spring-physics motion (Motion: 6/10). The mood feels like a well-lit industrial design workshop: tactile, calm, high-contrast, and free of decorative clutter.

## 2. Color Palette & Roles
- **Canvas Alabaster** (#F8F7F4) — Primary page background surface, providing warm daylight breathing room.
- **Paper White** (#FFFFFF) — Elevated container, showcase card, and interactive workspace panel fill.
- **Obsidian Charcoal** (#18181B) — Primary display headings, body ink, and active navigation labels (Zinc-950 depth; pure black `#000000` is strictly avoided).
- **Slate Graphite** (#52525B) — Secondary body copy, sub-headlines, and supporting descriptions.
- **Ash Muted** (#71717A) — Micro-labels, timestamps, and structural captions.
- **Stone Hairline** (#E4E4E7) — 1px architectural dividers, card borders, and table rules.
- **Burnished Copper** (#C2593F) — Singular brand accent (saturation ~67%) reserved exclusively for the primary Hero CTA button, active state dots, and keyboard focus rings.

## 3. Typography Rules
- **Display:** Outfit — Tight letter-spacing (`-0.03em`), controlled scale (`clamp(2.5rem, 5vw, 4.25rem)`), hierarchy driven by weight contrast (`600` vs `400`) rather than oversized shouting.
- **Body:** Geist — Relaxed line-height (`1.6`), maximum line length of `65ch`, minimum `16px` (`1rem`) body copy for effortless reading.
- **Mono:** JetBrains Mono — Uppercase tracked (`0.08em`) section indices (`01 /`), sprint tags, and technical annotations.
- **Banned:** `Inter`, generic system serifs (`Times New Roman`, `Georgia`, `Garamond`), and pure black ink.

## 4. Component Stylings
- **Buttons:** Flat architectural surfaces with zero outer glow. Primary CTA uses Burnished Copper (#C2593F) fill with crisp off-white text (#FAFAF9), gently rounded corners (`8px`), `44px` minimum height, and a tactile `-1px` vertical translate on active press. Secondary actions use a 1px Stone Hairline (#E4E4E7) outline with transparent fill.
- **Cards:** Softly rounded containers (`16px`) with Paper White (#FFFFFF) surface, `1px` Stone Hairline (#E4E4E7) border, and a whisper-soft neutral shadow (`0 12px 32px -12px rgba(24, 24, 27, 0.06)`). Used only where elevation clarifies interactive hierarchy; elsewhere separated by `1px` top hairline rules.
- **Inputs:** Label positioned cleanly above field, `1px` Stone Hairline border, Burnished Copper (#C2593F) focus ring (`2px` offset), no floating labels.
- **Loaders:** Dimension-matched skeletal shimmer placeholders in warm stone (`#F1EFEA`) — never circular spinners.
- **Empty States:** Composed structural wireframes with clear next-step guidance.

## 5. Layout Principles
- **Grid-First Architecture:** 12-column CSS Grid contained within a `1280px` max-width wrapper with generous horizontal gutters (`clamp(1.5rem, 4vw, 3.5rem)`).
- **Asymmetric Hero:** 60/40 left-aligned editorial split (centered hero layouts are forbidden). Small inline visual punctuation sits cleanly within its own spatial zone without overlapping text.
- **Zig-Zag Capabilities:** Alternating 2-column capability rows instead of generic 3-equal-column card rows.
- **Responsive Collapse:** Below `768px`, all multi-column grids collapse strictly to single-column with zero horizontal overflow and minimum `44px` tap targets. Section vertical spacing scales smoothly via `clamp(4rem, 8vw, 7rem)`.

## 6. Motion & Interaction
- **Spring Physics:** Weighted spring curves (`stiffness: 100, damping: 20`) on hover states, drawer reveals, and card lifts — never linear easing.
- **Staggered Cascade:** Sequential reveal (`60ms` stagger) across capability rows and sprint milestones.
- **Perpetual Micro-Interactions:** Subtle status indicator pulse and slow ambient drift in the hero workspace preview.
- **Performance:** Animate exclusively via `transform` and `opacity`.

## 7. Anti-Patterns (Banned)
- No emojis anywhere in copy, labels, or icons.
- No `Inter` font, no generic serif fonts, and no pure `#000000` black.
- No AI purple/blue neon gradients, glowing buttons, or excessive gradient headline text.
- No centered hero layout and no 3-column equal feature card grid.
- No overlapping text-over-image collisions.
- No fabricated metrics (`99.98% uptime`, `10x faster`, `18.5k deploys`) or `LABEL // YEAR` clichés.
- No AI copywriting buzzwords (`Elevate`, `Seamless`, `Unleash`, `Next-Gen`, `Revolutionize`).
- No filler scroll prompts (`Scroll to explore`, bouncing down arrows).
- No generic placeholder names (`Acme`, `Nexus`, `John Doe`).
