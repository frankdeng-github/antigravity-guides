import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, KeyRound, ShieldCheck } from 'lucide-react';
import { BRAND_IDENTITY, LOGIN_AUDIT_LOGS, LOGIN_REGION_NODES } from '../data/mockData';

export interface LoginPageProps {
  readonly defaultEmail?: string;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  defaultEmail = 'linnea@signalledger.io',
}) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 bg-pure-paper dark:bg-obsidian-charcoal text-graphite-surface dark:text-alabaster">
      {/* Left 55% (7 cols) form column */}
      <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <Link to="/" className="inline-flex items-center gap-2.5 self-start group">
          <span className="w-8 h-8 rounded-lg bg-mineral-teal text-pure-paper flex items-center justify-center">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 17l6-6 4 4 8-8" />
              <path d="M17 7h4v4" />
            </svg>
          </span>
          <span className="font-headline-sm text-headline-sm font-semibold tracking-tight group-hover:text-mineral-teal transition-colors">
            {BRAND_IDENTITY.name}
          </span>
        </Link>

        <div className="w-full max-w-md mx-auto my-10 flex flex-col gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-tint dark:bg-emerald-950/60 border border-mineral-teal/20 dark:border-emerald-800/60 font-label-sm text-label-sm text-mineral-teal dark:text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-mineral-teal dark:bg-emerald-400" />
              GATEWAY · AUTH-US-EAST-1
            </span>
            <h1 className="font-headline-lg text-headline-lg font-semibold tracking-tight mt-4">
              Sign in to {BRAND_IDENTITY.name}
            </h1>
            <p className="font-body-md text-body-md text-secondary dark:text-zinc-400 mt-1">
              Access multi-region telemetry and service diagnostics.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-email"
                className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-zinc-200"
              >
                Work Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-md text-body-md focus:outline-none focus:border-mineral-teal focus:ring-2 focus:ring-mineral-teal/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-password"
                className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-zinc-200"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-10 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-md text-body-md focus:outline-none focus:border-mineral-teal focus:ring-2 focus:ring-mineral-teal/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-graphite-surface dark:hover:text-alabaster"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 font-body-sm text-body-sm text-secondary dark:text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-hairline-zinc text-mineral-teal focus:ring-mineral-teal"
                />
                Keep workstation signed in for 14 days
              </label>
              <Link
                to="/settings"
                className="font-body-sm text-body-sm font-medium text-mineral-teal dark:text-emerald-400 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-mineral-teal hover:bg-primary text-pure-paper font-body-md text-body-md font-medium flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              Sign in to Console
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-hairline-zinc dark:bg-zinc-800" />
            <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
              Or continue with
            </span>
            <div className="h-px flex-1 bg-hairline-zinc dark:bg-zinc-800" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="py-2.5 px-3 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 hover:bg-soft-zinc dark:hover:bg-zinc-800 font-body-sm text-body-sm font-medium transition-colors"
            >
              Google Workspace
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="py-2.5 px-3 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 hover:bg-soft-zinc dark:hover:bg-zinc-800 font-body-sm text-body-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5 text-secondary" />
              SAML SSO
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hairline-zinc dark:border-zinc-800 font-body-sm text-body-sm text-secondary dark:text-zinc-500">
          <span>{BRAND_IDENTITY.version}</span>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-mineral-teal">Privacy Policy</Link>
            <Link to="/" className="hover:text-mineral-teal">Terms of Service</Link>
            <Link to="/" className="hover:text-mineral-teal">Security</Link>
          </div>
        </div>
      </div>

      {/* Right 45% (5 cols) architectural telemetry preview */}
      <div className="lg:col-span-5 bg-alabaster dark:bg-graphite-surface border-t lg:border-t-0 lg:border-l border-hairline-zinc dark:border-zinc-800 p-6 sm:p-10 flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-wider text-graphite-surface dark:text-zinc-200">
            <span className="w-2 h-2 rounded-full bg-mineral-teal dark:bg-emerald-400" />
            Fleet Operational
          </span>
          <span className="px-2.5 py-1 rounded bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-mono text-label-sm text-secondary dark:text-zinc-300">
            LATENCY: 38.4ms avg
          </span>
        </div>

        <div className="flex flex-col gap-5">
          <div className="bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-graphite-surface dark:text-alabaster font-semibold">
                  Multi-Region Telemetry Ingress
                </h2>
                <p className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
                  Real-time edge relay routing health
                </p>
              </div>
              <span className="px-2 py-0.5 rounded bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 font-label-sm text-label-sm">
                3/3 Active
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {LOGIN_REGION_NODES.map((node) => (
                <div
                  key={node.id}
                  className="px-3.5 py-2.5 rounded-lg bg-alabaster dark:bg-obsidian-charcoal border border-hairline-zinc dark:border-zinc-800 flex items-center justify-between"
                >
                  <div>
                    <p className="font-mono text-body-sm font-medium text-graphite-surface dark:text-alabaster">
                      {node.id}
                    </p>
                    <p className="font-body-sm text-label-sm text-secondary dark:text-zinc-400">
                      {node.location}
                    </p>
                  </div>
                  <div className="text-right font-mono text-label-sm">
                    <p className="text-graphite-surface dark:text-zinc-200">{node.latency}</p>
                    <p className="text-mineral-teal dark:text-emerald-400">{node.statusLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 rounded-xl p-5 shadow-sm flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-graphite-surface dark:text-alabaster font-semibold">
                Deployment & Security Audit
              </span>
              <span className="font-label-sm text-label-sm text-secondary dark:text-zinc-400">
                ENCRYPTED LOG
              </span>
            </div>
            <div className="flex flex-col gap-1.5 font-mono text-label-sm text-secondary dark:text-zinc-300">
              {LOGIN_AUDIT_LOGS.map((line) => (
                <div key={line} className="truncate">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-hairline-zinc dark:border-zinc-800 font-mono text-label-sm text-secondary dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-mineral-teal" />
            SOC 2 Type II · TLS 1.3 · Hardware MFA Supported
          </span>
          <span>TLS_AES_256_GCM_SHA384</span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
