import type React from "react";
import { Fragment } from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ScreenSlide } from "./ScreenSlide";
import type { WalkthroughProps } from "./schema";

export const WalkthroughComposition: React.FC<WalkthroughProps> = ({
  projectBadge,
  accentColor,
  bgColor,
  screens,
}) => {
  return (
    <TransitionSeries>
      {screens.map((screen, index) => {
        const isLast = index === screens.length - 1;
        const transition =
          index === 0
            ? slide({ direction: "from-right" })
            : index === 1
              ? fade()
              : slide({ direction: "from-bottom" });

        return (
          <Fragment key={screen.id}>
            <TransitionSeries.Sequence
              name={screen.title}
              durationInFrames={screen.durationFrames}
            >
              <ScreenSlide
                screen={screen}
                stepIndex={index}
                totalSteps={screens.length}
                projectBadge={projectBadge}
                bgColor={bgColor}
                accentColor={accentColor}
              />
            </TransitionSeries.Sequence>
            {!isLast && (
              <TransitionSeries.Transition
                presentation={transition}
                timing={linearTiming({ durationInFrames: 15 })}
              />
            )}
          </Fragment>
        );
      })}
    </TransitionSeries>
  );
};
