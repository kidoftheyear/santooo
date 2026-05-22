import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, Sparkles, MapPin, Shield, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-geometric-pattern"
    >
      {/* Background image container with radial masks */}
      <div className="absolute inset-0 z-0">
        <img 
          src={BUSINESS_INFO.images.hero} 
          alt="Premium Luxury Sports Car detailing reflections" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 scale-105"
        />
        {/* Dynamic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0716] via-[#0d0716]/95 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0716] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Texts */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Locator Spotlight badge / currently active status */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none bg-[#12081d] border border-[#f59e0b]/20 text-xs font-mono font-bold text-[#f59e0b] uppercase tracking-widest pointer-events-none"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Arizona Wide Mobile Showroom Experience
            </motion.div>

            {/* Main Headline with High-Gloss Geometric Design */}
            <h1 className="font-display font-black italic text-5xl sm:text-6xl lg:text-7.5xl text-white tracking-widest uppercase leading-[0.9]">
              Premium <br className="hidden sm:inline" />
              <span className="text-[#f59e0b] glow-text-gold">Auto Detailing</span>
            </h1>

            {/* Subtitle emphasizing convenience */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-gray-300 text-sm sm:text-lg max-w-xl leading-snug font-light"
            >
              Arizona's premier mobile showroom experience. We bring the ultimate clean directly to your driveway, statewide. No power or water hookups required.
            </motion.p>

            {/* CTAs Button Group with sharp edges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Primary Call Booking - Sharp button */}
              <button
                onClick={onOpenBooking}
                id="hero-book-now-btn"
                className="px-8 py-4 bg-[#7c3aed] hover:bg-purple-600 text-white font-bold uppercase tracking-widest text-xs rounded-none transition-all cursor-pointer shadow-lg shadow-[#7c3aed]/10 flex items-center justify-center gap-2"
              >
                <Calendar size={13} />
                Book Mobile Service
              </button>

              {/* Secondary Direct Call / Status Info bar combined */}
              <div className="flex items-center gap-3 px-5 py-3 border border-white/20 bg-black/40 rounded-none">
                <div className="w-2 h-2 bg-[#f59e0b] rounded-full animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-tighter text-gray-300 font-mono">
                  Currently Servicing Scottsdale, Phoenix, Tucson
                </span>
              </div>
            </motion.div>

            {/* Click to Call banner inside Hero */}
            <div className="pt-4 flex items-center">
              <span className="text-xs text-neutral-400 mr-2 font-mono">Mobile Support:</span>
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                id="hero-call-now-link"
                className="text-base font-extrabold font-mono text-[#f59e0b] hover:underline"
              >
                {BUSINESS_INFO.phoneFormatted}
              </a>
            </div>

            {/* Real Benefit checklist features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
              <div className="flex flex-col">
                <span className="text-[#f59e0b] font-display text-lg sm:text-2xl font-bold italic">01</span>
                <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest mt-1">100% Mobile</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#f59e0b] font-display text-lg sm:text-2xl font-bold italic">02</span>
                <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest mt-1">Detail Passion</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#f59e0b] font-display text-lg sm:text-2xl font-bold italic">03</span>
                <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest mt-1">Insured Care</span>
              </div>
            </div>

          </div>

          {/* Right Pillar Visual: Geometric balance corner badge & details box */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative h-[360px] border border-white/10 p-4 bg-black/50 shadow-2xl">
              <div className="w-full h-full border border-[#f59e0b]/30 flex flex-col items-center justify-center text-center p-6 bg-[#0a0510]/60 relative z-10">
                <div className="text-7xl font-sans font-black text-[#f59e0b] opacity-20 tracking-tighter select-none">AZ</div>
                
                <h3 className="text-sm font-semibold text-white mt-1 uppercase tracking-widest">
                  Santo Cee Guarantee
                </h3>
                
                <p className="text-[11px] text-neutral-400 line-clamp-3 leading-relaxed mt-2 uppercase font-light max-w-xs">
                  Equipped with pure Reverse-Osmosis water tanks & built-in generators. We preserve premium paint and interior luxury without any household connections.
                </p>

                <div id="service-reassurance-badge-card" className="flex items-center gap-4 mt-6 pointer-events-none">
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest border border-amber-500/20 py-1 px-2.5">Licensed</span>
                  <span className="text-[10px] font-mono text-[#7c3aed] uppercase tracking-widest border border-[#7c3aed]/20 py-1 px-2.5">Fully Insured</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-[#f59e0b] pointer-events-none z-0"></div>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
