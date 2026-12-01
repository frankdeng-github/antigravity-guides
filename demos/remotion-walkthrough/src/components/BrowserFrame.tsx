import type React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  readonly imagePath: string;
  readonly url: string;
  readonly panEndY: number;
  readonly zoomEnd: number;
  readonly children?: React.ReactNode;
};

export const BrowserFrame: React.FC<Props> = ({
  imagePath,
  url,
  panEndY,
  zoomEnd,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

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

  return (
    <div
      style={{
        width: 1120,
        height: 496,
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(148, 163, 184, 0.28)",
        boxShadow: "0 24px 60px rgba(2, 6, 23, 0.65)",
        backgroundColor: "#0F172A",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Browser Top Chrome */}
      <div
        style={{
          height: 36,
          backgroundColor: "#1E293B",
          borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: "#F87171",
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: "#FBBF24",
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: "#34D399",
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            maxWidth: 620,
            margin: "0 auto",
            height: 22,
            borderRadius: 6,
            backgroundColor: "#0F172A",
            border: "1px solid rgba(148, 163, 184, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Adwaita Mono', 'DejaVu Sans Mono', monospace",
            fontSize: 12,
            color: "#CBD5E1",
          }}
        >
          {url}
        </div>
      </div>

      {/* Viewport */}
      <div
        style={{
          position: "relative",
          flex: 1,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
        }}
      >
        <div
          style={{
            width: "100%",
            transformOrigin: "center top",
            transform: `translateY(${panY}px) scale(${zoom})`,
          }}
        >
          <Img
            src={staticFile(imagePath)}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />
        </div>
        {children}
      </div>
    </div>
  );
};
