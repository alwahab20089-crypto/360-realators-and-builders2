import React from 'react';
import { AnimatedCounter, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

const METRICS = [
  { end: 1.2, prefix: '$', suffix: 'B+', decimals: 1, label: 'Sales Value Settled', sub: 'Sample figure. Use your own' },
  { end: 640, prefix: '', suffix: '+', decimals: 0, label: 'Homes Sold', sub: 'Sample figure. Use your own' },
  { end: 21, prefix: '', suffix: '', decimals: 0, label: 'Avg. Days on Market', sub: 'Sample figure. Use your own' },
  { end: 4.9, prefix: '', suffix: '/5', decimals: 1, label: 'Client Review Average', sub: 'Sample figure. Use your own' },
];

const RECOGNITIONS = [
  { name: 'MAJOR PORTALS', tag: 'Every Listing Advertised' },
  { name: 'FREE APPRAISALS', tag: 'No Obligation' },
  { name: 'AUCTION & TREATY', tag: 'Both Methods' },
  { name: 'BUYER ALERTS', tag: 'Early Access' },
  { name: 'RENTAL MANAGEMENT', tag: 'Full Service' },
];

export const SocialProof: React.FC = () => {
  return (
    <section
      aria-label="Track record and institutional credibility"
      className="relative border-y border-[#E2DDD4] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Press & Institutional Strip */}
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 border-b border-[#EFECE6] pb-10 lg:flex-row">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#7A8285] uppercase">
              Accredited &amp; Featured By
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:gap-x-10">
              {RECOGNITIONS.map((item) => (
                <div
                  key={item.name}
                  className="group flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                  <span className="font-serif text-base font-semibold tracking-[0.14em] text-[#222C30]/80 transition-colors group-hover:text-[#0F171A] sm:text-lg">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-medium tracking-widest text-[#9A7230] uppercase">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Animated Key Metrics */}
        <StaggerGrid className="mt-10 grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <StaggerItem key={metric.label}>
              <div className="relative pl-4 before:absolute before:top-1 before:bottom-1 before:left-0 before:w-[2px] before:bg-gradient-to-b before:from-[#C69C53] before:to-[#E2DDD4]">
                <div className="font-serif text-4xl font-semibold tracking-tight text-[#0F171A] sm:text-5xl">
                  <AnimatedCounter
                    end={metric.end}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                  />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#182226]">
                  {metric.label}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#646E71]">
                  {metric.sub}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
