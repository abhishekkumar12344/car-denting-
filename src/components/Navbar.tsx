import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const PRIMARY_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Vehicles', to: '/vehicles' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Estimator', to: '/estimator' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useBooking();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHomeTop = location.pathname === '/' && !scrolled;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isHomeTop
          ? 'bg-[#0E1014]/90 backdrop-blur-md text-white border-b border-white/10'
          : 'bg-white/95 dark:bg-[#0E1014]/95 backdrop-blur-md text-[#111317] dark:text-[#F3F4F6] border-b border-[#E5E7EB] dark:border-[#232730]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Apex<span className="text-[#EA4314]">Coat</span>
        </Link>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#EA4314] text-[#EA4314]'
                    : isHomeTop
                    ? 'border-transparent text-white/80 hover:text-white'
                    : 'border-transparent text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111317] dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-current/20 hover:bg-current/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-[#111317] text-[#111317] dark:text-[#F3F4F6] border-t border-[#E5E7EB] dark:border-[#232730]">
          <nav
            aria-label="Mobile"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EA4314]/10 text-[#EA4314]'
                      : 'text-[#1F2937] dark:text-[#E5E7EB] hover:bg-[#F3F4F6] dark:hover:bg-[#1C2026]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-3 py-3 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EA4314]/10 text-[#EA4314]'
                    : 'text-[#1F2937] dark:text-[#E5E7EB] hover:bg-[#F3F4F6] dark:hover:bg-[#1C2026]'
                }`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `px-3 py-3 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EA4314]/10 text-[#EA4314]'
                    : 'text-[#1F2937] dark:text-[#E5E7EB] hover:bg-[#F3F4F6] dark:hover:bg-[#1C2026]'
                }`
              }
            >
              Admin Portal
            </NavLink>

            <div className="mt-3 pt-3 border-t border-[#E5E7EB] dark:border-[#232730] flex items-center gap-3">
              <Link
                to="/booking"
                className="flex-1 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors whitespace-nowrap"
              >
                Book Appointment
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#D1D5DB] dark:border-[#2D333E] text-sm font-medium hover:bg-[#F3F4F6] dark:hover:bg-[#1C2026] transition-colors whitespace-nowrap"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {isDark ? 'Light' : 'Dark'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
