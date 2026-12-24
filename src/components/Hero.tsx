import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/assets';
import { AnimatedCounter } from './AnimatedCounter';
import { SmartImage } from './SmartImage';

export function Hero() {
  return (
    <section className="relative bg-[#0E1014] text-white overflow-hidden">
      {/* Full-bleed booth photograph with measured scrim */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
        <SmartImage
          src={IMAGES.heroBooth}
          alt="Luxury dark charcoal sedan inside ApexCoat heated downdraft paint booth"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/95 via-[#0B0D10]/72 to-[#0B0D10]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E1014] via-transparent to-[#0E1014]/40"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs sm:text-sm font-medium text-[#D1D5DB] mb-4 tracking-wide">
              Whitefield, Bengaluru · Two-Wheelers, Cars, Commercial Fleets &amp; Heavy Vehicles
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-white mb-5">
              Restore Your Vehicle. Redefine Its Shine.
            </h1>

            <p className="text-base sm:text-lg text-[#D1D5DB] leading-relaxed mb-8 max-w-xl">
              Factory-grade dent removal, digital color-matched booth painting, accident
              restoration, and 9H ceramic protection under one roof—built for daily riders,
              luxury cars, and heavy commercial fleets.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
              >
                Book an Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/30 hover:border-white hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#9CA3AF]">
              <a
                href={`tel:${BUSINESS_INFO.phoneHref}`}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#F97352] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <span>Written warranty up to 5 years</span>
              <span aria-hidden="true">·</span>
              <span>Digital spectrophotometer match</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width 4-column animated statistics strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#12151B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-7 lg:pr-8">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={8450} suffix="+" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF]">
                Vehicles repaired &amp; painted
              </p>
            </div>
            <div className="py-7 pl-4 lg:px-8">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={6900} suffix="+" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF]">
                Happy vehicle owners &amp; fleets
              </p>
            </div>
            <div className="py-7 lg:px-8">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={14} suffix=" yrs" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF]">
                Workshop &amp; booth experience
              </p>
            </div>
            <div className="py-7 pl-4 lg:pl-8">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={98} suffix="%" />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF]">
                First-pass color match approval
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
