import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { EndpointMetric } from '../data/mockData';
import { StatusBadge } from './StatusBadge';

export interface EndpointsTableProps {
  readonly endpoints: readonly EndpointMetric[];
  readonly onInspectEndpoint?: (path: string) => void;
}

export const EndpointsTable: React.FC<EndpointsTableProps> = ({
  endpoints,
  onInspectEndpoint,
}) => {
  return (
    <section className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 flex items-center justify-between border-b border-hairline-zinc dark:border-zinc-800">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
            Latency Breakdown
          </span>
          <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
            Endpoints Performance
          </h2>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-soft-zinc dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-label-sm text-label-sm text-secondary dark:text-zinc-400">
          {endpoints.length} Active Handlers
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-soft-zinc/80 dark:bg-zinc-900/80 border-b border-hairline-zinc dark:border-zinc-800">
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                Endpoint & Method
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                24h Requests
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                P95 Latency
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                Error Rate
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                Status
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline-zinc dark:divide-zinc-800">
            {endpoints.map((ep) => (
              <tr
                key={ep.id}
                className="hover:bg-soft-zinc/50 dark:hover:bg-zinc-900/50 transition-colors"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-2 py-0.5 rounded font-label-sm text-label-sm font-semibold ${
                        ep.method === 'DELETE'
                          ? 'bg-soft-zinc dark:bg-zinc-800 text-graphite-surface dark:text-zinc-200'
                          : 'bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300'
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="font-mono text-body-sm text-graphite-surface dark:text-alabaster">
                      {ep.path}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3.5 font-mono text-body-sm text-graphite-surface dark:text-zinc-200 text-right tabular-nums">
                  {ep.requests24h}
                </td>
                <td className="px-5 py-3.5 font-mono text-body-sm text-graphite-surface dark:text-zinc-200 text-right tabular-nums">
                  {ep.p95Ms}
                </td>
                <td className="px-5 py-3.5 font-mono text-body-sm text-graphite-surface dark:text-zinc-200 text-right tabular-nums">
                  {ep.errorRate}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge variant={ep.status} />
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onInspectEndpoint?.(ep.path)}
                    className="inline-flex items-center gap-1 font-body-sm text-body-sm font-medium text-mineral-teal dark:text-emerald-400 hover:underline"
                  >
                    Inspect
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default EndpointsTable;
