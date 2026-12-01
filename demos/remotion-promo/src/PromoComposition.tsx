import type React from "react";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import type { PromoProps } from "./schema";
import { HeroScene } from "./scenes/HeroScene";
import { MetricsScene } from "./scenes/MetricsScene";
import { ClosingScene } from "./scenes/ClosingScene";

export const PromoComposition: React.FC<PromoProps> = ({
  badgeText,
  headlineWords,
  subtitle,
  metricsTitle,
  metrics,
  ctaTitle,
  ctaCommand,
  ctaFooter,
  bgColor,
  accentColor,
  secondaryColor,
}) => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hero" durationInFrames={95}>
        <HeroScene
          badgeText={badgeText}
          headlineWords={headlineWords}
          subtitle={subtitle}
          bgColor={bgColor}
          accentColor={accentColor}
          secondaryColor={secondaryColor}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })}
      />

      <TransitionSeries.Sequence name="Metrics" durationInFrames={105}>
        <MetricsScene
          metricsTitle={metricsTitle}
          metrics={metrics}
          bgColor={bgColor}
          accentColor={accentColor}
          secondaryColor={secondaryColor}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence name="Closing" durationInFrames={103}>
        <ClosingScene
          ctaTitle={ctaTitle}
          ctaCommand={ctaCommand}
          ctaFooter={ctaFooter}
          bgColor={bgColor}
          accentColor={accentColor}
          secondaryColor={secondaryColor}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
