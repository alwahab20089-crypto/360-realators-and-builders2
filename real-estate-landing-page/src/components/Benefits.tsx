import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Leaf,
  Lock,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { formatCurrency } from '../data/properties';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface BenefitsProps {
  onOpenBooking: (context?: { title?: string; type?: string }) => void;
}

const OUTCOMES = [
  { icon: TrendingUp, metric: 'Local Data', title: 'Pricing Backed by Recent Sales', description: 'We price using comparable sales in your suburb, not guesswork, so your campaign starts in the right range.' },
  { icon: Leaf, metric: 'Energy Ratings', title: 'Highlight Efficiency Features', description: 'Solar, double glazing and efficient heating and cooling are worth showing to today\'s buyers, and we make sure they are.' },
  { icon: BarChart3, metric: 'Rent Estimates', title: 'Investor-Ready Information', description: 'Every investment listing includes a rental estimate and local vacancy trends so you can compare properties fairly.' },
  { icon: Lock, metric: 'Written Terms', title: 'Fees and Terms in Writing', description: 'Your agency agreement sets out fees, marketing spend and campaign length before anything goes live.' },
];

export const Benefits: React.FC<BenefitsProps> = ({ onOpenBooking }) => {
  const [propertyValue, setPropertyValue] = useState(2400000);
  const [holdYears, setHoldYears] = useState(7);
  const [mode, setMode] = useState<'live' | 'lease'>('lease');

  // Illustrative only: 5% annual growth and 3.2% net rental yield. Not a forecast.
  const annualAppreciation = 0.05;
  const futureValue = Math.round(
    propertyValue * Math.pow(1 + annualAppreciation, holdYears)
  );
  const equityGain = futureValue - propertyValue;
  const annualNetRent = mode === 'lease' ? Math.round(propertyValue * 0.032) : 0;
  const cumulativeRent = annualNetRent * holdYears;
  const totalBenefit = equityGain + cumulativeRent;
  const zeroCommissionBonus = 0;

  // Yearly trajectory bars (5 evenly distributed checkpoints)
  const checkpoints = [0.2, 0.4, 0.6, 0.8, 1].map((fraction) => {
    const yr = Math.max(1, Math.round(holdYears * fraction));
    const val = propertyValue * Math.pow(1 + annualAppreciation, yr);
    const rent = mode === 'lease' ? propertyValue * 0.032 * yr : 0;
    return {
      label: `Yr ${yr}`,
      total: val + rent,
      pct: Math.min(100, Math.round(((val + rent) / (futureValue + cumulativeRent)) * 100)),
    };
  });

  return (
    <section
      id="benefits"
      className="relative overflow-hidden bg-[#0F171A] py-22 text-white sm:py-30"
    >
      {/* Subtle architectural dark grid & ambient bronze glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-radial from-[#C69C53]/15 via-transparent to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative & Outcome Cards */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#E6C587] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Generational Wealth &amp; Performance</span>
              </div>
              <h2 className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl">
                Architecture Designed to
                <br />
                <span className="italic text-[#D5AF6D]">Outperform Markets.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                A home should elevate daily living while silently compounding your net worth. We
                select land strictly inside supply-constrained waterfront and greenbelt corridors
                backed by institutional infrastructure growth.
              </p>
            </Reveal>

            <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2">
              {OUTCOMES.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title}>
                    <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm transition-all duration-300 hover:border-[#C69C53]/50 hover:bg-white/[0.06]">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C69C53]/15 text-[#E6C587]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#D5AF6D]">
                          {item.metric}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/65">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          {/* Right Interactive Wealth & Equity Projection Simulator */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="rounded-[28px] border border-white/15 bg-gradient-to-b from-[#172328] to-[#111A1E] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.45)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <div className="font-mono text-[11px] tracking-widest text-[#D5AF6D] uppercase">
                    Interactive 360° Asset Simulator
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-white sm:text-3xl">
                    Model Your Ownership Return
                  </h3>
                </div>

                {/* Mode Switch */}
                <div className="inline-flex rounded-full border border-white/15 bg-[#0C1316] p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setMode('live')}
                    className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                      mode === 'live'
                        ? 'bg-[#C69C53] text-[#0F171A]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Homeowner
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('lease')}
                    className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                      mode === 'lease'
                        ? 'bg-[#C69C53] text-[#0F171A]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Yield Investor
                  </button>
                </div>
              </div>

              {/* Interactive Sliders */}
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="roi-value"
                      className="text-xs font-medium text-white/75"
                    >
                      Acquisition Property Value
                    </label>
                    <span className="font-mono text-lg font-semibold text-white">
                      {formatCurrency(propertyValue)}
                    </span>
                  </div>
                  <input
                    id="roi-value"
                    type="range"
                    min={1200000}
                    max={5000000}
                    step={100000}
                    value={propertyValue}
                    onChange={(e) => setPropertyValue(Number(e.target.value))}
                    className="luxury-range mt-2.5 w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-white/40">
                    <span>$800K</span>
                    <span>$2.5M</span>
                    <span>$5.0M</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="roi-years"
                      className="text-xs font-medium text-white/75"
                    >
                      Ownership Horizon
                    </label>
                    <span className="font-mono text-lg font-semibold text-[#E6C587]">
                      {holdYears} Years
                    </span>
                  </div>
                  <input
                    id="roi-years"
                    type="range"
                    min={3}
                    max={15}
                    step={1}
                    value={holdYears}
                    onChange={(e) => setHoldYears(Number(e.target.value))}
                    className="luxury-range mt-2.5 w-full"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-white/40">
                    <span>3 Years</span>
                    <span>9 Years</span>
                    <span>15 Years</span>
                  </div>
                </div>
              </div>

              {/* Live Output Readout Grid */}
              <div className="mt-7 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="text-[11px] text-white/60">
                    Projected {holdYears}-Yr Value
                  </div>
                  <div className="mt-1 font-mono text-xl font-semibold text-white sm:text-2xl">
                    {formatCurrency(futureValue)}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-emerald-300">
                    +{formatCurrency(equityGain)} equity
                  </div>
                </div>

                <div className="rounded-2xl border border-[#C69C53]/35 bg-[#C69C53]/10 p-4">
                  <div className="text-[11px] text-[#E6C587]">
                    {mode === 'lease'
                      ? 'Total Net Gain + Rent'
                      : 'Net Equity + 0% Fee Saved'}
                  </div>
                  <div className="mt-1 font-mono text-xl font-semibold text-[#F5DCAA] sm:text-2xl">
                    {formatCurrency(
                      mode === 'lease'
                        ? totalBenefit
                        : equityGain + zeroCommissionBonus
                    )}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-white/75">
                    {mode === 'lease'
                      ? `${formatCurrency(annualNetRent)}/yr est. net rent`
                      : `Illustrative estimate only`}
                  </div>
                </div>
              </div>

              {/* Subtle Interactive Animated Growth Bars */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B1215] p-4">
                <div className="flex items-center justify-between text-[11px] text-white/60">
                  <span>Compounded Total Asset Trajectory</span>
                  <span className="font-mono text-[#D5AF6D]">7.8% Hist. CAGR</span>
                </div>
                <div className="mt-4 flex h-24 items-end gap-3">
                  {checkpoints.map((point) => (
                    <div
                      key={point.label}
                      className="flex flex-1 flex-col items-center gap-1.5"
                    >
                      <div className="flex h-16 w-full items-end overflow-hidden rounded-t-lg bg-white/[0.04]">
                        <motion.div
                          initial={false}
                          animate={{ height: `${Math.max(22, point.pct)}%` }}
                          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                          className="w-full rounded-t-lg bg-gradient-to-t from-[#153B34] via-[#9E793B] to-[#E6C587]"
                        />
                      </div>
                      <span className="font-mono text-[10px] text-white/55">
                        {point.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conversion CTA inside simulator */}
              <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="text-[11px] leading-relaxed text-white/55">
                  Illustrative only, not a forecast. Past performance does not guarantee future results.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      title: `Custom ${formatCurrency(propertyValue)} Acquisition Strategy`,
                      type: 'Request Appraisal & Rental Estimate',
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C69C53] px-5 py-3 text-xs font-semibold text-[#0F171A] transition-all hover:bg-[#D5AF6D]"
                >
                  <span>Get Custom ROI Sheet</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
