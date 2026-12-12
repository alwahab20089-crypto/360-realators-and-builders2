import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE } from '../config/site';
import { submitLead } from '../utils/submitLead';

export interface BookingContext {
  title?: string;
  type?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  context: BookingContext | null;
  onClose: () => void;
}

const TOUR_MODES = [
  { id: 'In-Person Private Tour', label: 'In-Person Tour', icon: MapPin },
  { id: 'Live 360° Virtual Walkthrough', label: 'Live 360° Video', icon: Video },
  { id: 'Floor Plans & Price Sheet', label: 'Floorplan Dossier', icon: FileText },
];

const TIME_SLOTS = [
  'Tomorrow · 10:00 AM',
  'Tomorrow · 2:30 PM',
  'This Weekend · 11:00 AM',
  'Flexible / Call Me ASAP',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  context,
  onClose,
}) => {
  const [mode, setMode] = useState('In-Person Private Tour');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (context?.type?.toLowerCase().includes('virtual')) {
        setMode('Live 360° Virtual Walkthrough');
      } else if (
        context?.type?.toLowerCase().includes('dossier') ||
        context?.type?.toLowerCase().includes('price') ||
        context?.type?.toLowerCase().includes('spec')
      ) {
        setMode('Floor Plans & Price Sheet');
      } else {
        setMode('In-Person Private Tour');
      }
    }
  }, [isOpen, context]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || sending) return;
    setSending(true);
    setError(false);
    const ok = await submitLead('booking', {
      name: fullName,
      email,
      phone,
      experience: mode,
      timeSlot: slot,
      property: context?.title ?? '',
    });
    setSending(false);
    if (ok) setSubmitted(true);
    else setError(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-heading"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F171A]/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-[#E2DDD4] bg-[#F9F8F6] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D7] pb-5">
              <div>
                <BrandLogo variant="dark" className="scale-90 origin-left" />
                <h2
                  id="booking-modal-heading"
                  className="mt-4 font-serif text-2xl font-semibold text-[#0F171A] sm:text-3xl"
                >
                  {context?.title || 'Book Your Private 360° Viewing'}
                </h2>
                <p className="mt-1 text-xs text-[#5C6568]">
                  Local agent consultation · No obligation
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDD7CB] bg-white text-[#0F171A] transition-colors hover:bg-[#0F171A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#153B34]/12 text-[#153B34]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="mt-4 font-mono text-xs font-semibold tracking-wider text-[#9A7230] uppercase">
                  Confirmed · Priority Client Desk
                </div>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0F171A]">
                  We&apos;ve Reserved Your Slot, {fullName}.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#576164]">
                  A Senior Acquisition Partner from {SITE.name} will contact you at{' '}
                  <strong className="text-[#0F171A]">{phone}</strong> to confirm your{' '}
                  <strong className="text-[#0F171A]">{mode}</strong> ({slot}) and send your
                  personalized price &amp; CAD floor plan dossier.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 rounded-full bg-[#0F171A] px-7 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1B2B31]"
                >
                  Return to Portfolio
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Experience Mode Selector */}
                <div>
                  <span className="block text-xs font-semibold text-[#374145]">
                    Choose Your Experience
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {TOUR_MODES.map((item) => {
                      const Icon = item.icon;
                      const active = mode === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMode(item.id)}
                          className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-all ${
                            active
                              ? 'border-[#0F171A] bg-[#0F171A] text-white shadow-sm'
                              : 'border-[#E2DDD4] bg-white text-[#4D575A] hover:border-[#C69C53]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              active ? 'text-[#D5AF6D]' : 'text-[#9A7230]'
                            }`}
                          />
                          <span className="text-[11px] font-semibold leading-tight">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Preferred Window */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#374145]">
                    <Calendar className="h-3.5 w-3.5 text-[#B98E46]" />
                    Preferred Consultation Window
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((timeOption) => {
                      const active = slot === timeOption;
                      return (
                        <button
                          key={timeOption}
                          type="button"
                          onClick={() => setSlot(timeOption)}
                          className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all ${
                            active
                              ? 'border-[#C69C53] bg-[#C69C53]/15 font-semibold text-[#0F171A]'
                              : 'border-[#E2DDD4] bg-white text-[#4D575A] hover:border-[#C69C53]/60'
                          }`}
                        >
                          <Clock className="h-3 w-3 text-[#9A7230]" />
                          <span>{timeOption}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-semibold text-[#374145]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Reynolds"
                      className="mt-1 w-full rounded-xl border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#0F171A] placeholder:text-[#98A0A3] focus:border-[#B98E46] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="block text-xs font-semibold text-[#374145]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="modal-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="04XX XXX XXX"
                        className="mt-1 w-full rounded-xl border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#0F171A] placeholder:text-[#98A0A3] focus:border-[#B98E46] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="modal-email"
                        className="block text-xs font-semibold text-[#374145]"
                      >
                        Email (For PDF Floor Plans)
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@domain.com"
                        className="mt-1 w-full rounded-xl border border-[#DDD7CB] bg-white px-4 py-3 text-sm text-[#0F171A] placeholder:text-[#98A0A3] focus:border-[#B98E46] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <p className="text-center text-xs font-medium text-red-600">
                    Something went wrong sending your request. Please try again.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="flex disabled:opacity-60 w-full items-center justify-center gap-2 rounded-xl bg-[#0F171A] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1B2B31] active:scale-[0.99]"
                >
                  <span>{sending ? 'Sending…' : 'Confirm Private Reservation'}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D5AF6D]" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#646E71]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#153B34]" />
                  <span>Local agent desk · Your details stay private</span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
