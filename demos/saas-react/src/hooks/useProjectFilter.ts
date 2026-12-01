import { useMemo, useState } from 'react';
import type { EnvironmentType, HealthStatus, ProjectService } from '../data/mockData';

export type SortMode = 'volume-desc' | 'latency-asc' | 'errors-desc';

export function useProjectFilter(
  projects: readonly ProjectService[],
  globalQuery: string,
  globalRegion: string,
  pageSize = 6
) {
  const [localQuery, setLocalQuery] = useState('');
  const [environment, setEnvironment] = useState<'ALL' | EnvironmentType>('ALL');
  const [status, setStatus] = useState<'ALL' | HealthStatus>('ALL');
  const [sortMode, setSortMode] = useState<SortMode>('volume-desc');
  const [page, setPage] = useState(1);

  const combinedQuery = (localQuery || globalQuery).trim().toLowerCase();

  const filtered = useMemo(() => {
    const list = projects.filter((p) => {
      if (globalRegion !== 'All Regions (16)' && p.region !== globalRegion) {
        return false;
      }
      if (environment !== 'ALL' && p.environment !== environment) {
        return false;
      }
      if (status !== 'ALL' && p.status !== status) {
        return false;
      }
      if (combinedQuery) {
        const hay = `${p.slug} ${p.ownerName} ${p.region} ${p.runtime}`.toLowerCase();
        if (!hay.includes(combinedQuery)) return false;
      }
      return true;
    });

    const sorted = [...list].sort((a, b) => {
      if (sortMode === 'latency-asc') return a.p95LatencyMs - b.p95LatencyMs;
      if (sortMode === 'errors-desc') return b.errorRatePct - a.errorRatePct;
      return b.requests24h - a.requests24h;
    });

    return sorted;
  }, [projects, globalRegion, environment, status, combinedQuery, sortMode]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const paged = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const updateLocalQuery = (val: string) => {
    setLocalQuery(val);
    setPage(1);
  };

  const updateEnvironment = (val: 'ALL' | EnvironmentType) => {
    setEnvironment(val);
    setPage(1);
  };

  const updateStatus = (val: 'ALL' | HealthStatus) => {
    setStatus(val);
    setPage(1);
  };

  return {
    localQuery,
    setLocalQuery: updateLocalQuery,
    environment,
    setEnvironment: updateEnvironment,
    status,
    setStatus: updateStatus,
    sortMode,
    setSortMode,
    page: safePage,
    setPage,
    totalPages,
    totalCount: filtered.length,
    pagedProjects: paged,
  };
}
