import React from 'react';
import { CheckCircle2, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

export const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative bg-[#F9F8F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9A7230] uppercase">
              <span className="h-px w-6 bg-[#B98E46]" />
              <span>Sample Client Stories</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#0F171A] sm:text-5xl">
              Trusted by Local
              <br />
              <span className="italic text-[#8C6828]">Sellers &amp; Buyers.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-4 rounded-2xl border border-[#E2DDD4] bg-white px-5 py-3.5 shadow-2xs">
              <div>
                <div className="flex items-center gap-0.5 text-[#C69C53]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#0F171A]">
                  4.9 / 5.0 Sample Review Score
                </div>
              </div>
              <div className="h-9 w-px bg-[#E5E0D7]" />
              <div className="text-xs text-[#5C6568]">
                <div className="font-mono font-semibold text-[#0F171A]">1,480+</div>
                <div>Audited Closings</div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Testimonials Grid */}
        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.id}>
              <article className="group flex h-full flex-col justify-between rounded-[26px] border border-[#E2DDD4] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C69C53]/65 hover:shadow-[0_20px_48px_rgba(15,23,26,0.08)] sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#C69C53]">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#153B34]/8 px-3 py-1 font-mono text-[11px] font-semibold text-[#153B34]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.metricBadge}
                    </span>
                  </div>

                  <div className="relative mt-6">
                    <Quote
                      className="mb-3 h-7 w-7 text-[#C69C53]/35"
                      aria-hidden="true"
                    />
                    <p className="font-serif text-xl leading-relaxed font-normal text-[#1B2428] sm:text-[1.35rem]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#EFECE6] pt-5">
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E2DDD4] bg-[#F5F2EB] font-serif text-base font-semibold text-[#8C6828]"
                    >
                      {item.name
                        .replace(/^Dr\.\s*/, '')
                        .split(/\s|&/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-[#0F171A]">
                        {item.name}
                      </div>
                      <div className="truncate text-xs text-[#646E71]">
                        {item.role}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F7F5F0] px-3.5 py-2 text-[11px]">
                    <span className="font-semibold text-[#0F171A]">
                      Owned: {item.propertyBought}
                    </span>
                    <span className="font-mono text-[#7A5B23]">
                      {item.purchaseMeta}
                    </span>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
