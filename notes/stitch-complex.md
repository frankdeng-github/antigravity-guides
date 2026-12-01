# Stitch Complex SaaS Analytics Console -> React App Notes

End-to-end execution log for building **SignalLedger** (`Guide Demo - SaaS Analytics Console`), a 5-screen desktop SaaS observability console designed in Google Stitch and converted into a modular Vite + React + TypeScript application.

---

## 1. Project & Design System Summary

| Field | Value |
|---|---|
| Stitch Project Title | `Guide Demo - SaaS Analytics Console` |
| Stitch Project ID | `11557976583145575277` (`projects/11557976583145575277`) |
| `DESIGN.md` Screen Instance | `11718208109467463209` (`screenType: DOCUMENT`) |
| Design System Asset | `assets/63140b01e4ab4c31b1ce076c95b50cbc` (`displayName: SignalLedger`) |
| Color Mode & Primary Accent | `LIGHT`, Mineral Teal `#0F766E` (`overrideNeutralColor: #18181b`, `overrideSecondaryColor: #71717a`) |
| Typography | `Geist` (Display/Body) + `JetBrains Mono` (Metrics/Labels; `Inter` and serifs banned) |
| Local Spec Files | `assets/stitch-complex/SITE.md`, `assets/stitch-complex/DESIGN.md` |
| React App Root | `demos/saas-react/` |

Example MCP client config snippet (never store real keys in files):

```json
{
  "mcpServers": {
    "stitch": {
      "serverUrl": "https://stitch.googleapis.com/mcp",
      "headers": {
        "X-Goog-Api-Key": "<YOUR_STITCH_API_KEY>"
      }
    }
  }
}
```

---

## 2. Step-by-Step Workflow & Exact MCP Calls

### Step 1: Project Initialization & Specifications (`site-md` + `taste-design`)
1. Called `create_project`:
   ```json
   { "title": "Guide Demo - SaaS Analytics Console" }
   ```
   Returned `name: "projects/11557976583145575277"`.
2. Authored `assets/stitch-complex/SITE.md` following `site-md` (Core Identity, Visual Language, Architecture & File Structure, 5-route Live Sitemap, Backlog, Creative Freedom Guidelines).
3. Authored `assets/stitch-complex/DESIGN.md` following `taste-design` (Zinc neutral hierarchy `#FAFAFA`/`#FFFFFF`/`#F4F4F5`/`#18181B`/`#09090B`, single Mineral Teal `#0F766E` accent with <80% saturation, `Geist` + `JetBrains Mono`, asymmetric 2fr/1fr layout rules, explicit anti-pattern bans).

### Step 2: Design System Creation & Application (`stitch::manage-design-system`)
1. Base64-encoded `DESIGN.md` in Python and called `upload_design_md`:
   ```json
   {
     "projectId": "11557976583145575277",
     "designMdBase64": "<base64-encoded-DESIGN.md>"
   }
   ```
   Returned `id: "11718208109467463209"`, `sourceScreen: "projects/11557976583145575277/screens/11718208109467463209"`.
2. Immediately called `create_design_system_from_design_md`:
   ```json
   {
     "projectId": "11557976583145575277",
     "deviceType": "DESKTOP",
     "selectedScreenInstance": {
       "id": "11718208109467463209",
       "sourceScreen": "projects/11557976583145575277/screens/11718208109467463209"
     }
   }
   ```
   Returned `assetId: "63140b01e4ab4c31b1ce076c95b50cbc"`.
3. Verified with `list_design_systems` (`{"projectId": "11557976583145575277"}`), confirming `headlineFont: GEIST`, `bodyFont: GEIST`, `labelFont: JETBRAINS_MONO`, `customColor: #0f766e`, and 55 named semantic colors.
4. Verified `apply_design_system` on generated screen `a274d569be864f128217bac669599924`:
   ```json
   {
     "projectId": "11557976583145575277",
     "assetId": "63140b01e4ab4c31b1ce076c95b50cbc",
     "selectedScreenInstances": [
       {
         "id": "a274d569be864f128217bac669599924",
         "sourceScreen": "projects/11557976583145575277/screens/a274d569be864f128217bac669599924"
       }
     ]
   }
   ```
   Returned updated screen `e3bd4e1263ba4492a91fc718eb8bcb3d`.

### Step 3: Multi-Screen Generation (`stitch::generate-design`)
Generated 5 cohesive `DESKTOP` screens via `generate_screen_from_text`, passing `"designSystem": "assets/63140b01e4ab4c31b1ce076c95b50cbc"` and structural/content-only prompts (no hex codes or font names in generation prompts):

| Slug | Screen ID | Stitch Title | Dimensions | Saved Files |
|---|---|---|---|---|
| `dashboard` | `a274d569be864f128217bac669599924` | Analytics Overview | 2560 x 2782 | `assets/stitch-complex/screen-dashboard.png`, `.html` |
| `list` | `3604eac68a764eb5b3d833b42120209b` | Projects Directory | 2560 x 2290 | `assets/stitch-complex/screen-list.png`, `.html` |
| `detail` | `caae27e817d644b28bc32d66fcbdc6f3` | Service Telemetry: billing-webhooks-eu | 2560 x 2598 | `assets/stitch-complex/screen-detail.png`, `.html` |
| `settings` | `ded22189f37c451b891f878ce47234c3` | Workspace Settings | 2560 x 3634 | `assets/stitch-complex/screen-settings.png`, `.html` |
| `login` | `87084da66be04fb0afc553025fc40f76` | Sign in - SignalLedger | 2560 x 2048 | `assets/stitch-complex/screen-login.png`, `.html` |

Prompts used (abbreviated structural summaries; full prompts focused on `PLATFORM` + `PAGE STRUCTURE`):
- **dashboard**: Persistent 240px left rail (`Overview` active, `Projects`, `Settings`, `Production Cluster`), sticky 64px top bar (search `⌘K`, `24h/7d/30d`, bell, theme toggle, `Linnea Park`), 4-column hairline KPI strip, 2fr/1fr split (`Request Throughput & P95 Latency` chart + `Active Incident Feed`), and `Recent Service Activity` table.
- **list**: Same shell (`Projects` active), 3-card fleet summary, filter toolbar (search, environment dropdown, status pills), 6-row projects table, pagination footer.
- **detail**: Breadcrumb `Projects / billing-webhooks-eu`, action strip, 4-card metadata strip, 2fr/1fr split (`Endpoint Throughput & Error Distribution` + `Endpoints Performance` table on left; `Deployment Timeline` + `Runtime Configuration` on right).
- **settings**: Horizontal sub-tabs (`General`, `Team & Roles`, `API Keys`, `Alert Routing`), 1fr/2fr sectioned forms for Workspace Identity, Team & Role Matrix, masked API token `sl_live_98f2••••••••41a0`, and alert dispatch toggles.
- **login**: 55/45 split screen with stacked email/password form + SSO (`Google Workspace`, `SAML SSO`) on left, and multi-region ingress & deployment audit preview on right.

### Step 4: Batch Edit (`edit_screens`) & Variant Exploration (`generate_variants`)
1. **Batch `edit_screens`** across `dashboard` (`a274d569be864f128217bac669599924`) and `list` (`3604eac68a764eb5b3d833b42120209b`):
   - Prompt: *"In the sticky top utility bar, add a compact region filter button ('All Regions (16)' with a chevron icon) immediately to the left of the 24h/7d/30d segmented control. In the left navigation sidebar, add a subtle muted terracotta pill badge reading '2' on the right side of the 'Projects' navigation item to indicate two degraded services. On the dashboard screen, also add compact severity filter chips ('All', 'Investigating', 'Resolved') directly under the 'Active Incident Feed' header."*
   - Returned:
     - `f2ba9f1c85f44a2e8ff9d65f7ea57bc3` (`Projects Directory - Filtered`, 2560 x 2290) -> `assets/stitch-complex/screen-list-edited.png`
     - `06094cdd4ca6425dbc906021c2d45423` (`Analytics Overview - Filtered`, 2560 x 3004) -> `assets/stitch-complex/screen-dashboard-edited.png`, `.html`
2. **`generate_variants`** on `dashboard` (`a274d569be864f128217bac669599924`):
   - Options: `variantCount: 2`, `creativeRange: "EXPLORE"`, `aspects: ["LAYOUT"]`.
   - Prompt: *"Explore an alternative executive telemetry layout where the Request Throughput chart spans full width with an inline latency sparkline summary rail on the right, and the Recent Service Activity table moves higher with compact status dot columns."*
   - Returned Variant 1 (`7939d710af074c159738487bfefa76ac`, `Analytics Overview - Executive Sparkline Rail`, 2560 x 3330) -> `assets/stitch-complex/screen-dashboard-variant.png`, and Variant 2 (`39fbe87cf6284a058ea89c9b255b71e1`, `Analytics Overview - Panoramic Telemetry Deck`).

---

## 3. Token Extraction & React Conversion (`stitch::react-components`)

1. **Style Extraction (Phase 2):**
   - Parsed `<script id="tailwind-config">` from `assets/stitch-complex/screen-dashboard-edited.html` into `demos/saas-react/resources/style-guide.json` (55 named color tokens, 7 spacing tokens, 9 typography scales).
   - Wired `demos/saas-react/tailwind.config.js` directly to `resources/style-guide.json` and mirrored core CSS variables in `src/index.css`.
   - Tracked project/screen sync metadata in `demos/saas-react/.stitch/metadata.json`.
2. **Modular React Architecture (Phase 3):**
   - **Data decoupling (`src/data/mockData.ts`)**: All metrics, time-window series (`24h`/`7d`/`30d`), incidents, 9 services, endpoint metrics, deployment timeline, team members, and alert channels live in typed exports.
   - **Custom hooks (`src/hooks/`)**: `useTheme.ts` (light/dark `class` persistence), `useProjectFilter.ts` (search, environment, health status, sort, pagination), `useIncidentFilter.ts` (severity tab filtering).
   - **Components (`src/components/`)**: 13 single-purpose components (`AppShell`, `Sidebar`, `TopBar`, `StatusBadge`, `KpiStrip`, `ThroughputChart`, `IncidentFeed`, `ServiceTable`, `FilterToolbar`, `PaginationBar`, `EndpointsTable`, `DeploymentTimeline`, `RuntimeConfigCard`).
   - **Pages & Routing (`src/pages/`, `src/App.tsx`)**: 5 routes wired via `react-router-dom` (`/` -> `DashboardPage`, `/projects` -> `ProjectsPage`, `/projects/:id` -> `ProjectDetailPage`, `/settings` -> `SettingsPage`, `/login` -> `LoginPage`), with the clickable SignalLedger brand logo always routing to `/`.
3. **AST & Build Verification (Phase 4):**
   - `npm install` (142 packages, exit 0)
   - `npm run build` (`tsc -b && vite build`): `1603 modules transformed`, `dist/index.html 0.84 kB`, `dist/assets/index-C4t4bvMY.css 27.31 kB`, `dist/assets/index-DG9pcDpP.js 272.00 kB`, built in `1.14s`, exit 0.
   - `npm run validate <file>` (SWC AST gate from `stitch::react-components/scripts/validate.js`): passed on **all 18 `.tsx` files** (13 components + 5 pages) — every file declares a `Readonly` `[Name]Props` interface and contains zero hardcoded hex color literals in `className`.
4. **Live Preview Capture:**
   - Served `demos/saas-react/` via `npx vite preview --host 127.0.0.1 --port <ephemeral> --strictPort`, captured `1440x900` screenshots with headless `google-chrome`:
     - `assets/stitch-complex/react-app-running.png` (`/`)
     - `assets/stitch-complex/react-app-detail.png` (`/projects/billing-webhooks-eu`)
   - Cleanly terminated the preview server after capture.

---

## 4. Real Gotchas & Lessons Learned

1. **`fetch-stitch.sh` returns HTTP 401 on `stitch.googleapis.com/...:download` URLs**:
   - The `htmlCode.downloadUrl` and `screenshot.downloadUrl` returned by `get_screen` point to authenticated API endpoints (`https://stitch.googleapis.com/v1/projects/.../files/...:download`), not unauthenticated GCS signed URLs. Running `fetch-stitch.sh` (`curl -L`) fails with `curl: (22) HTTP 401`.
   - **Fix**: Use the Stitch MCP `download_file` tool with the resource `name` (`htmlCode.name` or `screenshot.name`, e.g., `projects/{project}/files/{file}`), which returns raw `html` or base64 `image` bytes cleanly.
2. **`list_screens` only listed the uploaded `DESIGN.md` document screen**:
   - Calling `list_screens` after generating 5 screens returned only `11718208109467463209` (`screenType: DOCUMENT`, corresponding to `project.screenInstances`), while the 5 `generate_screen_from_text` screens existed at `projects/{project}/screens/{id}` and were returned in each generation call's `outputComponents[0].design.screens`.
   - **Fix**: Always capture the returned `screens[].name` directly from `generate_screen_from_text`, `edit_screens`, and `generate_variants` responses and persist them in `.stitch/metadata.json`.
3. **Batch `edit_screens` does not preserve input screen order**:
   - Passing `selectedScreenIds: [DASHBOARD_ID, LIST_ID]` returned `Projects Directory - Filtered` at index `0` and `Analytics Overview - Filtered` at index `1`.
   - **Fix**: Inspect `title` (or prompt/metadata) on each returned screen in `outputComponents` before saving local files rather than indexing positionally.
4. **`edit_screens` prompt scope bleed**:
   - Adding `All / Investigating / Resolved` chips inside `Active Incident Feed` caused Stitch's `HatterAgent` to also insert a duplicate `All / Investigating / Resolved` chip row beneath the `Analytics Overview` page header (`screen-dashboard-edited.png`).
   - **Fix**: Catch via mandatory PNG visual inspection and clean up the duplicate row when implementing the React `DashboardPage` component.
5. **SVG Chart Styling Under AST Hex-Color Validation**:
   - `scripts/validate.js` fails any component with `#xxxxxx` inside `className` and enforces `[Name]Props` interfaces.
   - **Fix**: Use `currentColor` + Tailwind token classes (`text-mineral-teal`, `stroke-hairline-zinc`) inside `ThroughputChart.tsx` so SVG charts remain dark-mode aware and pass AST validation.
6. **Live Preview Visual Check Caught SVG Y-Axis Clipping**:
   - The first headless Chrome capture of `react-app-running.png` showed `200k req/s` clipped on the left edge when SVG `padLeft` was `48` (and still 1px clipped at `64`). Increasing `padLeft` to `74` resolved it cleanly.
