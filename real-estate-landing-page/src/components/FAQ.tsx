import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, HelpCircle, MessageSquare, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/properties';
import { ARCHITECTURAL_EASE, Reveal } from './MotionPrimitives';

interface FAQProps {
  onOpenBooking: (context?: { title?: string; type?: string }) => void;
}

export const FAQ: React.FC<FAQProps> = ({ onOpenBooking }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-[#F9F8F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Header + Concierge Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9A7230] uppercase">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Buyer Clarity</span>
              </div>
              <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-[#0F171A] sm:text-5xl">
                Questions Answered
                <br />
                <span className="italic text-[#8C6828]">Before You Commit.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#576164] sm:text-base">
                Real estate is one of life&apos;s most consequential investments. We believe in
                clear answers on fees, auctions, contracts and settlement.
              </p>

              <div className="mt-8 rounded-3xl border border-[#DFD8CC] bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F171A] text-[#D5AF6D]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F171A]">
                      Have a specific legal or financing question?
                    </h3>
                    <p className="text-xs text-[#646E71]">
                      Average Senior Advisor response time: 12 minutes
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      title: 'Talk to a Local Agent',
                      type: 'Request a Call Back',
                    })
                  }
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F171A] bg-[#0F171A] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1B2B31]"
                >
                  <span>Speak With an Acquisition Advisor</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D5AF6D]" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Accordion */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="divide-y divide-[#E2DDD4] rounded-[28px] border border-[#E2DDD4] bg-white px-5 sm:px-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left focus:outline-none"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-semibold tracking-wider text-[#9A7230] uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-[#0F171A] sm:text-lg">
                          {item.question}
                        </h3>
                      </div>
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#0F171A] bg-[#0F171A] text-[#D5AF6D]'
                            : 'border-[#DDD7CB] bg-[#F9F8F6] text-[#0F171A]'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3.5 pr-8 text-sm leading-relaxed text-[#4D575A] sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
