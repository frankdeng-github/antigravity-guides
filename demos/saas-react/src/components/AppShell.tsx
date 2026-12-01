import React, { useState } from 'react';
import type { TimeWindow } from '../data/mockData';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export interface AppShellProps {
  readonly children: React.ReactNode;
  readonly searchQuery: string;
  readonly onSearchChange: (value: string) => void;
  readonly selectedRegion: string;
  readonly onRegionChange: (region: string) => void;
  readonly timeWindow: TimeWindow;
  readonly onTimeWindowChange: (win: TimeWindow) => void;
  readonly isDark: boolean;
  readonly onToggleTheme: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  searchQuery,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  timeWindow,
  onTimeWindowChange,
  isDark,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] bg-alabaster dark:bg-obsidian-charcoal text-graphite-surface dark:text-alabaster">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="md:pl-[240px]">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          selectedRegion={selectedRegion}
          onRegionChange={onRegionChange}
          timeWindow={timeWindow}
          onTimeWindowChange={onTimeWindowChange}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          onOpenMobileNav={() => setMobileOpen(true)}
        />
        <main className="pt-16 min-h-[100dvh]">
          <div className="p-4 sm:p-space-lg max-w-[1440px] w-full mx-auto flex flex-col gap-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppShell;
