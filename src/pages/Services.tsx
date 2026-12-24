import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { SERVICE_CATEGORIES } from '../data/services';
import { ServiceItem } from '../types';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceModal } from '../components/ServiceModal';
import { PageMeta } from '../components/PageMeta';

export function Services() {
  const { services } = useBooking();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(
    SERVICE_CATEGORIES.includes(initialCategory as (typeof SERVICE_CATEGORIES)[number])
      ? initialCategory
      : 'All'
  );
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(timer);
  }, []);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((svc) => {
      const catMatch = activeCategory === 'All' || svc.category === activeCategory;
      const searchMatch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [services, activeCategory, query]);

  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen py-12 lg:py-16">
      <PageMeta
        title="All Vehicle Denting & Painting Services"
        description="Explore all 14 professional services including dent repair, full body painting, bike painting, ceramic coating, PPF, rust removal, and truck & bus painting."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#EA4314] mb-2">
            Service Directory · {services.length} Capabilities
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111317] dark:text-white">
            Denting, Painting &amp; Restoration Services
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
            Browse transparent starting INR rates across two-wheelers, passenger cars,
            commercial vans, and heavy vehicles.
          </p>
        </div>

        {/* Search + category filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB] dark:border-[#242933]">
          <div className="relative w-full lg:max-w-sm">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services (e.g., ceramic, bumper, truck)..."
              aria-label="Search services"
              className="w-full h-11 pl-10 pr-10 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#14171C] text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111317] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Service category filters"
            className="flex flex-wrap items-center gap-2"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#111317] dark:bg-[#EA4314] text-white'
                      : 'bg-white dark:bg-[#14171C] text-[#4B5563] dark:text-[#D1D5DB] border border-[#E5E7EB] dark:border-[#242933] hover:border-[#9CA3AF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading skeleton or results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#E5E7EB] dark:bg-[#232730]" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-28 bg-[#E5E7EB] dark:bg-[#232730] rounded" />
                  <div className="h-5 w-3/4 bg-[#E5E7EB] dark:bg-[#232730] rounded" />
                  <div className="h-12 w-full bg-[#E5E7EB] dark:bg-[#232730] rounded" />
                  <div className="h-10 w-full bg-[#E5E7EB] dark:bg-[#232730] rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl">
            <h2 className="font-display text-xl font-semibold">No matching services</h2>
            <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] mt-1">
              Try clearing your search term or switching to another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('All');
              }}
              className="mt-4 px-5 py-2.5 text-sm font-semibold text-white bg-[#EA4314] rounded-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((svc) => (
              <ServiceCard
                key={svc.id}
                service={svc}
                onViewDetails={setSelectedService}
              />
            ))}
          </div>
        )}
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
