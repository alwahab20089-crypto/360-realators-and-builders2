import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SITE } from '../config/site';
import { submitLead } from '../utils/submitLead';

export const FinalCTA: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [interest, setInterest] = useState('Free Appraisal');
  const [budget, setBudget] = useState('$1.5M – $3M');
  const [submitted, setSubmitted] = useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || sending) return;
    setSending(true);
    setError(false);
    const ok = await submitLead('vip-request', { name, contact, interest, budget });
    setSending(false);
    if (ok) setSubmitted(true);
    else setError(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0F171A] py-20 sm:py-28"
    >
      {/* Background Architectural Image with Cinematic Veil */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="./images/property-penthouse.jpg"
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F171A] via-[#0F171A]/90 to-[#0F171A]/75" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left High-Conversion Copy */}
          <Reveal className="text-white lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C69C53]/40 bg-[#C69C53]/15 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#E6C587] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Private Client Allocation · Q2/Q3 Releases</span>
            </div>

            <h2 className="mt-5 font-serif text-4xl leading-[1.06] font-medium tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Walk Through Your Future
              <br />
              <span className="italic text-[#D5AF6D]">Before the Market Does.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
              Book an inspection or a free appraisal. Receive floor plans, price guides and an introduction to an independent mortgage broker.
            </p>

            {/* Quick Value Guarantees */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C587]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Local Agent Desk</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  Speak directly with a licensed {SITE.advisorBrand} agent who knows your suburb.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C587]">
                  <PhoneCall className="h-4 w-4" />
                  <span>Priority Hotline</span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-white/90">
                  {SITE.phoneDisplay}
                </p>
                <p className="mt-0.5 text-[11px] text-white/55">
                  {SITE.hours}
                </p>
              </div>
            </div>

            {/* Optional brochure download — set SITE.brochureUrl to show */}
            {SITE.brochureUrl && (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={SITE.brochureUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-3 text-xs font-semibold text-white transition-all hover:border-[#D5AF6D] hover:bg-white/14"
                >
                  <Download className="h-4 w-4 text-[#D5AF6D]" />
                  <span>Download Portfolio Brochure (PDF)</span>
                </a>
              </div>
            )}
          </Reveal>

          {/* Right Elevated Glassmorphic Lead Form */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="rounded-[28px] border border-white/15 bg-white p-6 text-[#0F171A] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#153B34]/10 text-[#153B34]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <span className="mt-5 inline-block rounded-full bg-[#F5F2EB] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#8C6828]">
                    REQUEST RECEIVED · REF #HLP-ENQ
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-semibold text-[#0F171A]">
                    Thank You, {name}.
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#576164]">
                    Your Senior Acquisition Partner has received your{' '}
                    <strong className="text-[#0F171A]">{interest}</strong> request for the{' '}
                    <strong className="text-[#0F171A]">{budget}</strong> range and will reach out
                    via <strong className="text-[#0F171A]">{contact}</strong> within 15 minutes
                    with private floor plans.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setContact('');
                    }}
                    className="mt-6 rounded-full border border-[#DDD7CB] px-5 py-2.5 text-xs font-semibold text-[#0F171A] transition-colors hover:bg-[#F7F5F0]"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[#EFECE6] pb-4">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#9A7230] uppercase">
                      Priority VIP Access
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0F171A] sm:text-3xl">
                      Request Inspection &amp; Price Guide
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cta-name"
                        className="block text-xs font-semibold text-[#374145]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="cta-name"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD7CB] bg-[#F9F8F6] px-4 py-3 text-sm text-[#0F171A] placeholder:text-[#98A0A3] focus:border-[#B98E46] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cta-contact"
                        className="block text-xs font-semibold text-[#374145]"
                      >
                        Phone or Email *
                      </label>
                      <input
                        id="cta-contact"
                        type="text"
                        required
                        placeholder="04XX XXX XXX"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD7CB] bg-[#F9F8F6] px-4 py-3 text-sm text-[#0F171A] placeholder:text-[#98A0A3] focus:border-[#B98E46] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cta-interest"
                        className="block text-xs font-semibold text-[#374145]"
                      >
                        Preferred Experience
                      </label>
                      <select
                        id="cta-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD7CB] bg-[#F9F8F6] px-4 py-3 text-sm font-medium text-[#0F171A] focus:border-[#B98E46] focus:bg-white focus:outline-none"
                      >
                        <option>Free Appraisal</option>
                        <option>Open Home Inspection</option>
                        <option>Price Guide &amp; Floor Plans</option>
                        <option>Investor Briefing</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="cta-budget"
                        className="block text-xs font-semibold text-[#374145]"
                      >
                        Target Investment Band
                      </label>
                      <select
                        id="cta-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DDD7CB] bg-[#F9F8F6] px-4 py-3 text-sm font-medium text-[#0F171A] focus:border-[#B98E46] focus:bg-white focus:outline-none"
                      >
                        <option>$900K – $1.5M</option>
                        <option>$1.5M – $3M</option>
                        <option>$3M – $5M+</option>
                        <option>Custom Build / Multi-Unit</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p className="text-center text-xs font-medium text-red-600">
                      Something went wrong sending your request. Please try again or call us.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="group mt-2 flex disabled:opacity-60 w-full items-center justify-center gap-2 rounded-xl bg-[#0F171A] px-6 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#1B2B31] active:scale-[0.99]"
                  >
                    <span>{sending ? 'Sending…' : 'Unlock Private Floor Plans & Book Tour'}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D5AF6D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="text-center text-[11px] text-[#747D80]">
                    100% private &amp; NDA-protected. We never sell or share your contact
                    information.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
