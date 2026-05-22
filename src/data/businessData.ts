import { ServicePackage, FeatureItem, ServiceLocation } from '../types';

export const BUSINESS_INFO = {
  name: 'Santo Cee',
  tagline: 'Premium Auto Detailing',
  phone: '480-417-0193',
  phoneFormatted: '(480) 417-0193',
  serviceArea: 'Arizona (AZ) Statewide mobile service',
  hours: {
    weekdays: '7:00 AM - 7:00 PM',
    weekends: '8:00 AM - 5:00 PM',
    note: 'Open Daily - We Travel directly to your Home or Workspace'
  },
  images: {
    logo: '/src/assets/images/santo_cee_logo_1779465836023.png',
    hero: '/src/assets/images/hero_car_detailing_1779465808832.png'
  }
};

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: 'mobile-convenience',
    title: 'Mobile Convenience',
    description: 'We bring the ultimate auto detailing experience directly to you. Whether at home, the office, or at a garage, our fully equipped mobile rigs carry premium pure water, electrical power, and specialized detailing instruments to handle it right where you are.',
    iconName: 'Sparkles'
  },
  {
    id: 'attention-detail',
    title: 'Unrivaled Attention',
    description: 'We do not rush. Our team meticulously details every centimeter, from deep crevice steam sanitization to multi-stage buffer swirl marks removal. We handle your vehicle as if it belongs in an elite showroom.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'licensed-insured',
    title: 'Licensed & Fully Insured',
    description: 'Your premium investment is completely protected. Santo Cee operates with complete commercial insurance and certified technicians who follow paint-safe, chemical-precise cleaning standards for absolute peace of mind.',
    iconName: 'BadgeAlert'
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'interior-detail',
    name: 'Interior Majesty Detail',
    tagline: 'Deep restoration, sanitization, and conditioning of every internal surface.',
    basePrice: {
      sedan: 175,
      suv: 215,
      truckLarge: 250
    },
    duration: '2.5 - 3.5 Hours',
    features: [
      'Full deep carpet & seat extraction heat blowout',
      'High-pressure steam sanitization of vents & dashboard',
      'Leather scrubbing & premium deep restoration conditioner',
      'Odor neutralizer & high-end scent treatment',
      'All door panels, cup holders, and console detailed with precision',
      'Streak-free interior deep glass polish'
    ],
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'exterior-detail',
    name: 'Exterior Mirror Shine',
    tagline: 'Multi-stage paint prep, high-gloss decontamination and ceramic protection.',
    basePrice: {
      sedan: 150,
      suv: 185,
      truckLarge: 220
    },
    duration: '2 - 3 Hours',
    features: [
      'Two-bucket pH balanced hand wash & dry',
      'Exhaust tips hand polished, wheel wells flushed',
      'Iron decontamination & clay bar smooth finish scrub',
      '6-Month ceramic silica sealant gloss coating',
      'Door jambs, engine bay wipe down, trunk line clean',
      'Pristine tire dressing & wheel rim detail coating'
    ],
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600',
    isPremium: false
  },
  {
    id: 'full-showroom',
    name: 'Santo Cee Full Showroom',
    tagline: 'The ultimate exterior gloss paint restoration + immaculate interior overhaul.',
    basePrice: {
      sedan: 295,
      suv: 345,
      truckLarge: 395
    },
    duration: '4.5 - 6 Hours',
    features: [
      'Combines BOTH Interior Majesty & Exterior Mirror packages',
      'Full engine bay deep clean, degreasing & matte dressing',
      'Single-stage machine polish swirl removals & high gloss glaze',
      'Ultra hydro-phobic ceramic barrier wax shell sealant (12-Month duration)',
      'Fabric stain protective coating shield',
      'Trim restoration & plastic protectant barrier uv-shield'
    ],
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=600',
    isPremium: true
  }
];

export const ARIZONA_LOCATIONS: ServiceLocation[] = [
  { city: 'Phoenix', region: 'Maricopa County', isPopular: true },
  { city: 'Scottsdale', region: 'Maricopa County', isPopular: true },
  { city: 'Tucson', region: 'Pima County', isPopular: true },
  { city: 'Mesa', region: 'Maricopa County', isPopular: true },
  { city: 'Gilbert', region: 'Maricopa County', isPopular: false },
  { city: 'Chandler', region: 'Maricopa County', isPopular: false },
  { city: 'Tempe', region: 'Maricopa County', isPopular: true },
  { city: 'Glendale', region: 'Maricopa County', isPopular: false },
  { city: 'Peoria', region: 'Maricopa/Yavapai', isPopular: false },
  { city: 'Surprise', region: 'Maricopa County', isPopular: false },
  { city: 'Paradise Valley', region: 'Maricopa County', isPopular: true },
  { city: 'Queen Creek', region: 'Maricopa/Pinal', isPopular: false },
  { city: 'Oro Valley', region: 'Pima County', isPopular: false },
  { city: 'Prescott', region: 'Yavapai County', isPopular: false },
  { city: 'Flagstaff', region: 'Coconino County', isPopular: false }
];
