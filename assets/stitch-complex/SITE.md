# Site Constitution: SignalLedger Analytics Console

## 1. Core Identity
- **Project Name:** SignalLedger (Guide Demo - SaaS Analytics Console)
- **Stitch Project ID:** `11557976583145575277`
- **Mission:** Provide engineering and product teams with an architectural, high-clarity telemetry console to inspect workspace request throughput, error budgets, project health, and team access controls without visual clutter.
- **Target Audience:** Staff engineers, platform operators, and SaaS product leads managing multi-region production services.
- **Voice:** Technical, calm, precise, and restrained — zero marketing hype or fabricated vanity metrics.

## 2. Visual Language
- **Primary Vibe:** Architectural Precision
- **Secondary Vibe:** Clinical Calm
- **Tertiary Vibe:** Tactile Utility
- **Design System Reference:** See `DESIGN.md` (Zinc neutral hierarchy + Mineral Teal `#0F766E` singular accent, `Geist` + `JetBrains Mono`, no `Inter`, no `#000000`, no purple neon).

## 3. Architecture & File Structure
- **Stitch Artifacts:** `assets/stitch-complex/`
  - `SITE.md` — Project constitution and sitemap
  - `DESIGN.md` — Semantic design system source of truth
  - `screen-*.png` / `screen-*.html` — Generated and edited Stitch screens
- **React Application Root:** `demos/saas-react/`
  - `src/components/` — Modular atomic and composite UI components (each with `Readonly` `[Name]Props`)
  - `src/pages/` — Route-level views mapped from Stitch screens
  - `src/hooks/` — Custom state, filtering, pagination, and theme hooks
  - `src/data/mockData.ts` — Decoupled domain datasets and navigation manifests
  - `resources/style-guide.json` — Extracted Stitch design tokens
- **Navigation Strategy:** Persistent collapsible left rail sidebar (`Dashboard`, `Projects`, `Settings`) with clickable SignalLedger brand home link (`/`), top utility bar (global search, time-window selector, theme toggle, user sign-out to `/login`), and mobile-first responsive drawer below `768px`.

## 4. Live Sitemap
- [ ] `/` (`screen-dashboard`) — **Analytics Overview Dashboard**: Executive KPI strip, asymmetric traffic/latency telemetry chart, active incident feed, and recent project activity table.
- [ ] `/projects` (`screen-list`) — **Projects Directory**: Searchable, filterable, sortable multi-project table with environment badges, p95 latency readouts, owner avatars, and pagination.
- [ ] `/projects/:id` (`screen-detail`) — **Project Detail & Telemetry**: Breadcrumb header, service metadata strip, endpoint throughput breakdown, deployment timeline, and live configuration summary.
- [ ] `/settings` (`screen-settings`) — **Workspace & Team Settings**: Sectioned settings layout covering workspace identity, team member role matrix, API token management, and alert routing preferences.
- [ ] `/login` (`screen-login`) — **Console Authentication**: Asymmetric split-screen sign-in experience with clean workspace credentials form, SSO options, and architectural status summary.

## 5. The Roadmap (Backlog)
- **High Priority:**
  - Author `SITE.md` and `DESIGN.md`, register design system in Stitch (`11557976583145575277`).
  - Generate all 5 core desktop screens (`dashboard`, `projects-list`, `project-detail`, `settings`, `login`) with consistent sidebar/header architecture.
  - Convert screens to modular Vite + React + TypeScript components with React Router navigation.
- **Medium Priority:**
  - Execute targeted `edit_screens` refinement on the Dashboard (e.g., upgraded time-window toolbar & alert banner clarity) and `generate_variants` comparison.
  - Wire interactive filtering, project detail deep links, form state, and light/dark theme switching in `demos/saas-react/`.
- **Low Priority:**
  - Capture headless Chrome live preview screenshots (`react-app-running.png`, `react-app-detail.png`) and compile end-to-end documentation in `notes/stitch-complex.md`.

## 6. Creative Freedom Guidelines
- **Consistent Shell:** All authenticated screens (`dashboard`, `projects-list`, `project-detail`, `settings`) share the identical left navigation rail and top utility bar for seamless spatial continuity.
- **Data Realism:** Use plausible, non-round engineering labels and clean placeholder metrics where live telemetry is absent; never use cliché names (`Acme`, `Nexus`, `John Doe`) or `99.99%` filler banners.
- **Responsive Integrity:** Every multi-column grid collapses cleanly to a single column under `768px` with zero horizontal overflow.
