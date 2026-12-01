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
import { BrowserFrame } from "./components/BrowserFrame";
import { CalloutOverlay } from "./components/CalloutOverlay";
import type { ScreenItem } from "./schema";

type Props = {
  readonly screen: ScreenItem;
  readonly stepIndex: number;
  readonly totalSteps: number;
  readonly projectBadge: string;
  readonly bgColor: string;
  readonly accentColor: string;
};

export const ScreenSlide: React.FC<Props> = ({
  screen,
  stepIndex,
  totalSteps,
  projectBadge,
  bgColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const frameSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const captionOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const captionTranslate = interpolate(frame, [6, 22], ["0px 18px", "0px 0px"], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        padding: "32px 80px 36px",
        fontFamily: "'Inter Display', 'Inter', system-ui, sans-serif",
        justifyContent: "space-between",
      }}
    >
      {/* Subtle Studio Grid + Ambient Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(640px circle at 20% 20%, ${accentColor}22, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Top Header & Step Indicator */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 36,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: accentColor,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: accentColor,
            }}
          />
          {projectBadge}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const active = idx === stepIndex;
            const passed = idx < stepIndex;
            return (
              <div
                key={idx}
                style={{
                  width: active ? 36 : 16,
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: active
                    ? accentColor
                    : passed
                      ? `${accentColor}88`
                      : "rgba(148, 163, 184, 0.25)",
                }}
              />
            );
          })}
          <span
            style={{
              marginLeft: 8,
              fontSize: 15,
              fontWeight: 600,
              color: "#CBD5E1",
            }}
          >
            0{stepIndex + 1} / 0{totalSteps}
          </span>
        </div>
      </div>

      {/* Browser Mockup Frame */}
      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "center",
          transform: `scale(${0.96 + 0.04 * frameSpring})`,
          opacity: frameSpring,
        }}
      >
        <BrowserFrame
          imagePath={screen.imagePath}
          url={screen.url}
          panEndY={screen.panEndY}
          zoomEnd={screen.zoomEnd}
        >
          <CalloutOverlay
            x={screen.hotspotX}
            y={screen.hotspotY}
            title={screen.calloutTitle}
            detail={screen.calloutDetail}
            accentColor={accentColor}
          />
        </BrowserFrame>
      </div>

      {/* Bottom Title & Description Bar */}
      <Interactive.Div
        name="Slide Caption"
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 22px",
          borderRadius: 14,
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "1px solid rgba(148, 163, 184, 0.2)",
          opacity: captionOpacity,
          translate: captionTranslate,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#F8FAFC",
              lineHeight: 1.2,
              marginBottom: 4,
            }}
          >
            {screen.title}
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 500,
              color: "#CBD5E1",
            }}
          >
            {screen.description}
          </div>
        </div>
        <div
          style={{
            padding: "8px 14px",
            borderRadius: 999,
            backgroundColor: `${accentColor}1E`,
            border: `1px solid ${accentColor}66`,
            fontSize: 14,
            fontWeight: 600,
            color: accentColor,
            whiteSpace: "nowrap",
          }}
        >
          Step {stepIndex + 1}
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
