import React from 'react';
import { HeartPulse, Bike, Home } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const PillarGrid: React.FC = React.memo(() => {
  return (
    <section
      id="features-section"
      aria-labelledby="modes-heading"
      className="mx-auto max-w-7xl overflow-hidden px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <div className="mb-3 text-xs font-black tracking-[0.2em] text-[var(--accent)] uppercase">
          Tailored Protection Modes
        </div>
        <h2
          id="modes-heading"
          className="text-[var(--fg)] text-3xl font-black tracking-tight sm:text-5xl"
        >
          Three Thoughtfully Differentiated Modes
        </h2>
        <p className="text-[var(--fg-muted)] mt-4 text-base leading-relaxed sm:text-lg">
          Every household and commuter faces different air risks. VayuSenseX adapts guidance across
          vulnerable family care, cleaner transit routes, and indoor air purification.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Mode 01: Sensitive Family Care */}
        <div className="group bg-[var(--surface-2)] relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-faint)] p-8 shadow-[var(--shadow-sm)] transition-all hover:border-[var(--accent-line)] hover:shadow-[var(--shadow-md)]">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[var(--accent-subtle)] blur-[70px] transition-all group-hover:scale-150"
          />
          <div>
            <span className="bg-[var(--surface-3)] text-[var(--accent)] relative mb-6 flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] shadow-inner">
              <HeartPulse className="size-6" aria-hidden="true" />
            </span>
            <div className="text-[var(--accent)] mb-2 text-xs font-bold tracking-wider uppercase">
              Mode 01
            </div>
            <h3 className="text-[var(--fg)] text-2xl font-bold">Sensitive Family Care</h3>
            <p className="text-[var(--fg-muted)] mt-3 text-sm leading-relaxed">
              Daily routine scheduling for children, seniors, and asthma care—shifting outdoor play
              and errands out of morning inversion peaks into midday clean-air windows.
            </p>
          </div>
          <div className="text-[var(--fg-subtle)] mt-8 flex items-center justify-between border-t border-[var(--border-strong)]/60 pt-4 text-xs font-semibold">
            <span>Age-Weighted Breathing Math</span>
            <Badge tone="accent">Family Safe</Badge>
          </div>
        </div>

        {/* Mode 02: Safer Commutes */}
        <div className="group bg-[var(--surface-2)] relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-faint)] p-8 shadow-[var(--shadow-sm)] transition-all hover:border-[var(--accent-line)] hover:shadow-[var(--shadow-md)]">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[var(--caution-subtle)] blur-[70px] transition-all group-hover:scale-150"
          />
          <div>
            <span className="bg-[var(--surface-3)] text-[var(--caution)] relative mb-6 flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] shadow-inner">
              <Bike className="size-6" aria-hidden="true" />
            </span>
            <div className="text-[var(--caution)] mb-2 text-xs font-bold tracking-wider uppercase">
              Mode 02
            </div>
            <h3 className="text-[var(--fg)] text-2xl font-bold">Safer Commuter Routes</h3>
            <p className="text-[var(--fg-muted)] mt-3 text-sm leading-relaxed">
              Multi-modal corridor routing comparing metro, sealed EV cabins, and tree-lined
              greenways against heavy diesel highways by inhaled particulate dose.
            </p>
          </div>
          <div className="text-[var(--fg-subtle)] mt-8 flex items-center justify-between border-t border-[var(--border-strong)]/60 pt-4 text-xs font-semibold">
            <span>Dijkstra Corridor Router</span>
            <Badge tone="caution">Lower Dose</Badge>
          </div>
        </div>

        {/* Mode 03: Clean Indoor Sanctuary */}
        <div className="group bg-[var(--surface-2)] relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-faint)] p-8 shadow-[var(--shadow-sm)] transition-all hover:border-[var(--accent-line)] hover:shadow-[var(--shadow-md)]">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[var(--positive-subtle)] blur-[70px] transition-all group-hover:scale-150"
          />
          <div>
            <span className="bg-[var(--surface-3)] text-[var(--positive)] relative mb-6 flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] shadow-inner">
              <Home className="size-6" aria-hidden="true" />
            </span>
            <div className="text-[var(--positive)] mb-2 text-xs font-bold tracking-wider uppercase">
              Mode 03
            </div>
            <h3 className="text-[var(--fg)] text-2xl font-bold">Clean Indoor Sanctuary</h3>
            <p className="text-[var(--fg-muted)] mt-3 text-sm leading-relaxed">
              Room-by-room purifier CADR sizing, single-zone mass-balance clearance time, smart
              window ventilation alerts, and $40 DIY box-fan filter blueprints.
            </p>
          </div>
          <div className="text-[var(--fg-subtle)] mt-8 flex items-center justify-between border-t border-[var(--border-strong)]/60 pt-4 text-xs font-semibold">
            <span>5.0 ACH Smog Target</span>
            <Badge tone="positive">Room Sizing</Badge>
          </div>
        </div>
      </div>
    </section>
  );
});
