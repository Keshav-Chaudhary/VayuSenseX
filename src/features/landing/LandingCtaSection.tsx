import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface LandingCtaSectionProps {
  onEnterDashboard: () => void;
}

export const LandingCtaSection: React.FC<LandingCtaSectionProps> = ({ onEnterDashboard }) => (
  <section className="bg-[var(--surface)] relative overflow-hidden border-t border-[var(--border)]">
    <div className="bg-[var(--surface-2)] absolute inset-0 -z-20" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_var(--accent-subtle)_0%,_transparent_70%)] opacity-40"
    />

    <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
      <div className="border-[var(--accent-line)] bg-[var(--accent-subtle)] text-[var(--accent)] mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-bold tracking-widest uppercase">
        <Sparkles className="size-3.5" aria-hidden="true" />
        Ready to breathe easier
      </div>

      <h2 className="text-[var(--fg)] text-3xl font-black tracking-tight uppercase drop-shadow-sm sm:text-5xl">
        Master your daily air.
        <br />
        <span className="text-[var(--accent)]">Protect every breath.</span>
      </h2>

      <p className="text-[var(--fg-muted)] mx-auto mt-6 max-w-2xl text-base leading-relaxed font-medium sm:text-lg">
        Launch VayuSenseX now. Experience live atmospheric telemetry, verified room purifier sizing,
        clean-corridor commute routing, and fact-checked Gemini guidance.
      </p>

      <div className="mt-8 flex justify-center sm:mt-10">
        <button
          type="button"
          onClick={onEnterDashboard}
          className="group relative inline-flex h-14 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-[var(--accent)] px-10 text-base font-bold text-white shadow-[0_0_30px_var(--accent-line)] transition-all hover:scale-105 hover:bg-[var(--accent-strong)] hover:shadow-[0_0_40px_var(--accent-line)] sm:h-16 sm:px-12 sm:text-lg"
        >
          <span>Launch VayuSenseX Workspace</span>
          <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1 sm:size-6" />
        </button>
      </div>
    </div>
  </section>
);
