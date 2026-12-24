import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { IMAGES } from '../data/assets';
import { COMPARISON_ROWS, SERVICE_PACKAGES } from '../data/vehicles';
import { FAQ_ITEMS, PROCESS_STEPS } from '../data/testimonials';
import { ServiceItem } from '../types';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceModal } from '../components/ServiceModal';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PaintColorStudio } from '../components/PaintColorStudio';
import { Testimonials } from '../components/Testimonials';
import { PageMeta } from '../components/PageMeta';

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Heated Downdraft Paint Booths',
    description:
      'Dual-filtered positive-pressure bays eliminate airborne dust and bake clear coat evenly at 60°C for crisp factory texture.',
  },
  {
    index: '02',
    title: 'Spectrophotometer Color Accuracy',
    description:
      'We scan existing factory paint under multi-angle optics to account for sun exposure and metallic flake orientation before mixing.',
  },
  {
    index: '03',
    title: 'Every Vehicle Class Under One Roof',
    description:
      'Dedicated studio lines for motorcycles, passenger cars, luxury SUVs, commercial delivery vans, and full-height trucks or buses.',
  },
  {
    index: '04',
    title: 'Written Itemized Quotes & Warranty',
    description:
      'Transparent panel-level pricing before work starts, WhatsApp stage photo updates, and up to 5 years written warranty coverage.',
  },
];

export function Home() {
  const { services } = useBooking();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredServices = services.filter((s) => s.featured).slice(0, 6);

  return (
    <div>
      <PageMeta
        title="Vehicle Denting, Painting & Restoration"
        description="Restore your vehicle with heated downdraft booth painting, dent removal, ceramic coating, and heavy fleet restoration at ApexCoat AutoWorks."
      />

      <Hero />

      {/* Seasonal discount offer banner */}
      <section className="bg-[#EA4314] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="font-medium text-center sm:text-left">
            Seasonal Workshop Offer: Save 15% on 4+ panel denting &amp; paint jobs or pair
            Full Body Painting with 9H Ceramic Coating.
          </p>
          <Link
            to="/booking?note=Seasonal+15%25+multi-panel+or+ceramic+combo+offer"
            className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:opacity-85 whitespace-nowrap shrink-0"
          >
            Claim Offer
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 lg:py-24 bg-[#F6F7F9] dark:bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#EA4314] mb-2">Workshop Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
                Featured Denting, Painting &amp; Protection Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111317] dark:text-white hover:text-[#EA4314] transition-colors whitespace-nowrap"
            >
              View all {services.length} services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onViewDetails={setSelectedService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Comparison */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#111317] border-y border-[#E5E7EB] dark:border-[#1E232C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-[#EA4314]">Proof of Craftsmanship</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
                From Side-Impact Crease to Mirror-Straight Reflection
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                Slide across the frame to compare a dented metallic silver front door and
                fender against the finished booth restoration. No heavy putty waves, crisp
                panel gaps, and invisible clear-coat blending.
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB] dark:border-[#242933] text-sm">
                <div>
                  <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Turnaround</dt>
                  <dd className="font-semibold mt-0.5">3 working days</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Paint System</dt>
                  <dd className="font-semibold mt-0.5">2K Metallic + UV Clear</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#111317] dark:bg-[#EA4314] hover:bg-[#232730] dark:hover:bg-[#D0390E] rounded-md transition-colors"
                >
                  Open Full Gallery
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/estimator"
                  className="inline-flex items-center px-5 py-3 text-sm font-medium border border-[#D1D5DB] dark:border-[#2C333F] rounded-md hover:border-[#EA4314] transition-colors"
                >
                  Estimate Your Repair
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage={IMAGES.dentBefore}
                afterImage={IMAGES.dentAfter}
                alt="Metallic silver sedan door and fender dent restoration"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Paint Color Showcase */}
      <section className="py-16 lg:py-24 bg-[#F6F7F9] dark:bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Color Selection</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
              Preview Popular Booth Finishes
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
              Test solid, metallic, pearl tri-coat, and satin matte shades before your color
              consultation at the workshop.
            </p>
          </div>
          <PaintColorStudio />
        </div>
      </section>

      {/* Service Packages & Comparison Matrix */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#111317] border-y border-[#E5E7EB] dark:border-[#1E232C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Full-Body Repaint Packages</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
              Choose the Finish Level That Fits Your Vehicle
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-xl p-6 sm:p-8 border ${
                  pkg.recommended
                    ? 'bg-[#111317] text-white border-[#EA4314]'
                    : 'bg-[#F9FAFB] dark:bg-[#14171C] text-[#111317] dark:text-white border-[#E5E7EB] dark:border-[#242933]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-medium mb-1 ${
                      pkg.recommended ? 'text-[#F97352]' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {pkg.tier}
                    {pkg.recommended ? ' · Most Chosen' : ''}
                  </p>
                  <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
                  <p
                    className={`text-sm mt-1 ${
                      pkg.recommended ? 'text-[#9CA3AF]' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {pkg.audience}
                  </p>

                  <div className="mt-5 pb-5 border-b border-current/10">
                    <p className="font-mono text-2xl font-bold tabular-nums">{pkg.priceRange}</p>
                    <p
                      className={`text-xs mt-1 ${
                        pkg.recommended ? 'text-[#9CA3AF]' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {pkg.paintSystem} · {pkg.warranty}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#EA4314] shrink-0 mt-0.5" />
                        <span className={pkg.recommended ? 'text-[#E5E7EB]' : 'text-[#374151] dark:text-[#D1D5DB]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/booking?service=full-body-painting&note=${encodeURIComponent(
                    `Interested in ${pkg.tier} package (${pkg.name})`
                  )}`}
                  className={`mt-8 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-md transition-colors ${
                    pkg.recommended
                      ? 'bg-[#EA4314] hover:bg-[#D0390E] text-white'
                      : 'bg-[#111317] dark:bg-white/10 hover:bg-[#232730] dark:hover:bg-white/15 text-white'
                  }`}
                >
                  Select {pkg.tier} Package
                </Link>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="overflow-x-auto border border-[#E5E7EB] dark:border-[#242933] rounded-lg">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead className="bg-[#F3F4F6] dark:bg-[#181C23] border-b border-[#E5E7EB] dark:border-[#242933]">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Specification</th>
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
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 lg:py-24 bg-[#0E1014] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#F97352] mb-2">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Five-Stage Workshop Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="pt-5 border-t border-white/15"
              >
                <span className="font-mono text-sm font-semibold text-[#EA4314] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="font-display text-lg font-semibold mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-[#F6F7F9] dark:bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-medium text-[#EA4314]">Why Choose ApexCoat</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
                Built Like an OEM Paint Line, Priced for Local Owners
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                Every vehicle receives consistent prep discipline—whether a daily commuter
                scooter, a German sedan, or a highway freight cabin.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#EA4314] hover:underline pt-1"
              >
                Read about our facility &amp; team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="pt-5 border-t border-[#D1D5DB] dark:border-[#242933]"
                >
                  <span className="font-mono text-xs text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#111317] dark:text-white mt-1.5 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#111317] border-y border-[#E5E7EB] dark:border-[#1E232C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Customer Reviews</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
              Trusted by Car Owners, Riders &amp; Fleet Managers
            </h2>
          </div>
          <Testimonials limit={3} showForm />
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 lg:py-24 bg-[#F6F7F9] dark:bg-[#0B0D10]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Common Questions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111317] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#D1D5DB] dark:divide-[#242933] border-y border-[#D1D5DB] dark:border-[#242933]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#111317] dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#EA4314]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="py-16 bg-[#14171C] text-white border-t border-[#242933]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Ready for a Factory-Fresh Finish?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#9CA3AF]">
              Calculate an instant INR estimate or schedule a free physical panel inspection
              at our Bengaluru facility.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/booking"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
            >
              Book an Appointment
            </Link>
            <Link
              to="/estimator"
              className="px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-white rounded-md transition-colors whitespace-nowrap"
            >
              Open Price Estimator
            </Link>
          </div>
        </div>
      </section>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
