import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../types';
import { formatINR } from '../utils/storage';
import { SmartImage } from './SmartImage';

interface ServiceCardProps {
  service: ServiceItem;
  onViewDetails: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onViewDetails }: ServiceCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg overflow-hidden transition-colors hover:border-[#9CA3AF] dark:hover:border-[#3D4554]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181B21]">
        <SmartImage
          src={service.image}
          alt={service.title}
          fallbackTitle={service.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-2">
          <span>{service.category}</span>
          <span aria-hidden="true">·</span>
          <span>{service.duration}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-[#111317] dark:text-white leading-snug mb-2">
          {service.title}
        </h3>

        <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed mb-5 line-clamp-3 flex-1">
          {service.shortDescription}
        </p>

        <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#242933] flex items-end justify-between gap-3 mb-4">
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Starting from</p>
            <p className="font-mono text-base font-semibold text-[#111317] dark:text-white tabular-nums">
              {formatINR(service.startingPrice)}{' '}
              <span className="font-sans text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                / {service.priceUnit}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(service)}
            className="flex-1 inline-flex items-center justify-center px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#111317] dark:text-[#F3F4F6] border border-[#D1D5DB] dark:border-[#2E3440] rounded-md hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B] transition-colors whitespace-nowrap"
          >
            View Details
          </button>
          <Link
            to={`/booking?service=${encodeURIComponent(service.id)}`}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
          >
            Book Now
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
