import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE } from '../config/site';

interface NavbarProps {
  shortlistCount: number;
  onOpenShortlist: () => void;
  onOpenBooking: (context?: { title?: string; type?: string }) => void;
}

const NAV_LINKS = [
  { label: 'Residences', href: '#showcase' },
  { label: '360° Advantage', href: '#features' },
  { label: 'ROI & Craft', href: '#benefits' },
  { label: 'Buying Plans', href: '#pricing' },
  { label: 'Stories', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({
  shortlistCount,
  onOpenShortlist,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-light border-b border-[#E2DDD4]/90 py-3 shadow-[0_8px_32px_rgba(15,23,26,0.06)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B98E46] rounded-xl"
            aria-label={`${SITE.name} Home`}
          >
            <BrandLogo variant="dark" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-[#E2DDD4]/80 bg-white/75 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#374145] transition-colors hover:bg-[#0F171A]/5 hover:text-[#0F171A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-1.5 text-xs font-medium text-[#374145] transition-colors hover:text-[#0F171A] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#B98E46]" />
              <span className="font-mono tracking-tight">{SITE.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onOpenShortlist}
              aria-label={`View shortlisted properties (${shortlistCount})`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DDD4] bg-white/85 text-[#0F171A] transition-all hover:border-[#B98E46] hover:bg-white"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  shortlistCount > 0 ? 'fill-[#B98E46] text-[#B98E46]' : ''
                }`}
              />
              <AnimatePresence>
                {shortlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#0F171A] px-1 text-[10px] font-semibold text-white"
                  >
                    {shortlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking({ type: 'Private Viewing' })}
              className="group hidden items-center gap-2 rounded-full bg-[#0F171A] px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1C2A2F] hover:shadow-md active:scale-[0.98] sm:inline-flex"
            >
              <span>Book Private Viewing</span>
              <ArrowUpRight className="h-4 w-4 text-[#D5AF6D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DDD4] bg-white/85 text-[#0F171A] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#0F171A]/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[85vw] max-w-sm flex-col justify-between bg-[#F9F8F6] p-6 shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E2DDD4] pb-5">
                  <BrandLogo variant="dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DDD4] bg-white text-[#0F171A]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-[#0F171A] transition-colors hover:bg-[#EFECE6]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B98E46]" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#E2DDD4] pt-5">
                <a
                  href={SITE.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#E2DDD4] bg-white px-4 py-3 text-sm font-medium text-[#0F171A]"
                >
                  <Phone className="h-4 w-4 text-[#B98E46]" />
                  <span className="font-mono">{SITE.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking({ type: 'Private Viewing' });
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F171A] px-5 py-3.5 text-sm font-semibold text-white"
                >
                  <span>Book Private Viewing</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D5AF6D]" />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
