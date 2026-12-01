import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import type { ThroughputPoint } from '../data/mockData';

export interface ThroughputChartProps {
  readonly title: string;
  readonly subtitle: string;
  readonly points: readonly ThroughputPoint[];
}

export const ThroughputChart: React.FC<ThroughputChartProps> = ({
  title,
  subtitle,
  points,
}) => {
  const [showThroughput, setShowThroughput] = useState(true);
  const [showLatency, setShowLatency] = useState(true);
  const [showSpikes, setShowSpikes] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number>(4);

  const width = 760;
  const height = 270;
  const padLeft = 74;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 32;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxReq = 210000;
  const minReq = 40000;
  const maxLat = 60;
  const minLat = 15;

  const xFor = (idx: number) =>
    padLeft + (idx / Math.max(1, points.length - 1)) * innerW;

  const yReq = (val: number) =>
    padTop + innerH - ((val - minReq) / (maxReq - minReq)) * innerH;

  const yLat = (val: number) =>
    padTop + innerH - ((val - minLat) / (maxLat - minLat)) * innerH;

  const reqCoords = points.map((p, i) => ({ x: xFor(i), y: yReq(p.reqPerSec) }));
  const latCoords = points.map((p, i) => ({ x: xFor(i), y: yLat(p.p95Ms) }));

  const reqPath = reqCoords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${reqPath} L ${reqCoords[reqCoords.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${reqCoords[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const latPath = latCoords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const safeIdx = Math.min(selectedIdx, points.length - 1);
  const activePoint = points[safeIdx];
  const activeX = xFor(safeIdx);
  const activeY = yReq(activePoint.reqPerSec);

  return (
    <section className="lg:col-span-2 bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col justify-between gap-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster tracking-tight">
            {title}
          </h2>
          <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowThroughput((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-label-sm text-label-sm transition-colors ${
              showThroughput
                ? 'bg-teal-tint dark:bg-emerald-950/60 border-mineral-teal/30 text-mineral-teal dark:text-emerald-300'
                : 'bg-pure-paper dark:bg-zinc-900 border-hairline-zinc dark:border-zinc-700 text-secondary dark:text-zinc-400'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-mineral-teal" />
            Throughput (req/s)
          </button>

          <button
            type="button"
            onClick={() => setShowLatency((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-label-sm text-label-sm transition-colors ${
              showLatency
                ? 'bg-soft-zinc dark:bg-zinc-800 border-hairline-zinc dark:border-zinc-700 text-graphite-surface dark:text-zinc-200'
                : 'bg-pure-paper dark:bg-zinc-900 border-hairline-zinc dark:border-zinc-700 text-secondary dark:text-zinc-400'
            }`}
          >
            <span className="w-2.5 h-0.5 bg-secondary dark:bg-zinc-400" />
            P95 Latency (ms)
          </button>

          <button
            type="button"
            onClick={() => setShowSpikes((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-label-sm text-label-sm transition-colors ${
              showSpikes
                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                : 'bg-pure-paper dark:bg-zinc-900 border-hairline-zinc dark:border-zinc-700 text-secondary dark:text-zinc-400'
            }`}
          >
            <AlertTriangle className="w-3 h-3" />
            Error Spikes
          </button>
        </div>
      </div>

      {/* Inspection banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-obsidian-charcoal dark:bg-zinc-900 text-pure-paper font-label-sm text-label-sm">
        <span className="text-zinc-300">
          {activePoint.time} UTC · {activePoint.spike ? 'Peak Load' : 'Sample Point'}
        </span>
        <div className="flex flex-wrap items-center gap-4 tabular-nums">
          <span>
            Throughput: <strong className="text-emerald-300">{activePoint.reqPerSec.toLocaleString()} req/s</strong>
          </span>
          <span>
            P95: <strong className="text-amber-300">{activePoint.p95Ms.toFixed(1)} ms</strong>
          </span>
          <span>
            5xx: <strong className="text-teal-200">{activePoint.errorPct.toFixed(2)}%</strong>
          </span>
        </div>
      </div>

      {/* Responsive SVG chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[540px]"
          role="img"
          aria-label="Request Throughput and P95 Latency telemetry chart"
        >
          <defs>
            <linearGradient id="slAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal gridlines */}
          {[
            { label: '200k req/s', val: 200000 },
            { label: '150k', val: 150000 },
            { label: '100k', val: 100000 },
            { label: '50k', val: 50000 },
          ].map((tick) => {
            const y = yReq(tick.val);
            return (
              <g key={tick.label}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  className="stroke-hairline-zinc dark:stroke-zinc-800"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-secondary dark:fill-zinc-500 font-mono text-[10px]"
                >
                  {tick.label}
                </text>
              </g>
            );
          })}

          {showThroughput ? (
            <g className="text-mineral-teal dark:text-emerald-400">
              <path d={areaPath} fill="url(#slAreaGrad)" />
              <path
                d={reqPath}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {showLatency ? (
            <path
              d={latPath}
              fill="none"
              className="stroke-secondary dark:stroke-zinc-400"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />
          ) : null}

          {showSpikes
            ? points.map((p, i) =>
                p.errorPct >= 0.08 ? (
                  <rect
                    key={p.time}
                    x={xFor(i) - 4}
                    y={padTop + innerH - Math.round(p.errorPct * 240)}
                    width="8"
                    height={Math.round(p.errorPct * 240)}
                    rx="2"
                    className="fill-amber-600/80 dark:fill-amber-400/80"
                  />
                ) : null
              )
            : null}

          {/* Active vertical guide */}
          <line
            x1={activeX}
            y1={padTop}
            x2={activeX}
            y2={padTop + innerH}
            className="stroke-mineral-teal/40 dark:stroke-emerald-400/40"
            strokeDasharray="3 3"
          />
          <circle
            cx={activeX}
            cy={activeY}
            r="5"
            className="fill-pure-paper dark:fill-graphite-surface stroke-mineral-teal dark:stroke-emerald-400"
            strokeWidth="2.5"
          />

          {/* Interactive hit points & X-axis labels */}
          {points.map((p, i) => {
            const cx = xFor(i);
            const cy = yReq(p.reqPerSec);
            return (
              <g key={p.time} className="cursor-pointer" onClick={() => setSelectedIdx(i)}>
                <circle cx={cx} cy={cy} r="14" fill="transparent" />
                <text
                  x={cx}
                  y={height - 8}
                  textAnchor="middle"
                  className={`font-mono text-[10px] ${
                    i === safeIdx
                      ? 'fill-mineral-teal dark:fill-emerald-400 font-semibold'
                      : 'fill-secondary dark:fill-zinc-500'
                  }`}
                >
                  {p.time}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};

export default ThroughputChart;
