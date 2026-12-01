import React from 'react';
import type { EnvironmentType, HealthStatus, IncidentSeverity } from '../data/mockData';

export interface StatusBadgeProps {
  readonly variant: HealthStatus | EnvironmentType | IncidentSeverity | 'Operational';
  readonly label?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ variant, label }) => {
  const display = label ?? variant;

  const badgeStyles: Record<string, string> = {
    Healthy:
      'bg-teal-tint text-mineral-teal border-mineral-teal/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    Operational:
      'bg-teal-tint text-mineral-teal border-mineral-teal/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    Degraded:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
    Paused:
      'bg-soft-zinc text-secondary border-hairline-zinc dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700',
    Production:
      'bg-pure-paper text-graphite-surface border-hairline-zinc dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-700',
    Staging:
      'bg-soft-zinc text-secondary border-hairline-zinc dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
    INVESTIGATING:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
    RESOLVED:
      'bg-teal-tint text-mineral-teal border-mineral-teal/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    INFO:
      'bg-soft-zinc text-secondary border-hairline-zinc dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
    MONITORING:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
  };

  const dotColors: Record<string, string> = {
    Healthy: 'bg-mineral-teal dark:bg-emerald-400',
    Operational: 'bg-mineral-teal dark:bg-emerald-400',
    Degraded: 'bg-amber-600 dark:bg-amber-400',
    Paused: 'bg-secondary dark:bg-zinc-500',
  };

  const dotClass = dotColors[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border font-label-sm text-label-sm font-medium ${
        badgeStyles[variant] ?? badgeStyles.INFO
      }`}
    >
      {dotClass ? <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} /> : null}
      {display}
    </span>
  );
};

export default StatusBadge;
