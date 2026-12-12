import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Building,
  Calculator,
  Check,
  Compass,
  Heart,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Property, formatCurrency } from '../data/properties';

interface PropertyDetailModalProps {
  property: Property | null;
  isShortlisted: boolean;
  onClose: () => void;
  onToggleShortlist: (id: string) => void;
  onBookProperty: (property: Property) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isShortlisted,
  onClose,
  onToggleShortlist,
  onBookProperty,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [years, setYears] = useState(30);
  const [rate, setRate] = useState(6.1);

  useEffect(() => {
    setActiveImageIdx(0);
    setDownPaymentPct(20);
  }, [property?.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (property) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [property, onClose]);

  if (!property) return null;

  const downPaymentAmount = Math.round((property.price * downPaymentPct) / 100);
  const principal = property.price - downPaymentAmount;
  const monthlyRate = rate / 100 / 12;
  const nPayments = years * 12;
  const monthlyPayment =
    monthlyRate === 0
      ? principal / nPayments
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, nPayments))) /
        (Math.pow(1 + monthlyRate, nPayments) - 1);

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0F171A]/70 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-[#E2DDD4] bg-[#F9F8F6] shadow-2xl"
        >
          {/* Sticky Top Modal Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E2DDD4] bg-[#F9F8F6]/95 px-5 py-4 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#0F171A] px-3 py-1 font-mono text-[11px] font-medium text-[#E6C587]">
                {property.code}
              </span>
              <span className="hidden items-center gap-1.5 text-xs font-medium text-[#153B34] sm:inline-flex">
                <ShieldCheck className="h-4 w-4" />
                {property.reraId} · Sample listing
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleShortlist(property.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD7CB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F171A] transition-colors hover:border-[#B98E46]"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${
                    isShortlisted ? 'fill-[#B98E46] text-[#B98E46]' : ''
                  }`}
                />
                <span>{isShortlisted ? 'Shortlisted' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close property details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD7CB] bg-white text-[#0F171A] transition-colors hover:bg-[#0F171A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12">
            {/* Left Gallery & Specifications */}
            <div className="space-y-6 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#E2DDD4] bg-[#0F171A]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={property.gallery[activeImageIdx] || property.image}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {property.gallery.length > 1 && (
                  <div className="flex gap-2 bg-[#0F171A] p-3">
                    {property.gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`relative h-14 w-24 overflow-hidden rounded-lg border-2 transition-all ${
                          activeImageIdx === idx
                            ? 'border-[#C69C53] opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${property.title} view ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                    <div className="ml-auto flex items-center pr-2 font-mono text-[11px] text-white/70">
                      {activeImageIdx === 0 ? 'Exterior Elevation' : 'Interior Craft Spec'}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8C6828]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {property.location} · {property.corridor}
                  </span>
                </div>
                <h2
                  id="property-modal-title"
                  className="mt-1.5 font-serif text-3xl font-semibold text-[#0F171A] sm:text-4xl"
                >
                  {property.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4D575A]">
                  {property.description}
                </p>
              </div>

              {/* Architectural Floorplan Spec Matrix */}
              <div className="rounded-2xl border border-[#E2DDD4] bg-white p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0F171A] uppercase">
                  <Compass className="h-4 w-4 text-[#B98E46]" />
                  <span>Architectural &amp; Floor Plan Telemetry</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F9F8F6] p-3.5">
                    <div className="text-[10px] font-semibold tracking-wider text-[#7A8285] uppercase">
                      Spatial Configuration
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#0F171A]">
                      {property.floorPlanSpecs.wing}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F9F8F6] p-3.5">
                    <div className="text-[10px] font-semibold tracking-wider text-[#7A8285] uppercase">
                      Lot / Footprint
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#0F171A]">
                      {property.floorPlanSpecs.dimensions}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F9F8F6] p-3.5">
                    <div className="text-[10px] font-semibold tracking-wider text-[#7A8285] uppercase">
                      Solar Orientation
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#0F171A]">
                      {property.floorPlanSpecs.orientation}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F9F8F6] p-3.5">
                    <div className="text-[10px] font-semibold tracking-wider text-[#7A8285] uppercase">
                      Clear Ceiling Height
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#0F171A]">
                      {property.floorPlanSpecs.ceilingHeight}
                    </div>
                  </div>
                </div>
              </div>

              {/* Included Highlights */}
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0F171A] uppercase">
                  <Building className="h-4 w-4 text-[#B98E46]" />
                  <span>Signature Specifications Included</span>
                </h3>
                <ul className="mt-3 space-y-2">
                  {property.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#3F494C]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#153B34]/10 text-[#153B34]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Interactive Payment & Conversion Panel */}
            <div className="lg:col-span-5">
              <div className="sticky top-20 space-y-5">
                <div className="rounded-3xl border border-[#DFD8CC] bg-white p-6 shadow-sm">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[11px] font-semibold tracking-wider text-[#7A8285] uppercase">
                        Price Guide
                      </span>
                      <div className="mt-0.5 font-mono text-3xl font-semibold text-[#0F171A]">
                        {property.priceLabel}
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#153B34]">
                      Free Appraisal
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl bg-[#F5F2EB] px-3.5 py-2.5 text-xs text-[#6B501F]">
                    Stamp duty and other purchase costs vary by state. Ask us for an estimate.
                  </div>

                  {/* Interactive Mortgage Calculator */}
                  <div className="mt-6 border-t border-[#EFECE6] pt-5">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0F171A] uppercase">
                      <Calculator className="h-4 w-4 text-[#B98E46]" />
                      <span>Repayment Estimator</span>
                    </div>

                    <div className="mt-4 space-y-4">
                      <div>
                        <div className="flex justify-between text-xs">
                          <span className="text-[#5C6568]">Down Payment ({downPaymentPct}%)</span>
                          <span className="font-mono font-semibold text-[#0F171A]">
                            {formatCurrency(downPaymentAmount)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={50}
                          step={5}
                          value={downPaymentPct}
                          onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                          className="luxury-range luxury-range-light mt-2 w-full"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="calc-term"
                            className="block text-[11px] font-medium text-[#5C6568]"
                          >
                            Loan Term
                          </label>
                          <select
                            id="calc-term"
                            value={years}
                            onChange={(e) => setYears(Number(e.target.value))}
                            className="mt-1 w-full rounded-xl border border-[#E2DDD4] bg-[#F9F8F6] px-3 py-2 font-mono text-xs font-semibold text-[#0F171A]"
                          >
                            <option value={15}>15 Years</option>
                            <option value={20}>20 Years</option>
                            <option value={30}>30 Years</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="calc-rate"
                            className="block text-[11px] font-medium text-[#5C6568]"
                          >
                            Interest rate (p.a.)
                          </label>
                          <select
                            id="calc-rate"
                            value={rate}
                            onChange={(e) => setRate(Number(e.target.value))}
                            className="mt-1 w-full rounded-xl border border-[#E2DDD4] bg-[#F9F8F6] px-3 py-2 font-mono text-xs font-semibold text-[#0F171A]"
                          >
                            <option value={5.35}>5.35% (Preferred)</option>
                            <option value={5.85}>5.85% (Standard)</option>
                            <option value={6.45}>6.45% (Jumbo)</option>
                          </select>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#0F171A] p-4 text-white">
                        <div className="flex items-center justify-between text-xs text-white/65">
                          <span>Estimated Monthly Principal &amp; Interest</span>
                          <span className="font-mono text-[#D5AF6D]">{rate}% p.a.</span>
                        </div>
                        <div className="mt-1 font-mono text-2xl font-semibold text-white">
                          {formatCurrency(Math.round(monthlyPayment))}
                          <span className="text-xs font-normal text-white/60"> / month</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-white/70">
                          <span>Projected Net Rental Yield</span>
                          <span className="font-mono font-semibold text-emerald-300">
                            {property.projectedYield}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBookProperty(property);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F171A] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1B2C32]"
                    >
                      <span>Book an Inspection</span>
                      <ArrowUpRight className="h-4 w-4 text-[#D5AF6D]" />
                    </button>
                    <p className="text-center text-[11px] text-[#6A7376]">
                      Floor plan and contract of sale available on request. Estimates only; speak to a mortgage broker.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
