import React, { useState } from 'react';
import { Check, Copy, KeyRound, ShieldCheck, UserPlus } from 'lucide-react';
import {
  INITIAL_ALERT_CHANNELS,
  INITIAL_TEAM_MEMBERS,
  INITIAL_WORKSPACE_CONFIG,
  type TeamMember,
} from '../data/mockData';

export interface SettingsPageProps {
  readonly workspaceRegion?: string;
}

type SettingsTab = 'General' | 'Team & Roles' | 'API Keys' | 'Alert Routing';

export const SettingsPage: React.FC<SettingsPageProps> = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('General');
  const [workspaceName, setWorkspaceName] = useState<string>(INITIAL_WORKSPACE_CONFIG.workspaceName);
  const [region, setRegion] = useState<string>(INITIAL_WORKSPACE_CONFIG.primaryRegion);
  const [retention, setRetention] = useState<string>(INITIAL_WORKSPACE_CONFIG.retentionWindow);
  const [savedBanner, setSavedBanner] = useState(false);

  const [members, setMembers] = useState<readonly TeamMember[]>(INITIAL_TEAM_MEMBERS);
  const [channels, setChannels] = useState(INITIAL_ALERT_CHANNELS);
  const [copiedKey, setCopiedKey] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2200);
  };

  const handleRoleChange = (id: string, role: TeamMember['role']) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
  };

  const handleToggleChannel = (id: string) => {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, enabled: !ch.enabled } : ch))
    );
  };

  const handleCopyToken = () => {
    navigator.clipboard?.writeText(INITIAL_WORKSPACE_CONFIG.apiTokenMasked).catch(() => undefined);
    setCopiedKey(true);
    window.setTimeout(() => setCopiedKey(false), 1800);
  };

  const showSection = (tab: SettingsTab) => activeTab === 'General' || activeTab === tab;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
            Workspace / Configuration / Production
          </span>
          <h1 className="font-headline-lg text-headline-lg text-graphite-surface dark:text-alabaster tracking-tight mt-0.5">
            Workspace Settings
          </h1>
          <p className="font-body-md text-body-md text-secondary dark:text-zinc-400">
            Manage organization identity, role permissions, API credentials, and alert routing.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-tint dark:bg-emerald-950/60 border border-mineral-teal/20 dark:border-emerald-800/60 font-label-sm text-label-sm text-mineral-teal dark:text-emerald-300 self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-mineral-teal dark:bg-emerald-400" />
          {savedBanner ? 'Changes Saved' : 'Config Synced'}
        </span>
      </div>

      {/* Horizontal sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-hairline-zinc dark:border-zinc-800 pb-3">
        {(['General', 'Team & Roles', 'API Keys', 'Alert Routing'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 rounded-lg font-body-sm text-body-sm transition-colors ${
              activeTab === tab
                ? 'bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-700 text-graphite-surface dark:text-alabaster font-semibold shadow-sm'
                : 'text-secondary dark:text-zinc-400 hover:text-graphite-surface dark:hover:text-zinc-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Section 1: Workspace Identity */}
      {showSection('General') ? (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-2">
          <div>
            <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
              01 · Workspace Identity
            </h2>
            <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400 mt-1 max-w-sm">
              Define workspace slug, telemetry ingestion cluster region, and global metric storage retention policies.
            </p>
          </div>

          <form
            onSubmit={handleSave}
            className="lg:col-span-2 bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ws-name"
                className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-zinc-200"
              >
                Workspace Name
              </label>
              <input
                id="ws-name"
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-md text-body-md text-graphite-surface dark:text-alabaster focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal"
              />
              <span className="font-label-sm text-label-sm text-secondary dark:text-zinc-400">
                Unique identifier: {INITIAL_WORKSPACE_CONFIG.workspaceSlug}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ws-region"
                className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-zinc-200"
              >
                Telemetry Ingress Region
              </label>
              <select
                id="ws-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-md text-body-md text-graphite-surface dark:text-alabaster focus:outline-none focus:border-mineral-teal"
              >
                <option>us-east-1 (N. Virginia, AWS)</option>
                <option>eu-central-1 (Frankfurt, AWS)</option>
                <option>ap-northeast-1 (Tokyo, AWS)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ws-retention"
                className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-zinc-200"
              >
                Data Retention Window
              </label>
              <select
                id="ws-retention"
                value={retention}
                onChange={(e) => setRetention(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-md text-body-md text-graphite-surface dark:text-alabaster focus:outline-none focus:border-mineral-teal"
              >
                <option>30 Days (Starter)</option>
                <option>90 Days (Standard Tier)</option>
                <option>365 Days (Enterprise Archive)</option>
              </select>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-hairline-zinc dark:border-zinc-800">
              <span className="font-mono text-label-sm text-secondary dark:text-zinc-400">
                ID: {INITIAL_WORKSPACE_CONFIG.workspaceId}
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-mineral-teal hover:bg-primary text-pure-paper font-body-sm text-body-sm font-medium transition-colors"
              >
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {/* Section 2: Team & Access Control */}
      {showSection('Team & Roles') ? (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-2 border-t border-hairline-zinc dark:border-zinc-800 pt-6">
          <div className="flex flex-col gap-3 items-start">
            <div>
              <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
                02 · Team & Access Control
              </h2>
              <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400 mt-1 max-w-sm">
                Manage active engineers, privilege tiers, and hardware MFA enforcement across organization boundaries.
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-700 hover:bg-soft-zinc dark:hover:bg-zinc-800 font-body-sm text-body-sm font-medium text-graphite-surface dark:text-zinc-200"
            >
              <UserPlus className="w-4 h-4 text-secondary" />
              Invite Member
            </button>
          </div>

          <div className="lg:col-span-2 bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-hairline-zinc dark:border-zinc-800 flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                Active Workspace Seats · {members.length} / 10 Used
              </span>
              <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-mineral-teal dark:text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                MFA Enforced
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-soft-zinc/80 dark:bg-zinc-900/80 border-b border-hairline-zinc dark:border-zinc-800">
                    <th className="px-5 py-2.5 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                      Engineer
                    </th>
                    <th className="px-5 py-2.5 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                      Role
                    </th>
                    <th className="px-5 py-2.5 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400">
                      Security
                    </th>
                    <th className="px-5 py-2.5 font-label-sm text-label-sm uppercase tracking-wider text-secondary dark:text-zinc-400 text-right">
                      Last Active
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline-zinc dark:divide-zinc-800">
                  {members.map((member) => (
                    <tr key={member.id}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-full bg-soft-zinc dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-label-sm text-label-sm text-graphite-surface dark:text-zinc-200 flex items-center justify-center">
                            {member.initials}
                          </span>
                          <div>
                            <p className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-alabaster">
                              {member.name}
                            </p>
                            <p className="font-mono text-label-sm text-secondary dark:text-zinc-400">
                              {member.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          aria-label={`Role for ${member.name}`}
                          value={member.role}
                          onChange={(e) =>
                            handleRoleChange(member.id, e.target.value as TeamMember['role'])
                          }
                          className="px-2.5 py-1 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Operator">Operator</option>
                          <option value="Viewer">Viewer</option>
                        </select>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="px-2 py-0.5 rounded bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 font-label-sm text-label-sm">
                          {member.mfaEnabled ? 'ENABLED' : 'PENDING'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body-sm text-body-sm text-secondary dark:text-zinc-400 text-right">
                        {member.lastActive}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {/* Section 3: API Keys & Alert Routing */}
      {showSection('API Keys') || showSection('Alert Routing') ? (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-2 border-t border-hairline-zinc dark:border-zinc-800 pt-6">
          <div>
            <h2 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
              03 · API Tokens & Dispatch
            </h2>
            <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400 mt-1 max-w-sm">
              Scoped ingestion keys and notification dispatch webhooks for critical service incidents and telemetry sinks.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-5">
            {showSection('API Keys') ? (
              <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-body-sm text-body-sm font-semibold text-graphite-surface dark:text-alabaster">
                    <KeyRound className="w-4 h-4 text-mineral-teal" />
                    Live Production Ingress Token
                  </span>
                  <span className="px-2 py-0.5 rounded bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 font-label-sm text-label-sm">
                    ACTIVE INGEST
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800">
                  <code className="font-mono text-body-sm text-graphite-surface dark:text-zinc-200">
                    {INITIAL_WORKSPACE_CONFIG.apiTokenMasked}
                  </code>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyToken}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-pure-paper dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200"
                    >
                      {copiedKey ? <Check className="w-3.5 h-3.5 text-mineral-teal" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedKey ? 'Copied' : 'Copy Key'}
                    </button>
                    <button
                      type="button"
                      className="px-2.5 py-1 rounded-md text-rose-700 dark:text-rose-400 font-body-sm text-body-sm hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    >
                      Revoke
                    </button>
                  </div>
                </div>
                <span className="font-body-sm text-label-sm text-secondary dark:text-zinc-400">
                  {INITIAL_WORKSPACE_CONFIG.apiTokenCreated}
                </span>
              </div>
            ) : null}

            {showSection('Alert Routing') ? (
              <div className="bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 shadow-sm flex flex-col gap-3">
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-semibold text-graphite-surface dark:text-alabaster">
                    Incident Dispatch Webhooks
                  </h3>
                  <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
                    Real-time alerts broadcast on latency spikes or error budget burn rate.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {channels.map((ch) => (
                    <div
                      key={ch.id}
                      className="p-4 rounded-xl bg-alabaster dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-body-md text-body-md font-semibold text-graphite-surface dark:text-alabaster">
                            {ch.name}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-soft-zinc dark:bg-zinc-800 font-mono text-label-sm text-mineral-teal dark:text-emerald-300">
                            {ch.target}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400 mt-0.5">
                          {ch.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={ch.enabled}
                        aria-label={`Toggle ${ch.name}`}
                        onClick={() => handleToggleChannel(ch.id)}
                        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                          ch.enabled
                            ? 'bg-mineral-teal'
                            : 'bg-zinc-300 dark:bg-zinc-700'
                        }`}
                      >
                        <span
                          className={`block w-4 h-4 rounded-full bg-pure-paper transition-transform ${
                            ch.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
};

export default SettingsPage;
