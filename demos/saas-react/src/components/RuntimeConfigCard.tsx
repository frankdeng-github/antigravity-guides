import React from 'react';
import type { RuntimeConfigEntry } from '../data/mockData';

export interface RuntimeConfigCardProps {
  readonly entries: readonly RuntimeConfigEntry[];
}

export const RuntimeConfigCard: React.FC<RuntimeConfigCardProps> = ({ entries }) => {
  return (
    <section className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col gap-3">
      <div>
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
          Parameters
        </span>
        <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
          Runtime Configuration
        </h2>
      </div>

      <dl className="divide-y divide-hairline-zinc dark:divide-zinc-800">
        {entries.map((entry) => (
          <div key={entry.label} className="py-2.5 flex items-center justify-between gap-3">
            <dt className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
              {entry.label}
            </dt>
            <dd
              className={`font-mono text-body-sm font-medium text-right ${
                entry.highlight
                  ? 'text-mineral-teal dark:text-emerald-300'
                  : 'text-graphite-surface dark:text-alabaster'
              }`}
            >
              {entry.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default RuntimeConfigCard;
