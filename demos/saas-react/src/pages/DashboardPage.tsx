import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import {
  INCIDENTS,
  KPI_METRICS,
  PROJECTS,
  THROUGHPUT_SERIES,
  type TimeWindow,
} from '../data/mockData';
import { IncidentFeed } from '../components/IncidentFeed';
import { KpiStrip } from '../components/KpiStrip';
import { ServiceTable } from '../components/ServiceTable';
import { ThroughputChart } from '../components/ThroughputChart';

export interface DashboardPageProps {
  readonly timeWindow: TimeWindow;
  readonly selectedRegion: string;
  readonly searchQuery: string;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  timeWindow,
  selectedRegion,
  searchQuery,
}) => {
  const [exportNotice, setExportNotice] = useState(false);

  const visibleServices = PROJECTS.filter((svc) => {
    if (selectedRegion !== 'All Regions (16)' && svc.region !== selectedRegion) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        svc.slug.toLowerCase().includes(q) ||
        svc.region.toLowerCase().includes(q) ||
        svc.ownerName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleExport = () => {
    setExportNotice(true);
    window.setTimeout(() => setExportNotice(false), 2500);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-graphite-surface dark:text-alabaster tracking-tight">
            Analytics Overview
          </h1>
          <p className="font-body-md text-body-md text-secondary dark:text-zinc-400 mt-0.5">
            Real-time request volume, latency percentiles, and regional service health
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-700 shadow-sm hover:bg-soft-zinc dark:hover:bg-zinc-800 text-graphite-surface dark:text-zinc-200 font-headline-sm text-body-sm transition-colors"
          >
            <Download className="w-4 h-4 text-secondary dark:text-zinc-400" />
            {exportNotice ? 'Report Queued' : 'Export Report'}
          </button>

          <Link
            to="/projects"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-mineral-teal hover:bg-primary text-pure-paper font-headline-sm text-body-sm transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Create Project
          </Link>
        </div>
      </div>

      <KpiStrip metrics={KPI_METRICS} timeWindow={timeWindow} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ThroughputChart
          title="Request Throughput & P95 Latency"
          subtitle="Aggregated telemetry across all active gateways"
          points={THROUGHPUT_SERIES[timeWindow]}
        />
        <IncidentFeed incidents={INCIDENTS} />
      </div>

      <ServiceTable services={visibleServices.length ? visibleServices : PROJECTS} />
    </div>
  );
};

export default DashboardPage;
