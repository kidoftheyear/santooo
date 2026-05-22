import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Clock, Sparkles, ChevronRight, Car, HelpCircle } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/businessData';
import { ServicePackage } from '../types';

interface ServicesProps {
  onOpenBooking: (packageId?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  // Active car size configuration
  const [vehicleType, setVehicleType] = useState<'sedan' | 'suv' | 'truckLarge'>('sedan');

  const carTypes = [
    { id: 'sedan', label: 'Coupe / Sedan', description: 'Standard passenger cars', icon: '🚗' },
    { id: 'suv', label: 'Crossover / SUV', description: 'Midsize families / wagons', icon: '🚙' },
    { id: 'truckLarge', label: 'Truck / Large SUV', description: 'Lifted trucks, vans, 3-row SUVs', icon: '🛻' }
  ] as const;

  return (
    <section 
      id="services" 
      className="py-24 bg-neutral-950 border-t border-purple-900/10 relative"
    >
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-900/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono font-black text-[#f59e0b] tracking-widest uppercase bg-[#f59e0b]/10 border border-[#f59e0b]/20 py-1.5 px-3 rounded-none">
            Uncompromising Excellence
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-widest uppercase italic mt-6">
            Elite Detailing <span className="text-[#f59e0b]">Packages</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-wider mt-4">
            Select your vehicle category below to view customized, transparent mobile pricing estimates.
          </p>

          {/* Compact Vehicle Type Swapping Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#0d0716] p-1.5 rounded-none border border-white/10 max-w-2xl mx-auto">
            {carTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setVehicleType(type.id)}
                className={`py-3 px-4 rounded-none flex flex-col items-center justify-center transition-all cursor-pointer ${
                  vehicleType === type.id
                    ? 'bg-[#7c3aed] text-white font-black'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-[#12081d]'
                }`}
              >
                <span className="text-xl mb-1">{type.icon}</span>
                <span className="text-xs font-display font-bold uppercase tracking-wider leading-none">{type.label}</span>
                <span className={`text-[9px] mt-1 uppercase tracking-widest ${
                  vehicleType === type.id ? 'text-purple-200 font-medium' : 'text-neutral-500'
                }`}>
                  {type.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3-Package Cards Layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {SERVICE_PACKAGES.map((pkg, index) => {
            const currentPrice = pkg.basePrice[vehicleType];
            
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                id={`service-package-card-${pkg.id}`}
                className={`relative rounded-none overflow-hidden flex flex-col h-full bg-[#12081d]/50 border transition-all ${
                  pkg.isPremium 
                    ? 'border-[#f59e0b]/60' 
                    : 'border-white/5 hover:border-[#7c3aed]/40'
                }`}
              >
                {/* Premium Featured Banner */}
                {pkg.isPremium && (
                  <div className="absolute top-0 inset-x-0 bg-[#f59e0b] text-neutral-950 text-center py-1.5 text-[10px] font-mono font-black tracking-widest uppercase z-10">
                    ★ RECOMMENDED SHOWROOM SIGNATURE ★
                  </div>
                )}

                {/* Card Header Image block */}
                <div className="h-48 relative overflow-hidden bg-neutral-950">
                  <img 
                    src={pkg.image} 
                    alt={pkg.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12081d] via-transparent to-transparent" />
                  
                  {/* Duration pill overlay */}
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-black/80 text-[10px] font-mono font-semibold text-neutral-300 border border-white/5 uppercase rounded-none">
                    <Clock size={11} className="text-[#f59e0b]" />
                    {pkg.duration}
                  </div>
                </div>

                {/* Content Core Body */}
                <div className="p-6 flex flex-col flex-grow bg-[#12081d]/20">
                  
                  <div className="mb-4">
                    <h3 className="font-display text-xl font-bold uppercase text-white tracking-wider">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1.5 min-h-[32px] font-light">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Pricing Display block */}
                  <div className="py-4 border-y border-white/5 my-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-amber-500 tracking-wider block uppercase">
                        Mobile Special
                      </span>
                      <span className="text-[10px] uppercase text-neutral-500 tracking-wider">Includes travel</span>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-display font-black italic text-[#f59e0b]">
                        ${currentPrice}
                      </span>
                      <span className="text-[9px] text-neutral-500 uppercase font-mono block">estimate price</span>
                    </div>
                  </div>

                  {/* Feature lists */}
                  <div className="space-y-3 flex-grow mb-8">
                    <p className="text-[10px] font-bold text-purple-300 uppercase tracking-widest">
                      What is Included:
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300 leading-normal">
                          <div className={`mt-0.5 rounded-none p-0.5 shrink-0 bg-purple-950 border border-purple-800 text-purple-300`}>
                            <Check size={10} />
                          </div>
                          <span className="font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking Trigger CTA Button */}
                  <button
                    onClick={() => onOpenBooking(pkg.id)}
                    id={`book-package-${pkg.id}`}
                    className={`w-full font-display font-extrabold py-3.5 px-4 rounded-none text-center text-xs uppercase tracking-widest cursor-pointer transition-all flex items-center justify-center gap-2 ${
                      pkg.isPremium
                        ? 'bg-[#f59e0b] hover:bg-yellow-500 text-neutral-950'
                        : 'bg-transparent hover:bg-white/5 text-white border border-white/20'
                    }`}
                  >
                    Select & Reserve
                    <ChevronRight size={13} />
                  </button>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Notice */}
        <p className="text-[11px] text-center text-neutral-500 max-w-xl mx-auto mt-12 font-mono">
          *Note: Final prices may adjust slightly depending on paint correction severity, heavy animal pet hair, or extreme biological interior soil contamination. A firm physical assessment is calculated prior to starting labor.
        </p>

      </div>
    </section>
  );
}
