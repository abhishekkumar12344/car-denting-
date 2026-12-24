import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Minus, Plus } from 'lucide-react';
import { DamageLevel, PaintType, VehicleCategoryId } from '../types';
import { useBooking } from '../context/BookingContext';
import {
  calculateEstimate,
  MODELS_BY_CATEGORY,
  PAINT_TYPE_MULTIPLIERS,
} from '../utils/pricing';
import { formatINR } from '../utils/storage';

interface PriceCalculatorProps {
  initialServiceId?: string;
  initialCategory?: VehicleCategoryId;
}

const VEHICLE_OPTIONS: { id: VehicleCategoryId; label: string }[] = [
  { id: 'two-wheeler', label: 'Two-Wheeler' },
  { id: 'four-wheeler', label: 'Four-Wheeler' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'heavy', label: 'Heavy Vehicle' },
];

const DAMAGE_LEVELS: { id: DamageLevel; label: string; desc: string }[] = [
  { id: 'Minor', label: 'Minor', desc: 'Surface scuffs or light dings' },
  { id: 'Moderate', label: 'Moderate', desc: 'Visible creases or deep scrapes' },
  { id: 'Major', label: 'Major', desc: 'Heavy dents, rust, or collision' },
];

export function PriceCalculator({
  initialServiceId,
  initialCategory,
}: PriceCalculatorProps) {
  const { services } = useBooking();
  const [category, setCategory] = useState<VehicleCategoryId>(
    initialCategory || 'four-wheeler'
  );
  const [model, setModel] = useState<string>(
    MODELS_BY_CATEGORY[initialCategory || 'four-wheeler'][1]
  );

  const compatibleServices = useMemo(() => {
    const filtered = services.filter((s) => s.vehicleCategories.includes(category));
    return filtered.length ? filtered : services;
  }, [services, category]);

  const [serviceId, setServiceId] = useState<string>(() => {
    if (initialServiceId && services.some((s) => s.id === initialServiceId)) {
      return initialServiceId;
    }
    return services[0]?.id || 'vehicle-denting-repair';
  });

  const activeService = useMemo(() => {
    return (
      compatibleServices.find((s) => s.id === serviceId) ||
      compatibleServices[0] ||
      services[0]
    );
  }, [compatibleServices, serviceId, services]);

  const [damageLevel, setDamageLevel] = useState<DamageLevel>('Moderate');
  const [paintType, setPaintType] = useState<PaintType>('Metallic');
  const [panels, setPanels] = useState<number>(2);

  const handleCategoryChange = (next: VehicleCategoryId) => {
    setCategory(next);
    const models = MODELS_BY_CATEGORY[next];
    setModel(models[0]);
    const valid = services.filter((s) => s.vehicleCategories.includes(next));
    if (valid.length && !valid.some((s) => s.id === serviceId)) {
      setServiceId(valid[0].id);
    }
  };

  const estimate = useMemo(() => {
    return calculateEstimate({
      category,
      model,
      service: activeService,
      damageLevel,
      paintType,
      panels,
    });
  }, [category, model, activeService, damageLevel, paintType, panels]);

  const bookingQuery = new URLSearchParams({
    category,
    service: activeService.id,
    model,
    estimate: String(estimate.mid),
    note: `Estimated via calculator: ${damageLevel} damage, ${paintType} finish${
      activeService.perPanelEligible ? `, ${panels} panel(s)` : ''
    }.`,
  }).toString();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Inputs */}
      <div className="lg:col-span-7 bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 sm:p-8 space-y-6">
        {/* Category selector */}
        <div>
          <label className="block text-sm font-semibold text-[#111317] dark:text-white mb-2.5">
            1. Vehicle Category
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {VEHICLE_OPTIONS.map((opt) => {
              const active = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleCategoryChange(opt.id)}
                  className={`px-3 py-2.5 rounded-md text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#111317] dark:bg-[#EA4314] text-white border-[#111317] dark:border-[#EA4314]'
                      : 'bg-white dark:bg-[#181C23] text-[#374151] dark:text-[#D1D5DB] border-[#D1D5DB] dark:border-[#2C333F] hover:border-[#9CA3AF]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Model + Service */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="est-model"
              className="block text-sm font-semibold text-[#111317] dark:text-white mb-2"
            >
              2. Vehicle Model
            </label>
            <select
              id="est-model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm text-[#111317] dark:text-white"
            >
              {MODELS_BY_CATEGORY[category].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="est-service"
              className="block text-sm font-semibold text-[#111317] dark:text-white mb-2"
            >
              3. Required Service
            </label>
            <select
              id="est-service"
              value={activeService.id}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm text-[#111317] dark:text-white"
            >
              {compatibleServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Damage Level */}
        <div>
          <label className="block text-sm font-semibold text-[#111317] dark:text-white mb-2.5">
            4. Damage Level
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {DAMAGE_LEVELS.map((lvl) => {
              const active = damageLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setDamageLevel(lvl.id)}
                  className={`p-3.5 text-left rounded-md border transition-colors ${
                    active
                      ? 'border-[#EA4314] bg-[#EA4314]/8 dark:bg-[#EA4314]/15'
                      : 'border-[#E5E7EB] dark:border-[#2C333F] hover:border-[#9CA3AF]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#111317] dark:text-white">
                    {lvl.label}
                  </p>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    {lvl.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Paint Type */}
        <div>
          <label
            htmlFor="est-paint"
            className="block text-sm font-semibold text-[#111317] dark:text-white mb-2"
          >
            5. Painting Finish Type
          </label>
          <select
            id="est-paint"
            value={paintType}
            onChange={(e) => setPaintType(e.target.value as PaintType)}
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm text-[#111317] dark:text-white"
          >
            {(Object.keys(PAINT_TYPE_MULTIPLIERS) as PaintType[]).map((pt) => (
              <option key={pt} value={pt}>
                {pt} — {PAINT_TYPE_MULTIPLIERS[pt].note}
              </option>
            ))}
          </select>
        </div>

        {/* Panel count stepper */}
        <div className="pt-2 border-t border-[#E5E7EB] dark:border-[#242933]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#111317] dark:text-white">
                6. Number of Panels
              </p>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                {activeService.perPanelEligible
                  ? '15% multi-panel rate reduction automatically applied after 3 panels.'
                  : 'This service is priced as a complete vehicle or cabin package.'}
              </p>
            </div>

            {activeService.perPanelEligible ? (
              <div className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPanels((p) => Math.max(1, p - 1))}
                  aria-label="Decrease panel count"
                  className="w-10 h-10 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] flex items-center justify-center hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-mono text-lg font-semibold tabular-nums">
                  {panels}
                </span>
                <button
                  type="button"
                  onClick={() => setPanels((p) => Math.min(10, p + 1))}
                  aria-label="Increase panel count"
                  className="w-10 h-10 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] flex items-center justify-center hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <span className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                Full Package
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Live estimate summary card */}
      <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#111317] text-white rounded-xl p-6 sm:p-8 border border-[#242933] space-y-6">
        <div>
          <p className="text-xs text-[#9CA3AF] mb-1">Estimated Repair Range (INR)</p>
          <div className="font-mono text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
            {formatINR(estimate.low)}{' '}
            <span className="text-[#9CA3AF] font-normal text-xl">–</span>{' '}
            {formatINR(estimate.high)}
          </div>
          <p className="mt-2 text-xs text-[#9CA3AF]">
            Midpoint quote: <span className="font-mono text-white">{formatINR(estimate.mid)}</span>{' '}
            · Est. turnaround: <span className="text-white">{estimate.estimatedDays}</span>
          </p>
        </div>

        <dl className="space-y-3 pt-4 border-t border-white/10 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#9CA3AF]">Selected service</dt>
            <dd className="text-right font-medium">{activeService.title}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#9CA3AF]">Base labor &amp; materials</dt>
            <dd className="font-mono tabular-nums">{formatINR(estimate.baseCost)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#9CA3AF]">Damage complexity ({damageLevel})</dt>
            <dd className="font-mono tabular-nums">
              {estimate.damageAdjustment > 0 ? `+ ${formatINR(estimate.damageAdjustment)}` : 'Included'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#9CA3AF]">Finish grade ({paintType})</dt>
            <dd className="font-mono tabular-nums">
              {estimate.paintAdjustment > 0 ? `+ ${formatINR(estimate.paintAdjustment)}` : 'Included'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/10">
            <dt className="text-[#9CA3AF]">Approx. GST (18%)</dt>
            <dd className="font-mono tabular-nums text-[#D1D5DB]">
              {formatINR(estimate.gstEstimate)}
            </dd>
          </div>
        </dl>

        <Link
          to={`/booking?${bookingQuery}`}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
        >
          Book With This Estimate
          <ArrowRight className="w-4 h-4" />
        </Link>

        <div className="flex items-start gap-2.5 text-xs text-[#9CA3AF] leading-relaxed">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#EA4314]" />
          <p>
            Prices shown are realistic demo estimates excluding GST. Final cost depends on
            physical workshop inspection, hidden panel damage, or replacement parts.
          </p>
        </div>
      </aside>
    </div>
  );
}
