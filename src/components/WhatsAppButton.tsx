import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Moon, Sun } from 'lucide-react';
import { BUSINESS_INFO } from '../data/assets';
import { useBooking } from '../context/BookingContext';

export function WhatsAppButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { isDark, toggleTheme } = useBooking();

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello ApexCoat AutoWorks, I need a quote for denting and painting my vehicle.'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="w-10 h-10 rounded-full bg-white dark:bg-[#181B21] text-[#111317] dark:text-white border border-[#D1D5DB] dark:border-[#2B313B] shadow-md flex items-center justify-center hover:border-[#EA4314] hover:text-[#EA4314] transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="hidden sm:flex w-10 h-10 rounded-full bg-white dark:bg-[#181B21] text-[#111317] dark:text-white border border-[#D1D5DB] dark:border-[#2B313B] shadow-md items-center justify-center hover:border-[#EA4314] hover:text-[#EA4314] transition-colors"
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex items-center gap-2 px-4 h-11 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold shadow-lg transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
