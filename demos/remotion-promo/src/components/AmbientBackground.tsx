import type React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  readonly bgColor: string;
  readonly accentColor: string;
  readonly secondaryColor: string;
};

export const AmbientBackground: React.FC<Props> = ({
  bgColor,
  accentColor,
  secondaryColor,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const orbX = interpolate(frame, [0, durationInFrames], [18, 82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbY = interpolate(frame, [0, durationInFrames], [22, 68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(680px circle at ${orbX}% ${orbY}%, ${accentColor}30, transparent 70%), radial-gradient(560px circle at ${100 - orbX}% ${100 - orbY}%, ${secondaryColor}26, transparent 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};
