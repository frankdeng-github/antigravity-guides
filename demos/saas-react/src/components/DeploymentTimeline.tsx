import React from 'react';
import type { DeploymentEvent } from '../data/mockData';

export interface DeploymentTimelineProps {
  readonly events: readonly DeploymentEvent[];
}

export const DeploymentTimeline: React.FC<DeploymentTimelineProps> = ({ events }) => {
  return (
    <section className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
            Release Log
          </span>
          <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
            Deployment Timeline
          </h2>
        </div>
        <span className="font-body-sm text-body-sm text-mineral-teal dark:text-emerald-400 font-medium">
          History
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {events.map((ev) => (
          <div key={ev.id} className="relative pl-5 border-l border-hairline-zinc dark:border-zinc-700">
            <span
              className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${
                ev.active
                  ? 'bg-mineral-teal ring-4 ring-teal-tint dark:ring-emerald-950/80'
                  : 'bg-zinc-300 dark:bg-zinc-600'
              }`}
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-body-sm">
                <strong className="text-graphite-surface dark:text-alabaster">{ev.version}</strong>
                <span className="text-secondary dark:text-zinc-400">{ev.commit}</span>
              </div>
              {ev.active ? (
                <span className="px-2 py-0.5 rounded bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 font-label-sm text-label-sm">
                  Active
                </span>
              ) : null}
            </div>
            <p className="font-body-sm text-body-sm text-graphite-surface dark:text-zinc-300 mt-1">
              {ev.summary}
            </p>
            <div className="flex items-center justify-between mt-1 font-body-sm text-label-sm text-secondary dark:text-zinc-500">
              <span>{ev.author}</span>
              <span>{ev.timeAgo}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DeploymentTimeline;
