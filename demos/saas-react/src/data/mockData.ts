export type TimeWindow = '24h' | '7d' | '30d';
export type HealthStatus = 'Healthy' | 'Degraded' | 'Paused';
export type EnvironmentType = 'Production' | 'Staging';
export type IncidentSeverity = 'INVESTIGATING' | 'RESOLVED' | 'INFO' | 'MONITORING';

export interface NavItem {
  readonly id: 'overview' | 'projects' | 'settings';
  readonly label: string;
  readonly to: string;
  readonly badgeCount?: number;
}

export interface KpiMetric {
  readonly id: string;
  readonly label: string;
  readonly valueByWindow: Record<TimeWindow, string>;
  readonly deltaByWindow: Record<TimeWindow, string>;
  readonly deltaTone: 'positive' | 'neutral' | 'warning';
  readonly caption: string;
  readonly icon: 'requests' | 'latency' | 'errors' | 'regions';
}

export interface ThroughputPoint {
  readonly time: string;
  readonly reqPerSec: number;
  readonly p95Ms: number;
  readonly errorPct: number;
  readonly spike?: boolean;
}

export interface IncidentItem {
  readonly id: string;
  readonly severity: IncidentSeverity;
  readonly service: string;
  readonly summary: string;
  readonly timestamp: string;
  readonly region: string;
}

export interface ProjectService {
  readonly id: string;
  readonly slug: string;
  readonly runtime: string;
  readonly region: string;
  readonly ownerName: string;
  readonly ownerInitials: string;
  readonly ownerRole: string;
  readonly environment: EnvironmentType;
  readonly requests24h: number;
  readonly throughputPerSec: number;
  readonly p95LatencyMs: number;
  readonly errorRatePct: number;
  readonly status: HealthStatus;
  readonly lastDeployed: string;
  readonly endpointUrl: string;
  readonly lastCommit: string;
}

export interface EndpointMetric {
  readonly id: string;
  readonly method: 'POST' | 'GET' | 'DELETE';
  readonly path: string;
  readonly requests24h: string;
  readonly p95Ms: string;
  readonly errorRate: string;
  readonly status: HealthStatus;
}

export interface DeploymentEvent {
  readonly id: string;
  readonly version: string;
  readonly commit: string;
  readonly summary: string;
  readonly author: string;
  readonly timeAgo: string;
  readonly active?: boolean;
}

export interface RuntimeConfigEntry {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
}

export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly email: string;
  readonly role: 'Admin' | 'Operator' | 'Viewer';
  readonly mfaEnabled: boolean;
  readonly lastActive: string;
}

export interface AlertChannel {
  readonly id: string;
  readonly name: string;
  readonly target: string;
  readonly description: string;
  readonly enabled: boolean;
}

export interface RegionNode {
  readonly id: string;
  readonly location: string;
  readonly latency: string;
  readonly statusLabel: string;
}

export const BRAND_IDENTITY = {
  name: 'SignalLedger',
  subtitle: 'SaaS Analytics Console',
  version: 'SignalLedger Infrastructure v2.14.0',
  clusterLabel: 'Production Cluster',
  clusterStatus: 'Healthy',
  clusterRegion: 'us-east-1',
  clusterLoadPct: 94,
} as const;

export const CURRENT_USER = {
  name: 'Linnea Park',
  role: 'Lead Eng',
  initials: 'LP',
  email: 'linnea@signalledger.io',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'overview', label: 'Overview', to: '/' },
  { id: 'projects', label: 'Projects', to: '/projects', badgeCount: 2 },
  { id: 'settings', label: 'Settings', to: '/settings' },
];

export const REGIONS: readonly string[] = [
  'All Regions (16)',
  'us-east-1',
  'us-west-2',
  'eu-central-1',
  'ap-northeast-1',
  'global-edge',
];

export const KPI_METRICS: readonly KpiMetric[] = [
  {
    id: 'total-requests',
    label: 'TOTAL API REQUESTS',
    valueByWindow: { '24h': '684,210', '7d': '4,812,940', '30d': '19,402,180' },
    deltaByWindow: { '24h': '+6.2%', '7d': '+8.4%', '30d': '+11.7%' },
    deltaTone: 'positive',
    caption: 'vs last period',
    icon: 'requests',
  },
  {
    id: 'median-p95',
    label: 'MEDIAN P95 LATENCY',
    valueByWindow: { '24h': '41.2 ms', '7d': '42.8 ms', '30d': '44.5 ms' },
    deltaByWindow: { '24h': '-2.4 ms', '7d': '-3.1 ms', '30d': '-4.8 ms' },
    deltaTone: 'positive',
    caption: 'improved',
    icon: 'latency',
  },
  {
    id: 'error-rate',
    label: 'ERROR RATE (5XX)',
    valueByWindow: { '24h': '0.11%', '7d': '0.14%', '30d': '0.16%' },
    deltaByWindow: { '24h': 'Within budget (<= 0.25%)', '7d': 'Within budget (<= 0.25%)', '30d': 'Within budget (<= 0.25%)' },
    deltaTone: 'positive',
    caption: '',
    icon: 'errors',
  },
  {
    id: 'edge-regions',
    label: 'ACTIVE EDGE REGIONS',
    valueByWindow: { '24h': '15 / 16', '7d': '14 / 16', '30d': '14 / 16' },
    deltaByWindow: { '24h': '15 healthy, 1 degraded', '7d': '14 healthy, 2 degraded', '30d': '14 healthy, 2 degraded' },
    deltaTone: 'warning',
    caption: '',
    icon: 'regions',
  },
];

export const THROUGHPUT_SERIES: Record<TimeWindow, readonly ThroughputPoint[]> = {
  '24h': [
    { time: '00:00', reqPerSec: 84200, p95Ms: 36.2, errorPct: 0.05 },
    { time: '04:00', reqPerSec: 96400, p95Ms: 37.8, errorPct: 0.06 },
    { time: '08:00', reqPerSec: 118500, p95Ms: 39.4, errorPct: 0.07 },
    { time: '12:00', reqPerSec: 149200, p95Ms: 40.9, errorPct: 0.09 },
    { time: '16:00', reqPerSec: 184200, p95Ms: 41.2, errorPct: 0.08, spike: true },
    { time: '20:00', reqPerSec: 158100, p95Ms: 39.6, errorPct: 0.07 },
    { time: 'Current', reqPerSec: 138900, p95Ms: 38.4, errorPct: 0.06 },
  ],
  '7d': [
    { time: '00:00', reqPerSec: 92400, p95Ms: 38.1, errorPct: 0.06 },
    { time: '04:00', reqPerSec: 109800, p95Ms: 39.9, errorPct: 0.07 },
    { time: '08:00', reqPerSec: 112600, p95Ms: 40.4, errorPct: 0.08 },
    { time: '12:00', reqPerSec: 146300, p95Ms: 43.2, errorPct: 0.11 },
    { time: '16:00', reqPerSec: 184200, p95Ms: 41.2, errorPct: 0.08, spike: true },
    { time: '20:00', reqPerSec: 168400, p95Ms: 42.9, errorPct: 0.12 },
    { time: 'Current', reqPerSec: 136200, p95Ms: 40.5, errorPct: 0.09 },
  ],
  '30d': [
    { time: '00:00', reqPerSec: 79100, p95Ms: 40.2, errorPct: 0.09 },
    { time: '04:00', reqPerSec: 98200, p95Ms: 41.5, errorPct: 0.10 },
    { time: '08:00', reqPerSec: 121900, p95Ms: 43.0, errorPct: 0.12 },
    { time: '12:00', reqPerSec: 155400, p95Ms: 45.1, errorPct: 0.14 },
    { time: '16:00', reqPerSec: 191800, p95Ms: 44.5, errorPct: 0.13, spike: true },
    { time: '20:00', reqPerSec: 162700, p95Ms: 43.1, errorPct: 0.11 },
    { time: 'Current', reqPerSec: 142500, p95Ms: 41.8, errorPct: 0.10 },
  ],
};

export const INCIDENTS: readonly IncidentItem[] = [
  {
    id: 'inc-1',
    severity: 'INVESTIGATING',
    service: 'billing-webhooks-eu',
    summary: 'Increased HTTP 504 timeouts on webhook retry dispatcher',
    timestamp: '14:22:08 UTC',
    region: 'eu-central-1',
  },
  {
    id: 'inc-2',
    severity: 'RESOLVED',
    service: 'ingest-pipeline-us',
    summary: 'Kafka partition consumer lag normalized to baseline',
    timestamp: '12:05:44 UTC',
    region: 'us-west-2',
  },
  {
    id: 'inc-3',
    severity: 'INFO',
    service: 'auth-session-edge',
    summary: 'TLS key rotation completed across 14 edge POPs',
    timestamp: '09:40:12 UTC',
    region: 'global-edge',
  },
  {
    id: 'inc-4',
    severity: 'MONITORING',
    service: 'search-indexer-v2',
    summary: 'Elasticsearch shard rebalancing in progress (84% complete)',
    timestamp: '08:15:30 UTC',
    region: 'us-east-2',
  },
];

export const PROJECTS: readonly ProjectService[] = [
  {
    id: 'billing-webhooks-eu',
    slug: 'billing-webhooks-eu',
    runtime: 'Node 22 Edge',
    region: 'eu-central-1',
    ownerName: 'Linnea Park',
    ownerInitials: 'LP',
    ownerRole: 'Lead Platform Eng',
    environment: 'Production',
    requests24h: 1420800,
    throughputPerSec: 24180,
    p95LatencyMs: 68.4,
    errorRatePct: 0.82,
    status: 'Degraded',
    lastDeployed: '18m ago',
    endpointUrl: 'api.signalledger.io/v2/webhooks',
    lastCommit: '7a4c91e',
  },
  {
    id: 'checkout-ledger-api',
    slug: 'checkout-ledger-api',
    runtime: 'Go 1.22',
    region: 'us-east-1',
    ownerName: 'Mateo Silva',
    ownerInitials: 'MS',
    ownerRole: 'Staff Systems Eng',
    environment: 'Production',
    requests24h: 1105310,
    throughputPerSec: 182450,
    p95LatencyMs: 34.2,
    errorRatePct: 0.02,
    status: 'Healthy',
    lastDeployed: '2h ago',
    endpointUrl: 'api.signalledger.io/v2/ledger',
    lastCommit: 'c82f91a',
  },
  {
    id: 'ingest-pipeline-us',
    slug: 'ingest-pipeline-us',
    runtime: 'Rust 1.82',
    region: 'us-west-2',
    ownerName: 'Sora Takahashi',
    ownerInitials: 'ST',
    ownerRole: 'Telemetry Lead',
    environment: 'Production',
    requests24h: 984200,
    throughputPerSec: 410920,
    p95LatencyMs: 28.6,
    errorRatePct: 0.05,
    status: 'Healthy',
    lastDeployed: '42m ago',
    endpointUrl: 'ingest.signalledger.io/v1/spans',
    lastCommit: '3b1180e',
  },
  {
    id: 'auth-session-edge',
    slug: 'auth-session-edge',
    runtime: 'Edge Isolate',
    region: 'global-edge',
    ownerName: 'Devon Brooks',
    ownerInitials: 'DB',
    ownerRole: 'Security Eng',
    environment: 'Production',
    requests24h: 742190,
    throughputPerSec: 895300,
    p95LatencyMs: 12.1,
    errorRatePct: 0.01,
    status: 'Healthy',
    lastDeployed: '1d ago',
    endpointUrl: 'auth.signalledger.io/v1/verify',
    lastCommit: 'd94a32f',
  },
  {
    id: 'search-indexer-v2',
    slug: 'search-indexer-v2',
    runtime: 'Java 21',
    region: 'us-east-1',
    ownerName: 'Linnea Park',
    ownerInitials: 'LP',
    ownerRole: 'Lead Platform Eng',
    environment: 'Staging',
    requests24h: 381540,
    throughputPerSec: 52100,
    p95LatencyMs: 48.9,
    errorRatePct: 0.09,
    status: 'Healthy',
    lastDeployed: '3h ago',
    endpointUrl: 'search.signalledger.io/v2/query',
    lastCommit: '9f21c0b',
  },
  {
    id: 'media-transcode-worker',
    slug: 'media-transcode-worker',
    runtime: 'Python 3.12',
    region: 'us-west-2',
    ownerName: 'Mateo Silva',
    ownerInitials: 'MS',
    ownerRole: 'Staff Systems Eng',
    environment: 'Staging',
    requests24h: 178900,
    throughputPerSec: 11420,
    p95LatencyMs: 112.4,
    errorRatePct: 0.62,
    status: 'Degraded',
    lastDeployed: '5h ago',
    endpointUrl: 'jobs.signalledger.io/v1/transcode',
    lastCommit: '4e08a7c',
  },
  {
    id: 'audit-archive-sink',
    slug: 'audit-archive-sink',
    runtime: 'Go 1.22',
    region: 'eu-central-1',
    ownerName: 'Devon Brooks',
    ownerInitials: 'DB',
    ownerRole: 'Security Eng',
    environment: 'Production',
    requests24h: 264900,
    throughputPerSec: 19400,
    p95LatencyMs: 26.8,
    errorRatePct: 0.02,
    status: 'Healthy',
    lastDeployed: '2d ago',
    endpointUrl: 'audit.signalledger.io/v1/sink',
    lastCommit: '1a77d42',
  },
  {
    id: 'quota-enforcer-ap',
    slug: 'quota-enforcer-ap',
    runtime: 'Rust 1.82',
    region: 'ap-northeast-1',
    ownerName: 'Sora Takahashi',
    ownerInitials: 'ST',
    ownerRole: 'Telemetry Lead',
    environment: 'Production',
    requests24h: 512040,
    throughputPerSec: 94210,
    p95LatencyMs: 18.4,
    errorRatePct: 0.01,
    status: 'Healthy',
    lastDeployed: '6h ago',
    endpointUrl: 'edge-ap.signalledger.io/v1/quota',
    lastCommit: '6c31e9a',
  },
  {
    id: 'sandbox-replay-bus',
    slug: 'sandbox-replay-bus',
    runtime: 'Node 22 Edge',
    region: 'us-east-1',
    ownerName: 'Linnea Park',
    ownerInitials: 'LP',
    ownerRole: 'Lead Platform Eng',
    environment: 'Staging',
    requests24h: 42100,
    throughputPerSec: 1200,
    p95LatencyMs: 41.0,
    errorRatePct: 0.00,
    status: 'Paused',
    lastDeployed: '4d ago',
    endpointUrl: 'sandbox.signalledger.io/v1/replay',
    lastCommit: '2d50f19',
  },
];

export const DETAIL_ENDPOINTS: readonly EndpointMetric[] = [
  {
    id: 'ep-1',
    method: 'POST',
    path: '/v2/events/batch',
    requests24h: '842,910',
    p95Ms: '28.4 ms',
    errorRate: '0.04%',
    status: 'Healthy',
  },
  {
    id: 'ep-2',
    method: 'GET',
    path: '/v2/deliveries/:id',
    requests24h: '394,120',
    p95Ms: '19.2 ms',
    errorRate: '0.01%',
    status: 'Healthy',
  },
  {
    id: 'ep-3',
    method: 'POST',
    path: '/v2/webhooks/verify',
    requests24h: '128,450',
    p95Ms: '46.8 ms',
    errorRate: '0.12%',
    status: 'Healthy',
  },
  {
    id: 'ep-4',
    method: 'DELETE',
    path: '/v2/subscriptions/:id',
    requests24h: '55,320',
    p95Ms: '34.0 ms',
    errorRate: '0.00%',
    status: 'Healthy',
  },
];

export const DEPLOYMENT_HISTORY: readonly DeploymentEvent[] = [
  {
    id: 'dep-1',
    version: 'v2.14.0',
    commit: '7a4c91e',
    summary: 'Fix backoff retry jitter for 429 webhook responses',
    author: 'Linnea Park',
    timeAgo: '18m ago',
    active: true,
  },
  {
    id: 'dep-2',
    version: 'v2.13.9',
    commit: 'c82f91a',
    summary: 'Upgrade undici client pool buffer limits',
    author: 'Mateo Silva',
    timeAgo: '2d ago',
  },
  {
    id: 'dep-3',
    version: 'v2.13.8',
    commit: '3b1180e',
    summary: 'Rotate TLS client certificates for sandbox hooks',
    author: 'Linnea Park',
    timeAgo: '5d ago',
  },
  {
    id: 'dep-4',
    version: 'v2.13.7',
    commit: 'd94a32f',
    summary: 'Migrate auth signature verification to WebCrypto API',
    author: 'Sora Takahashi',
    timeAgo: '12d ago',
  },
];

export const RUNTIME_CONFIG: readonly RuntimeConfigEntry[] = [
  { label: 'Concurrency Limit', value: '1,000 isolates' },
  { label: 'Timeout Budget', value: '15,000 ms' },
  { label: 'Retry Policy', value: 'Exponential (max 5)' },
  { label: 'Webhook Signing', value: 'HMAC-SHA256', highlight: true },
  { label: 'Memory Allocation', value: '256 MB / worker' },
  { label: 'Secret Provider', value: 'AWS Secrets Manager', highlight: true },
];

export const INITIAL_WORKSPACE_CONFIG = {
  workspaceName: 'SignalLedger Core',
  workspaceSlug: 'signalledger-core-prod',
  workspaceId: 'WS_0918F9C4',
  primaryRegion: 'us-east-1 (N. Virginia, AWS)',
  retentionWindow: '90 Days (Standard Tier)',
  apiTokenMasked: 'sl_live_98f2••••••••41a0',
  apiTokenCreated: 'Generated on Oct 12, 2024 · Never expires',
} as const;

export const INITIAL_TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Linnea Park',
    initials: 'LP',
    email: 'lp@signalledger.io',
    role: 'Admin',
    mfaEnabled: true,
    lastActive: 'Active now',
  },
  {
    id: 'tm-2',
    name: 'Mateo Silva',
    initials: 'MS',
    email: 'ms@signalledger.io',
    role: 'Operator',
    mfaEnabled: true,
    lastActive: '14m ago',
  },
  {
    id: 'tm-3',
    name: 'Sora Takahashi',
    initials: 'ST',
    email: 'st@signalledger.io',
    role: 'Operator',
    mfaEnabled: true,
    lastActive: '2h ago',
  },
  {
    id: 'tm-4',
    name: 'Devon Brooks',
    initials: 'DB',
    email: 'db@signalledger.io',
    role: 'Viewer',
    mfaEnabled: true,
    lastActive: 'Yesterday',
  },
];

export const INITIAL_ALERT_CHANNELS: readonly AlertChannel[] = [
  {
    id: 'ch-slack',
    name: 'Slack Incident Channel',
    target: '#telemetry-incidents',
    description: 'Real-time stream alerts and degradation pings directly to squad engineers.',
    enabled: true,
  },
  {
    id: 'ch-pagerduty',
    name: 'PagerDuty Escalation',
    target: 'Critical Service On-Call',
    description: 'Trigger high-urgency incidents when 5xx rate exceeds 0.25% for > 2 minutes.',
    enabled: true,
  },
  {
    id: 'ch-digest',
    name: 'Weekly Telemetry Digest',
    target: 'Weekly Executive PDF',
    description: 'Compiled latency trends and regional SLO budget summaries delivered on Mondays.',
    enabled: false,
  },
];

export const LOGIN_REGION_NODES: readonly RegionNode[] = [
  {
    id: 'us-east-1',
    location: 'N. Virginia (AWS Primary)',
    latency: '19.2 ms',
    statusLabel: 'Healthy',
  },
  {
    id: 'eu-central-1',
    location: 'Frankfurt (AWS Edge)',
    latency: '38.4 ms',
    statusLabel: 'Healthy',
  },
  {
    id: 'ap-northeast-1',
    location: 'Tokyo (Global Transit)',
    latency: '51.2 ms',
    statusLabel: 'Healthy',
  },
];

export const LOGIN_AUDIT_LOGS: readonly string[] = [
  '16:42:01 SYNC  Key rotation completed for cluster us-east-1',
  '16:38:14 AUTH  mTLS strict validation enforced across 16 POPs',
  '16:20:49 DEPLOY Worker hash 7a4c91e published to fleet',
];
