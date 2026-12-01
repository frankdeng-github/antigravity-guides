import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BellOff, Check, Copy, Cpu, GitCommit, Rocket, SlidersHorizontal, Terminal } from 'lucide-react';
import {
  DEPLOYMENT_HISTORY,
  DETAIL_ENDPOINTS,
  PROJECTS,
  RUNTIME_CONFIG,
  THROUGHPUT_SERIES,
  type TimeWindow,
} from '../data/mockData';
import { DeploymentTimeline } from '../components/DeploymentTimeline';
import { EndpointsTable } from '../components/EndpointsTable';
import { RuntimeConfigCard } from '../components/RuntimeConfigCard';
import { StatusBadge } from '../components/StatusBadge';
import { ThroughputChart } from '../components/ThroughputChart';

export interface ProjectDetailPageProps {
  readonly timeWindow: TimeWindow;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ timeWindow }) => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find((p) => p.id === id) ?? PROJECTS[0];

  const [alertsPaused, setAlertsPaused] = useState(false);
  const [copiedEndpoint, setCopiedEndpoint] = useState(false);
  const [inspectedRoute, setInspectedRoute] = useState<string | null>(null);

  const handleCopyEndpoint = () => {
    navigator.clipboard?.writeText(project.endpointUrl).catch(() => undefined);
    setCopiedEndpoint(true);
    window.setTimeout(() => setCopiedEndpoint(false), 1800);
  };

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body-sm text-body-sm">
        <Link
          to="/projects"
          className="text-secondary dark:text-zinc-400 hover:text-mineral-teal dark:hover:text-emerald-400"
        >
          Projects
        </Link>
        <span className="text-secondary dark:text-zinc-500">/</span>
        <span className="font-mono font-medium text-graphite-surface dark:text-alabaster">
          {project.slug}
        </span>
      </nav>

      {/* Header strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 flex items-center justify-center">
            <Terminal className="w-5 h-5 text-mineral-teal dark:text-emerald-400" />
          </div>
          <h1 className="font-headline-lg text-headline-lg text-graphite-surface dark:text-alabaster tracking-tight">
            {project.slug}
          </h1>
          <StatusBadge variant={project.environment} />
          <StatusBadge variant={project.status} />
          <span className="px-2.5 py-0.5 rounded border border-hairline-zinc dark:border-zinc-700 bg-soft-zinc dark:bg-zinc-800 font-mono text-label-sm text-secondary dark:text-zinc-300">
            {project.region}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAlertsPaused((v) => !v)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-700 hover:bg-soft-zinc dark:hover:bg-zinc-800 text-graphite-surface dark:text-zinc-200 font-body-sm text-body-sm font-medium transition-colors"
          >
            <BellOff className="w-4 h-4 text-secondary" />
            {alertsPaused ? 'Resume Alerts' : 'Pause Alerts'}
          </button>
          <Link
            to="/settings"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-700 hover:bg-soft-zinc dark:hover:bg-zinc-800 text-graphite-surface dark:text-zinc-200 font-body-sm text-body-sm font-medium transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 text-secondary" />
            Configuration
          </Link>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-mineral-teal hover:bg-primary text-pure-paper font-body-sm text-body-sm font-medium transition-colors shadow-sm"
          >
            <Rocket className="w-4 h-4" />
            Deploy Build
          </button>
        </div>
      </div>

      {/* 4-column metadata strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-4 flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-soft-zinc dark:bg-zinc-800 font-label-sm text-label-sm font-semibold text-graphite-surface dark:text-zinc-200 flex items-center justify-center">
            {project.ownerInitials}
          </span>
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
              Service Owner
            </span>
            <p className="font-body-md text-body-md font-semibold text-graphite-surface dark:text-alabaster">
              {project.ownerName}
            </p>
            <p className="font-body-sm text-label-sm text-secondary dark:text-zinc-400">
              {project.ownerRole}
            </p>
          </div>
        </div>

        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-4 flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 flex items-center justify-center">
            <Cpu className="w-4 h-4" />
          </span>
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
              Runtime Environment
            </span>
            <p className="font-body-md text-body-md font-semibold text-graphite-surface dark:text-alabaster">
              {project.runtime}
            </p>
            <p className="font-body-sm text-label-sm text-secondary dark:text-zinc-400">
              Isolate Cluster
            </p>
          </div>
        </div>

        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-4 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
              Primary Ingress
            </span>
            <p className="font-mono text-body-sm font-medium text-graphite-surface dark:text-alabaster truncate">
              {project.endpointUrl}
            </p>
            <p className="font-label-sm text-label-sm text-mineral-teal dark:text-emerald-400">
              mTLS Strict · HTTP/3
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyEndpoint}
            aria-label="Copy ingress endpoint"
            className="p-2 rounded-lg text-secondary hover:bg-soft-zinc dark:hover:bg-zinc-800 shrink-0"
          >
            {copiedEndpoint ? <Check className="w-4 h-4 text-mineral-teal" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-4 flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-soft-zinc dark:bg-zinc-800 text-secondary dark:text-zinc-300 flex items-center justify-center">
            <GitCommit className="w-4 h-4" />
          </span>
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
              Last Deployment
            </span>
            <p className="font-mono text-body-sm font-medium text-mineral-teal dark:text-emerald-300">
              commit {project.lastCommit}
            </p>
            <p className="font-body-sm text-label-sm text-secondary dark:text-zinc-400">
              Deployed {project.lastDeployed}
            </p>
          </div>
        </div>
      </div>

      {inspectedRoute ? (
        <div className="px-4 py-2.5 rounded-xl bg-teal-tint dark:bg-emerald-950/50 border border-mineral-teal/25 dark:border-emerald-800/60 flex items-center justify-between">
          <span className="font-mono text-body-sm text-mineral-teal dark:text-emerald-300">
            Tracing live spans for route: <strong>{inspectedRoute}</strong>
          </span>
          <button
            type="button"
            onClick={() => setInspectedRoute(null)}
            className="font-label-sm text-label-sm text-secondary hover:text-graphite-surface dark:hover:text-alabaster"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {/* Asymmetric 2fr / 1fr grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <ThroughputChart
            title="Endpoint Throughput & Error Distribution"
            subtitle="Real-time telemetry and 5xx error frequency over selected time window"
            points={THROUGHPUT_SERIES[timeWindow]}
          />
          <EndpointsTable
            endpoints={DETAIL_ENDPOINTS}
            onInspectEndpoint={(path) => setInspectedRoute(path)}
          />
        </div>

        <div className="flex flex-col gap-6">
          <DeploymentTimeline events={DEPLOYMENT_HISTORY} />
          <RuntimeConfigCard entries={RUNTIME_CONFIG} />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
