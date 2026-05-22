import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Calendar, Clock, User, Phone, Mail, Car, MapPin, 
  MessageSquare, Sparkles, Check, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_PACKAGES } from '../data/businessData';
import { BookingDetails } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageId?: string;
}

export default function BookingModal({ isOpen, onClose, selectedPackageId }: BookingModalProps) {
  const [formData, setFormData] = useState<Partial<BookingDetails>>({
    fullName: '',
    phone: '',
    email: '',
    carMakeModel: '',
    carType: 'sedan',
    selectedPackage: selectedPackageId || SERVICE_PACKAGES[0].id,
    preferredDate: '',
    preferredTime: '',
    serviceAddress: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync selected package from parent trigger
  useEffect(() => {
    if (selectedPackageId) {
      setFormData(prev => ({ ...prev, selectedPackage: selectedPackageId }));
    }
  }, [selectedPackageId]);

  // Handle escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCarTypeSelect = (type: 'sedan' | 'suv' | 'truckLarge') => {
    setFormData(prev => ({ ...prev, carType: type }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      const newBooking = {
        ...formData,
        id: 'BOOK-' + Math.floor(Math.random() * 90000 + 10000),
        bookingDate: new Date().toISOString(),
        status: 'Pending Confirmation'
      };

      // Save into LocalStorage for user session tracking
      const existing = localStorage.getItem('santo_cee_bookings');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(newBooking);
      localStorage.setItem('santo_cee_bookings', JSON.stringify(list));

      // Trigger custom window event to notify other sections to re-load bookings
      window.dispatchEvent(new Event('santo-cee-new-booking'));

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const currentPackage = SERVICE_PACKAGES.find(pkg => pkg.id === formData.selectedPackage);
  const currentPrice = currentPackage && formData.carType 
    ? currentPackage.basePrice[formData.carType] 
    : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Overlay background */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', duration: 0.5 }}
            id="booking-modal-content"
            className="relative w-full max-w-2xl bg-[#0d0716] border border-white/10 rounded-none overflow-hidden shadow-2xl z-10"
          >
            {/* Header branding line */}
            <div className="h-1 bg-gradient-to-r from-[#7c3aed] via-[#f59e0b] to-[#7c3aed] w-full" />

            {/* Close button */}
            <button
              onClick={onClose}
              id="close-booking-modal"
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-amber-400 rounded-none bg-neutral-900 border border-white/5 hover:bg-neutral-850 transition-colors z-20"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Content Switcher */}
            <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
              {!isSuccess ? (
                <div>
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-xs font-mono font-medium text-amber-500 tracking-wider uppercase mb-1">
                      <Sparkles size={14} className="animate-pulse" />
                      Premium Mobile Services
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-widest italic">
                      Schedule <span className="text-[#f59e0b]">Detailing</span>
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-wider mt-1.5 font-light">
                      Fill out your vehicle information below. Our mobile studio travels anywhere in AZ!
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5" id="appointment-form">
                    
                    {/* Package and Vehicle Sizes selector */}
                    <div className="bg-[#12081d] border border-white/5 p-4 rounded-none space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-300 uppercase mb-1.5 tracking-widest">
                            Select Package
                          </label>
                          <select
                            name="selectedPackage"
                            value={formData.selectedPackage}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-neutral-100 border border-white/10 focus:border-[#f59e0b] rounded-none py-2.5 px-3 text-xs transition-colors outline-none cursor-pointer"
                          >
                            {SERVICE_PACKAGES.map(pkg => (
                              <option key={pkg.id} value={pkg.id}>
                                {pkg.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-300 uppercase mb-1.5 tracking-widest">
                            Vehicle category
                          </label>
                          <div className="grid grid-cols-3 gap-1 bg-black p-1 rounded-none border border-white/10">
                            {(['sedan', 'suv', 'truckLarge'] as const).map(type => (
                              <button
                                type="button"
                                onClick={() => handleCarTypeSelect(type)}
                                className={`py-1.5 text-[10px] select-none uppercase tracking-widest transition-all rounded-none ${
                                  formData.carType === type
                                    ? 'bg-[#7c3aed] text-white font-black'
                                    : 'text-neutral-400 hover:text-white'
                                }`}
                              >
                                {type === 'truckLarge' ? 'Truck/Lrg' : type}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Display pricing dynamic statement */}
                      {currentPackage && (
                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                          <div>
                            <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 animate-pulse">Est Duration: </span>
                            <span className="text-xs font-semibold text-purple-300 font-mono">{currentPackage.duration}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] uppercase tracking-widest text-amber-500 block">ESTIMATED PRICE</span>
                            <span className="text-2xl font-display font-black italic text-[#f59e0b]">
                              ${currentPrice}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Personal Details */}
                    <div>
                      <h4 className="text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-2.5">
                        Client Contact Details
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="relative">
                          <User size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white placeholder-neutral-500 border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>

                        {/* Phone */}
                        <div className="relative">
                          <Phone size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white placeholder-neutral-500 border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>

                        {/* Email */}
                        <div className="relative sm:col-span-2">
                          <Mail size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white placeholder-neutral-500 border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Vehicle details */}
                    <div>
                      <h4 className="text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-2.5">
                        Vehicle & Address
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Make & Model */}
                        <div className="relative">
                          <Car size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="text"
                            name="carMakeModel"
                            placeholder="Year, Make, Model (e.g. 2024 Tesla Model S)"
                            value={formData.carMakeModel}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white placeholder-neutral-500 border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>

                        {/* Address */}
                        <div className="relative">
                          <MapPin size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="text"
                            name="serviceAddress"
                            placeholder="Service Address in Arizona"
                            value={formData.serviceAddress}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white placeholder-neutral-500 border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>

                        {/* Date Picker */}
                        <div className="relative">
                          <Calendar size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="date"
                            name="preferredDate"
                            value={formData.preferredDate}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>

                        {/* Time Picker */}
                        <div className="relative">
                          <Clock size={15} className="absolute left-3 top-3.5 text-neutral-500" />
                          <input
                            type="time"
                            name="preferredTime"
                            value={formData.preferredTime}
                            onChange={handleChange}
                            required
                            className="w-full bg-black text-white border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Special notes */}
                    <div className="relative">
                      <MessageSquare size={15} className="absolute left-3 top-3 text-neutral-500" />
                      <textarea
                        name="notes"
                        placeholder="Any special requests or details about your paint/leather condition? We offer custom treatments too."
                        rows={2}
                        value={formData.notes}
                        onChange={handleChange}
                        className="w-full bg-black text-white placeholder-neutral-500 border border-white/10 rounded-none pl-10 pr-4 py-2.5 text-xs transition-colors focus:border-[#f59e0b] outline-none resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      disabled={isSubmitting}
                      id="submit-booking-form"
                      className="w-full bg-[#7c3aed] text-white font-extrabold py-3.5 px-6 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#7c3aed]/10 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Reserving Your Spot...
                        </>
                      ) : (
                        <>
                          Request Prime Booking Appointment
                          <ChevronRight size={15} />
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              ) : (
                /* Success View State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center flex flex-col items-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-20 h-20 bg-amber-500/10 border-2 border-[#f59e0b] rounded-none flex items-center justify-center text-amber-400 mb-6"
                  >
                    <CheckCircle2 size={44} />
                  </motion.div>
                  
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-widest italic">
                    Booking Request <span className="text-[#f59e0b]">Received!</span>
                  </h3>
                  
                  <p className="text-amber-400 font-mono text-sm uppercase tracking-widest mt-2">
                    Priority Ticket Created
                  </p>

                  <div className="my-6 max-w-sm p-4 rounded-none bg-[#12081d] border border-white/5 text-left">
                    <div className="grid grid-cols-2 gap-y-2 text-xs uppercase font-mono tracking-wide">
                      <span className="text-neutral-400">Customer:</span>
                      <span className="text-neutral-100 text-right">{formData.fullName}</span>
                      
                      <span className="text-neutral-400">Package:</span>
                      <span className="text-amber-300 text-right">{currentPackage?.name}</span>
                      
                      <span className="text-neutral-400">Est. Cost:</span>
                      <span className="text-amber-400 font-extrabold text-right font-mono">${currentPrice}</span>

                      <span className="text-neutral-400">Desired Slot:</span>
                      <span className="text-neutral-100 text-right">{formData.preferredDate} @ {formData.preferredTime}</span>

                      <span className="text-neutral-400">Location:</span>
                      <span className="text-neutral-100 text-right truncate">{formData.serviceAddress}</span>
                    </div>
                  </div>

                  <p className="text-neutral-300 text-sm max-w-md mb-8 leading-relaxed font-light">
                    Thank you for choosing <strong className="text-white">Santo Cee</strong>. Our Arizona team has been notified. We will call or text you at <a href={`tel:${BUSINESS_INFO.phone}`} className="text-amber-400 hover:underline font-bold font-mono">{BUSINESS_INFO.phoneFormatted}</a> within 15 minutes to finalize your mobile booking. We look forward to shining your ride!
                  </p>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      onClose();
                    }}
                    className="bg-neutral-900 border border-white/10 hover:bg-neutral-800 text-white font-mono uppercase tracking-widest text-[10px] px-6 py-2 rounded-none transition-colors cursor-pointer"
                  >
                    Return to Main Page
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
