import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../data/vehicles';
import { VehicleCard } from '../components/VehicleCard';
import { PageMeta } from '../components/PageMeta';

export function VehicleCategories() {
  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen py-12 lg:py-16">
      <PageMeta
        title="Vehicle Categories — Bikes, Cars, Vans & Trucks"
        description="Dedicated workshop bays for two-wheelers, four-wheelers, commercial vehicles, and heavy trucks or buses."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#EA4314] mb-2">Specialized Workshop Bays</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111317] dark:text-white">
            Services Tailored to Every Vehicle Class
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
            From custom motorcycle fuel tanks to 40-foot commercial truck cabins and luxury
            SUVs, each vehicle enters a properly sized bay with matching paint chemistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VEHICLE_CATEGORIES.map((category) => (
            <VehicleCard key={category.id} category={category} />
          ))}
        </div>

        <div className="bg-[#111317] text-white rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[#242933]">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Operating a Commercial or Heavy Fleet?
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">
              Ask about staggered weekend scheduling, standardized fleet color codes, and
              volume billing for delivery vans, pickups, taxis, trucks, and tourist buses.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/estimator"
              className="px-5 py-3 text-sm font-medium border border-white/25 hover:border-white rounded-md transition-colors whitespace-nowrap"
            >
              Calculate Fleet Cost
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
            >
              Contact Fleet Desk
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
