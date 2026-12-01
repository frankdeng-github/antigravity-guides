import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { IncidentItem } from '../data/mockData';
import { useIncidentFilter, type IncidentFilterTab } from '../hooks/useIncidentFilter';
import { StatusBadge } from './StatusBadge';

export interface IncidentFeedProps {
  readonly incidents: readonly IncidentItem[];
}

const FILTER_TABS: readonly IncidentFilterTab[] = ['All', 'Investigating', 'Resolved'];

export const IncidentFeed: React.FC<IncidentFeedProps> = ({ incidents }) => {
  const { filter, setFilter, filteredIncidents } = useIncidentFilter(incidents);

  return (
    <section className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster tracking-tight">
            Active Incident Feed
          </h2>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-tint dark:bg-emerald-950/60 border border-mineral-teal/25 dark:border-emerald-800/60 font-label-sm text-label-sm text-mineral-teal dark:text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-mineral-teal dark:bg-emerald-400 animate-pulse" />
            Live stream
          </span>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Filter incidents">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className={`px-2.5 py-1 rounded-lg font-label-sm text-label-sm border transition-colors ${
                  active
                    ? 'bg-mineral-teal text-pure-paper border-mineral-teal'
                    : 'bg-pure-paper dark:bg-zinc-900 text-secondary dark:text-zinc-400 border-hairline-zinc dark:border-zinc-700 hover:bg-soft-zinc dark:hover:bg-zinc-800'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-hairline-zinc dark:divide-zinc-800 flex-1">
        {filteredIncidents.map((item) => (
          <div key={item.id} className="py-3 first:pt-1 last:pb-1 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge variant={item.severity} />
              <span className="font-label-sm text-label-sm text-secondary dark:text-zinc-500 tabular-nums">
                {item.timestamp}
              </span>
            </div>
            <Link
              to={`/projects/${item.service}`}
              className="font-mono text-body-sm font-semibold text-graphite-surface dark:text-alabaster hover:text-mineral-teal dark:hover:text-emerald-300 transition-colors"
            >
              {item.service}
            </Link>
            <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400 leading-snug">
              {item.summary}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-hairline-zinc dark:border-zinc-800 flex items-center justify-between">
        <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
          Showing {filteredIncidents.length} of {incidents.length} alerts
        </span>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 font-body-sm text-body-sm font-medium text-mineral-teal dark:text-emerald-400 hover:underline"
        >
          View All Incidents
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};

export default IncidentFeed;
