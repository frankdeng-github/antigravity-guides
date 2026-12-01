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
  readonly ctaTitle: string;
  readonly ctaCommand: string;
  readonly ctaFooter: string;
  readonly bgColor: string;
  readonly accentColor: string;
  readonly secondaryColor: string;
};

export const ClosingScene: React.FC<Props> = ({
  ctaTitle,
  ctaCommand,
  ctaFooter,
  bgColor,
  accentColor,
  secondaryColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const pillSpring = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 150 },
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
          alignItems: "center",
          textAlign: "center",
          fontFamily: "'Inter Display', 'Inter', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 24,
            background: `linear-gradient(135deg, ${accentColor}, ${secondaryColor})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
            transform: `scale(${iconSpring})`,
            boxShadow: `0 18px 45px ${accentColor}44`,
          }}
        >
          <Interactive.Svg width={48} height={48} viewBox="0 0 48 48">
            <Interactive.Path
              name="Play Mark"
              d="M16 12 L36 24 L16 36 Z"
              fill="#090D16"
            />
          </Interactive.Svg>
        </div>

        <Interactive.Div
          name="Closing Headline"
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: "#F8FAFC",
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            maxWidth: 960,
            marginBottom: 32,
            opacity: interpolate(frame, [6, 0.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(
              frame,
              [6, 0.9 * fps],
              ["0px 28px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
          }}
        >
          {ctaTitle}
        </Interactive.Div>

        <div
          style={{
            padding: "18px 34px",
            borderRadius: 16,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `1px solid ${accentColor}88`,
            fontFamily: "'Adwaita Mono', 'DejaVu Sans Mono', monospace",
            fontSize: 28,
            fontWeight: 600,
            color: "#F8FAFC",
            marginBottom: 28,
            opacity: pillSpring,
            transform: `scale(${0.92 + 0.08 * pillSpring})`,
          }}
        >
          <span style={{ color: accentColor, marginRight: 12 }}>$</span>
          {ctaCommand}
        </div>

        <Interactive.Div
          name="Closing Footer"
          style={{
            fontSize: 24,
            fontWeight: 500,
            color: "#94A3B8",
            opacity: interpolate(frame, [28, 46], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {ctaFooter}
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
