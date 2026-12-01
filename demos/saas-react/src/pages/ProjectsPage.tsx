import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Plus } from 'lucide-react';
import { PROJECTS } from '../data/mockData';
import { useProjectFilter } from '../hooks/useProjectFilter';
import { FilterToolbar } from '../components/FilterToolbar';
import { PaginationBar } from '../components/PaginationBar';
import { StatusBadge } from '../components/StatusBadge';

export interface ProjectsPageProps {
  readonly searchQuery: string;
  readonly selectedRegion: string;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  searchQuery,
  selectedRegion,
}) => {
  const {
    localQuery,
    setLocalQuery,
    environment,
    setEnvironment,
    status,
    setStatus,
    sortMode,
    setSortMode,
    page,
    setPage,
    totalPages,
    totalCount,
    pagedProjects,
  } = useProjectFilter(PROJECTS, searchQuery, selectedRegion, 6);

  const healthyCount = PROJECTS.filter((p) => p.status === 'Healthy').length;
  const degradedCount = PROJECTS.filter((p) => p.status === 'Degraded').length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-headline-lg text-headline-lg text-graphite-surface dark:text-alabaster tracking-tight">
              Projects Directory
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-soft-zinc dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-label-sm text-label-sm text-secondary dark:text-zinc-300">
              {PROJECTS.length} Services
            </span>
          </div>
          <p className="font-body-md text-body-md text-secondary dark:text-zinc-400 mt-0.5">
            Service inventory, deployment health telemetry, and runtime observability.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-700 shadow-sm hover:bg-soft-zinc dark:hover:bg-zinc-800 text-graphite-surface dark:text-zinc-200 font-headline-sm text-body-sm transition-colors"
          >
            <Download className="w-4 h-4 text-secondary dark:text-zinc-400" />
            Export CSV
          </button>
          <Link
            to="/settings"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-mineral-teal hover:bg-primary text-pure-paper font-headline-sm text-body-sm transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        </div>
      </div>

      {/* 3-slot summary strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
            Total Ingestion
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-metric-lg text-metric-lg text-graphite-surface dark:text-alabaster tabular-nums">
              5.63M <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">req / 24h</span>
            </span>
            <span className="font-label-sm text-label-sm text-mineral-teal dark:text-emerald-300">+12.4%</span>
          </div>
          <div className="w-full h-1 bg-soft-zinc dark:bg-zinc-800 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-mineral-teal" />
          </div>
        </div>

        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
            Fleet P95 Latency
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-metric-lg text-metric-lg text-graphite-surface dark:text-alabaster tabular-nums">
              42.8 <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">ms</span>
            </span>
            <span className="font-label-sm text-label-sm text-mineral-teal dark:text-emerald-300">-3.2ms</span>
          </div>
          <div className="w-full h-1 bg-soft-zinc dark:bg-zinc-800 rounded-full overflow-hidden">
            <div className="w-1/2 h-full bg-mineral-teal" />
          </div>
        </div>

        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
            Service Health
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-metric-lg text-metric-lg text-graphite-surface dark:text-alabaster">
              {healthyCount} Healthy{' '}
              <span className="font-body-sm text-body-sm text-tertiary dark:text-amber-300">
                {degradedCount} Degraded
              </span>
            </span>
            <span className="font-label-sm text-label-sm text-secondary dark:text-zinc-400">Live</span>
          </div>
          <div className="w-full h-1 bg-soft-zinc dark:bg-zinc-800 rounded-full overflow-hidden">
            <div className="w-4/5 h-full bg-mineral-teal" />
          </div>
        </div>
      </div>

      <FilterToolbar
        query={localQuery}
        onQueryChange={setLocalQuery}
        environment={environment}
        onEnvironmentChange={setEnvironment}
        status={status}
        onStatusChange={setStatus}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />

      <section className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-soft-zinc/80 dark:bg-zinc-900/80 border-b border-hairline-zinc dark:border-zinc-800">
                <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                  Project & Runtime
                </th>
                <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                  Owner
                </th>
                <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                  Environment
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
                <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                  Last Deployed
                </th>
                <th className="px-5 py-3 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline-zinc dark:divide-zinc-800">
              {pagedProjects.map((proj) => (
                <tr
                  key={proj.id}
                  className="hover:bg-soft-zinc/50 dark:hover:bg-zinc-900/50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <Link
                      to={`/projects/${proj.id}`}
                      className="font-mono text-body-md font-semibold text-graphite-surface dark:text-alabaster hover:text-mineral-teal dark:hover:text-emerald-300"
                    >
                      {proj.slug}
                    </Link>
                    <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
                      {proj.runtime} · {proj.region}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-soft-zinc dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-label-sm text-label-sm text-graphite-surface dark:text-zinc-200 flex items-center justify-center">
                        {proj.ownerInitials}
                      </span>
                      <span className="font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200">
                        {proj.ownerName}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge variant={proj.environment} />
                  </td>
                  <td className="px-5 py-4 font-mono text-body-sm text-graphite-surface dark:text-zinc-200 text-right tabular-nums">
                    {proj.requests24h.toLocaleString()}
                  </td>
                  <td
                    className={`px-5 py-4 font-mono text-body-sm text-right tabular-nums ${
                      proj.p95LatencyMs > 70
                        ? 'text-tertiary dark:text-amber-300 font-semibold'
                        : 'text-graphite-surface dark:text-zinc-200'
                    }`}
                  >
                    {proj.p95LatencyMs.toFixed(1)} ms
                  </td>
                  <td
                    className={`px-5 py-4 font-mono text-body-sm text-right tabular-nums ${
                      proj.errorRatePct >= 0.4
                        ? 'text-tertiary dark:text-amber-300 font-semibold'
                        : 'text-graphite-surface dark:text-zinc-200'
                    }`}
                  >
                    {proj.errorRatePct.toFixed(2)}%
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge variant={proj.status} />
                  </td>
                  <td className="px-5 py-4 font-body-sm text-body-sm text-secondary dark:text-zinc-400">
                    {proj.lastDeployed}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/projects/${proj.id}`}
                      className="inline-flex items-center gap-1 font-body-sm text-body-sm font-medium text-mineral-teal dark:text-emerald-400 hover:underline"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <PaginationBar
          currentPage={page}
          totalPages={totalPages}
          totalItems={totalCount}
          pageSize={6}
          onPageChange={setPage}
        />
      </section>
    </div>
  );
};

export default ProjectsPage;
