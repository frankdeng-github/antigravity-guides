import type React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackground } from "../components/AmbientBackground";

type Props = {
  readonly badgeText: string;
  readonly headlineWords: readonly string[];
  readonly subtitle: string;
  readonly bgColor: string;
  readonly accentColor: string;
  readonly secondaryColor: string;
};

const KineticWord: React.FC<{
  readonly word: string;
  readonly index: number;
  readonly accentColor: string;
}> = ({ word, index, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = 8 + index * 6;
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.9 },
  });

  const translateY = interpolate(progress, [0, 1], [48, 0]);
  const isHighlighted = index === 1 || index === 2;

  return (
    <span
      style={{
        display: "inline-block",
        marginRight: 22,
        opacity: progress,
        transform: `translateY(${translateY}px) scale(${0.92 + 0.08 * progress})`,
        color: isHighlighted ? accentColor : "#F8FAFC",
      }}
    >
      {word}
    </span>
  );
};

export const HeroScene: React.FC<Props> = ({
  badgeText,
  headlineWords,
  subtitle,
  bgColor,
  accentColor,
  secondaryColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  return (
    <AbsoluteFill>
      <AmbientBackground
        bgColor={bgColor}
        accentColor={accentColor}
        secondaryColor={secondaryColor}
      />
      <AbsoluteFill
        style={{
          padding: "88px 96px",
          justifyContent: "center",
          alignItems: "flex-start",
          fontFamily: "'Inter Display', 'Inter', system-ui, sans-serif",
        }}
      >
        <Interactive.Div
          name="Hero Badge"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            border: `1px solid ${accentColor}66`,
            color: accentColor,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            marginBottom: 32,
            opacity: badgeSpring,
            scale: 0.9 + 0.1 * badgeSpring,
          }}
        >
          {badgeText}
        </Interactive.Div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: 1020,
            marginBottom: 28,
          }}
        >
          {headlineWords.map((word, idx) => (
            <KineticWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              accentColor={accentColor}
            />
          ))}
        </div>

        <Interactive.Div
          name="Hero Subtitle"
          style={{
            fontSize: 32,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#CBD5E1",
            maxWidth: 840,
            opacity: interpolate(frame, [28, 48], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [28, 48], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {subtitle}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
