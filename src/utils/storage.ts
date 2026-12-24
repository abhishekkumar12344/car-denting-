export const STORAGE_KEYS = {
  bookings: 'apexcoat_bookings_v1',
  services: 'apexcoat_services_v1',
  gallery: 'apexcoat_gallery_v1',
  testimonials: 'apexcoat_testimonials_v1',
  inquiries: 'apexcoat_inquiries_v1',
  theme: 'apexcoat_theme_v1',
  adminAuth: 'apexcoat_admin_demo_auth_v1',
} as const;

export function readFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully ignore storage quota issues (e.g., large base64 images)
  }
}

export function generateBookingId(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `APX-${year}-${num}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatIndianMobile(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}
