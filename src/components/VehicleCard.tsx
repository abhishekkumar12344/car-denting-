import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { VehicleCategory } from '../types';
import { formatINR } from '../utils/storage';
import { SmartImage } from './SmartImage';

interface VehicleCardProps {
  category: VehicleCategory;
}

export function VehicleCard({ category }: VehicleCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181B21]">
        <SmartImage
          src={category.image}
          alt={`${category.name} denting and painting services`}
          fallbackTitle={category.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
          {category.subtitle}
        </p>
        <h3 className="font-display text-2xl font-bold text-[#111317] dark:text-white mb-2">
          {category.name}
        </h3>
        <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed mb-5">
          {category.description}
        </p>

        <div className="mb-5">
          <p className="text-xs font-medium text-[#111317] dark:text-[#E5E7EB] mb-2">
            Popular models serviced
          </p>
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
            {category.sampleModels.slice(0, 5).join(' · ')}
          </p>
        </div>

        <ul className="space-y-1.5 text-sm text-[#374151] dark:text-[#D1D5DB] mb-6 flex-1 border-t border-[#E5E7EB] dark:border-[#242933] pt-4">
          {category.services.map((svc) => (
            <li key={svc} className="flex items-center justify-between gap-2">
              <span>{svc}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E5E7EB] dark:border-[#242933]">
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              From · {category.turnaround}
            </p>
            <p className="font-mono text-base font-semibold text-[#111317] dark:text-white tabular-nums">
              {formatINR(category.startingPrice)}
            </p>
          </div>
          <Link
            to={`/booking?category=${encodeURIComponent(category.id)}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
          >
            Book Slot
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
