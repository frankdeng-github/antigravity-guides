import type React from "react";
import { Composition } from "remotion";
import { PromoComposition } from "./PromoComposition";
import { PromoSchema } from "./schema";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PromoVideo"
      component={PromoComposition}
      durationInFrames={270}
      fps={30}
      width={1280}
      height={720}
      schema={PromoSchema}
      defaultProps={{
        badgeText: "PROGRAMMATIC VIDEO ENGINE",
        headlineWords: ["Ship", "Studio-Grade", "Product Demos", "in React"],
        subtitle:
          "Deterministic frames, spring physics, and Zod-typed Studio controls — compiled straight to MP4.",
        metricsTitle: "Built for Speed & Determinism",
        metrics: [
          {
            label: "Iteration Speed",
            value: 60,
            suffix: "x",
            detail: "Hot-reload React scenes live in Remotion Studio",
            progress: 0.92,
          },
          {
            label: "Frame Determinism",
            value: 100,
            suffix: "%",
            detail: "Zero CSS-transition drift across parallel workers",
            progress: 1.0,
          },
          {
            label: "Render Frame Rate",
            value: 30,
            suffix: " fps",
            detail: "Crisp H.264 MP4, PNG stills, and GIF previews",
            progress: 0.85,
          },
        ],
        ctaTitle: "Design Once. Render Everywhere.",
        ctaCommand: "npx create-video@latest --yes --blank",
        ctaFooter: "TypeScript · Zod Props · @remotion/transitions · FFmpeg",
        bgColor: "#090D16",
        accentColor: "#38BDF8",
        secondaryColor: "#A855F7",
      }}
    />
  );
};
