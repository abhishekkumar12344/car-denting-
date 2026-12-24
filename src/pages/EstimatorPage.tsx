import { useSearchParams } from 'react-router-dom';
import { COMPARISON_ROWS } from '../data/vehicles';
import { PriceCalculator } from '../components/PriceCalculator';
import { PageMeta } from '../components/PageMeta';

export function EstimatorPage() {
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get('service') || undefined;

  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen py-12 lg:py-16">
      <PageMeta
        title="Price Estimator — Calculate Denting & Painting Cost"
        description="Get an instant demo INR cost estimate for bike, car, commercial van, or truck denting and painting based on panel count, damage level, and paint finish."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#EA4314] mb-2">Interactive INR Calculator</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111317] dark:text-white">
            Vehicle Denting &amp; Painting Price Estimator
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
            Select your vehicle class, model, service, damage depth, and finish type for a
            transparent ballpark range. Final pricing is confirmed after physical inspection.
          </p>
        </div>

        <PriceCalculator initialServiceId={initialServiceId} />

        {/* Package comparison reference */}
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111317] dark:text-white">
              Finish Tier Comparison
            </h2>
            <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] mt-1">
              Understand what separates Economy, Standard, and Premium booth work.
            </p>
          </div>
          <div className="overflow-x-auto bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead className="bg-[#F3F4F6] dark:bg-[#181C23] border-b border-[#E5E7EB] dark:border-[#242933]">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Feature</th>
                  <th className="py-3.5 px-5 font-semibold">Economy</th>
                  <th className="py-3.5 px-5 font-semibold text-[#EA4314]">Standard</th>
                  <th className="py-3.5 px-5 font-semibold">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 px-5 font-medium">{row.feature}</td>
                    <td className="py-3.5 px-5 text-[#4B5563] dark:text-[#9CA3AF]">
                      {row.economy}
                    </td>
                    <td className="py-3.5 px-5 font-medium">{row.standard}</td>
                    <td className="py-3.5 px-5 text-[#4B5563] dark:text-[#9CA3AF]">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
