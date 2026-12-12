import React from 'react';
import {
  BadgeCheck,
  Compass,
  Eye,
  KeyRound,
  Landmark,
  Palette,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { SITE } from '../config/site';

interface FeaturesProps {
  onOpenBooking: (context?: { title?: string; type?: string }) => void;
}

const PILLARS = [
  { number: '01', icon: BadgeCheck, title: 'Free Written Appraisal', description: 'Get a market appraisal backed by recent sales in your street and suburb, with no obligation to list.', badge: 'No Obligation' },
  { number: '02', icon: ShieldCheck, title: 'Fees Agreed in Writing', description: 'Commission and marketing costs are set out in your agency agreement before the campaign begins, so there are no surprises.', badge: 'Clear Costs' },
  { number: '03', icon: Eye, title: 'Video, Floor Plans & Drone', description: 'Professional photography, video and aerial shots show your property at its best on every major portal.', badge: 'Seen Online First' },
  { number: '04', icon: Palette, title: `${SITE.atelierName}`, description: 'Styling advice, furniture hire and minor-repair coordination help your home present well before the first open home.', badge: 'Presented to Sell' },
  { number: '05', icon: Landmark, title: 'Finance Referrals', description: 'We refer buyers and sellers to independent mortgage brokers who compare lenders, so you know your budget before you bid.', badge: 'Independent Brokers' },
  { number: '06', icon: KeyRound, title: 'Support Through Settlement', description: 'We stay in touch from the signed contract to settlement day, and can manage the property if you keep it as an investment.', badge: 'Start to Settlement' },
];

export const Features: React.FC<FeaturesProps> = ({ onOpenBooking }) => {
  return (
    <section id="features" className="relative bg-[#F9F8F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9A7230] uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>The Local Agent Standard</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#0F171A] sm:text-5xl">
              Local Knowledge.
              <br />
              <span className="italic text-[#8C6828]">Honest Advice.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4D575A]">
              Traditional property buying forces you to juggle biased brokers, opaque construction
              timelines, and surprise legal fees. We vertically integrated architecture, engineering,
              and direct sales into one seamless standard.
            </p>
          </Reveal>
        </div>

        {/* Architectural Craftsmanship Feature Spotlight + Pillars */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Tall Editorial Craftsmanship Card */}
          <Reveal className="lg:col-span-5">
            <div className="group relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#E2DDD4] bg-[#0F171A] p-7 text-white shadow-[0_24px_60px_rgba(15,23,26,0.14)] sm:p-9">
              <img
                src="./images/architectural-interior.jpg"
                alt="Double-height travertine foyer and sculpted floating walnut staircase by Harbourline Property"
                className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F171A] via-[#0F171A]/45 to-[#0F171A]/20" />

              <div className="relative flex items-center justify-between">
                <span className="glass-dark rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#E6C587] uppercase">
                  Presentation
                </span>
                <span className="glass-dark rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/90">
                  Styled to Sell
                </span>
              </div>

              <div className="relative mt-auto pt-36">
                <div className="font-mono text-xs tracking-widest text-[#D5AF6D] uppercase">
                  Presentation Promise
                </div>
                <h3 className="mt-2 font-serif text-3xl leading-tight font-medium text-white sm:text-4xl">
                  Every Room Styled, Shot &amp; Staged to Sell.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  We coordinate styling, repairs, photography and video so your home looks its best
                  on the portals and at the first open home.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      title: `${SITE.atelierName} Guide`,
                      type: 'Request Selling Guide',
                    })
                  }
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#0F171A] transition-all hover:bg-[#EFECE6]"
                >
                  <span>Request Our Selling Guide</span>
                  <ArrowUpRight className="h-4 w-4 text-[#9A7230]" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* 6 Pillars Bento Grid */}
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.number}>
                  <div className="group flex h-full flex-col justify-between rounded-[24px] border border-[#E2DDD4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C69C53]/70 hover:shadow-[0_18px_40px_rgba(15,23,26,0.07)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F2EB] text-[#153B34] transition-colors duration-300 group-hover:bg-[#0F171A] group-hover:text-[#D5AF6D]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-medium text-[#9A958C]">
                          {pillar.number}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#0F171A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#576164]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#F0ECE4] pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#8C6828] uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B98E46]" />
                        {pillar.badge}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};
