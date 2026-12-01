import React from 'react';
import { ArrowUpDown, Globe, ListChecks, Timer } from 'lucide-react';
import type { KpiMetric, TimeWindow } from '../data/mockData';

export interface KpiStripProps {
  readonly metrics: readonly KpiMetric[];
  readonly timeWindow: TimeWindow;
}

const iconForMetric = (icon: KpiMetric['icon']) => {
  if (icon === 'requests') return <ArrowUpDown className="w-[18px] h-[18px] text-secondary dark:text-zinc-400" />;
  if (icon === 'latency') return <Timer className="w-[18px] h-[18px] text-secondary dark:text-zinc-400" />;
  if (icon === 'errors') return <ListChecks className="w-[18px] h-[18px] text-secondary dark:text-zinc-400" />;
  return <Globe className="w-[18px] h-[18px] text-secondary dark:text-zinc-400" />;
};

export const KpiStrip: React.FC<KpiStripProps> = ({ metrics, timeWindow }) => {
  return (
    <section
      aria-label="Key telemetry metrics"
      className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-hairline-zinc dark:divide-zinc-800"
    >
      {metrics.map((item) => {
        const badgeStyle =
          item.deltaTone === 'warning'
            ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
            : 'bg-teal-tint text-mineral-teal dark:bg-emerald-950/60 dark:text-emerald-300';

        return (
          <div key={item.id} className="p-5 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                {item.label}
              </span>
              {iconForMetric(item.icon)}
            </div>
            <div className="font-metric-lg text-metric-lg font-semibold tracking-tight text-graphite-surface dark:text-alabaster tabular-nums">
              {item.valueByWindow[timeWindow]}
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded font-label-sm text-label-sm font-medium ${badgeStyle}`}>
                {item.deltaByWindow[timeWindow]}
              </span>
              {item.caption ? (
                <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
                  {item.caption}
                </span>
              ) : null}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default KpiStrip;
