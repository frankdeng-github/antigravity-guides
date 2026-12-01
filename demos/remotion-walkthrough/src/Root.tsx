import type React from "react";
import { Composition } from "remotion";
import { WalkthroughComposition } from "./WalkthroughComposition";
import { WalkthroughSchema } from "./schema";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="WalkthroughComposition"
      component={WalkthroughComposition}
      durationInFrames={325}
      fps={30}
      width={1280}
      height={720}
      schema={WalkthroughSchema}
      defaultProps={{
        projectBadge: "STITCH MCP → REMOTION WALKTHROUGH",
        accentColor: "#14B8A6",
        bgColor: "#0B1120",
        screens: [
          {
            id: "1",
            title: "Kestrel Studio — Stitch Landing Page",
            description:
              "Generated via generate_screen_from_text & refined with targeted edit_screens",
            url: "https://kestrel.studio",
            imagePath: "assets/screens/landing-edited.png",
            durationFrames: 90,
            panEndY: -480,
            zoomEnd: 1.04,
            calloutTitle: "DESIGN.md Token Fidelity",
            calloutDetail: "Alabaster #F8F7F4 · Copper #C2593F",
            hotspotX: 110,
            hotspotY: 380,
          },
          {
            id: "2",
            title: "SignalLedger — Analytics Overview",
            description:
              "Multi-page SaaS console edited to add region filter & degraded service status",
            url: "https://app.signalledger.io/overview",
            imagePath: "assets/screens/screen-dashboard-edited.png",
            durationFrames: 95,
            panEndY: -400,
            zoomEnd: 1.03,
            calloutTitle: "Targeted edit_screens Pass",
            calloutDetail: "Live incident feed + 16-region telemetry",
            hotspotX: 280,
            hotspotY: 365,
          },
          {
            id: "3",
            title: "Service Drilldown — billing-webhooks-eu",
            description:
              "Cohesive detail view sharing SITE.md sidebar, tokens & deployment timeline",
            url: "https://app.signalledger.io/projects/billing-webhooks-eu",
            imagePath: "assets/screens/screen-detail.png",
            durationFrames: 90,
            panEndY: -350,
            zoomEnd: 1.03,
            calloutTitle: "Multi-Screen SITE.md System",
            calloutDetail: "Shared layout shell across 5 routes",
            hotspotX: 280,
            hotspotY: 365,
          },
          {
            id: "4",
            title: "Live Vite + React + TypeScript App",
            description:
              "Compiled from Stitch HTML via stitch::react-components (18 TSX files, 0 hex leaks)",
            url: "http://localhost:5173/overview",
            imagePath: "assets/screens/react-app-running.png",
            durationFrames: 95,
            panEndY: -100,
            zoomEnd: 1.03,
            calloutTitle: "Production React Build",
            calloutDetail: "tsc -b && vite build passed in 1.14s",
            hotspotX: 270,
            hotspotY: 360,
          },
        ],
      }}
    />
  );
};
