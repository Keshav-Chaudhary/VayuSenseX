import React, { useState } from 'react';
import { Wind, ArrowRight, Search, Layers } from 'lucide-react';
import { EnvironmentalSnapshot, AQIStandard } from '../../domain/types';
import { PillarGrid } from './PillarGrid';
import { JourneySection } from './JourneySection';
import { LandingCtaSection } from './LandingCtaSection';

interface LandingPageProps {
  onEnterDashboard: () => void;
  snapshot: EnvironmentalSnapshot;
  standard: AQIStandard;
  onStandardChange: (standard: AQIStandard) => void;
}

const CITY_QUICK_CHIPS = ['Delhi NCR', 'Bengaluru', 'Mumbai'] as const;

export const LandingPage: React.FC<LandingPageProps> = ({
  onEnterDashboard,
  snapshot,
  standard,
  onStandardChange,
}) => {
  const [quickQuery, setQuickQuery] = useState('');
  const aqiResult = standard === 'CPCB' ? snapshot.cpcbAqi : snapshot.usEpaAqi;

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    onEnterDashboard();
  };

  return (
    <div className="relative overflow-hidden bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/4 -z-10 h-[520px] w-[620px] rounded-full bg-[var(--accent)] opacity-10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-4 -z-10 h-[400px] w-[500px] rounded-full bg-teal-500/10 blur-[130px]"
      />

      {/* Hero Section matching Challenge 5 */}
      <section className="relative pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="stagger flex flex-col justify-center lg:col-span-6 xl:col-span-6">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent-line)] bg-[var(--accent-subtle)] px-3.5 py-1.5 shadow-[0_0_15px_var(--accent-subtle)] backdrop-blur-md">
                <svg aria-hidden="true" className="size-3.5 fill-[var(--accent)]" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
                <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase sm:text-[11px]">
                  <span className="text-[var(--fg-muted)]">URBAN AIR QUALITY</span>
                  <span className="text-[var(--accent)]">MADE SIMPLE</span>
                </div>
              </div>

              <h1 className="text-[var(--fg)] text-3xl leading-[1.08] font-black tracking-tight sm:text-5xl xl:text-[56px] 2xl:text-[62px]">
                GenAI Air
                <br />
                <span className="bg-gradient-to-r from-[var(--accent)] via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                  Protection
                </span>{' '}
                Assistant
              </h1>

              <p className="text-[var(--fg-muted)] mt-4 max-w-[540px] text-xs leading-relaxed sm:text-sm md:text-base">
                The calm, evidence-grounded workspace for families and urban commuters. Check live
                CPCB &amp; US EPA air quality, optimize safe outdoor windows, size room purifiers,
                and plan lower-pollution routes in minutes.
              </p>

              {/* Inline Quick-Launch Command Bar */}
              <form onSubmit={handleLaunch} className="mt-6">
                <div className="group bg-[var(--surface)]/90 relative flex items-center rounded-2xl border border-[var(--border-strong)] p-1.5 shadow-[var(--shadow-md)] backdrop-blur-xl transition-all focus-within:border-[var(--accent)]">
                  <div className="text-[var(--fg-subtle)] flex pl-3">
                    <Search className="size-4 group-focus-within:text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <input
                    type="text"
                    aria-label="Enter city or air quality question"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder="Check city air or ask e.g. Delhi NCR morning walk..."
                    className="w-full bg-transparent px-3 py-2 text-xs text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    id="hero-launch-btn"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[var(--accent-strong)] sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <span>Check Your Air</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[var(--fg-subtle)] font-medium">Try:</span>
                {CITY_QUICK_CHIPS.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      setQuickQuery(city);
                      onEnterDashboard();
                    }}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 text-[11px] font-semibold text-[var(--fg-muted)] hover:border-[var(--accent-line)] hover:text-[var(--fg)] transition-colors"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Live Air Quality Card */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="group bg-[var(--surface-2)] text-[var(--fg)] relative overflow-hidden rounded-3xl border border-[var(--border)] p-6 sm:p-7 shadow-[var(--shadow-md)] transition-all hover:border-[var(--accent-line)]">
                <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[var(--accent)] font-bold tracking-wider">
                      Live Air Check
                    </span>
                    <h2 className="text-xl font-black text-[var(--fg)] tracking-tight">{snapshot.location.city}</h2>
                    <p className="text-xs text-[var(--fg-subtle)]">{snapshot.location.area}</p>
                  </div>

                  <div
                    role="group"
                    aria-label="AQI Standard Selection"
                    className="flex items-center bg-[var(--surface-3)] p-0.5 rounded-full border border-[var(--border)] text-xs"
                  >
                    <button
                      aria-pressed={standard === 'CPCB'}
                      onClick={() => onStandardChange('CPCB')}
                      className={`px-2.5 py-1 rounded-full font-bold text-[11px] transition-all ${
                        standard === 'CPCB' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--fg-muted)]'
                      }`}
                    >
                      CPCB
                    </button>
                    <button
                      aria-pressed={standard === 'USEPA'}
                      onClick={() => onStandardChange('USEPA')}
                      className={`px-2.5 py-1 rounded-full font-bold text-[11px] transition-all ${
                        standard === 'USEPA' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--fg-muted)]'
                      }`}
                    >
                      US EPA
                    </button>
                  </div>
                </div>

                <div className="py-6 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[var(--fg-subtle)] font-medium">Current Air Quality Score</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-6xl font-black font-mono tracking-tight tnum" style={{ color: aqiResult.categoryColor }}>
                        {aqiResult.aqi}
                      </span>
                      <span className="text-xs text-[var(--fg-subtle)] font-mono">/ 500</span>
                    </div>
                    <div
                      className="inline-block mt-2.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs"
                      style={{
                        backgroundColor: `${aqiResult.categoryColor}20`,
                        color: aqiResult.categoryColor,
                        border: `1px solid ${aqiResult.categoryColor}50`,
                      }}
                    >
                      {aqiResult.categoryLabel}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[var(--fg-subtle)] font-medium">Main Pollutant</span>
                    <p className="text-2xl font-bold font-mono text-[var(--accent)] uppercase mt-1">
                      {aqiResult.dominantPollutant.toUpperCase()}
                    </p>
                    <p className="text-xs text-[var(--fg-muted)] mt-1 font-mono">{snapshot.pollutants.pm25} µg/m³</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--surface-3)] border border-[var(--border)] space-y-2 text-xs">
                  <div className="flex justify-between items-center text-[var(--fg-muted)]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Layers className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Smog Ceiling Height:</span>
                    </span>
                    <span className="font-mono font-bold text-amber-300">
                      {snapshot.weather.boundaryLayerHeight} m (Low Trap)
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[var(--fg-muted)]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Wind className="size-3.5 text-teal-400" aria-hidden="true" />
                      <span>Surface Wind:</span>
                    </span>
                    <span className="font-mono text-[var(--fg)]">
                      {snapshot.weather.windSpeed} km/h ({(snapshot.weather.windSpeed ?? 0) < 6 ? 'Calm' : 'Breezy'})
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onEnterDashboard}
                  className="w-full mt-5 py-3 rounded-xl bg-[var(--accent-subtle)] hover:bg-[var(--accent)] hover:text-white border border-[var(--accent-line)] text-[var(--accent)] text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <span>Open Full Air Quality &amp; Daily Planner</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PillarGrid />
      <JourneySection />
      <LandingCtaSection onEnterDashboard={onEnterDashboard} />
    </div>
  );
};
