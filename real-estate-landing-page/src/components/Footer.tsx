import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE } from '../config/site';
import { submitLead } from '../utils/submitLead';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const [subError, setSubError] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const ok = await submitLead('newsletter', { email });
    setSubError(!ok);
    if (ok) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0A1012] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Off-market Alerts */}
          <div className="lg:col-span-4">
            <a href="#top" aria-label={`${SITE.name} Top`}>
              <BrandLogo variant="light" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Independent real estate agents helping sellers, buyers and investors across Sydney, Melbourne and Brisbane. Sample site: listings and reviews are placeholders.
            </p>

            <div className="mt-7">
              <div className="text-xs font-semibold tracking-wider text-[#D5AF6D] uppercase">
                Off-Market Auction Alerts
              </div>
              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>You&apos;re on the Priority Auction List.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-3 flex max-w-sm items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] p-1.5 focus-within:border-[#C69C53]"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address for pre-launch alerts
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email for private releases"
                    className="w-full bg-transparent px-3.5 text-xs text-white placeholder:text-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to private releases"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C69C53] text-[#0F171A] transition-colors hover:bg-[#D5AF6D]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
              {subError && (
                <p className="mt-2 text-xs text-red-300">Something went wrong. Please try again.</p>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-semibold tracking-widest text-[#D5AF6D] uppercase">
                Portfolio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li>
                  <a href="#showcase" className="transition-colors hover:text-white">
                    Architectural Villas
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="transition-colors hover:text-white">
                    Sky Penthouses
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="transition-colors hover:text-white">
                    Urban Duplexes
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="transition-colors hover:text-white">
                    Waterfront Commercial
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-white">
                    Auction Allocations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold tracking-widest text-[#D5AF6D] uppercase">
                Advisory
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li>
                  <a href="#features" className="transition-colors hover:text-white">
                    360° Acquisition Standard
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="transition-colors hover:text-white">
                    ROI &amp; Yield Simulator
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-white">
                    Selling &amp; Investing
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="transition-colors hover:text-white">
                    Client Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    Buying &amp; Selling FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] font-semibold tracking-widest text-[#D5AF6D] uppercase">
                Experience Galleries
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-white/65">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C69C53]" />
                  <span>
                    {SITE.address}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#C69C53]" />
                  <a
                    href={SITE.phoneHref}
                    className="font-mono text-xs transition-colors hover:text-white"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C69C53]" />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-xs transition-colors hover:text-white"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Regulatory & Copyright Row */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All architectural designs
            &amp; rights reserved. Equal Housing Opportunity.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px]">
            {SITE.registration && (
              <>
                <span>{SITE.registration}</span>
                <span>·</span>
              </>
            )}
            <span>SAMPLE SITE</span>
            <span>·</span>
            <span>PRICES IN AUD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
