import React from 'react';
import { Wind, Home, MapPin } from 'lucide-react';
import { ActiveNavView } from './Navbar';
import { WORKSPACE_TABS } from './WorkspaceNavigation';

interface WorkspaceSidebarProps {
  currentView: ActiveNavView;
  onNavigate: (view: ActiveNavView) => void;
  selectedCity: string;
}

export const WorkspaceSidebar: React.FC<WorkspaceSidebarProps> = ({
  currentView,
  onNavigate,
  selectedCity,
}) => {
  return (
    <>
      <div className="hidden h-screen w-20 shrink-0 transition-[width] duration-300 md:block" />

      <aside
        aria-label="Workspace Sidebar Navigation"
        className="group bg-[var(--surface-2)] fixed top-0 left-0 z-40 hidden h-screen w-20 overflow-hidden border-r border-[var(--border)] transition-all duration-300 hover:w-64 hover:shadow-2xl md:block"
      >
        <div className="relative flex h-full w-64 flex-col">
          <div className="pointer-events-none absolute -top-0 -left-20 -z-10 h-64 w-64 rounded-full bg-[var(--accent-subtle)] opacity-40 blur-[100px]" />

          {/* Brand Header */}
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[var(--border-faint)] px-6">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-3 text-[var(--fg)] font-extrabold tracking-tight"
              title="Return to Landing Overview"
            >
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-line)] bg-[var(--accent-subtle)] text-[var(--accent)]"
              >
                <Wind className="size-4" />
              </span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-base">
                VayuSense<span className="text-[var(--accent)]">X</span>
              </span>
            </button>
          </div>

          {/* Active City Target Card */}
          <div className="px-4 py-3 border-b border-[var(--border-faint)]">
            <div className="flex items-center gap-3 rounded-xl bg-[var(--surface-3)]/80 border border-[var(--border)] p-2.5">
              <MapPin className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div className="min-w-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="block text-[10px] font-mono uppercase text-[var(--fg-subtle)]">Active City</span>
                <span className="block truncate text-xs font-bold text-[var(--fg)]">{selectedCity}</span>
              </div>
            </div>
          </div>

          {/* Workbench Navigation Items */}
          <nav aria-label="Workspace Sections" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {WORKSPACE_TABS.map((tab) => {
              const isActive = currentView === tab.id;
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[var(--accent)] text-white shadow-[0_0_12px_var(--accent-line)]'
                      : 'text-[var(--fg-muted)] hover:bg-[var(--surface-3)] hover:text-[var(--fg)]'
                  }`}
                >
                  <IconComponent className="size-4 shrink-0" aria-hidden="true" />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Home Button */}
          <div className="border-t border-[var(--border-faint)] p-3">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--fg-subtle)] hover:bg-[var(--surface-3)] hover:text-[var(--fg)] transition-colors"
            >
              <Home className="size-4 shrink-0" aria-hidden="true" />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Home Overview
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
