import React, { useState } from 'react';
import { Gauge, Calendar, Home, Bot, Check } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

interface JourneyStep {
  readonly step: string;
  readonly title: string;
  readonly icon: React.ElementType;
  readonly tag: string;
  readonly description: string;
  readonly details: readonly string[];
}

const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    step: '01',
    title: 'Live Air & Boundary Layer Telemetry',
    icon: Gauge,
    tag: 'Live Sync',
    description:
      'Pulls real-time Copernicus CAMS and Open-Meteo particulate, gas, wind, and boundary-layer height readings for any city—automatically detecting trapped winter smog inversions.',
    details: [
      'Dual India (CPCB NAQI) & US EPA 2024 AQI scale interpolation',
      'Boundary-layer height & surface wind stagnation diagnostics',
      'Explicit offline fallback notice with 15-minute local caching',
    ],
  },
  {
    step: '02',
    title: 'Personalized Household & Daily Plan',
    icon: Calendar,
    tag: 'Zero Drift',
    description:
      'Models your family members, sensitivities, and daily activities locally in your browser, shifting flexible outdoor exercise away from morning inversion peaks into clean midday windows.',
    details: [
      'Age-weighted breathing rates (Child, Adult, Older Adult)',
      'Hourly diurnal forecast window optimization',
      'Local-first privacy storage with SHA-256 JSON export',
    ],
  },
  {
    step: '03',
    title: 'Indoor Purifier & Clean Route Optimizer',
    icon: Home,
    tag: 'Physics Engine',
    description:
      'Solves room-by-room HEPA CADR sizing and single-zone ODE mass balance alongside a 3-way Dijkstra router comparing inhaled particulate dose across metro, EV, cycling, and driving.',
    details: [
      'Analytical ODE solver for steady-state indoor PM2.5 & 90% cleanup time',
      'Affordable DIY MERV-13 box-fan filter CADR estimator',
      'Well-to-wheel CO2e savings & anti-double-counting impact ledger',
    ],
  },
  {
    step: '04',
    title: 'Fact-Checked GenAI Clean Air Copilot',
    icon: Bot,
    tag: 'Fact-ID Grounded',
    description:
      'Google Gemini 2.5 Flash translates live telemetry and household plans into plain-language guidance—strictly validated against an immutable Fact Registry with deterministic offline fallback.',
    details: [
      'Server-side Express 5 gateway with zero client API key exposure',
      'Fact-ID mathematical grounding validator (+-5% tolerance)',
      'SHA-256 LRU response caching for sub-millisecond repeat queries',
    ],
  },
] as const;

export const JourneySection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const stepData = JOURNEY_STEPS[activeStep] ?? JOURNEY_STEPS[0]!;
  const ActiveIcon = stepData.icon;

  return (
    <section className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-3 text-xs font-black tracking-[0.2em] text-[var(--accent)] uppercase">
            Workflow Architecture
          </div>
          <h2 className="text-[var(--fg)] text-3xl font-black tracking-tight sm:text-5xl">
            From raw air readings to safe daily choices in 4 steps.
          </h2>
          <p className="text-[var(--fg-muted)] mt-4 text-base sm:text-lg">
            Every recommendation is computed deterministically before AI explains it in plain words.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                    isSelected
                      ? 'bg-[var(--surface-2)] border-[var(--accent)] shadow-[var(--shadow-md)]'
                      : 'bg-[var(--surface)]/60 border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${
                    isSelected
                      ? 'bg-[var(--accent-subtle)] border-[var(--accent-line)] text-[var(--accent)]'
                      : 'bg-[var(--surface-3)] border-[var(--border)] text-[var(--fg-subtle)]'
                  }`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-[var(--accent)]">
                        STEP {item.step}
                      </span>
                      <Badge tone={isSelected ? 'accent' : 'neutral'} size="sm">{item.tag}</Badge>
                    </div>
                    <div className="text-sm font-bold text-[var(--fg)] truncate mt-0.5">{item.title}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[var(--surface-2)] rounded-3xl border border-[var(--border)] p-8 shadow-[var(--shadow-md)] space-y-6">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--accent-subtle)] border border-[var(--accent-line)] text-[var(--accent)]">
                <ActiveIcon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-mono font-bold text-[var(--accent)] uppercase">
                  Step {stepData.step} • {stepData.tag}
                </span>
                <h3 className="text-2xl font-black text-[var(--fg)]">{stepData.title}</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
              {stepData.description}
            </p>
            <ul className="space-y-3 border-t border-[var(--border)] pt-5">
              {stepData.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5 text-sm text-[var(--fg)]">
                  <Check className="size-4 text-[var(--positive)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
