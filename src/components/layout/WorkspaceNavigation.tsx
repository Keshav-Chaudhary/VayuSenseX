import React, { useState, useEffect } from 'react';
import {
  Wind, Activity, Users, Calendar, Bot, Home, Bike,
  Layers, HeartHandshake, Sliders, Shield, Menu, X, MapPin, AlertCircle, ArrowLeft,
} from 'lucide-react';
import { ActiveNavView } from './Navbar';
import { AQIStandard } from '../../domain/types';

interface WorkspaceNavigationProps {
  currentView: ActiveNavView;
  onNavigate: (view: ActiveNavView) => void;
  standard: AQIStandard;
  onStandardChange: (standard: AQIStandard) => void;
  isSampleData: boolean;
  selectedCity: string;
}

export interface WorkspaceTab {
  readonly id: ActiveNavView;
  readonly label: string;
  readonly icon: React.ElementType;
}

export const WORKSPACE_TABS: readonly WorkspaceTab[] = [
  { id: 'dashboard', label: 'Air Quality', icon: Activity },
  { id: 'household', label: 'My Family', icon: Users },
  { id: 'planner', label: 'Daily Plan', icon: Calendar },
  { id: 'assistant', label: 'Ask AI', icon: Bot },
  { id: 'indoor', label: 'Clean Home Air', icon: Home },
  { id: 'exposure', label: 'Breathing Risk', icon: Activity },
  { id: 'mobility', label: 'Safer Routes', icon: Bike },
  { id: 'impact', label: 'My Impact', icon: Layers },
  { id: 'community', label: 'Neighborhood', icon: HeartHandshake },
  { id: 'simulator', label: 'What-If Tool', icon: Sliders },
  { id: 'methodology', label: 'How It Works', icon: Shield },
] as const;

export const WorkspaceNavigation: React.FC<WorkspaceNavigationProps> = ({
  currentView,
  onNavigate,
  standard,
  onStandardChange,
  isSampleData,
  selectedCity,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md px-4 py-3 sm:px-6 lg:px-8 space-y-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Brand & Back */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('landing')}
            className="md:hidden text-[var(--fg)] hover:text-[var(--accent)] inline-flex items-center gap-2 font-bold transition-colors"
            title="Return to Home Overview"
          >
            <span aria-hidden="true" className="border border-[var(--accent-line)] bg-[var(--accent-subtle)] text-[var(--accent)] flex size-7 items-center justify-center rounded-full shadow-xs">
              <Wind className="size-3.5" />
            </span>
            <span className="text-sm font-extrabold tracking-tight">
              VayuSense<span className="text-[var(--accent)]">X</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-[var(--fg-muted)]">
            <span className="size-2 rounded-full bg-[var(--positive)] animate-pulse" aria-hidden="true" />
            <span className="font-semibold text-[var(--fg)]">Family Clean Air Workspace</span>
            <span className="text-[var(--fg-subtle)]">•</span>
            <span className="text-[var(--fg-subtle)]">{WORKSPACE_TABS.find((t) => t.id === currentView)?.label ?? 'Overview'}</span>
          </div>

          <button
            onClick={() => onNavigate('landing')}
            className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors px-2 py-0.5 rounded-md hover:bg-[var(--surface-2)]"
          >
            <ArrowLeft className="size-3" aria-hidden="true" />
            <span>Home</span>
          </button>
        </div>

        {/* Right: City Badge, Standard Switcher & Mobile Drawer */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-xs text-[var(--fg-muted)]">
            <MapPin className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span className="truncate max-w-[140px] font-medium">{selectedCity}</span>
          </div>

          <div className="flex items-center bg-[var(--surface-2)] border border-[var(--border)] rounded-full p-0.5 text-xs" role="group" aria-label="AQI Standard Selection">
            <button
              onClick={() => onStandardChange('CPCB')}
              aria-pressed={standard === 'CPCB'}
              className={`rounded-full px-2.5 py-1 font-bold text-[11px] transition-all ${
                standard === 'CPCB' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
              title="Central Pollution Control Board (India NAQI)"
            >
              CPCB
            </button>
            <button
              onClick={() => onStandardChange('USEPA')}
              aria-pressed={standard === 'USEPA'}
              className={`rounded-full px-2.5 py-1 font-bold text-[11px] transition-all ${
                standard === 'USEPA' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
              title="US Environmental Protection Agency"
            >
              US EPA
            </button>
          </div>

          {isSampleData && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--caution-subtle)] border border-[var(--caution-subtle)] text-[var(--caution)]">
              <AlertCircle className="size-3" aria-hidden="true" />
              Demo
            </span>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Workspace Menu"
            className="md:hidden bg-[var(--surface-2)] text-[var(--fg)] inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3 py-1.5 text-xs font-bold shadow-xs"
          >
            {mobileMenuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            <span>Workbenches</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <nav
        aria-label="Workspace Sections Navigation"
        className={`bg-[var(--surface-2)]/95 flex-col gap-1 rounded-2xl border border-[var(--border)] p-1.5 shadow-[var(--shadow-sm)] md:hidden ${
          mobileMenuOpen ? 'flex' : 'hidden'
        }`}
      >
        {WORKSPACE_TABS.map((tab) => {
          const isActive = currentView === tab.id;
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                onNavigate(tab.id);
                setMobileMenuOpen(false);
              }}
              className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                isActive ? 'bg-[var(--accent)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-3)] hover:text-[var(--fg)]'
              }`}
            >
              <IconComponent className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
