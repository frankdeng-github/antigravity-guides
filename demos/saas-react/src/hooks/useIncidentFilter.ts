import { useMemo, useState } from 'react';
import type { IncidentItem } from '../data/mockData';

export type IncidentFilterTab = 'All' | 'Investigating' | 'Resolved';

export function useIncidentFilter(incidents: readonly IncidentItem[]) {
  const [filter, setFilter] = useState<IncidentFilterTab>('All');

  const filteredIncidents = useMemo(() => {
    if (filter === 'All') return incidents;
    const target = filter.toUpperCase();
    return incidents.filter((item) => item.severity === target);
  }, [incidents, filter]);

  return { filter, setFilter, filteredIncidents };
}
