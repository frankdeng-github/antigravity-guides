import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FolderKanban, LayoutGrid, Settings, X } from 'lucide-react';
import { BRAND_IDENTITY, NAV_ITEMS, type NavItem } from '../data/mockData';

export interface SidebarProps {
  readonly mobileOpen: boolean;
  readonly onCloseMobile: () => void;
}

const iconForNav = (id: NavItem['id']) => {
  if (id === 'overview') return <LayoutGrid className="w-[18px] h-[18px]" />;
  if (id === 'projects') return <FolderKanban className="w-[18px] h-[18px]" />;
  return <Settings className="w-[18px] h-[18px]" />;
};

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const location = useLocation();

  const isNavActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      {mobileOpen ? (
        <div
          className="fixed inset-0 bg-obsidian-charcoal/40 z-40 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      ) : null}
      <aside
        className={`fixed left-0 top-0 h-screen w-[240px] bg-alabaster dark:bg-obsidian-charcoal border-r border-hairline-zinc dark:border-zinc-800 z-50 flex flex-col justify-between select-none transition-transform duration-200 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col">
          <div className="h-16 px-space-md flex items-center justify-between border-b border-hairline-zinc dark:border-zinc-800">
            <Link
              to="/"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 group"
            >
              <span className="w-7 h-7 rounded-lg bg-mineral-teal text-pure-paper flex items-center justify-center">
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
              <span className="font-headline-sm text-headline-sm text-obsidian-charcoal dark:text-alabaster tracking-tight group-hover:text-mineral-teal transition-colors">
                {BRAND_IDENTITY.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-secondary hover:bg-soft-zinc dark:hover:bg-zinc-800 md:hidden"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 py-space-md px-space-sm" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={onCloseMobile}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between px-space-sm py-2 rounded-lg font-body-md text-body-md transition-all ${
                    active
                      ? 'bg-teal-tint dark:bg-emerald-950/60 text-mineral-teal dark:text-emerald-300 font-medium border-l-2 border-mineral-teal'
                      : 'text-on-surface-variant dark:text-zinc-400 hover:bg-soft-zinc dark:hover:bg-zinc-900 hover:text-graphite-surface dark:hover:text-alabaster'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {iconForNav(item.id)}
                    {item.label}
                  </span>
                  {item.badgeCount ? (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 font-label-sm text-[10px] leading-none">
                      {item.badgeCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-space-sm m-space-sm bg-pure-paper dark:bg-graphite-surface rounded-xl border border-hairline-zinc dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mineral-teal animate-pulse" />
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-obsidian-charcoal dark:text-alabaster">
                {BRAND_IDENTITY.clusterLabel}
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-mineral-teal dark:text-emerald-400 font-medium">
              {BRAND_IDENTITY.clusterStatus}
            </span>
          </div>
          <div className="flex items-center justify-between text-secondary dark:text-zinc-400">
            <span className="font-label-sm text-label-sm">Region</span>
            <span className="font-label-sm text-label-sm text-obsidian-charcoal dark:text-zinc-200">
              {BRAND_IDENTITY.clusterRegion}
            </span>
          </div>
          <div className="w-full bg-soft-zinc dark:bg-zinc-800 h-1 rounded-full mt-2 overflow-hidden">
            <div className="bg-mineral-teal h-full w-11/12" />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
