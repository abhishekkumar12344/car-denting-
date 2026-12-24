import { useBooking } from '../context/BookingContext';
import { IMAGES } from '../data/assets';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Gallery } from '../components/Gallery';
import { PageMeta } from '../components/PageMeta';

export function GalleryPage() {
  const { gallery } = useBooking();

  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen py-12 lg:py-16">
      <PageMeta
        title="Before & After Workshop Gallery"
        description="Inspect completed denting, painting, motorcycle refinishing, ceramic coating, and heavy truck restoration projects at ApexCoat AutoWorks."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#EA4314] mb-2">Workshop Portfolio</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111317] dark:text-white">
            Completed Repairs &amp; Restorations
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
            Drag the comparison slider below or filter by vehicle class to inspect booth
            finishes, panel blends, and heavy vehicle paintwork.
          </p>
        </div>

        {/* Featured before & after slider */}
        <section className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                Featured Comparison · Side-Impact Panel Straightening
              </p>
              <h2 className="font-display text-2xl font-bold text-[#111317] dark:text-white mt-0.5">
                Blade Silver Sedan Door &amp; Fender Restoration
              </h2>
            </div>
            <span className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
              Completed in 3 working days
            </span>
          </div>

          <BeforeAfterSlider
            beforeImage={IMAGES.dentBefore}
            afterImage={IMAGES.dentAfter}
            alt="Blade silver sedan side panel restoration"
          />
        </section>

        {/* Full filterable gallery grid + lightbox */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#111317] dark:text-white">
            Browse by Category
          </h2>
          <Gallery items={gallery} showFilters />
        </section>
      </div>
    </div>
  );
}
