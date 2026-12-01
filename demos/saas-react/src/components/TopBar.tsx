import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, ChevronDown, Globe, LogOut, Menu, Moon, Search, Sun } from 'lucide-react';
import { CURRENT_USER, REGIONS, type TimeWindow } from '../data/mockData';

export interface TopBarProps {
  readonly searchQuery: string;
  readonly onSearchChange: (value: string) => void;
  readonly selectedRegion: string;
  readonly onRegionChange: (region: string) => void;
  readonly timeWindow: TimeWindow;
  readonly onTimeWindowChange: (win: TimeWindow) => void;
  readonly isDark: boolean;
  readonly onToggleTheme: () => void;
  readonly onOpenMobileNav: () => void;
}

const TIME_WINDOWS: readonly TimeWindow[] = ['24h', '7d', '30d'];

export const TopBar: React.FC<TopBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  timeWindow,
  onTimeWindowChange,
  isDark,
  onToggleTheme,
  onOpenMobileNav,
}) => {
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 md:left-[240px] right-0 h-16 bg-pure-paper dark:bg-graphite-surface border-b border-hairline-zinc dark:border-zinc-800 z-30 flex items-center justify-between px-4 md:px-space-lg gap-3">
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="p-2 rounded-lg text-secondary hover:bg-soft-zinc dark:hover:bg-zinc-800 md:hidden"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-outline dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search services, endpoints, or events..."
            className="w-full bg-soft-zinc dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 rounded-xl pl-9 pr-12 py-1.5 font-body-sm text-body-sm text-obsidian-charcoal dark:text-alabaster placeholder:text-secondary dark:placeholder:text-zinc-500 focus:outline-none focus:border-mineral-teal focus:ring-1 focus:ring-mineral-teal transition-all"
          />
          <div className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center px-1.5 py-0.5 rounded bg-pure-paper dark:bg-zinc-800 border border-hairline-zinc dark:border-zinc-700 font-label-sm text-label-sm text-secondary dark:text-zinc-400">
            ⌘K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Region filter popover */}
        <div className="relative hidden lg:block">
          <button
            type="button"
            onClick={() => setRegionMenuOpen((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-800 hover:bg-soft-zinc dark:hover:bg-zinc-800 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-mineral-teal" />
            <span>{selectedRegion}</span>
            <ChevronDown className="w-3.5 h-3.5 text-secondary" />
          </button>
          {regionMenuOpen ? (
            <div className="absolute right-0 mt-1.5 w-48 bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-md py-1 z-50">
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    onRegionChange(region);
                    setRegionMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 font-body-sm text-body-sm transition-colors ${
                    selectedRegion === region
                      ? 'bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 font-medium'
                      : 'text-graphite-surface dark:text-zinc-300 hover:bg-soft-zinc dark:hover:bg-zinc-800'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Time window segmented control */}
        <div className="hidden sm:flex items-center p-0.5 bg-soft-zinc dark:bg-zinc-900 rounded-xl border border-hairline-zinc dark:border-zinc-800">
          {TIME_WINDOWS.map((win) => {
            const active = timeWindow === win;
            return (
              <button
                key={win}
                type="button"
                onClick={() => onTimeWindowChange(win)}
                className={`px-2.5 py-1 rounded-lg font-label-sm text-label-sm transition-all ${
                  active
                    ? 'bg-pure-paper dark:bg-zinc-800 text-obsidian-charcoal dark:text-alabaster shadow-sm font-medium'
                    : 'text-secondary dark:text-zinc-400 hover:text-graphite-surface dark:hover:text-zinc-200'
                }`}
              >
                {win}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:block h-4 w-px bg-hairline-zinc dark:bg-zinc-800" />

        <div className="flex items-center gap-1">
          <Link
            to="/projects/billing-webhooks-eu"
            className="relative p-2 rounded-xl text-on-surface-variant dark:text-zinc-400 hover:bg-soft-zinc dark:hover:bg-zinc-800 hover:text-graphite-surface dark:hover:text-alabaster transition-colors"
            title="Inspect degraded service alert"
          >
            <Bell className="w-[18px] h-[18px]" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-mineral-teal rounded-full ring-2 ring-pure-paper dark:ring-graphite-surface" />
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-xl text-on-surface-variant dark:text-zinc-400 hover:bg-soft-zinc dark:hover:bg-zinc-800 hover:text-graphite-surface dark:hover:text-alabaster transition-colors"
            aria-label="Toggle color theme"
          >
            {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
        </div>

        <div className="h-4 w-px bg-hairline-zinc dark:bg-zinc-800" />

        {/* Profile menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-soft-zinc dark:hover:bg-zinc-800 transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-teal-tint dark:bg-emerald-950/70 border border-mineral-teal/25 dark:border-emerald-700/60 text-mineral-teal dark:text-emerald-300 font-label-sm text-label-sm font-semibold flex items-center justify-center">
              {CURRENT_USER.initials}
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="font-headline-sm text-[13px] leading-tight text-obsidian-charcoal dark:text-alabaster font-medium group-hover:text-mineral-teal transition-colors">
                {CURRENT_USER.name}
              </span>
              <span className="font-label-sm text-[10px] leading-tight text-secondary dark:text-zinc-400 uppercase">
                {CURRENT_USER.role}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-secondary hidden md:block" />
          </button>
          {profileMenuOpen ? (
            <div className="absolute right-0 mt-1.5 w-48 bg-pure-paper dark:bg-graphite-surface border border-hairline-zinc dark:border-zinc-800 rounded-xl shadow-md py-1 z-50">
              <div className="px-3 py-2 border-b border-hairline-zinc dark:border-zinc-800">
                <p className="font-body-sm text-body-sm font-medium text-graphite-surface dark:text-alabaster">
                  {CURRENT_USER.name}
                </p>
                <p className="font-label-sm text-label-sm text-secondary dark:text-zinc-400">
                  {CURRENT_USER.email}
                </p>
              </div>
              <Link
                to="/settings"
                onClick={() => setProfileMenuOpen(false)}
                className="block px-3 py-1.5 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-300 hover:bg-soft-zinc dark:hover:bg-zinc-800"
              >
                Workspace Settings
              </Link>
              <Link
                to="/login"
                onClick={() => setProfileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-1.5 font-body-sm text-body-sm text-rose-700 dark:text-rose-400 hover:bg-soft-zinc dark:hover:bg-zinc-800"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
