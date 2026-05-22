import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Check, Sparkles, Navigation, Globe } from 'lucide-react';
import { ARIZONA_LOCATIONS } from '../data/businessData';

export default function ServiceArea() {
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [searchResult, setSearchResult] = useState<{ found: boolean; city: string } | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const matched = ARIZONA_LOCATIONS.find(
      (loc) => loc.city.toLowerCase() === searchQuery.trim().toLowerCase()
    );

    if (matched) {
      setSearchResult({ found: true, city: matched.city });
    } else {
      // Allow general AZ matching if they type Arizona or search for generic AZ towns
      if (searchQuery.trim().toLowerCase() === 'az' || searchQuery.trim().toLowerCase() === 'arizona') {
        setSearchResult({ found: true, city: 'Arizona Statewide' });
      } else {
        setSearchResult({ found: false, city: searchQuery });
      }
    }
    setHasSearched(true);
  };

  const handleQuickLookup = (city: string) => {
    setSearchQuery(city);
    setSearchResult({ found: true, city });
    setHasSearched(true);
  };

  const popularCities = ARIZONA_LOCATIONS.filter(loc => loc.isPopular);

  return (
    <section 
      id="service-area" 
      className="py-24 bg-geometric-pattern border-t border-purple-900/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Copy Text */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <span className="text-[10px] font-mono font-black text-[#f59e0b] tracking-widest uppercase bg-[#f59e0b]/10 border border-[#f59e0b]/20 py-1.5 px-3 rounded-none inline-block">
              Arizona Statewide Coverage
            </span>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-widest uppercase italic mt-6">
              We Travel <br className="hidden sm:inline" />
              <span className="text-[#f59e0b]">Directly To You</span>
            </h2>

            <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-wider mt-4 leading-relaxed font-light">
              Santo Cee operate as a premium mobile auto detailing studio. We bring self-generating electrical systems, pristine purified water tanks, and luxury detailing chemicals right to your driveway.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-none bg-purple-950/40 border border-[#7c3aed]/30 text-[#f59e0b] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={11} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Full Maricopa County & Beyond</p>
                  <p className="text-[10px] text-neutral-400 font-light mt-0.5">Phoenix, Scottsdale, Tempe, Mesa, Chandler, Gilbert</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-none bg-purple-950/40 border border-[#7c3aed]/30 text-[#f59e0b] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={11} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Southern Arizona Stations</p>
                  <p className="text-[10px] text-neutral-400 font-light mt-0.5">Pima County coverage including full Tucson area & Oro Valley</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-none bg-purple-950/40 border border-[#7c3aed]/30 text-[#f59e0b] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={11} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Northern AZ Seasonal Runs</p>
                  <p className="text-[10px] text-neutral-400 font-light mt-0.5">Scheduled mountain runs to flagstaff, Sedona, and Prescott</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Interactive Coverage Tool */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="p-6 sm:p-8 rounded-none bg-[#12081d]/50 border border-white/5 shadow-xl">
              <h3 className="font-display text-lg font-bold uppercase text-white tracking-wider mb-2">
                Verify Mobile Coverage
              </h3>
              
              <p className="text-xs text-neutral-400 mb-6 font-light">
                Type in your Arizona location below to check scheduling dispatch availability instantly:
              </p>

              {/* Locator Search Form */}
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3" id="coverage-verify-form">
                <div className="relative flex-grow">
                  <MapPin size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                  <input
                    type="text"
                    placeholder="Enter City Name (e.g. Scottsdale, Phoenix...)"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (hasSearched) setHasSearched(false);
                    }}
                    required
                    className="w-full bg-black text-white placeholder-neutral-600 border border-white/10 rounded-none pl-10 pr-4 py-3 text-xs focus:border-[#f59e0b] outline-none transition-colors"
                  />
                </div>
                
                <button
                  type="submit"
                  id="search-city-btn"
                  className="bg-[#7c3aed] hover:bg-purple-600 text-white font-display font-medium text-xs uppercase tracking-widest px-6 py-3 rounded-none transition-colors cursor-pointer flex items-center justify-center gap-2 border border-[#7c3aed]/10"
                >
                  <Search size={13} />
                  Check Coverage
                </button>
              </form>

              {/* Dynamic results statements */}
              {hasSearched && searchResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-6 p-4 rounded-none border ${
                    searchResult.found 
                      ? 'bg-[#f59e0b]/5 border-[#f59e0b]/20 text-white' 
                      : 'bg-red-500/5 border-red-500/10 text-neutral-300'
                  }`}
                  id="coverage-search-result-alert"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-none flex items-center justify-center shrink-0 mt-0.5 ${
                      searchResult.found ? 'bg-[#f59e0b] text-neutral-950' : 'bg-neutral-800 text-neutral-500'
                    }`}>
                      {searchResult.found ? <Check size={12} className="font-bold" /> : '!'}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                        {searchResult.found ? 'Authorized Mobile Zone!' : 'Custom Quote Zone Requested'}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1 font-light leading-relaxed">
                        {searchResult.found 
                          ? `Yes! We are fully active in "${searchResult.city}". Travel surcharges are 100% waived for this area on standard reservations.` 
                          : `"${searchResult.city}" is slightly outside our preset automated routes, but we carry special mountain routes weekly or under minimum job sizes. Let us text you a special route custom solution.`}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Quick links search suggestions */}
              <div className="mt-8">
                <p className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-widest mb-3">
                  Quick Check Premium Hubs:
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularCities.map((loc) => (
                    <button
                      key={loc.city}
                      onClick={() => handleQuickLookup(loc.city)}
                      className={`text-[10px] uppercase font-mono py-1.5 px-3 rounded-none border leading-none transition-colors cursor-pointer ${
                        searchQuery.toLowerCase() === loc.city.toLowerCase()
                          ? 'bg-[#f59e0b] text-neutral-950 font-bold border-[#f59e0b]'
                          : 'bg-black text-neutral-400 border-white/10 hover:text-white hover:border-[#7c3aed]'
                      }`}
                    >
                      📍 {loc.city}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
