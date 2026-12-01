import type React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  readonly x: number;
  readonly y: number;
  readonly title: string;
  readonly detail: string;
  readonly accentColor: string;
};

export const CalloutOverlay: React.FC<Props> = ({
  x,
  y,
  title,
  detail,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const pulseScale = interpolate((frame % 45) / 45, [0, 1], [1, 2.2]);
  const pulseOpacity = interpolate((frame % 45) / 45, [0, 1], [0.75, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        display: "flex",
        alignItems: "center",
        gap: 12,
        opacity: entrance,
        transform: `scale(${0.85 + 0.15 * entrance})`,
        transformOrigin: "left center",
        pointerEvents: "none",
      }}
    >
      {/* Pulsing Hotspot Dot */}
      <div
        style={{
          position: "relative",
          width: 18,
          height: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 18,
            height: 18,
            borderRadius: 999,
            border: `2px solid ${accentColor}`,
            transform: `scale(${pulseScale})`,
            opacity: pulseOpacity,
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />
      </div>

      {/* Callout Card */}
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `1px solid ${accentColor}99`,
          borderRadius: 12,
          padding: "10px 16px",
          boxShadow: "0 12px 30px rgba(2, 6, 23, 0.55)",
          fontFamily: "'Inter Display', 'Inter', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "#F8FAFC",
            marginBottom: 2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: accentColor,
          }}
        >
          {detail}
        </div>
      </div>
    </div>
  );
};
