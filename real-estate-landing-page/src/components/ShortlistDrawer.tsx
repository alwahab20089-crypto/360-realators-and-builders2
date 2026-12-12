import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Heart, MapPin, Trash2, X } from 'lucide-react';
import { Property } from '../data/properties';

interface ShortlistDrawerProps {
  isOpen: boolean;
  properties: Property[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onInspect: (property: Property) => void;
  onBookCombinedTour: (properties: Property[]) => void;
}

export const ShortlistDrawer: React.FC<ShortlistDrawerProps> = ({
  isOpen,
  properties,
  onClose,
  onRemove,
  onInspect,
  onBookCombinedTour,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shortlisted residences"
          className="fixed inset-0 z-50"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F171A]/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-10 flex w-full max-w-md flex-col bg-[#F9F8F6] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E2DDD4] px-6 py-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9A7230] uppercase">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>Private Shortlist</span>
                </div>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F171A]">
                  Saved Residences ({properties.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shortlist drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD7CB] bg-white text-[#0F171A] hover:bg-[#0F171A] hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {properties.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2DDD4] bg-white text-[#B98E46]">
                    <Heart className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#0F171A]">
                    Your Shortlist Is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5C6568]">
                    Tap the heart icon on any residence in our showcase to save your favorites and
                    arrange a single tailored private viewing itinerary.
                  </p>
                  <a
                    href="#showcase"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-[#0F171A] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Browse Residences
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {properties.map((prop) => (
                    <div
                      key={prop.id}
                      className="flex gap-3.5 rounded-2xl border border-[#E2DDD4] bg-white p-3 transition-shadow hover:shadow-md"
                    >
                      <img
                        src={prop.image}
                        alt={prop.title}
                        onClick={() => {
                          onClose();
                          onInspect(prop);
                        }}
                        className="h-20 w-24 shrink-0 cursor-pointer rounded-xl object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3
                              onClick={() => {
                                onClose();
                                onInspect(prop);
                              }}
                              className="cursor-pointer truncate font-serif text-lg font-semibold text-[#0F171A] hover:text-[#8C6828]"
                            >
                              {prop.title}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemove(prop.id)}
                              aria-label={`Remove ${prop.title}`}
                              className="text-[#9A958C] transition-colors hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] text-[#646E71]">
                            <MapPin className="h-3 w-3 text-[#B98E46]" />
                            <span className="truncate">{prop.location}</span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-mono text-sm font-semibold text-[#0F171A]">
                            {prop.priceLabel}
                          </span>
                          <span className="font-mono text-[10px] text-[#153B34]">
                            {prop.sqft.toLocaleString()} m²
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {properties.length > 0 && (
              <div className="border-t border-[#E2DDD4] bg-white p-6">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookCombinedTour(properties);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F171A] px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1B2B31]"
                >
                  <span>Book Inspections ({properties.length} Homes)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D5AF6D]" />
                </button>
                <p className="mt-2.5 text-center text-[11px] text-[#646E71]">
                  We&apos;ll prepare a side-by-side price &amp; CAD comparison pack.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
