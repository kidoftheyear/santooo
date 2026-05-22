import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, Clock, Mail, MapPin, ShieldCheck, Trash2, CalendarRange, Ticket } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const [localBookings, setLocalBookings] = useState<any[]>([]);

  // Function to load bookings from LocalStorage safely
  const loadBookings = () => {
    try {
      const saved = localStorage.getItem('santo_cee_bookings');
      if (saved) {
        setLocalBookings(JSON.parse(saved));
      } else {
        setLocalBookings([]);
      }
    } catch (e) {
      console.error('Failed to parse local bookings', e);
    }
  };

  useEffect(() => {
    loadBookings();

    // Listen to custom window events triggered when a booking is created
    window.addEventListener('santo-cee-new-booking', loadBookings);
    return () => window.removeEventListener('santo-cee-new-booking', loadBookings);
  }, []);

  const handleCancelBooking = (bookingId: string) => {
    const updated = localBookings.filter(b => b.id !== bookingId);
    localStorage.setItem('santo_cee_bookings', JSON.stringify(updated));
    setLocalBookings(updated);
  };

  return (
    <footer 
      id="contact" 
      className="bg-neutral-950 border-t border-purple-900/25 py-16 text-neutral-400 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Layout: Booking Tickets Widget if active */}
        {localBookings.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 p-6 rounded-none bg-[#12081d] border border-[#f59e0b]/30 shadow-xl"
            id="user-tickets-workspace"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-none bg-[#f59e0b]/10 flex items-center justify-center text-amber-500 border border-[#f59e0b]/20">
                  <Ticket size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wider text-white text-sm">
                    Active Mobile Service Tickets
                  </h3>
                  <p className="text-xs text-neutral-400 font-light">
                    A Santo Cee consultant will contact you within 15 mins to dispatch.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 py-1 px-3 rounded-none uppercase border border-amber-500/20">
                {localBookings.length} pending request{localBookings.length > 1 ? 's' : ''}
              </span>
            </div>

            {/* List tickets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localBookings.map((booking) => (
                <div 
                  key={booking.id}
                  className="bg-[#0d0716] border border-white/5 rounded-none p-4 flex items-center justify-between gap-3 relative overflow-hidden"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-amber-400 font-bold font-mono uppercase bg-amber-500/10 py-0.5 px-1.5 rounded-none">
                        {booking.id}
                      </span>
                      <span className="text-xs text-purple-300 font-bold capitalize">
                        {booking.selectedPackage.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-white text-xs uppercase tracking-wide font-bold">{booking.carMakeModel}</p>
                    <p className="text-[11px] text-neutral-400 font-mono">
                      📍 {booking.serviceAddress} • 🗓️ {booking.preferredDate} at {booking.preferredTime}
                    </p>
                  </div>

                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    className="p-2.5 text-neutral-500 hover:text-red-400 bg-neutral-900/40 rounded-none transition-colors cursor-pointer"
                    title="Cancel Booking Request"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          {/* Main Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-6 h-6 bg-gradient-to-br from-[#7c3aed] to-[#f59e0b] rounded-sm rotate-45 flex items-center justify-center">
                <span className="text-[9px] font-bold -rotate-45 text-white leading-none">SC</span>
              </div>
              <span className="font-display font-black text-white text-base tracking-widest uppercase">
                SANTO <span className="text-[#f59e0b]">CEE</span>
              </span>
            </div>
            
            <p className="text-xs text-neutral-500 leading-relaxed font-light">
              Premium mobile auto detailing and advanced paint restoration. We operate with industrial power and high-gloss ceramic coatings directly at your residence, statewide in Arizona.
            </p>

            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#f59e0b]">
              <ShieldCheck size={13} />
              <span>Commercial General Liability Insured</span>
            </div>
          </div>

          {/* Quick links & hours columns */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-display text-white text-sm font-semibold uppercase tracking-wider mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li><a href="#services" className="hover:text-amber-400 transition-colors">Interior Majesty</a></li>
                <li><a href="#services" className="hover:text-amber-400 transition-colors">Exterior Mirror Gloss</a></li>
                <li><a href="#services" className="hover:text-amber-400 transition-colors">Full Showroom Signature</a></li>
                <li><a href="#services" className="hover:text-amber-400 transition-colors">Multi-Stage Polish</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-white text-sm font-semibold uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li><a href="#why-us" className="hover:text-amber-400 transition-colors">About Santo Cee</a></li>
                <li><a href="#service-area" className="hover:text-amber-400 transition-colors">Service Region</a></li>
                <li><a href="#showcase" className="hover:text-amber-400 transition-colors">Work Portfolio</a></li>
                <li><button onClick={() => onOpenBooking()} className="hover:text-amber-400 text-left transition-colors cursor-pointer">Live Booking</button></li>
              </ul>
            </div>
          </div>

          {/* Core Contact & Hours Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-white text-sm font-semibold uppercase tracking-wider">
              Get In Touch & Schedule
            </h4>
            
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-amber-400" />
                <a 
                  href={`tel:${BUSINESS_INFO.phone}`} 
                  id="footer-clickable-phone"
                  className="text-white hover:text-amber-400 font-mono font-bold text-sm transition-colors"
                >
                  {BUSINESS_INFO.phoneFormatted} (Call / Text)
                </a>
              </li>
              
              <li className="flex items-center gap-2.5">
                <MapPin size={14} className="text-amber-400" />
                <span>Statewide Mobile Services • Arizona, USA</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock size={14} className="text-amber-400 mt-0.5" />
                <div>
                  <p className="text-white">Weekdays: {BUSINESS_INFO.hours.weekdays}</p>
                  <p className="text-white">Weekends: {BUSINESS_INFO.hours.weekends}</p>
                  <p className="text-[10px] text-neutral-500 mt-1">{BUSINESS_INFO.hours.note}</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower layout footer rules */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
          <p id="copyright-text">
            © {new Date().getFullYear()} Santo Cee Mobile Auto Detailing. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>AZ Mobile Dispatch</span>
            <span>•</span>
            <span className="font-mono text-[10px] text-neutral-700">STILLNESS & GLOSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
