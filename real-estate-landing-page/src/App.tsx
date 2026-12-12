import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  AcquisitionPlan,
  PROPERTIES,
  Property,
  PropertyCategory,
} from './data/properties';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Features } from './components/Features';
import { PropertyShowcase } from './components/PropertyShowcase';
import { Benefits } from './components/Benefits';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { BookingContext, BookingModal } from './components/BookingModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';

export function App() {
  // Subtle luxury scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Showcase filter state synced with Hero Quick Finder
  const [activeCategory, setActiveCategory] = useState<PropertyCategory>('All');
  const [activeStatus, setActiveStatus] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  // Shortlist & Toast feedback
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [inspectedProperty, setInspectedProperty] = useState<Property | null>(
    null
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<BookingContext | null>(
    null
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.clearTimeout((window as unknown as { __toastTimer?: number }).__toastTimer);
    (window as unknown as { __toastTimer?: number }).__toastTimer = window.setTimeout(
      () => setToastMessage(null),
      2800
    );
  };

  const handleToggleShortlist = (id: string) => {
    const prop = PROPERTIES.find((p) => p.id === id);
    setShortlistIds((prev) => {
      if (prev.includes(id)) {
        if (prop) showToast(`Removed ${prop.title} from shortlist`);
        return prev.filter((item) => item !== id);
      }
      if (prop) showToast(`Saved ${prop.title} to shortlist`);
      return [...prev, id];
    });
  };

  const handleHeroQuickSearch = ({
    category,
    maxPrice: nextMaxPrice,
    status,
  }: {
    category: PropertyCategory;
    maxPrice: number | null;
    status: string;
  }) => {
    setActiveCategory(category);
    setMaxPrice(nextMaxPrice);
    setActiveStatus(status);
    const el = document.getElementById('showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBooking = (context?: BookingContext) => {
    setBookingContext(context ?? null);
    setBookingOpen(true);
  };

  const handleBookProperty = (property: Property) => {
    handleOpenBooking({
      title: `Inspection: ${property.title}`,
      type: 'In-Person Private Tour',
    });
  };

  const handleSelectPlan = (plan: AcquisitionPlan) => {
    handleOpenBooking({
      title: `${plan.name} Consultation`,
      type: plan.ctaLabel,
    });
  };

  const handleBookCombinedTour = (savedProperties: Property[]) => {
    const names = savedProperties.map((p) => p.title).join(', ');
    handleOpenBooking({
      title: `Private Itinerary (${savedProperties.length} Shortlisted Homes)`,
      type: `Combined Tour: ${names}`,
    });
  };

  const shortlistedProperties = PROPERTIES.filter((p) =>
    shortlistIds.includes(p.id)
  );

  return (
    <div className="relative min-h-screen bg-[#F9F8F6] text-[#11171A]">
      {/* Refined top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#153B34] via-[#C69C53] to-[#E6C587]"
        aria-hidden="true"
      />

      <Navbar
        shortlistCount={shortlistIds.length}
        onOpenShortlist={() => setIsShortlistOpen(true)}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <Hero
          featuredProperty={PROPERTIES[0]}
          onSelectProperty={setInspectedProperty}
          onQuickSearch={handleHeroQuickSearch}
          onOpenBooking={handleOpenBooking}
        />

        <SocialProof />

        <Features onOpenBooking={handleOpenBooking} />

        <PropertyShowcase
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeStatus={activeStatus}
          onStatusChange={setActiveStatus}
          maxPrice={maxPrice}
          onClearMaxPrice={() => setMaxPrice(null)}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onInspectProperty={setInspectedProperty}
          onBookProperty={handleBookProperty}
        />

        <Benefits onOpenBooking={handleOpenBooking} />

        <Testimonials />

        <Pricing onSelectPlan={handleSelectPlan} />

        <FAQ onOpenBooking={handleOpenBooking} />

        <FinalCTA />
      </main>

      <Footer />

      {/* Interactive Property Detail & Live Mortgage Calculator Modal */}
      <PropertyDetailModal
        property={inspectedProperty}
        isShortlisted={
          inspectedProperty
            ? shortlistIds.includes(inspectedProperty.id)
            : false
        }
        onClose={() => setInspectedProperty(null)}
        onToggleShortlist={handleToggleShortlist}
        onBookProperty={handleBookProperty}
      />

      {/* Interactive Private Viewing & Dossier Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        context={bookingContext}
        onClose={() => setBookingOpen(false)}
      />

      {/* Slide-Over Shortlist Drawer */}
      <ShortlistDrawer
        isOpen={isShortlistOpen}
        properties={shortlistedProperties}
        onClose={() => setIsShortlistOpen(false)}
        onRemove={handleToggleShortlist}
        onInspect={setInspectedProperty}
        onBookCombinedTour={handleBookCombinedTour}
      />

      {/* Subtle Bottom Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed right-4 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0F171A] px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:right-6 sm:bottom-6"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="h-4 w-4 text-[#D5AF6D]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
