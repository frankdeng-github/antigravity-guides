import React from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import type { EnvironmentType, HealthStatus } from '../data/mockData';
import type { SortMode } from '../hooks/useProjectFilter';

export interface FilterToolbarProps {
  readonly query: string;
  readonly onQueryChange: (value: string) => void;
  readonly environment: 'ALL' | EnvironmentType;
  readonly onEnvironmentChange: (value: 'ALL' | EnvironmentType) => void;
  readonly status: 'ALL' | HealthStatus;
  readonly onStatusChange: (value: 'ALL' | HealthStatus) => void;
  readonly sortMode: SortMode;
  readonly onSortChange: (value: SortMode) => void;
}

const STATUS_PILLS: readonly ('ALL' | HealthStatus)[] = ['ALL', 'Healthy', 'Degraded', 'Paused'];

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  query,
  onQueryChange,
  environment,
  onEnvironmentChange,
  status,
  onStatusChange,
  sortMode,
  onSortChange,
}) => {
  return (
    <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div className="relative flex-1 max-w-md">
        <Search className="w-4 h-4 text-outline dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Filter by project slug or owner..."
          className="w-full bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 font-body-sm text-body-sm text-graphite-surface dark:text-alabaster placeholder:text-secondary dark:placeholder:text-zinc-500 focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Filter by environment"
          value={environment}
          onChange={(e) => onEnvironmentChange(e.target.value as 'ALL' | EnvironmentType)}
          className="px-3 py-1.5 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200 focus:outline-none focus:border-mineral-teal"
        >
          <option value="ALL">All Environments</option>
          <option value="Production">Production</option>
          <option value="Staging">Staging</option>
        </select>

        <div className="flex items-center p-0.5 rounded-lg bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800">
          {STATUS_PILLS.map((pill) => {
            const active = status === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => onStatusChange(pill)}
                className={`px-2.5 py-1 rounded-md font-body-sm text-body-sm transition-colors ${
                  active
                    ? 'bg-pure-paper dark:bg-zinc-800 text-graphite-surface dark:text-alabaster font-medium shadow-sm'
                    : 'text-secondary dark:text-zinc-400 hover:text-graphite-surface dark:hover:text-zinc-200'
                }`}
              >
                {pill === 'ALL' ? 'All' : pill}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800">
          <ArrowUpDown className="w-3.5 h-3.5 text-secondary" />
          <select
            aria-label="Sort projects"
            value={sortMode}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            className="bg-transparent font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200 focus:outline-none"
          >
            <option value="volume-desc">Volume (Desc)</option>
            <option value="latency-asc">Latency (Asc)</option>
            <option value="errors-desc">Error Rate (Desc)</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterToolbar;
