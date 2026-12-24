import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/assets';
import { TEAM_MEMBERS } from '../data/testimonials';
import { SmartImage } from '../components/SmartImage';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageMeta } from '../components/PageMeta';

const EQUIPMENT_HIGHLIGHTS = [
  {
    title: 'Dual Heated Downdraft Booths',
    detail:
      'Pressurized air curtains, ceiling intake filters, and 60°C bake cycles prevent dust nibs and accelerate clear-coat hardness.',
  },
  {
    title: 'Digital Spectrophotometer Lab',
    detail:
      'Multi-angle optical color scanning paired with precision gram-scale mixing ensures accurate blending on aged metallic paint.',
  },
  {
    title: 'Dedicated Heavy Vehicle Bay',
    detail:
      'Full-clearance industrial bay built to strip, rust-treat, and polyurethane-coat commercial vans, sleeper trucks, and buses.',
  },
  {
    title: 'OEM Low-VOC Paint Systems',
    detail:
      'Sourced 2K primers, waterborne basecoats, and ceramic-infused UV clear coats formulated for harsh tropical heat and monsoons.',
  },
];

export function About() {
  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen">
      <PageMeta
        title="About Our Workshop & Team"
        description="Learn about ApexCoat AutoWorks — 14+ years of precision denting, heated downdraft booth painting, quality materials, and expert automotive technicians."
      />

      {/* Intro split */}
      <section className="py-12 lg:py-20 bg-white dark:bg-[#111317] border-b border-[#E5E7EB] dark:border-[#1E232C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-[#EA4314]">
                Established {BUSINESS_INFO.establishedYear} · {BUSINESS_INFO.city}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111317] dark:text-white">
                Built for Honest Bodywork &amp; Lasting Automotive Finishes
              </h1>
              <p className="text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                ApexCoat AutoWorks started with a single dent-pulling bench and a clear
                conviction: vehicle owners deserve showroom-accurate paintwork without
                dealership markups or guesswork shortcuts. Today, our multi-bay facility
                serves everything from daily scooters and luxury SUVs to intercity trucks
                and buses.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-5 border-t border-[#E5E7EB] dark:border-[#242933]">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold">
                    <AnimatedCounter target={14} suffix="+" />
                  </div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    Years operating
                  </p>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold">
                    <AnimatedCounter target={28} />
                  </div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    Trained specialists
                  </p>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold">
                    <AnimatedCounter target={3} />
                  </div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                    Dedicated paint bays
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 aspect-[16/9] rounded-xl overflow-hidden bg-[#181B21]">
                <SmartImage
                  src={IMAGES.heroBooth}
                  alt="ApexCoat heated downdraft automotive spray booth"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#181B21]">
                <SmartImage
                  src={IMAGES.ceramicPolish}
                  alt="Craftsman polishing luxury vehicle hood"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#181B21]">
                <SmartImage
                  src={IMAGES.motorcycleRepaint}
                  alt="Custom painted motorcycle fuel tank inside spray booth"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-8">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Our Mission</p>
            <h2 className="font-display text-2xl font-bold mb-3">
              Restore Structural Integrity &amp; Gloss Without Shortcuts
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
              Every job follows documented surface preparation, genuine rust neutralization,
              correct clear-coat film thickness, and transparent pricing—treating a
              commuter hatchback with the same discipline as a flagship sedan or fleet
              tractor.
            </p>
          </div>

          <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-8">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Our Vision</p>
            <h2 className="font-display text-2xl font-bold mb-3">
              Set the Benchmark for Independent Bodyshops in India
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
              Combine modern low-VOC paint chemistry, digital estimating, and skilled
              craftsmanship to build long-term trust with individual motorists and
              commercial fleet operators alike.
            </p>
          </div>
        </div>
      </section>

      {/* Equipment & Materials */}
      <section className="py-16 lg:py-20 bg-[#0E1014] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#F97352] mb-2">Facility &amp; Standards</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Modern Painting Equipment &amp; Materials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EQUIPMENT_HIGHLIGHTS.map((eq, idx) => (
              <div key={eq.title} className="pt-5 border-t border-white/15">
                <span className="font-mono text-xs text-[#EA4314] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-lg font-semibold mt-2 mb-2">
                  {eq.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{eq.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technicians Team */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#EA4314] mb-2">Workshop Leadership</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111317] dark:text-white">
              Meet the Specialists Behind the Finish
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-6 space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#111317] dark:bg-[#EA4314]/20 text-white dark:text-[#F97352] font-display font-bold text-sm flex items-center justify-center">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                  <p className="text-xs text-[#EA4314] font-medium mt-0.5">{member.role}</p>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                    {member.experience}
                  </p>
                </div>
                <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed pt-3 border-t border-[#E5E7EB] dark:border-[#242933]">
                  {member.specialty}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
            >
              Schedule a Workshop Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
