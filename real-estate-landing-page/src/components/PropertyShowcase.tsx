import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Calendar,
  Heart,
  MapPin,
  Maximize2,
  SlidersHorizontal,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  PROPERTIES,
  Property,
  PropertyCategory,
  formatCurrency,
} from '../data/properties';
import { ARCHITECTURAL_EASE, Reveal } from './MotionPrimitives';
import { SITE } from '../config/site';

const CATEGORIES: PropertyCategory[] = [
  'All',
  'Houses',
  'Apartments',
  'Townhouses',
  'Commercial',
];

const STATUS_FILTERS = ['All', 'For Sale', 'Auction', 'Under Offer'];

interface PropertyShowcaseProps {
  activeCategory: PropertyCategory;
  onCategoryChange: (cat: PropertyCategory) => void;
  activeStatus: string;
  onStatusChange: (status: string) => void;
  maxPrice: number | null;
  onClearMaxPrice: () => void;
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onInspectProperty: (property: Property) => void;
  onBookProperty: (property: Property) => void;
}

export const PropertyShowcase: React.FC<PropertyShowcaseProps> = ({
  activeCategory,
  onCategoryChange,
  activeStatus,
  onStatusChange,
  maxPrice,
  onClearMaxPrice,
  shortlistIds,
  onToggleShortlist,
  onInspectProperty,
  onBookProperty,
}) => {
  const filteredProperties = PROPERTIES.filter((p) => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchStatus = activeStatus === 'All' || p.status === activeStatus;
    const matchPrice = maxPrice === null || p.price <= maxPrice;
    return matchCategory && matchStatus && matchPrice;
  });

  return (
    <section
      id="showcase"
      className="relative border-t border-[#E2DDD4] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9A7230] uppercase">
              <span className="h-px w-6 bg-[#B98E46]" />
              <span>Curated Portfolio · Direct Release</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#0F171A] sm:text-5xl">
              Signature Properties Ready
              <br />
              for <span className="italic text-[#8C6828]">Private Acquisition.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#576164] sm:text-base">
              Every listing is built, audited, and offered directly by {SITE.name}.
              Click any residence to explore floor plans, inspection details and live repayment
              calculations.
            </p>
          </Reveal>
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-y border-[#EFECE6] py-5 lg:flex-row lg:items-center">
          {/* Category Tabs with smooth layout pill */}
          <div
            role="tablist"
            aria-label="Filter properties by category"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#4D575A] hover:bg-[#F5F2EB] hover:text-[#0F171A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePropertyTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0F171A]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Status Filter & Active Price Filter Chip */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DDD4] bg-[#F9F8F6] px-3.5 py-1.5 text-xs">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#9A7230]" />
              <label htmlFor="status-filter" className="sr-only">
                Filter by handover status
              </label>
              <select
                id="status-filter"
                value={activeStatus}
                onChange={(e) => onStatusChange(e.target.value)}
                className="bg-transparent font-medium text-[#0F171A] focus:outline-none"
              >
                {STATUS_FILTERS.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All Timelines' : st}
                  </option>
                ))}
              </select>
            </div>

            {maxPrice !== null && (
              <button
                type="button"
                onClick={onClearMaxPrice}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C69C53]/50 bg-[#C69C53]/10 px-3.5 py-1.5 text-xs font-semibold text-[#7A5B23] transition-colors hover:bg-[#C69C53]/20"
              >
                <span>Under {formatCurrency(maxPrice)}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <span className="ml-auto font-mono text-xs text-[#6A7376] lg:ml-2">
              {filteredProperties.length}{' '}
              {filteredProperties.length === 1 ? 'Residence' : 'Residences'}
            </span>
          </div>
        </div>

        {/* Property Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => {
              const isSaved = shortlistIds.includes(property.id);
              return (
                <motion.article
                  key={property.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E5E0D7] bg-[#FBFBF9] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C69C53]/70 hover:bg-white hover:shadow-[0_24px_54px_rgba(15,23,26,0.1)]"
                >
                  {/* Visual Media Container */}
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#0F171A]">
                    <img
                      src={property.image}
                      alt={property.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F171A]/70 via-transparent to-[#0F171A]/20" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 right-3.5 left-3.5 flex items-start justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md ${
                            property.status === 'For Sale'
                              ? 'bg-[#153B34]/90 text-emerald-100'
                              : property.status === 'Auction'
                              ? 'bg-[#C69C53]/95 text-[#0F171A]'
                              : 'bg-[#0F171A]/85 text-white'
                          }`}
                        >
                          {property.status}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleShortlist(property.id);
                        }}
                        aria-label={
                          isSaved
                            ? `Remove ${property.title} from shortlist`
                            : `Save ${property.title} to shortlist`
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0F171A] shadow-sm backdrop-blur-md transition-transform duration-200 hover:scale-110 active:scale-95"
                      >
                        <Heart
                          className={`h-4 w-4 transition-colors ${
                            isSaved
                              ? 'fill-[#B98E46] text-[#B98E46]'
                              : 'text-[#0F171A]'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Bottom Image Overlay: Yield & Code */}
                    <div className="absolute right-3.5 bottom-3 left-3.5 flex items-center justify-between text-white">
                      <span className="glass-dark inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-medium text-[#E6C587]">
                        <TrendingUp className="h-3 w-3" />
                        {property.projectedYield}
                      </span>
                      <span className="font-mono text-[11px] text-white/80">
                        {property.code}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#7A5B23]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{property.location}</span>
                      <span className="text-[#C7C0B4]">·</span>
                      <span className="text-[#6A7376]">{property.category}</span>
                    </div>

                    <h3
                      onClick={() => onInspectProperty(property)}
                      className="mt-2 cursor-pointer font-serif text-2xl font-semibold tracking-tight text-[#0F171A] transition-colors group-hover:text-[#8C6828]"
                    >
                      {property.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C6568]">
                      {property.subtitle}
                    </p>

                    {/* Architectural Specs Bar */}
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-[#EDE9E0] bg-white p-3 text-center">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-[#6A7376]">
                          <Maximize2 className="h-3 w-3 text-[#B98E46]" />
                          <span className="text-[10px] uppercase">Area</span>
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-semibold text-[#0F171A]">
                          {property.sqft.toLocaleString()} m²
                        </div>
                      </div>
                      <div className="border-x border-[#EDE9E0]">
                        <div className="flex items-center justify-center gap-1 text-[#6A7376]">
                          {property.beds > 0 ? (
                            <BedDouble className="h-3.5 w-3.5 text-[#B98E46]" />
                          ) : (
                            <Bath className="h-3.5 w-3.5 text-[#B98E46]" />
                          )}
                          <span className="text-[10px] uppercase">
                            {property.beds > 0 ? 'Beds / Ba' : 'Suites'}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-semibold text-[#0F171A]">
                          {property.beds > 0
                            ? `${property.beds} BD / ${property.baths} BA`
                            : `Dual / ${property.baths} BA`}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-[#6A7376]">
                          <Calendar className="h-3 w-3 text-[#B98E46]" />
                          <span className="text-[10px] uppercase">Handover</span>
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-semibold text-[#0F171A]">
                          {property.possession === 'For Sale'
                            ? 'Immediate'
                            : property.possession}
                        </div>
                      </div>
                    </div>

                    {/* Price + Actions */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline justify-between border-t border-[#EDE9E0] pt-4">
                        <div>
                          <div className="text-[10px] font-semibold tracking-wider text-[#7A8285] uppercase">
                            Direct Price · 0% Fee
                          </div>
                          <div className="mt-0.5 font-mono text-xl font-semibold text-[#0F171A]">
                            {property.priceLabel}
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#153B34]">
                          {property.appreciation5Yr}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onInspectProperty(property)}
                          className="rounded-xl border border-[#DDD7CB] bg-white px-3 py-2.5 text-xs font-semibold text-[#0F171A] transition-colors hover:border-[#0F171A] hover:bg-[#F7F5F0]"
                        >
                          360° Specs &amp; EMI
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookProperty(property)}
                          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0F171A] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B2B31]"
                        >
                          <span>Book Tour</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#D5AF6D]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State if filters yield 0 */}
        {filteredProperties.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D5CEC2] bg-[#F9F8F6] px-6 py-14 text-center">
            <h3 className="font-serif text-2xl font-medium text-[#0F171A]">
              No Public Units Match Those Exact Filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C6568]">
              We maintain an off-market private inventory for custom specifications and budgets.
              Reset filters or speak directly with our acquisition desk.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onStatusChange('All');
                onClearMaxPrice();
              }}
              className="mt-5 rounded-full bg-[#0F171A] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D2D33]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
