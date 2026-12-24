import { Link } from 'react-router-dom';
import { Mail, MapPin, Moon, Phone, Sun } from 'lucide-react';
import { BUSINESS_INFO } from '../data/assets';
import { useBooking } from '../context/BookingContext';

export function Footer() {
  const { isDark, toggleTheme } = useBooking();

  return (
    <footer className="bg-[#0E1014] text-[#D1D5DB] border-t border-[#232730]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-2xl font-bold tracking-tight text-white"
            >
              Apex<span className="text-[#EA4314]">Coat</span>
            </Link>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-xs">
              Factory-grade downdraft booth painting, precision denting, and protective
              coatings for two-wheelers, cars, commercial fleets, and heavy vehicles in{' '}
              {BUSINESS_INFO.city}.
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white border border-white/15 rounded-md hover:border-white/35 transition-colors"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  All 14 Services
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-white transition-colors">
                  Vehicle Categories
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Before &amp; After Gallery
                </Link>
              </li>
              <li>
                <Link to="/estimator" className="hover:text-white transition-colors">
                  Price Estimator
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Workshop
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Demo Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Services highlights */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Core Capabilities</h3>
            <ul className="space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <Link
                  to="/services?category=Denting"
                  className="hover:text-white transition-colors"
                >
                  Denting &amp; Bumper Repair
                </Link>
              </li>
              <li>
                <Link
                  to="/services?category=Painting"
                  className="hover:text-white transition-colors"
                >
                  Full Body &amp; Bike Painting
                </Link>
              </li>
              <li>
                <Link
                  to="/services?category=Protection"
                  className="hover:text-white transition-colors"
                >
                  9H Ceramic Coating &amp; PPF
                </Link>
              </li>
              <li>
                <Link
                  to="/services?category=Restoration"
                  className="hover:text-white transition-colors"
                >
                  Accident &amp; Rust Restoration
                </Link>
              </li>
              <li>
                <Link
                  to="/services?category=Heavy+%26+Fleet"
                  className="hover:text-white transition-colors"
                >
                  Truck, Bus &amp; Fleet Painting
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-3 text-sm text-[#9CA3AF]">
            <h3 className="text-sm font-semibold text-white mb-4">Visit Workshop</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#EA4314]" />
              <span>
                {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0 text-[#EA4314]" />
              <a
                href={`tel:${BUSINESS_INFO.phoneHref}`}
                className="tabular-nums hover:text-white transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-[#EA4314]" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <p className="pt-2 text-xs text-[#6B7280] leading-relaxed">
              {BUSINESS_INFO.hoursWeekday}
              <br />
              {BUSINESS_INFO.hoursSunday}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello ApexCoat AutoWorks, I would like an estimate for vehicle denting and painting.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9CA3AF] hover:text-white transition-colors"
            >
              WhatsApp Desk
            </a>
            <span aria-hidden="true">·</span>
            <Link to="/booking" className="text-[#9CA3AF] hover:text-white transition-colors">
              Book Inspection
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="text-[#9CA3AF] hover:text-white transition-colors">
              Directions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
