# Remotion Production Notes (Phase A + Phase B)

## Environment & Setup

- **Node.js**: `v22.23.1`
- **npm**: `10.9.8`
- **Remotion**: `4.0.547` (`@remotion/cli`, `remotion`, `@remotion/transitions`, `@remotion/zod-types`, `zod@4.6.7`)
- **FFmpeg / FFprobe**: `9.0.2` (`/usr/bin/ffmpeg`, `/usr/bin/ffprobe`)
- **Headless Browser**: On the first `npx remotion render` in each project, Remotion automatically downloaded its bundled Chrome Headless Shell (`chromium-headless-shell-linux-x64-158.0.8127.2.zip`, `5764 ms` in `remotion-promo`, `5984 ms` in `remotion-walkthrough`) into that project's `node_modules/.remotion/` directory. Subsequent renders and `npx remotion still` calls reused the cached Chrome Headless Shell and cached Rspack bundle immediately.
- **Installed Fonts**: System fonts `Inter Display` / `Inter` and `Adwaita Mono` were detected via `fc-list` and referenced directly so typography is 100% deterministic offline without external font downloads.

---

## Phase A: Standalone Promotional Video (`demos/remotion-promo/`)

### 1. Scaffolding & Dependencies

```bash
cd /home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/demos/remotion-promo
npx --yes create-video@latest --yes --blank --no-tailwind .
npx remotion add @remotion/transitions zod @remotion/zod-types
npm run lint   # runs: eslint src && tsc
```

> **Gotcha 1 — `npx` Confirmation Prompt**: Passing `--yes` only to `create-video` (`npx create-video@latest --yes`) still triggers `npx`'s own `Ok to proceed? (y)` prompt in non-interactive terminals when `create-video` is not yet in the npm cache. Always pass `npx --yes create-video@latest --yes --blank --no-tailwind .`.

### 2. Project Structure

```
demos/remotion-promo/
├── package.json
├── remotion.config.ts          # Config.setRspack(true), jpeg videoImageFormat, overwriteOutput
├── tsconfig.json
└── src/
    ├── index.ts
    ├── Root.tsx                # Inline <Composition id="PromoVideo" schema={PromoSchema} defaultProps={...} />
    ├── schema.ts               # Zod schema with zColor() from @remotion/zod-types
    ├── PromoComposition.tsx    # <TransitionSeries> combining 3 scenes + slide/fade transitions
    ├── components/
    │   └── AmbientBackground.tsx
    └── scenes/
        ├── HeroScene.tsx       # Kinetic word-by-word spring typography + Interactive.Div
        ├── MetricsScene.tsx    # Staggered animated metric cards, counters, progress bars
        └── ClosingScene.tsx    # Interactive.Svg / Interactive.Path icon + CLI pill
```

### 3. Key Implementation Snippets

- **Zod Schema + `zColor()` (`src/schema.ts`)**:
  ```tsx
  import { z } from "zod";
  import { zColor } from "@remotion/zod-types";

  export const PromoSchema = z.object({
    badgeText: z.string(),
    headlineWords: z.array(z.string()),
    subtitle: z.string(),
    metricsTitle: z.string(),
    metrics: z.array(MetricItemSchema),
    ctaTitle: z.string(),
    ctaCommand: z.string(),
    ctaFooter: z.string(),
    bgColor: zColor(),
    accentColor: zColor(),
    secondaryColor: zColor(),
  });
  ```
- **Exact Duration Arithmetic with `TransitionSeries` (`src/PromoComposition.tsx`)**:
  - `Hero` (`95` frames) + `Metrics` (`105` frames) + `Closing` (`103` frames) minus overlaps (`18` frames `slide` + `15` frames `fade`) = **`270` frames** (`9.00s` @ `30 fps`).
- **Studio Interactivity Best Practices**:
  - `defaultProps` and composition metadata (`id`, `width`, `height`, `fps`, `durationInFrames`) kept as inline literals on `<Composition>` in `src/Root.tsx` (no `as Props` type assertion or extracted `const defaultProps`).
  - `Interactive.Div`, `Interactive.Svg`, and `Interactive.Path` with inline `interpolate()` calls in `style` / `d` props.

### 4. Render, Stills, GIF & `ffprobe` Verification

```bash
# Render MP4 (8x concurrency)
npx remotion render PromoVideo ../../assets/remotion/promo.mp4
# Downloaded Headless Shell: 5764 ms | Bundled (Rspack): 385 ms
# Rendered 270 frames: 2495 ms | Encoded video: 29 ms | Total wall time: 10.650 s
# Output: assets/remotion/promo.mp4 (1.2 MB / 1,246,287 bytes)

# Export 4 representative keyframe PNGs
npx remotion still PromoVideo ../../assets/remotion/promo-frame-1.png --frame=38
npx remotion still PromoVideo ../../assets/remotion/promo-frame-2.png --frame=108
npx remotion still PromoVideo ../../assets/remotion/promo-frame-3.png --frame=145
npx remotion still PromoVideo ../../assets/remotion/promo-frame-4.png --frame=235

# Generate lightweight GIF preview (640x360 @ 10fps, palettegen max_colors=96 stats_mode=diff, dither=none)
ffmpeg -y -i ../../assets/remotion/promo.mp4 \
  -vf "fps=10,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=none" \
  ../../assets/remotion/promo-preview.gif
# Output: assets/remotion/promo-preview.gif (3.4 MB)
```

> **Gotcha 2 — GIF Size with Subtle Gradients**: Using default Floyd-Steinberg dithering (`paletteuse` without `dither=none`) over animated radial gradients creates per-frame pixel noise and inflated `promo-preview.gif` to `6.3 MB`. Switching to `palettegen=max_colors=96:stats_mode=diff` + `paletteuse=dither=none` at `fps=10,scale=640:-1` reduced it to `3.4 MB` with cleaner flat dark backgrounds.

**`ffprobe` output (`assets/remotion/promo.mp4`):**
```
codec_name=h264
profile=High
width=1280
height=720
pix_fmt=yuv420p
r_frame_rate=30/1
avg_frame_rate=30/1
duration=9.000000
nb_frames=270
bit_rate=1104288
size=1246287
```

---

## Phase B: Stitch-to-Remotion Walkthrough (`demos/remotion-walkthrough/`)

### 1. Scaffolding, Assets & Manifest

```bash
cd /home/frank/.gemini/antigravity/scratch/stitch-remotion-guide/demos/remotion-walkthrough
npx --yes create-video@latest --yes --blank --no-tailwind .
npx remotion add @remotion/transitions zod @remotion/zod-types
mkdir -p public/assets/screens
cp ../../assets/stitch-simple/landing-edited.png \
   ../../assets/stitch-complex/screen-dashboard-edited.png \
   ../../assets/stitch-complex/screen-detail.png \
   ../../assets/stitch-complex/react-app-running.png \
   public/assets/screens/
npm run lint   # runs: eslint src && tsc
```

### 2. Project Structure

```
demos/remotion-walkthrough/
├── package.json
├── remotion.config.ts
├── screens.json                # Stitch-to-Remotion screen manifest (IDs, URLs, pan/zoom, callouts)
├── tsconfig.json
├── public/
│   └── assets/
│       └── screens/
│           ├── landing-edited.png          (2560x5580, Kestrel Studio)
│           ├── screen-dashboard-edited.png (2560x3004, SignalLedger Overview)
│           ├── screen-detail.png           (2560x2598, billing-webhooks-eu)
│           └── react-app-running.png       (1440x900, Live Vite + React build)
└── src/
    ├── index.ts
    ├── Root.tsx                # Inline <Composition id="WalkthroughComposition" schema={WalkthroughSchema} ... />
    ├── schema.ts               # Zod schema for walkthrough screens + theme colors
    ├── WalkthroughComposition.tsx # <TransitionSeries> with slide/fade transitions across 4 slides
    ├── ScreenSlide.tsx         # Frame header, step progress pills, BrowserFrame, caption bar
    └── components/
        ├── BrowserFrame.tsx    # macOS browser chrome + viewport vertical pan/zoom via staticFile()
        └── CalloutOverlay.tsx  # Spring-in hotspot dot + pulsing ring + feature callout card
```

### 3. Key Implementation Snippets

- **Bundling Stitch Screenshots with `staticFile()` & Smooth Vertical Pan (`src/components/BrowserFrame.tsx`)**:
  ```tsx
  const panY = interpolate(frame, [10, Math.max(12, durationInFrames - 10)], [0, panEndY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const zoom = interpolate(frame, [0, durationInFrames], [1, zoomEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  // Inside viewport:
  <Img src={staticFile(imagePath)} style={{ width: "100%", height: "auto", display: "block" }} />
  ```
- **`TransitionSeries` Sibling Placement (`src/WalkthroughComposition.tsx`)**:
  - `Slide 1` (`90` frames) -> `slide({ direction: "from-right" })` (`15` frames) -> `Slide 2` (`95` frames) -> `fade()` (`15` frames) -> `Slide 3` (`90` frames) -> `slide({ direction: "from-bottom" })` (`15` frames) -> `Slide 4` (`95` frames).
  - Total duration: `90 + 95 + 90 + 95 - (15 * 3) = 325` frames (`10.833333s` @ `30 fps`).

### 4. Render, Stills, GIF & `ffprobe` Verification

```bash
# Render MP4 (8x concurrency; cached Chrome Headless Shell + Rspack bundle)
npx remotion render WalkthroughComposition ../../assets/remotion/walkthrough.mp4
# Bundled (Rspack): 277 ms | Rendered 325 frames: 4124 ms | Encoded video: 22 ms | Wall time: 5.297 s
# Output: assets/remotion/walkthrough.mp4 (3.5 MB / 3,476,137 bytes)

# Export 4 representative keyframe PNGs
npx remotion still WalkthroughComposition ../../assets/remotion/walkthrough-frame-1.png --frame=48
npx remotion still WalkthroughComposition ../../assets/remotion/walkthrough-frame-2.png --frame=125
npx remotion still WalkthroughComposition ../../assets/remotion/walkthrough-frame-3.png --frame=205
npx remotion still WalkthroughComposition ../../assets/remotion/walkthrough-frame-4.png --frame=285

# Generate lightweight GIF preview (640x360 @ 10fps)
ffmpeg -y -i ../../assets/remotion/walkthrough.mp4 \
  -vf "fps=10,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=none" \
  ../../assets/remotion/walkthrough-preview.gif
# Output: assets/remotion/walkthrough-preview.gif (3.3 MB / 3,305 KiB)
```

**`ffprobe` output (`assets/remotion/walkthrough.mp4`):**
```
codec_name=h264
profile=High
width=1280
height=720
pix_fmt=yuv420p
r_frame_rate=30/1
avg_frame_rate=30/1
duration=10.833333
nb_frames=325
bit_rate=2563685
size=3476137
```

### 5. Additional Gotchas Observed in Phase B

- **Gotcha 3 — Outdated Example in `stitch-build/skills/remotion/examples/WalkthroughComposition.tsx`**:
  1. That example places `<TransitionSeries.Transition>` *inside* `<TransitionSeries.Sequence>` and passes a plain object `{ durationInFrames: 20 }` to `timing`. In Remotion 4.0.547, `<TransitionSeries.Transition>` must be a sibling *between* `<TransitionSeries.Sequence>` elements (wrapped in `<Fragment>` when mapping) and `timing` must be `linearTiming(...)` or `springTiming(...)`.
  2. The example's `calculateDuration()` sums all `screen.duration * fps` without subtracting `(screens.length - 1) * transitionDuration`, which produces trailing black frames equal to the total overlap. Always subtract transition overlap frames from `durationInFrames`.
- **Gotcha 4 — Tall Stitch Full-Page Screenshots (`2560x5580`)**: Desktop Stitch captures are tall full-page renders (`2.18:1` to `1:2.18` aspect ratios). Scaling them to fit `1280x720` directly shrinks text into illegibility. Placing `<Img src={staticFile(...)} style={{ width: '100%', height: 'auto' }} />` inside a fixed-height `<BrowserFrame>` viewport with `overflow: hidden` and animating `translateY()` + gentle `scale()` keeps UI text razor-sharp while showcasing the full page.
- **Gotcha 5 — Per-Project Chrome Headless Shell Cache**: Remotion stores its downloaded `chrome-headless-shell` binary inside each project's `node_modules/.remotion/`, so scaffolding a second Remotion project (`remotion-walkthrough`) triggers a fresh ~6 s download on its first render unless `REMOTION_CHROME_MODE` / shared browser path is configured.
- **Gotcha 6 — Only Keep Rendered Assets in `public/`**: Remotion bundles all files under `public/` when rendering. Removing unused intermediate screenshots from `public/assets/screens/` kept the static payload to `3.3 MB` across 4 PNGs and kept bundle times under `280 ms`.
