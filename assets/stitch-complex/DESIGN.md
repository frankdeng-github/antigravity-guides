# Design System: SignalLedger — SaaS Analytics Console
**Project ID:** 11557976583145575277

## 1. Visual Theme & Atmosphere
SignalLedger embodies an architectural, clinical-yet-warm engineering workspace (Density 6/10, Variance 5/10, Motion 5/10). Interfaces feel like a precision drafting table: crisp hairline borders, generous internal breathing room, asymmetric data hierarchy where primary telemetry commands space while secondary metadata recedes calmly. Surfaces stay matte and restrained in Zinc neutrals, anchored by a single Mineral Teal accent so operational states and primary actions stand out without visual noise.

## 2. Color Palette & Roles
- **Alabaster Canvas** (`#FAFAFA`) — Primary light-mode application background surface
- **Pure Paper** (`#FFFFFF`) — Elevated card, data table, and form container fill in light mode
- **Soft Zinc Wash** (`#F4F4F5`) — Secondary surface for sidebar rails, table headers, and subtle hover states
- **Obsidian Charcoal** (`#09090B`) — Dark-mode canvas background (never pure `#000000`)
- **Graphite Surface** (`#18181B`) — Primary charcoal ink in light mode and elevated container fill in dark mode
- **Muted Slate** (`#71717A`) — Secondary text, axis labels, helper captions, and timestamps
- **Hairline Zinc Border** (`#E4E4E7`) — Crisp 1px structural dividers and card outlines in light mode (`#27272A` in dark mode)
- **Mineral Teal** (`#0F766E`) — Singular primary accent for active navigation indicators, primary CTAs, focus rings, and key chart series (saturation 77%, below 80% threshold)
- **Teal Tint** (`#F0FDFA`) — Subtle tinted wash for active sidebar pills and positive selection highlights

## 3. Typography Rules
- **Display & Headings:** `Geist` — Track-tight (`-0.025em`), medium-to-semibold weight (`500`/`600`), hierarchy achieved through weight and contrast rather than oversized headlines.
- **Body:** `Geist` — Relaxed leading (`1.5`), comfortable measure (max 65ch for prose/descriptions), neutral `#18181B` / `#71717A` hierarchy.
- **Monospace & Metrics:** `JetBrains Mono` — Mandatory for all tabular KPI values, latency readouts, timestamps, endpoint paths, and project identifiers (`tabular-nums`).
- **Banned:** `Inter`, generic system defaults as primary display, and all serif fonts (`Georgia`, `Times New Roman`, `Garamond`) are strictly forbidden across the console.

## 4. Component Stylings
- **Buttons:** Subtly rounded corners (`8px` / `0.5rem`), flat matte surfaces with zero neon outer glow. Primary actions use Mineral Teal (`#0F766E`) with crisp white text and tactile `-1px` active press feedback; secondary actions use Pure Paper fill with a `1px` Hairline Zinc Border (`#E4E4E7`). Minimum `40px`–`44px` interactive height.
- **Cards & Panels:** Moderately rounded corners (`12px` / `0.75rem`), `1px` Hairline Zinc Border (`#E4E4E7`), whisper-soft diffused elevation (`0 1px 2px rgba(24,24,27,0.04)`) used only where hierarchy demands separation. High-density metric strips favor border-top/border-right hairlines over heavy nested boxes.
- **Data Tables:** Clean `1px` row dividers, uppercase tracked `11px` column headers on `#F4F4F5` wash, generous `14px` vertical cell padding, monospace alignment on numeric columns.
- **Inputs & Forms:** Label positioned clearly above the input (`6px` gap), optional helper text or inline error message below, `8px` corner radius, crisp `1px` border that transitions to a `2px` Mineral Teal (`#0F766E`) focus ring. No floating placeholder labels.
- **Loaders & Empty States:** Dimension-matched skeletal shimmer placeholders (no generic spinning circles) and structured empty-state panels explaining how to connect a first telemetry source.

## 5. Layout Principles
- **Persistent Console Shell:** Fixed-width left navigation rail (`240px`) paired with a sticky top utility bar (`64px`) and scrollable fluid main workspace constrained to `1440px` max-width.
- **Asymmetric Hierarchy:** Overview dashboards pair an `8/4` or `2fr / 1fr` asymmetric split (primary throughput visualization beside a compact incident/health rail) instead of generic 3-equal-card horizontal rows.
- **Grid-First & Mobile Collapse:** CSS Grid for all multi-panel layouts (`calc()` hacks prohibited). Below `768px`, all multi-column grids collapse cleanly to a single column with zero horizontal overflow, and sidebar navigation shifts to a compact drawer toggle.
- **Viewport Safety:** Full-height auth and shell views use `min-h-[100dvh]` rather than `h-screen`.

## 6. Motion & Interaction
- **Spring Physics:** Interactive panels, drawers, and tab indicators animate with weighty spring curves (`stiffness: 100, damping: 20` equivalent / `cubic-bezier(0.22, 1, 0.36, 1)`), never linear easing.
- **Hardware-Accelerated Transitions:** Animate exclusively with `transform` and `opacity` (never `top`, `left`, `width`, or `height`).
- **Restrained Micro-Feedback:** Subtle live-telemetry pulse dot on active stream badges and smooth row hover tint transitions.

## 7. Anti-Patterns (Banned)
- No emojis anywhere in UI labels, headers, or navigation items
- No `Inter` font and no serif fonts anywhere in the dashboard
- No pure black (`#000000`) backgrounds or text
- No AI purple/blue neon gradients or glowing button shadows
- No generic 3-equal-column feature card rows
- No overlapping text over charts or images; every element occupies its own spatial zone
- No cliché placeholder names (`Acme`, `Nexus`, `John Doe`) or fabricated `99.99%` / `SYSTEM // 2025` banners
- No AI copywriting clichés (`Elevate`, `Seamless`, `Unleash`, `Next-Gen`)
