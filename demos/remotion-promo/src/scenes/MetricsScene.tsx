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
import type { MetricItem } from "../schema";

type Props = {
  readonly metricsTitle: string;
  readonly metrics: readonly MetricItem[];
  readonly bgColor: string;
  readonly accentColor: string;
  readonly secondaryColor: string;
};

const MetricCard: React.FC<{
  readonly item: MetricItem;
  readonly index: number;
  readonly accentColor: string;
  readonly secondaryColor: string;
}> = ({ item, index, accentColor, secondaryColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = 10 + index * 10;
  const entrance = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const countProgress = interpolate(
    frame,
    [delay + 4, delay + 42],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const displayValue = Math.round(item.value * countProgress);
  const barWidthPct = Math.round(item.progress * 100 * countProgress);
  const barColor = index === 1 ? secondaryColor : accentColor;

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.85)",
        border: "1px solid rgba(148, 163, 184, 0.22)",
        borderRadius: 24,
        padding: "36px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: entrance,
        transform: `translateY(${interpolate(entrance, [0, 1], [42, 0])}px) scale(${0.94 + 0.06 * entrance})`,
        boxShadow: "0 20px 50px rgba(2, 6, 23, 0.45)",
      }}
    >
      <div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: "#94A3B8",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginBottom: 16,
          }}
        >
          {item.label}
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.05,
            color: "#F8FAFC",
            letterSpacing: "-0.03em",
            marginBottom: 14,
          }}
        >
          {displayValue}
          <span style={{ color: barColor }}>{item.suffix}</span>
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "#CBD5E1",
          }}
        >
          {item.detail}
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <div
          style={{
            height: 10,
            width: "100%",
            borderRadius: 999,
            backgroundColor: "rgba(148, 163, 184, 0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${barWidthPct}%`,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${accentColor}, ${secondaryColor})`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const MetricsScene: React.FC<Props> = ({
  metricsTitle,
  metrics,
  bgColor,
  accentColor,
  secondaryColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AmbientBackground
        bgColor={bgColor}
        accentColor={accentColor}
        secondaryColor={secondaryColor}
      />
      <AbsoluteFill
        style={{
          padding: "84px 90px",
          justifyContent: "center",
          fontFamily: "'Inter Display', 'Inter', system-ui, sans-serif",
        }}
      >
        <Interactive.Div
          name="Metrics Header"
          style={{
            fontSize: 52,
            fontWeight: 800,
            color: "#F8FAFC",
            letterSpacing: "-0.02em",
            marginBottom: 42,
            opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(
              frame,
              [0, 0.6 * fps],
              ["0px 24px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
          }}
        >
          {metricsTitle}
        </Interactive.Div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 28,
            height: 360,
          }}
        >
          {metrics.map((item, idx) => (
            <MetricCard
              key={item.label}
              item={item}
              index={idx}
              accentColor={accentColor}
              secondaryColor={secondaryColor}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
