import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import type { TimeWindow } from './data/mockData';
import { useTheme } from './hooks/useTheme';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SettingsPage } from './pages/SettingsPage';

export interface AppProps {
  readonly initialWindow?: TimeWindow;
}

export const App: React.FC<AppProps> = ({ initialWindow = '7d' }) => {
  const { isDark, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions (16)');
  const [timeWindow, setTimeWindow] = useState<TimeWindow>(initialWindow);

  const wrapShell = (node: React.ReactNode) => (
    <AppShell
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      selectedRegion={selectedRegion}
      onRegionChange={setSelectedRegion}
      timeWindow={timeWindow}
      onTimeWindowChange={setTimeWindow}
      isDark={isDark}
      onToggleTheme={toggleTheme}
    >
      {node}
    </AppShell>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={wrapShell(
            <DashboardPage
              timeWindow={timeWindow}
              selectedRegion={selectedRegion}
              searchQuery={searchQuery}
            />
          )}
        />
        <Route
          path="/projects"
          element={wrapShell(
            <ProjectsPage searchQuery={searchQuery} selectedRegion={selectedRegion} />
          )}
        />
        <Route
          path="/projects/:id"
          element={wrapShell(<ProjectDetailPage timeWindow={timeWindow} />)}
        />
        <Route path="/settings" element={wrapShell(<SettingsPage />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
