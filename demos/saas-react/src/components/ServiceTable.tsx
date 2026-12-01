import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectService } from '../data/mockData';
import { StatusBadge } from './StatusBadge';

export interface ServiceTableProps {
  readonly services: readonly ProjectService[];
}

type TableFilter = 'ALL' | 'Degraded' | 'Healthy';

export const ServiceTable: React.FC<ServiceTableProps> = ({ services }) => {
  const [filter, setFilter] = useState<TableFilter>('ALL');

  const topFive = services.slice(0, 5);
  const filtered = topFive.filter((s) => (filter === 'ALL' ? true : s.status === filter));
  const degradedCount = topFive.filter((s) => s.status === 'Degraded').length;
  const healthyCount = topFive.filter((s) => s.status === 'Healthy').length;

  return (
    <section className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-hairline-zinc dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster tracking-tight">
            Recent Service Activity
          </h2>
          <span className="px-2 py-0.5 rounded-md bg-soft-zinc dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-label-sm text-label-sm text-secondary dark:text-zinc-400">
            {services.length} services registered
          </span>
        </div>

        <div className="inline-flex items-center p-0.5 rounded-xl bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800">
          {(
            [
              { id: 'ALL', label: 'All Services' },
              { id: 'Degraded', label: `Degraded (${degradedCount})` },
              { id: 'Healthy', label: `Healthy (${healthyCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1 rounded-lg font-body-sm text-body-sm transition-colors ${
                filter === tab.id
                  ? 'bg-pure-paper dark:bg-zinc-800 text-graphite-surface dark:text-alabaster font-medium shadow-sm'
                  : 'text-secondary dark:text-zinc-400 hover:text-graphite-surface dark:hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-soft-zinc/80 dark:bg-zinc-900/80 border-b border-hairline-zinc dark:border-zinc-800">
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                Service
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                Region
              </th>
              <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                Throughput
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
            {filtered.map((svc) => (
              <tr
                key={svc.id}
                className="hover:bg-soft-zinc/50 dark:hover:bg-zinc-900/50 transition-colors"
              >
                <td className="px-5 py-3.5 font-mono text-body-sm font-medium text-graphite-surface dark:text-alabaster">
                  {svc.slug}
                </td>
                <td className="px-5 py-3.5 font-mono text-body-sm text-secondary dark:text-zinc-400">
                  {svc.region}
                </td>
                <td className="px-5 py-3.5 font-mono text-body-sm text-graphite-surface dark:text-zinc-200 text-right tabular-nums">
                  {svc.throughputPerSec.toLocaleString()} req/s
                </td>
                <td
                  className={`px-5 py-3.5 font-mono text-body-sm text-right tabular-nums ${
                    svc.p95LatencyMs > 60
                      ? 'text-tertiary dark:text-amber-300 font-medium'
                      : 'text-mineral-teal dark:text-emerald-300'
                  }`}
                >
                  {svc.p95LatencyMs.toFixed(1)} ms
                </td>
                <td className="px-5 py-3.5 font-mono text-body-sm text-graphite-surface dark:text-zinc-200 text-right tabular-nums">
                  {svc.errorRatePct.toFixed(2)}%
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge
                    variant={svc.status === 'Healthy' ? 'Operational' : svc.status}
                  />
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Link
                    to={`/projects/${svc.id}`}
                    className="inline-flex items-center gap-1 font-body-sm text-body-sm font-medium text-mineral-teal dark:text-emerald-400 hover:underline"
                  >
                    Inspect
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 border-t border-hairline-zinc dark:border-zinc-800 flex items-center justify-between">
        <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
          Showing 1 to {filtered.length} of {services.length} services
        </span>
        <Link
          to="/projects"
          className="px-3 py-1.5 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200 hover:bg-soft-zinc dark:hover:bg-zinc-800 transition-colors"
        >
          Open Full Directory
        </Link>
      </div>
    </section>
  );
};

export default ServiceTable;
