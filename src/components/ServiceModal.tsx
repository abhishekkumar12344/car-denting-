import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Check, ShieldCheck, X } from 'lucide-react';
import { ServiceItem } from '../types';
import { formatINR } from '../utils/storage';
import { SmartImage } from './SmartImage';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  'two-wheeler': 'Two-Wheelers',
  'four-wheeler': 'Four-Wheelers',
  commercial: 'Commercial Vehicles',
  heavy: 'Heavy Vehicles',
};

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#14171C] text-[#111317] dark:text-[#F3F4F6] border border-[#E5E7EB] dark:border-[#242933] rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[#181B21]">
          <SmartImage
            src={service.image}
            alt={service.title}
            fallbackTitle={service.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
              {service.category} · {service.duration}
            </p>
            <h2
              id="service-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#111317] dark:text-white"
            >
              {service.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563] dark:text-[#D1D5DB] leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E5E7EB] dark:border-[#242933]">
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Starting estimate</p>
              <p className="font-mono text-xl font-semibold tabular-nums mt-0.5">
                {formatINR(service.startingPrice)}{' '}
                <span className="font-sans text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                  {service.priceUnit}
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Coverage</p>
              <p className="inline-flex items-center gap-1.5 text-sm font-medium mt-1">
                <ShieldCheck className="w-4 h-4 text-[#EA4314]" />
                {service.warranty}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">What is included</h3>
            <ul className="space-y-2.5">
              {service.includedSteps.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-sm text-[#374151] dark:text-[#D1D5DB]"
                >
                  <Check className="w-4 h-4 text-[#EA4314] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              Available for:{' '}
              <span className="text-[#111317] dark:text-white font-medium">
                {service.vehicleCategories.map((c) => CATEGORY_LABELS[c]).join(' · ')}
              </span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to={`/booking?service=${encodeURIComponent(service.id)}`}
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
            >
              Book This Service
            </Link>
            <Link
              to={`/estimator?service=${encodeURIComponent(service.id)}`}
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#111317] dark:text-white border border-[#D1D5DB] dark:border-[#2E3440] rounded-md hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B] transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" />
              Calculate Price
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
