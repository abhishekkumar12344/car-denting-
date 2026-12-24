export type VehicleCategoryId =
  | 'two-wheeler'
  | 'four-wheeler'
  | 'commercial'
  | 'heavy';

export type BookingStatus = 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';

export type DamageLevel = 'Minor' | 'Moderate' | 'Major';

export type PaintType = 'Standard Solid' | 'Metallic' | 'Pearl' | 'Matte' | 'Custom 2K';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: 'Denting' | 'Painting' | 'Protection' | 'Restoration' | 'Heavy & Fleet';
  startingPrice: number;
  priceUnit: string;
  duration: string;
  warranty: string;
  featured: boolean;
  perPanelEligible: boolean;
  image: string;
  includedSteps: string[];
  vehicleCategories: VehicleCategoryId[];
}

export interface VehicleCategory {
  id: VehicleCategoryId;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  startingPrice: number;
  sampleModels: string[];
  services: string[];
  turnaround: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  vehicle: string;
  category: 'Cars' | 'Bikes' | 'Trucks & Buses' | 'Denting' | 'Painting' | 'Restoration';
  workType: string;
  duration: string;
  location: string;
  image: string;
  beforeImage?: string;
  afterImage?: string;
  description: string;
  date: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  vehicle: string;
  service: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
}

export interface Booking {
  id: string;
  customerName: string;
  mobile: string;
  email: string;
  vehicleCategory: VehicleCategoryId;
  vehicleModel: string;
  registrationNumber: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  description: string;
  estimatedPrice?: number;
  photoDataUrl?: string;
  photoName?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface PaintColor {
  id: string;
  name: string;
  code: string;
  finish: 'Metallic' | 'Pearl' | 'Matte' | 'Solid';
  hex: string;
  highlight: string;
  shadow: string;
  priceDelta: number;
  description: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  tier: 'Economy' | 'Standard' | 'Premium';
  audience: string;
  priceRange: string;
  warranty: string;
  paintSystem: string;
  recommended?: boolean;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}
