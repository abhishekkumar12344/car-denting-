import { useSearchParams } from 'react-router-dom';
import { Clock, Phone, ShieldCheck } from 'lucide-react';
import { VehicleCategoryId } from '../types';
import { BUSINESS_INFO } from '../data/assets';
import { BookingForm } from '../components/BookingForm';
import { PageMeta } from '../components/PageMeta';

const VALID_CATEGORIES: VehicleCategoryId[] = [
  'two-wheeler',
  'four-wheeler',
  'commercial',
  'heavy',
];

export function Booking() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || undefined;
  const categoryParam = searchParams.get('category') as VehicleCategoryId | null;
  const defaultCategory =
    categoryParam && VALID_CATEGORIES.includes(categoryParam)
      ? categoryParam
      : undefined;
  const defaultModel = searchParams.get('model') || undefined;
  const estimateRaw = searchParams.get('estimate');
  const defaultEstimate =
    estimateRaw && !Number.isNaN(Number(estimateRaw)) ? Number(estimateRaw) : undefined;
  const defaultNote = searchParams.get('note') || undefined;

  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen py-12 lg:py-16">
      <PageMeta
        title="Book Workshop Appointment"
        description="Reserve a vehicle inspection and denting or painting slot at ApexCoat AutoWorks. Receive an instant demo booking ID."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div>
              <p className="text-xs font-medium text-[#EA4314] mb-2">Online Scheduling</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
                Book an Appointment
              </h1>
              <p className="mt-3 text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                Reserve a convenient bay inspection slot for your bike, car, van, truck, or
                bus. Upload a quick damage photo if you would like our advisor prepared.
              </p>
            </div>

            <div className="space-y-4 pt-5 border-t border-[#E5E7EB] dark:border-[#242933] text-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Workshop Hours</p>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    {BUSINESS_INFO.hoursWeekday}
                    <br />
                    {BUSINESS_INFO.hoursSunday}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Transparent Inspection First</p>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    No deposit needed online. Work starts only after you approve the written
                    itemized estimate.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Urgent Collision Support</p>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneHref}`}
                    className="text-xs font-mono text-[#EA4314] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BookingForm
              defaultServiceId={serviceParam}
              defaultCategory={defaultCategory}
              defaultModel={defaultModel}
              defaultEstimate={defaultEstimate}
              defaultNote={defaultNote}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
