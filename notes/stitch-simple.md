# Stitch Simple Landing Page Workflow — Verified Execution Notes

Real end-to-end execution record for the **"Simple Modern Landing Page"** workflow (`Kestrel Studio`), executed directly against the Stitch MCP server (`https://stitch.googleapis.com/mcp`, authenticated via `X-Goog-Api-Key: <YOUR_STITCH_API_KEY>`).

---

## 1. Skills & Schemas Consulted

- **Prompt Enhancement:** `/home/frank/.gemini/config/plugins/stitch-utilities/skills/enhance-prompt/SKILL.md`
- **Semantic Design System (`taste-design`):** `/home/frank/.gemini/config/plugins/stitch-utilities/skills/taste-design/SKILL.md`
- **Design System Management:** `/home/frank/.gemini/config/plugins/stitch-design/skills/manage-design-system/SKILL.md` and `reference/tool-schema.md`
- **Screen Generation, Editing & Variants:** `/home/frank/.gemini/config/plugins/stitch-design/skills/generate-design/SKILL.md`
- **Stitch MCP Tool Schemas:** `/home/frank/.gemini/antigravity/mcp/stitch/*.json` (`create_project`, `upload_design_md`, `create_design_system_from_design_md`, `list_design_systems`, `get_project`, `list_screens`, `generate_screen_from_text`, `get_screen`, `download_file`, `generate_variants`, `edit_screens`)

---

## 2. Step-by-Step Execution Log & Artifacts

### Step 1 — Create Stitch Project (`create_project`)
- **Tool:** `create_project`
- **Parameters:**
  ```json
  { "title": "Guide Demo - Simple Landing Page" }
  ```
- **Result:**
  - Resource `name`: `projects/10726150359901418347`
  - Numeric `projectId`: `10726150359901418347`
  - `projectType`: `PROJECT_DESIGN`, `visibility`: `PRIVATE`, `origin`: `MCP`

---

### Step 2 — Author `DESIGN.md` & Create Project Design System
- **Local Artifact:** `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/DESIGN.md` (4.8 KB)
- **Design Decisions (`taste-design`):**
  - **Theme & Atmosphere:** Restrained, gallery-airy architectural studio daylight aesthetic (Density 4/10, Variance 7/10, Motion 6/10).
  - **Palette (neutral base + 1 accent < 80% saturation):**
    - Canvas Alabaster (`#F8F7F4`) — page background
    - Paper White (`#FFFFFF`) — elevated cards/panels
    - Obsidian Charcoal (`#18181B`) — primary ink (pure `#000000` banned)
    - Slate Graphite (`#52525B`) — secondary body copy
    - Stone Hairline (`#E4E4E7`) — 1px structural rules
    - Burnished Copper (`#C2593F`, ~67% saturation) — singular CTA & active indicator accent
  - **Typography:** `Outfit` (Display), `Geist` (Body), `JetBrains Mono` (Mono tags/indices); `Inter` and generic serifs banned.
  - **Anti-Patterns Encoded:** No emojis, no centered hero, no 3-column equal cards, no purple/neon glows, no fabricated metrics, no AI copywriting clichés.

- **MCP Call 2a — `upload_design_md`:**
  - **Parameters:** `projectId: "10726150359901418347"`, `designMdBase64: "<base64-utf8-of-DESIGN.md>"`
  - **Returned:**
    - `id`: `"663182092157720886"`
    - `sourceScreen`: `"projects/10726150359901418347/screens/663182092157720886"` (`width: 390, height: 884`)

- **MCP Call 2b — `get_project`:**
  - **Parameters:** `{ "name": "projects/10726150359901418347" }`
  - **Verified:** Confirmed `screenInstances` contained `id: "663182092157720886"` before creating the design system.

- **MCP Call 2c — `create_design_system_from_design_md`:**
  - **Parameters:**
    ```json
    {
      "projectId": "10726150359901418347",
      "selectedScreenInstance": {
        "id": "663182092157720886",
        "sourceScreen": "projects/10726150359901418347/screens/663182092157720886"
      },
      "deviceType": "DESKTOP"
    }
    ```
  - **Returned:** `assetId: "c9a1eccce12a44b4991165d1efc1874d"` (`assets/c9a1eccce12a44b4991165d1efc1874d`).

- **MCP Call 2d — `list_design_systems`:**
  - **Parameters:** `{ "projectId": "10726150359901418347" }`
  - **Observed Behavior:** Even though `DESIGN.md` had **no YAML frontmatter**, `create_design_system_from_design_md` automatically parsed the prose and populated `designSystem`:
    - `displayName`: `"Kestrel Studio"`
    - `theme.colorMode`: `"LIGHT"`
    - `theme.headlineFont`: `"OUTFIT"`, `theme.bodyFont`: `"GEIST"`, `theme.labelFont`: `"JETBRAINS_MONO"`
    - `theme.roundness`: `"ROUND_FOUR"`
    - `theme.namedColors`: Included custom semantic names (`burnished-copper: #C2593F`, `canvas-alabaster: #F8F7F4`, `obsidian-charcoal: #18181B`, `paper-white: #FFFFFF`, `slate-graphite: #52525B`, `stone-hairline: #E4E4E7`) alongside full Material 3 tokens, and populated `project.designTheme` directly on the project (making an explicit `apply_design_system` call unnecessary for newly generated screens that pass `designSystem`).

---

### Step 3 — Generate Desktop Landing Page (`generate_screen_from_text`) + Download (`landing-v1`)
Following `stitch::generate-design`, the generation prompt deliberately omitted hex codes, font names, and theme tokens so they would not conflict with the project-level `designSystem`.

- **Tool:** `generate_screen_from_text`
- **Parameters:**
  - `projectId`: `"10726150359901418347"`
  - `designSystem`: `"assets/c9a1eccce12a44b4991165d1efc1874d"`
  - `deviceType`: `"DESKTOP"`
  - **Exact `prompt`:**
    ```markdown
    A restrained, gallery-airy desktop landing page for Kestrel Studio, an independent product and AI workflow design studio that turns research prototypes into shipping software.

    **PLATFORM:** Web, Desktop-first

    **PAGE STRUCTURE:**
    1. **Header Navigation:** Minimal horizontal navigation bar with the "Kestrel" wordmark on the left, three navigation links ("Work", "Method", "Notes") in the center, and one secondary outline button ("Book a Sprint") on the right.
    2. **Hero Section (60/40 Asymmetric Split):** Left column features a small uppercase studio tag ("00 / PRODUCT DESIGN STUDIO"), an editorial headline ("Software systems built for teams who ship."), a brief inline rounded studio-workbench thumbnail integrated cleanly between words without overlapping text, a concise two-line supporting paragraph explaining three-week design and engineering sprints, and one single primary call-to-action button ("Start a Project Brief") with no secondary link and no scroll-down arrow. Right column contains a crisp architectural workspace preview card illustrating a live workflow canvas with node connections, token swatches, and sprint status items.
    3. **Capabilities Showcase (Alternating 2-Column Zig-Zag):** Two asymmetric rows instead of a three-column card grid:
       - Row 1: Left text block ("01 / Interface Architecture", headline "Token systems that survive production", concise description of multi-surface design tokens and accessible component primitives); Right panel showing a structured design-token specification card.
       - Row 2: Left panel showing a three-step sprint delivery timeline preview; Right text block ("02 / Applied Engineering", headline "Prototypes wired to real endpoints", concise description of React, TypeScript, and interactive product flows delivered ready to merge).
    4. **Method & Partner Note:** Two-column editorial split separated by subtle hairline rules. Left column presents a three-week sprint cadence strip ("Week 01: System Audit", "Week 02: Core Components", "Week 03: Production Handoff"). Right column displays a concise partner quote from Maya Lin, Head of Product at Fieldnote, praising the clarity of the handoff.
    5. **Closing Callout & Footer:** Clean horizontal closing banner ("Have an interface problem worth solving?", primary CTA "Share Your Brief") above a three-column footer with the Kestrel Studio summary, navigation links, and contact email hello@kestrel.studio.
    ```
- **Returned Screen:**
  - Screen resource `name`: `projects/10726150359901418347/screens/5517c8b5403b4a7fad151e20341d1d62`
  - Screen `title`: `Kestrel Studio — Product & AI Workflow Design`
  - Dimensions: `2560 x 5466` (`DESKTOP`)
  - Screenshot file: `projects/10726150359901418347/files/f73024d135274e90adc4281f5850a833`
  - HTML file: `projects/10726150359901418347/files/dcb1360ecb894fcc8eecef4f1f210990`
- **Metadata & Asset Retrieval (`get_screen` + `download_file`):**
  - Called `get_screen` on `projects/10726150359901418347/screens/5517c8b5403b4a7fad151e20341d1d62`.
  - Called `download_file` on both file resource names and decoded base64 `image` / raw `html`:
    - `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-v1.png` (`2560 x 5466`, 2.0 MB)
    - `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-v1.html` (28,978 bytes)

---

### Step 4 — Generate Visual Variants (`generate_variants`)
- **Tool:** `generate_variants`
- **Parameters:**
  ```json
  {
    "projectId": "10726150359901418347",
    "selectedScreenIds": ["5517c8b5403b4a7fad151e20341d1d62"],
    "deviceType": "DESKTOP",
    "prompt": "Explore distinct architectural editorial layout and contrast variations for the Kestrel Studio landing page while preserving the core brand identity, asymmetric rhythm, and clean non-overlapping sections.",
    "variantOptions": {
      "variantCount": 3,
      "creativeRange": "EXPLORE",
      "aspects": ["LAYOUT", "COLOR_SCHEME"]
    }
  }
  ```
- **Returned Variants (3):**
  1. `bd1f478676fc4e09a85bd41058888dd4` — *Kestrel Studio — Monastic Charcoal Editorial* (`2560 x 6170`, dark `#121214` obsidian canvas with 50/50 split)
     - Screenshot file: `projects/10726150359901418347/files/0cb2cb6c901a4e09b8200b7cdbed6670`
     - Downloaded via `download_file` -> `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-variant-1.png` (`2560 x 6170`, 1.8 MB)
  2. `df15609555084dbeb1898f586a70e36b` — *Kestrel Studio — Swiss Technical Broadside* (`2560 x 3378`, warm limestone `#F5F3EF` 3-column drafting grid)
     - Screenshot file: `projects/10726150359901418347/files/0be0ad39252e41d3a1d2404665e3aa6e`
     - Downloaded via `download_file` -> `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-variant-2.png` (`2560 x 3378`, 1.2 MB)
  3. `2dd5ec4f881747febcc2649c1ae0e66c` — *Kestrel Studio — Gallery Horizon* (`2560 x 6478`, daylight alabaster `#FAF9F6` 70/30 hero)

---

### Step 5 — Targeted Refinement (`edit_screens`) & Before/After Capture
Visual inspection of `landing-v1.png` revealed three concrete defects:
1. An unrequested circular profile avatar in the top-right header (`lh3.googleusercontent.com/aida/...`) rendered as a broken image icon.
2. The Hero card contained fabricated telemetry (`42ms latency`, `128 schemas`, `99.98%`, `100% Typed Tokens`), violating `taste-design`.
3. Photo captions (`SYSTEM LAB / DESK 04`, `KESTREL STUDIO LAB / Q2 SPRINT ROOM`) overlaid the photography.

- **Tool:** `edit_screens`
- **Parameters:**
  - `projectId`: `"10726150359901418347"`
  - `selectedScreenIds`: `["5517c8b5403b4a7fad151e20341d1d62"]`
  - `deviceType`: `"DESKTOP"`
  - **Exact `prompt`:**
    ```text
    Make three targeted refinements while preserving all existing layout, typography, and colors:
    1. In the top-right header navigation, remove the circular profile avatar image next to the 'Book a Sprint' outline button so only the 'Book a Sprint' button remains on the right.
    2. In the Hero right-hand workflow card, remove fabricated performance numbers: replace '42ms latency' with 'Structured Brief', replace '128 schemas' with 'Token Graph', replace 'Zero latency' with 'Production PR', and replace 'Render Stability 99.98%' with 'Build Gate: Passed'. In the Token Hierarchy Schema card below, replace '100% Typed Tokens' with 'Strict TypeScript Tokens'.
    3. Move the 'SYSTEM LAB / DESK 04' and 'KESTREL STUDIO LAB / Q2 SPRINT ROOM' captions cleanly below their respective photos instead of overlaying text on top of the photography.
    ```
- **Returned Screen:**
  - New screen `name`: `projects/10726150359901418347/screens/26b84fcbd8f74d72adf64c51cbeb75fb`
  - `title`: `Kestrel Studio — Product & AI Workflow Design (Refined)` (`2560 x 5580`)
  - Screenshot file: `projects/10726150359901418347/files/d33e9378463a4459bdb235ae8299b886`
  - HTML file: `projects/10726150359901418347/files/fc59811d24df40aaa9e2912971111d87`
  - Downloaded via `download_file` -> `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-edited.png` (`2560 x 5580`, 1.9 MB)
- **Visual Verification:** Confirmed in `landing-edited.png` that the broken header avatar is removed, all fabricated metrics are replaced with deliverable labels (`Structured Brief`, `Token Graph`, `Production PR`, `Build Gate: Passed`, `Strict TypeScript Tokens`), and both photo captions sit cleanly below their images.

---

## 3. Real Gotchas Observed in Production

1. **`downloadUrl` fails with `HTTP 401 UNAUTHENTICATED` via plain `curl`:**
   Testing `curl -sS -i -L "https://stitch.googleapis.com/v1/projects/10726150359901418347/files/f73024d135274e90adc4281f5850a833:download"` returned `401 UNAUTHENTICATED` (`CREDENTIALS_MISSING`). Always use the MCP `download_file` tool with `name: "projects/{project}/files/{file}"` (it returns raw `html` or base64 `image` bytes over the MCP session).
2. **`list_screens` and `get_project` do NOT enumerate MCP-generated/variant/edited screens:**
   Calling `list_screens` after all generations and edits returned **only** the uploaded `DESIGN.md` screen (`663182092157720886`), and `get_project` listed only that single entry in `screenInstances`. Yet `get_screen` retrieved `5517c8b5403b4a7fad151e20341d1d62` and `26b84fcbd8f74d72adf64c51cbeb75fb` cleanly by ID. **Always persist the screen IDs returned in `outputComponents`** (e.g. in `.stitch/metadata.json`), or you will not be able to rediscover them via `list_screens`.
3. **`edit_screens` creates a new screen ID instead of mutating in place:**
   Editing `5517c8b5403b4a7fad151e20341d1d62` produced a new screen `26b84fcbd8f74d72adf64c51cbeb75fb` rather than overwriting the original — ideal for before/after diffs, but downstream scripts must update their active screen ID reference.
4. **Private vs. public image URLs in generated HTML (`aida/` vs. `aida-public/`):**
   In `landing-v1.html`, the editorial desk photos used `https://lh3.googleusercontent.com/aida-public/...` and rendered cleanly, whereas Stitch spontaneously injected a header avatar using `https://lh3.googleusercontent.com/aida/...` (non-public), which broke in the headless renderer (`alt="Profile"`). Furthermore, `generate_variants` inherited that broken avatar into both `landing-variant-1.png` and `landing-variant-2.png`. Run a visual inspection and `edit_screens` pass *before* fanning out variants if you notice an unwanted avatar.
5. **`create_design_system_from_design_md` works without YAML frontmatter, but check M3 `primary` inference:**
   Pure Markdown `DESIGN.md` succeeded cleanly, extracting `OUTFIT` / `GEIST` / `JETBRAINS_MONO` and custom `namedColors` (`#C2593F`, `#F8F7F4`, `#18181B`). However, its Material 3 seed mapper set `namedColors.primary` to `#000000` and `overridePrimaryColor` to `#18181b`. Keep `upload_design_md` under ~5 KB (ours was 4.8 KB); larger files should use `upload-to-stitch/scripts/upload_to_stitch.py` to avoid LLM tool-call token limits.
6. **Model-level anti-pattern drift requires targeted `edit_screens`:**
   Despite `DESIGN.md` banning fabricated metrics (`99.98%`, `42ms`), the initial generation included them inside the Hero telemetry card. One focused `edit_screens` prompt cleanly eliminated them without disturbing layout or typography.

---

## 4. Deliverables Inventory

| Artifact | Path | Size / Dimensions |
|---|---|---|
| Design System Spec | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/DESIGN.md` | 4.8 KB |
| Initial Landing Screenshot | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-v1.png` | 2.0 MB (`2560 x 5466`) |
| Initial Landing HTML | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-v1.html` | 28,978 bytes |
| Variant 1 (Monastic Charcoal) | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-variant-1.png` | 1.8 MB (`2560 x 6170`) |
| Variant 2 (Swiss Broadside) | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-variant-2.png` | 1.2 MB (`2560 x 3378`) |
| Refined Landing Screenshot | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/assets/stitch-simple/landing-edited.png` | 1.9 MB (`2560 x 5580`) |
| Workflow Notes | `/home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/notes/stitch-simple.md` | This file |
