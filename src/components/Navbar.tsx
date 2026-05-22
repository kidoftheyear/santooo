import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface NavbarProps {
  onOpenBooking: (packageId?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Service Area', href: '#service-area' },
    { name: 'Work Showcase', href: '#showcase' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0d0716]/95 backdrop-blur-md border-b border-[#f59e0b]/20 py-3 shadow-lg' 
            : 'bg-gradient-to-b from-[#0d0716]/90 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo / Brand Name - Geometric Balance */}
            <a href="#" className="flex items-center gap-3 group" id="navbar-logo-link">
              <div className="relative w-8 h-8 bg-gradient-to-br from-[#7c3aed] to-[#f59e0b] rounded-sm rotate-45 flex items-center justify-center transition-transform group-hover:scale-105">
                <span className="text-xs font-bold -rotate-45 text-white">SC</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-xl font-bold tracking-tighter uppercase text-white">
                  SANTO <span className="text-[#f59e0b]">CEE</span>
                </span>
                <span className="text-[9px] font-mono font-medium text-amber-500 tracking-widest uppercase leading-none mt-0.5">
                  Premium Detailing
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8" id="desktop-nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-neutral-300 hover:text-[#f59e0b] font-medium text-xs uppercase tracking-widest transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#7c3aed] to-[#f59e0b] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Call Action & Schedule Button Group */}
            <div className="hidden sm:flex items-center gap-4" id="desktop-action-group">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                id="call-now-nav-btn"
                className="flex items-center gap-2 text-neutral-300 hover:text-amber-400 font-medium text-sm transition-colors py-1.5 px-3 border border-white/5 bg-[#12081d]/40 rounded-none"
              >
                <div className="w-6 h-6 rounded-none bg-[#7c3aed]/20 flex items-center justify-center text-[#f59e0b] border border-[#7c3aed]/30">
                  <Phone size={11} className="animate-pulse" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] text-neutral-400 uppercase tracking-wider font-mono leading-none">Call Core</span>
                  <span className="text-xs font-bold font-mono text-amber-400 leading-none mt-0.5">{BUSINESS_INFO.phoneFormatted}</span>
                </div>
              </a>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenBooking()}
                id="book-spot-nav-btn"
                className="bg-[#f59e0b] text-black px-5 py-2.5 text-xs font-extrabold uppercase tracking-widest hover:bg-yellow-500 transition-colors cursor-pointer rounded-none shadow-md shadow-[#f59e0b]/5"
              >
                Book Inspection
              </motion.button>
            </div>

            {/* Mobile Menu Icon Toggle */}
            <div className="flex items-center gap-3 md:hidden">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="p-2 text-[#f59e0b] bg-[#1a0f2e] border border-[#f59e0b]/20 rounded-none hover:bg-neutral-900 transition-colors"
                aria-label="Call Business Phone"
              >
                <Phone size={16} />
              </a>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                id="hamburger-menu-toggle"
                className="p-2 text-neutral-300 hover:text-white bg-[#0d0716] border border-white/5 rounded-none transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Floating Call Action Button for Mobile Users (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 sm:hidden">
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex items-center gap-2 bg-gradient-to-r from-[#12081d] to-[#1a0f2e] text-white border border-[#f59e0b]/30 py-3 px-4 rounded-none shadow-2xl glow-gold"
          aria-label="Click to call mobile detailing coordinator"
        >
          <div className="w-7 h-7 bg-[#f59e0b] flex items-center justify-center text-neutral-950 font-bold rotate-45">
            <Phone size={12} className="-rotate-45" fill="currentColor" />
          </div>
          <div className="flex flex-col text-left pr-1 pl-1">
            <span className="text-[8px] font-mono text-amber-400 font-semibold tracking-wider uppercase">MOBILE DETAIL</span>
            <span className="text-xs font-black text-white font-mono leading-none">{BUSINESS_INFO.phoneFormatted}</span>
          </div>
        </motion.a>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed top-[64px] left-0 right-0 z-30 bg-neutral-950 border-b border-purple-900/40 overflow-hidden shadow-2xl"
            id="mobile-navigation-drawer"
          >
            <div className="px-4 py-6 space-y-4">
              <div className="grid grid-cols-1 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-3 rounded-lg text-neutral-300 hover:text-amber-400 hover:bg-neutral-900 text-base font-medium transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-purple-900/30 flex flex-col gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-purple-950/30 border border-purple-900/40 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-amber-500 text-neutral-950 rounded-full flex items-center justify-center">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-400 font-mono tracking-wider">TAP TO CALL ARIZONA CORE</p>
                      <p className="text-md font-bold text-amber-400 font-mono">{BUSINESS_INFO.phoneFormatted}</p>
                    </div>
                  </div>
                  <span className="text-neutral-500 text-xs">480 Region</span>
                </a>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-neutral-950 font-display font-bold py-3 px-4 rounded-xl text-center text-sm uppercase tracking-wider cursor-pointer shadow-lg transition-all"
                >
                  Book Mobile Service Now
                </button>
              </div>

              <div className="text-center text-[10px] text-neutral-500 pt-2 font-mono">
                {BUSINESS_INFO.hours.note}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
