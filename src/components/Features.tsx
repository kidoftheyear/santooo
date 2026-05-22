import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, Award, Truck, ShieldAlert } from 'lucide-react';
import { FEATURE_ITEMS } from '../data/businessData';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6 text-amber-400" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-amber-400" />,
  BadgeAlert: <Award className="w-6 h-6 text-amber-400" />
};

export default function Features() {
  return (
    <section 
      id="why-us" 
      className="py-24 bg-neutral-950 border-t border-purple-900/15 relative"
    >
      {/* Subtle purple backdrop mist */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-900/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono font-black text-[#f59e0b] tracking-widest uppercase bg-[#f59e0b]/10 border border-[#f59e0b]/20 py-1.5 px-3 rounded-none">
            The Santo Cee Way
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-widest uppercase italic mt-6">
            Why Enthusiasts <span className="text-[#f59e0b]">Choose Us</span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-wider mt-4 leading-relaxed">
            Our commitment is to premium luxury convenience. We don't just wash the paint; we restore the initial vehicle soul with medical-grade precision tools.
          </p>
        </div>

        {/* 3-Card Bento-ish Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURE_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              id={`feature-card-${item.id}`}
              className="group relative p-8 rounded-none bg-[#12081d]/50 border border-white/5 hover:border-[#7c3aed]/40 transition-all overflow-hidden"
            >
              {/* Card top flare line */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#7c3aed]/30 to-transparent group-hover:via-amber-400 opacity-60 transition-all" />

              {/* Dynamic Icon Shell with sharp borders */}
              <div className="w-12 h-12 rounded-none bg-purple-950/40 border border-[#7c3aed]/30 flex items-center justify-center mb-6 text-amber-400 group-hover:scale-105 transition-transform">
                {iconMap[item.iconName] || <Sparkles className="w-6 h-6 text-amber-400" />}
              </div>

              {/* Copy headings */}
              <h3 className="font-display text-lg font-bold uppercase text-white tracking-wide mb-3">
                {item.title}
              </h3>
              
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                {item.description}
              </p>

              {/* Micro interactive footer hint */}
              <div className="mt-6 flex items-center gap-2 text-[10px] font-mono text-amber-500 font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Santo Cee Standard</span>
                <span className="animate-pulse">✦</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reassurance mobile trailer layout */}
        <div className="mt-16 p-6 sm:p-8 rounded-none bg-[#12081d]/30 border border-white/10 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-none bg-[#7c3aed]/10 flex items-center justify-center text-[#f59e0b] border border-[#7c3aed]/20 shrink-0">
              <Truck size={18} />
            </div>
            <div>
              <p className="font-display font-medium text-white text-sm uppercase tracking-wide">
                Self-Powered Mobile Rig Units
              </p>
              <p className="text-xs text-neutral-400 font-light">
                We bring everything: electricity generators, pure spot-free water tanks, and top-tier materials.
              </p>
            </div>
          </div>
          <a
            href="tel:4804170193"
            id="features-quick-call-mobile"
            className="shrink-0 w-full sm:w-auto text-center font-mono font-bold text-xs uppercase text-amber-400 border border-amber-500/25 py-2.5 px-6 rounded-none hover:bg-amber-500 hover:text-neutral-950 transition-all"
          >
            Call Dispatch: 480-417-0193
          </a>
        </div>

      </div>
    </section>
  );
}
