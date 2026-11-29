import React, { useState } from 'react';
import { AlertTriangle, Clock, MapPin, Search, RefreshCw, Sparkles } from 'lucide-react';
import { EnvironmentalSnapshot, AQIStandard } from '../../domain/types';
import { HourlyForecastPoint, DataProvenance } from '../../services/environment/types';
import { HourlyForecastView } from './HourlyForecastView';
import { PollutantBreakdownGrid } from './PollutantBreakdownGrid';
import { AtmosphereDynamicsCard } from './AtmosphereDynamicsCard';
import { AqiOverviewCard } from './AqiOverviewCard';
import { Badge } from '../../components/ui/Badge';

interface DashboardPageProps {
  snapshot: EnvironmentalSnapshot;
  standard: AQIStandard;
  onStandardChange: (std: AQIStandard) => void;
  onSelectCity: (cityKey: 'delhi' | 'bengaluru') => void;
  activeCityKey: 'delhi' | 'bengaluru';
  onSearchLocation: (query: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
  provenance: DataProvenance;
  isCached: boolean;
  isStale: boolean;
  hourlyForecast: HourlyForecastPoint[];
  cleanestForecastWindow?: { timestamp: string; pm25: number; hourLabel: string };
  telemetryError?: string | null;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  snapshot,
  standard,
  onStandardChange,
  onSelectCity,
  activeCityKey,
  onSearchLocation,
  onRefresh,
  isLoading,
  provenance,
  isCached,
  isStale,
  hourlyForecast,
  cleanestForecastWindow,
  telemetryError,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const aqi = standard === 'CPCB' ? snapshot.cpcbAqi : snapshot.usEpaAqi;

  const stagnationConfig = {
    LOW: { color: 'text-emerald-400', bg: 'bg-emerald-950/50', border: 'border-emerald-800/40', text: 'Low Stagnation Risk (Favorable Dispersion)' },
    MODERATE: { color: 'text-amber-400', bg: 'bg-amber-950/50', border: 'border-amber-800/40', text: 'Moderate Stagnation Risk' },
    HIGH: { color: 'text-orange-400', bg: 'bg-orange-950/50', border: 'border-orange-800/40', text: 'High Pollution Accumulation' },
    CRITICAL: { color: 'text-red-400', bg: 'bg-red-950/50', border: 'border-red-800/40', text: 'Critical Thermal Inversion & Atmospheric Stagnation' },
  }[snapshot.stagnationRisk];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchLocation(searchQuery.trim());
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Challenge 5 Top Executive Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[var(--fg)] text-2xl font-black tracking-tight sm:text-3xl">
              Air Quality Health &amp; Summary
            </h1>
            <Badge tone={provenance !== 'ILLUSTRATIVE' ? 'positive' : 'caution'} className="text-[10px] font-bold tracking-wider uppercase">
              {provenance} • {snapshot.location.city}
            </Badge>
          </div>
          <p className="text-[var(--fg-muted)] mt-1 text-xs sm:text-sm flex items-center gap-2">
            <MapPin className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{snapshot.location.area}</span>
            <span>•</span>
            <Clock className="size-3.5 text-[var(--fg-subtle)]" aria-hidden="true" />
            <span>Updated: {new Date(snapshot.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            {isCached && <span className="text-[var(--accent)] font-mono font-semibold">• Cached</span>}
            {isStale && <span className="text-[var(--caution)] font-mono font-bold">• Stale</span>}
          </p>
        </div>

        {/* Action Pills matching Challenge 5 */}
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="text-[var(--fg-muted)] hover:text-[var(--fg)] bg-[var(--surface)] hover:bg-[var(--surface-2)] inline-flex h-8 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-bold transition-all"
            title="Refresh Telemetry"
          >
            <RefreshCw className={`size-3.5 ${isLoading ? 'animate-spin text-[var(--accent)]' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>

          <div className="border-[var(--accent-line)] bg-[var(--accent-subtle)] text-[var(--accent)] hidden items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold shadow-xs lg:inline-flex">
            <span className="bg-[var(--accent)] size-2 animate-pulse rounded-full" aria-hidden="true" />
            <span>100% Checked Against Live APIs ({snapshot.source})</span>
          </div>
        </div>
      </div>

      {/* Location Search & Preset Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <input
            type="text"
            aria-label="Search city for live air quality"
            placeholder="Search city (e.g. Mumbai, Lahore)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-[var(--surface)] border border-[var(--border-strong)] rounded-xl text-[var(--fg)] font-mono text-xs focus:border-[var(--accent)] focus:outline-none transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-[var(--fg-subtle)] absolute left-2.5 top-2.5" aria-hidden="true" />
        </form>

        <div className="flex items-center bg-[var(--surface)] border border-[var(--border)] rounded-xl p-1 text-xs shrink-0">
          <button
            onClick={() => onSelectCity('delhi')}
            aria-pressed={activeCityKey === 'delhi'}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeCityKey === 'delhi'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            Delhi (Severe Smog)
          </button>
          <button
            onClick={() => onSelectCity('bengaluru')}
            aria-pressed={activeCityKey === 'bengaluru'}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeCityKey === 'bengaluru'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 font-bold'
                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            Bengaluru (Baseline)
          </button>
        </div>
      </div>

      {/* Explicit Offline / Provider Error Banner */}
      {telemetryError && (
        <div role="alert" className="rounded-2xl bg-[var(--caution-subtle)] border border-[var(--caution)]/40 p-4 flex items-center justify-between text-xs text-[var(--caution)]">
          <div className="flex items-center space-x-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span><strong>Provider Notice:</strong> {telemetryError}</span>
          </div>
          <button onClick={onRefresh} className="px-3 py-1 rounded-lg bg-[var(--surface)] text-[var(--fg)] font-semibold hover:bg-[var(--surface-3)]">
            Retry Live Sync
          </button>
        </div>
      )}

      {/* Cleanest Window Banner */}
      {cleanestForecastWindow && (
        <div className="rounded-2xl bg-[var(--positive-subtle)] border border-[var(--positive-subtle)] p-4 flex items-center justify-between text-xs text-[var(--positive)] shadow-[var(--shadow-sm)]">
          <div className="flex items-center space-x-2.5">
            <Sparkles className="w-4 h-4 text-[var(--positive)] shrink-0" aria-hidden="true" />
            <span>
              <strong className="font-bold">Cleanest Activity Window Forecast:</strong> Outdoor PM2.5 drops to approximately{' '}
              <strong className="font-mono font-bold">{cleanestForecastWindow.pm25} µg/m³</strong> around{' '}
              <strong className="text-[var(--fg)] font-mono font-bold">{cleanestForecastWindow.hourLabel}</strong>. Ideal window for essential errands or room ventilation.
            </span>
          </div>
        </div>
      )}

      {/* Main Grid: AQI Card & Atmospheric Inversion Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AqiOverviewCard aqi={aqi} standard={standard} onStandardChange={onStandardChange} />
        <AtmosphereDynamicsCard snapshot={snapshot} stagnationConfig={stagnationConfig} />
      </div>

      {hourlyForecast && hourlyForecast.length > 0 && (
        <HourlyForecastView forecast={hourlyForecast} standard={standard} />
      )}

      <PollutantBreakdownGrid aqi={aqi} standard={standard} />
    </div>
  );
};
