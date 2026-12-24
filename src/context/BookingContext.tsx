import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Booking,
  BookingStatus,
  ContactInquiry,
  GalleryItem,
  ServiceItem,
  Testimonial,
} from '../types';
import { INITIAL_SERVICES } from '../data/services';
import { INITIAL_GALLERY } from '../data/gallery';
import { INITIAL_TESTIMONIALS } from '../data/testimonials';
import { readFromStorage, STORAGE_KEYS, writeToStorage } from '../utils/storage';

const SEEDED_BOOKINGS: Booking[] = [
  {
    id: 'APX-2026-4108',
    customerName: 'Karthik Sundaram',
    mobile: '9845012398',
    email: 'karthik.s@example.in',
    vehicleCategory: 'four-wheeler',
    vehicleModel: 'Hyundai Creta SX',
    registrationNumber: 'KA 03 MQ 7421',
    serviceId: 'full-body-painting',
    serviceName: 'Full Body Painting',
    preferredDate: '2026-12-28',
    preferredTime: '10:00 AM',
    description: 'Faded bonnet and roof clear coat with minor parking scrapes on both bumpers.',
    estimatedPrice: 36500,
    status: 'In Progress',
    createdAt: '2026-12-20T09:15:00.000Z',
  },
  {
    id: 'APX-2026-4119',
    customerName: 'Deepika Rao',
    mobile: '9900245611',
    email: 'deepika.rao@example.in',
    vehicleCategory: 'two-wheeler',
    vehicleModel: 'Royal Enfield Classic 350',
    registrationNumber: 'KA 05 KL 2910',
    serviceId: 'bike-painting',
    serviceName: 'Bike Painting',
    preferredDate: '2026-12-29',
    preferredTime: '11:30 AM',
    description: 'Small dent on right side of fuel tank; looking for satin charcoal metallic respray.',
    estimatedPrice: 6800,
    status: 'Pending',
    createdAt: '2026-12-21T14:22:00.000Z',
  },
  {
    id: 'APX-2026-4092',
    customerName: 'Suresh Transport Co.',
    mobile: '9741188300',
    email: 'fleet@sureshtransport.example.in',
    vehicleCategory: 'heavy',
    vehicleModel: 'Tata Prima 5530.S Truck',
    registrationNumber: 'KA 01 AG 8824',
    serviceId: 'truck-bus-painting',
    serviceName: 'Truck & Bus Painting',
    preferredDate: '2026-12-18',
    preferredTime: '09:00 AM',
    description: 'Full sleeper cab rust removal and two-tone white/silver PU painting.',
    estimatedPrice: 44500,
    status: 'Completed',
    createdAt: '2026-12-12T08:40:00.000Z',
  },
  {
    id: 'APX-2026-4085',
    customerName: 'Meera Krishnan',
    mobile: '9886311904',
    email: 'meera.k@example.in',
    vehicleCategory: 'four-wheeler',
    vehicleModel: 'Mahindra XUV700',
    registrationNumber: 'KA 51 ND 5502',
    serviceId: 'ceramic-coating',
    serviceName: 'Ceramic Coating',
    preferredDate: '2026-12-16',
    preferredTime: '10:30 AM',
    description: 'Brand new delivery inspection and 5-year 9H ceramic package.',
    estimatedPrice: 22400,
    status: 'Completed',
    createdAt: '2026-12-10T11:05:00.000Z',
  },
  {
    id: 'APX-2026-4124',
    customerName: 'Arjun Malhotra',
    mobile: '9611277450',
    email: 'arjun.m@example.in',
    vehicleCategory: 'commercial',
    vehicleModel: 'Tata Ace Gold',
    registrationNumber: 'KA 04 D 6190',
    serviceId: 'commercial-vehicle-painting',
    serviceName: 'Commercial Vehicle Painting',
    preferredDate: '2026-12-30',
    preferredTime: '09:30 AM',
    description: 'Remove old bakery wrap decals and repaint cabin plus side panels in fleet white.',
    estimatedPrice: 19200,
    status: 'Pending',
    createdAt: '2026-12-22T16:10:00.000Z',
  },
];

const SEEDED_INQUIRIES: ContactInquiry[] = [
  {
    id: 'INQ-2026-101',
    name: 'Rohan Kulkarni',
    phone: '9845677120',
    email: 'rohan.k@example.in',
    subject: 'Fleet painting contract for 6 vans',
    message:
      'We operate 6 Force Travellers in East Bengaluru. Can you share weekend batch timelines and GST invoicing options?',
    createdAt: '2026-12-21T10:30:00.000Z',
  },
];

interface BookingContextValue {
  bookings: Booking[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  inquiries: ContactInquiry[];
  isDark: boolean;
  isAdminAuthenticated: boolean;
  toggleTheme: () => void;
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  deleteBooking: (id: string) => void;
  addService: (service: ServiceItem) => void;
  updateServicePrice: (id: string, price: number) => void;
  toggleServiceFeatured: (id: string) => void;
  addGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  addTestimonial: (item: Testimonial) => void;
  toggleTestimonialApproved: (id: string) => void;
  deleteTestimonial: (id: string) => void;
  addInquiry: (item: ContactInquiry) => void;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
  resetDemoData: () => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readFromStorage<Booking[]>(STORAGE_KEYS.bookings, SEEDED_BOOKINGS)
  );
  const [services, setServices] = useState<ServiceItem[]>(() =>
    readFromStorage<ServiceItem[]>(STORAGE_KEYS.services, INITIAL_SERVICES)
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    readFromStorage<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY)
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    readFromStorage<Testimonial[]>(STORAGE_KEYS.testimonials, INITIAL_TESTIMONIALS)
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    readFromStorage<ContactInquiry[]>(STORAGE_KEYS.inquiries, SEEDED_INQUIRIES)
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    const stored = readFromStorage<boolean | null>(STORAGE_KEYS.theme, null);
    if (stored !== null) return stored;
    return false;
  });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    readFromStorage<boolean>(STORAGE_KEYS.adminAuth, false)
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    writeToStorage(STORAGE_KEYS.theme, isDark);
  }, [isDark]);

  useEffect(() => {
    writeToStorage(STORAGE_KEYS.bookings, bookings);
  }, [bookings]);

  useEffect(() => {
    writeToStorage(STORAGE_KEYS.services, services);
  }, [services]);

  useEffect(() => {
    writeToStorage(STORAGE_KEYS.gallery, gallery);
  }, [gallery]);

  useEffect(() => {
    writeToStorage(STORAGE_KEYS.testimonials, testimonials);
  }, [testimonials]);

  useEffect(() => {
    writeToStorage(STORAGE_KEYS.inquiries, inquiries);
  }, [inquiries]);

  useEffect(() => {
    writeToStorage(STORAGE_KEYS.adminAuth, isAdminAuthenticated);
  }, [isAdminAuthenticated]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const deleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const addService = (service: ServiceItem) => {
    setServices((prev) => [service, ...prev]);
  };

  const updateServicePrice = (id: string, price: number) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, startingPrice: Math.max(500, price) } : s))
    );
  };

  const toggleServiceFeatured = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, featured: !s.featured } : s))
    );
  };

  const addGalleryItem = (item: GalleryItem) => {
    setGallery((prev) => [item, ...prev]);
  };

  const deleteGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  };

  const addTestimonial = (item: Testimonial) => {
    setTestimonials((prev) => [item, ...prev]);
  };

  const toggleTestimonialApproved = (id: string) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, approved: !t.approved } : t))
    );
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
  };

  const addInquiry = (item: ContactInquiry) => {
    setInquiries((prev) => [item, ...prev]);
  };

  const loginAdmin = (email: string, password: string): boolean => {
    if (
      email.trim().toLowerCase() === 'admin@apexcoat.in' &&
      password.trim() === 'apex2026'
    ) {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
  };

  const resetDemoData = () => {
    setBookings(SEEDED_BOOKINGS);
    setServices(INITIAL_SERVICES);
    setGallery(INITIAL_GALLERY);
    setTestimonials(INITIAL_TESTIMONIALS);
    setInquiries(SEEDED_INQUIRIES);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        services,
        gallery,
        testimonials,
        inquiries,
        isDark,
        isAdminAuthenticated,
        toggleTheme,
        addBooking,
        updateBookingStatus,
        deleteBooking,
        addService,
        updateServicePrice,
        toggleServiceFeatured,
        addGalleryItem,
        deleteGalleryItem,
        addTestimonial,
        toggleTestimonialApproved,
        deleteTestimonial,
        addInquiry,
        loginAdmin,
        logoutAdmin,
        resetDemoData,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
