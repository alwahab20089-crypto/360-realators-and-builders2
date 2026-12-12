import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Property, PropertyCategory } from '../data/properties';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import { SITE } from '../config/site';

interface HeroProps {
  featuredProperty: Property;
  onSelectProperty: (property: Property) => void;
  onQuickSearch: (filters: {
    category: PropertyCategory;
    maxPrice: number | null;
    status: string;
  }) => void;
  onOpenBooking: (context?: { title?: string; type?: string }) => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredProperty,
  onSelectProperty,
  onQuickSearch,
  onOpenBooking,
}) => {
  const [category, setCategory] = useState<PropertyCategory>('All');
  const [budget, setBudget] = useState<string>('any');
  const [status, setStatus] = useState<string>('All');

  const handleFindSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const maxPrice =
      budget === '2m'
        ? 2000000
        : budget === '3m'
        ? 3000000
        : budget === '5m'
        ? 5000000
        : null;
    onQuickSearch({ category, maxPrice, status });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F9F8F6] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural blueprint background & warm golden aura */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-radial from-[#D5AF6D]/20 via-[#D5AF6D]/5 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-radial from-[#153B34]/10 via-transparent to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD7C8] bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#7A5B23] uppercase shadow-2xs backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#B98E46] animate-pulse" />
              <span>Local Agents · Free Appraisals</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className="mt-6 font-serif text-[2.75rem] leading-[1.04] font-medium tracking-[-0.02em] text-[#0F171A] sm:text-6xl lg:text-[4.15rem]"
            >
              Residences Built for{' '}
              <span className="italic text-[#8C6828]">Generations.</span>
              <br />
              Owned With Clarity.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: ARCHITECTURAL_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#4D575A] sm:text-lg"
            >
              {SITE.name} helps Australians sell, buy and invest with clear advice, honest price guidance and campaigns built around your property and suburb.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#showcase"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F171A] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(15,23,26,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A292E] active:scale-[0.98]"
              >
                <span>Explore Signature Portfolio</span>
                <ArrowRight className="h-4 w-4 text-[#D5AF6D] transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    title: 'Live 360° Guided Walkthrough',
                    type: 'Live 360° Virtual Walkthrough',
                  })
                }
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#D9D2C5] bg-white/90 px-6 py-4 text-sm font-semibold text-[#0F171A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B98E46] hover:bg-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F171A]/8 text-[#9A7230] transition-colors group-hover:bg-[#B98E46] group-hover:text-white">
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </span>
                <span>Book 360° Private Tour</span>
              </button>
            </motion.div>

            {/* Reassurance Micro-Proof Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: ARCHITECTURAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E2DDD4] pt-6 text-xs font-medium text-[#4D575A]"
            >
              <div className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#153B34]" />
                <span>Licensed Local Agents</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#153B34]" />
                <span>98.4% On-Time Handover Record</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#B98E46]" />
                <span>10-Yr Structural Guarantee</span>
              </div>
            </motion.div>
          </div>

          {/* Right Architectural Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: ARCHITECTURAL_EASE }}
            className="relative lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-[28px] border border-[#E2DDD4] bg-[#0F171A] p-2 shadow-[0_32px_80px_rgba(15,23,26,0.16)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] sm:aspect-[16/12]">
                <img
                  src="./images/hero-villa.jpg"
                  alt={`The Solis Cantilever Villa by ${SITE.name} at sunset`}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                {/* Soft cinematic dark edge gradient for legible glass overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F171A]/75 via-[#0F171A]/10 to-transparent" />

                {/* Top Floating Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="glass-dark inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-medium text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Flagship Release · For Sale
                  </span>
                  <span className="glass-dark hidden rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-[#E6C587] sm:inline-block">
                    {featuredProperty.reraId}
                  </span>
                </div>

                {/* Bottom Floating Property Preview Card */}
                <div className="absolute right-4 bottom-4 left-4">
                  <div className="glass-dark flex flex-col justify-between gap-3 rounded-2xl border border-white/15 p-4 text-white sm:flex-row sm:items-center sm:p-5">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono tracking-wider text-[#D5AF6D] uppercase">
                        <span>{featuredProperty.location}</span>
                        <span>•</span>
                        <span>{featuredProperty.sqft.toLocaleString()} M²</span>
                      </div>
                      <h2 className="mt-1 font-serif text-xl font-medium tracking-tight text-white sm:text-2xl">
                        {featuredProperty.title}
                      </h2>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 sm:border-t-0 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <div className="text-[10px] tracking-widest text-white/60 uppercase">
                          Direct Price
                        </div>
                        <div className="font-mono text-lg font-medium text-white">
                          {featuredProperty.priceLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProperty(featuredProperty)}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C69C53] text-[#0F171A] transition-transform duration-200 hover:scale-105 hover:bg-[#D5AF6D]"
                        aria-label={`Inspect ${featuredProperty.title}`}
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Ambient Floating KPI Pill */}
            <div className="animate-float-slow glass-light absolute -top-5 -right-3 hidden rounded-2xl border border-[#E2DDD4] px-4 py-3 shadow-[0_16px_40px_rgba(15,23,26,0.1)] xl:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#153B34] text-[#D5AF6D]">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold text-[#0F171A]">
                    21 Days
                  </div>
                  <div className="text-[11px] text-[#5C6568]">
                    Auction to Handover Gain
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Conversion Property Finder Dock */}
        <motion.form
          onSubmit={handleFindSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: ARCHITECTURAL_EASE }}
          className="mt-12 rounded-3xl border border-[#DFD9CE] bg-white/90 p-3 shadow-[0_20px_50px_rgba(15,23,26,0.07)] backdrop-blur-xl sm:mt-16 sm:p-4"
        >
          <div className="grid gap-3 md:grid-cols-12 md:items-center">
            <div className="rounded-2xl bg-[#F6F4EF] px-4 py-3 md:col-span-3">
              <label
                htmlFor="hero-category"
                className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#6A7376] uppercase"
              >
                <Building2 className="h-3.5 w-3.5 text-[#B98E46]" />
                Property Type
              </label>
              <select
                id="hero-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#0F171A] focus:outline-none"
              >
                <option value="All">All Signature Residences</option>
                <option value="Villas">Architectural Villas</option>
                <option value="Penthouses">Sky Penthouses</option>
                <option value="Urban Residences">Urban Duplexes</option>
                <option value="Commercial">Grade-A Commercial</option>
              </select>
            </div>

            <div className="rounded-2xl bg-[#F6F4EF] px-4 py-3 md:col-span-3">
              <label
                htmlFor="hero-budget"
                className="block text-[11px] font-semibold tracking-wider text-[#6A7376] uppercase"
              >
                Target Investment
              </label>
              <select
                id="hero-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#0F171A] focus:outline-none"
              >
                <option value="any">Any budget ($1M – $5M+)</option>
                <option value="2m">Up to $2,000,000</option>
                <option value="3m">Up to $3,000,000</option>
                <option value="5m">Up to $5,000,000</option>
              </select>
            </div>

            <div className="rounded-2xl bg-[#F6F4EF] px-4 py-3 md:col-span-3">
              <label
                htmlFor="hero-status"
                className="block text-[11px] font-semibold tracking-wider text-[#6A7376] uppercase"
              >
                Handover Timeline
              </label>
              <select
                id="hero-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#0F171A] focus:outline-none"
              >
                <option value="All">Any Possession Date</option>
                <option value="For Sale">For Sale Now</option>
                <option value="Auction">Auction (Early Equity)</option>
                <option value="Under Offer">Under Offer Units</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                className="flex h-full min-h-[58px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0F171A] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#19282E] active:scale-[0.98]"
              >
                <Search className="h-4 w-4 text-[#D5AF6D]" />
                <span>Match Available Units</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
};
