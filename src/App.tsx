import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Phone, Calendar, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import ServiceArea from './components/ServiceArea';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import { BUSINESS_INFO } from './data/businessData';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  const [showPromoBanner, setShowPromoBanner] = useState(true);

  const handleOpenBooking = (packageId?: string) => {
    setSelectedPackageId(packageId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedPackageId(undefined);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans select-none selection:bg-amber-400 selection:text-neutral-900 overflow-x-hidden">
      
      {/* Top Floating Promo Offer Banner */}
      <AnimatePresence>
        {showPromoBanner && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-neutral-100 border-b border-purple-800/30 text-xs py-2 px-4 flex items-center justify-between gap-3 relative z-50 text-center select-none"
            id="promo-offer-header"
          >
            <div className="flex-grow flex items-center justify-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-amber-500 text-neutral-950 font-extrabold px-1.5 py-0.5 rounded leading-none uppercase">
                EXCLUSIVE DEALS
              </span>
              <span className="font-medium text-amber-200">
                Get $25 OFF your first detailing booking package this month!
              </span>
              <button 
                onClick={() => handleOpenBooking()}
                className="font-bold underline hover:text-white transition-colors flex items-center gap-1"
                id="claim-promo-top-btn"
              >
                Schedule Mobile Rig Now <ArrowRight size={10} />
              </button>
            </div>

            <button
              onClick={() => setShowPromoBanner(false)}
              className="p-1 text-neutral-400 hover:text-white rounded-full transition-colors shrink-0"
              aria-label="Dismiss banner"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Header Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Structured Sections */}
      <main className="flex-grow" id="single-page-wrapper">
        
        {/* Hero Banner Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* Features / Why Choose Us Section */}
        <Features />

        {/* Dynamic List Packages Pricing & Selector */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* Statewide Arizona Interactive Service Area check */}
        <ServiceArea />

      </main>

      {/* Consolidated Footer / Contact Area with Local Ticket Tracker */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Global Reservation Drawer Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={handleCloseBooking} 
        selectedPackageId={selectedPackageId}
      />

    </div>
  );
}
