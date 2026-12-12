import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Shield, Sparkles } from 'lucide-react';
import { ACQUISITION_PLANS, AcquisitionPlan } from '../data/properties';
import { ARCHITECTURAL_EASE, Reveal } from './MotionPrimitives';

interface PricingProps {
  onSelectPlan: (plan: AcquisitionPlan) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const [audience, setAudience] = useState<'homebuyer' | 'investor'>('homebuyer');

  const visiblePlans = ACQUISITION_PLANS.filter((p) => p.audience === audience);

  return (
    <section
      id="pricing"
      className="relative border-t border-[#E2DDD4] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9A7230] uppercase">
            <Shield className="h-3.5 w-3.5" />
            <span>Zero Hidden Fees · Transparent Structures</span>
          </div>
          <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#0F171A] sm:text-5xl">
            Acquisition Plans Built Around
            <br />
            <span className="italic text-[#8C6828]">Your Capital Timeline.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#576164]">
            Whether acquiring a generational family residence or structuring an income-producing
            property portfolio, choose the service that fits. Fees are always quoted in writing first.
          </p>

          {/* Animated Audience Toggle */}
          <div className="mt-8 inline-flex rounded-full border border-[#DFD8CC] bg-[#F7F5F0] p-1.5 shadow-2xs">
            {(['homebuyer', 'investor'] as const).map((tab) => {
              const isActive = audience === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setAudience(tab)}
                  className={`relative rounded-full px-6 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[#4D575A] hover:text-[#0F171A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricingAudiencePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0F171A]"
                    />
                  )}
                  <span className="relative z-10">
                    {tab === 'homebuyer'
                      ? 'Homebuyers & Families'
                      : 'Investors & Portfolios'}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Plans Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={audience}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
            className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch"
          >
            {visiblePlans.map((plan) => {
              const isFeatured = Boolean(plan.popular);
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-[28px] p-7 transition-all duration-300 sm:p-8 ${
                    isFeatured
                      ? 'border-2 border-[#C69C53] bg-[#0F171A] text-white shadow-[0_28px_70px_rgba(15,23,26,0.22)] lg:-translate-y-2'
                      : 'border border-[#E2DDD4] bg-[#FBFBF9] text-[#0F171A] hover:border-[#C69C53]/70 hover:bg-white hover:shadow-[0_18px_45px_rgba(15,23,26,0.07)]'
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C69C53] px-4 py-1 text-[11px] font-bold tracking-wider text-[#0F171A] uppercase shadow-md">
                        <Sparkles className="h-3 w-3" />
                        Most Chosen Program
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                          isFeatured
                            ? 'bg-white/10 text-[#E6C587]'
                            : 'bg-[#153B34]/8 text-[#153B34]'
                        }`}
                      >
                        {plan.commission}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-serif text-3xl font-medium tracking-tight ${
                        isFeatured ? 'text-white' : 'text-[#0F171A]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isFeatured ? 'text-white/70' : 'text-[#5C6568]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    {/* Payment Schedule Box */}
                    <div
                      className={`mt-6 rounded-2xl p-4 ${
                        isFeatured
                          ? 'border border-white/12 bg-white/[0.06]'
                          : 'border border-[#EAE4DA] bg-white'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-semibold tracking-wider uppercase ${
                          isFeatured ? 'text-[#D5AF6D]' : 'text-[#8C6828]'
                        }`}
                      >
                        Payment Schedule
                      </div>
                      <div
                        className={`mt-1 font-mono text-sm font-semibold ${
                          isFeatured ? 'text-white' : 'text-[#0F171A]'
                        }`}
                      >
                        {plan.paymentStructure}
                      </div>
                      {plan.highlight && (
                        <div className="mt-1.5 text-xs font-medium text-emerald-300">
                          ★ {plan.highlight}
                        </div>
                      )}
                    </div>

                    <div
                      className={`mt-5 text-xs font-medium ${
                        isFeatured ? 'text-white/60' : 'text-[#6A7376]'
                      }`}
                    >
                      Best suited for: {plan.idealFor}
                    </div>

                    {/* Feature List */}
                    <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm leading-snug"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isFeatured
                                ? 'bg-[#C69C53]/20 text-[#E6C587]'
                                : 'bg-[#153B34]/10 text-[#153B34]'
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span
                            className={
                              isFeatured ? 'text-white/85' : 'text-[#3B4548]'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan)}
                      className={`group flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                        isFeatured
                          ? 'bg-[#C69C53] text-[#0F171A] hover:bg-[#D5AF6D]'
                          : 'bg-[#0F171A] text-white hover:bg-[#1B2B31]'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Guarantee Note */}
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5E0D7] bg-[#F9F8F6] px-6 py-4 text-center sm:flex-row sm:text-left">
            <div className="text-xs leading-relaxed text-[#4D575A] sm:text-sm">
              <strong className="font-semibold text-[#0F171A]">
                Fee Clarity:
              </strong>{' '}
              Your commission, marketing spend and campaign length are agreed in your agency agreement before we start.
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-[#153B34]">
              Agreed in Writing
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
