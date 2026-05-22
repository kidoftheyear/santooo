export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  basePrice: {
    sedan: number;
    suv: number;
    truckLarge: number;
  };
  duration: string;
  features: string[];
  isPremium?: boolean;
  image: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ServiceLocation {
  city: string;
  region: string;
  isPopular?: boolean;
}

export interface BookingDetails {
  fullName: string;
  phone: string;
  email: string;
  carMakeModel: string;
  carType: 'sedan' | 'suv' | 'truckLarge';
  selectedPackage: string;
  preferredDate: string;
  preferredTime: string;
  serviceAddress: string;
  notes?: string;
}
