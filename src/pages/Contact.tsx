import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/assets';
import { useBooking } from '../context/BookingContext';
import { PageMeta } from '../components/PageMeta';

export function Contact() {
  const { addInquiry } = useBooking();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''))) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error('Please fix the highlighted contact fields.');
      return;
    }

    addInquiry({
      id: `INQ-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      phone: phone.replace(/\D/g, ''),
      email: email.trim(),
      subject: subject.trim() || 'General Workshop Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
    toast.success('Message sent! Our service desk will reach out shortly.');
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello ApexCoat AutoWorks, I have a question about denting and painting services.'
  )}`;

  return (
    <div className="bg-[#F6F7F9] dark:bg-[#0B0D10] min-h-screen py-12 lg:py-16">
      <PageMeta
        title="Contact Workshop & Directions"
        description="Get in touch with ApexCoat AutoWorks in Bengaluru via phone, WhatsApp, email, or visit our workshop during business hours."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#EA4314] mb-2">Workshop Desk</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111317] dark:text-white">
            Contact &amp; Directions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] dark:text-[#9CA3AF]">
            Call, message on WhatsApp, or send your vehicle details below for a callback
            from our service advisor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact info & map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#111317] dark:text-white">Address</p>
                  <p className="text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold text-[#EA4314] hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#E5E7EB] dark:border-[#242933]">
                <Phone className="w-5 h-5 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#111317] dark:text-white">
                    Phone &amp; Click-to-Call
                  </p>
                  <div className="mt-1 flex flex-col gap-0.5 font-mono tabular-nums">
                    <a
                      href={`tel:${BUSINESS_INFO.phoneHref}`}
                      className="text-[#111317] dark:text-[#F3F4F6] hover:text-[#EA4314]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <a
                      href={`tel:+${BUSINESS_INFO.whatsappNumber}`}
                      className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#EA4314]"
                    >
                      {BUSINESS_INFO.mobileDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#E5E7EB] dark:border-[#242933]">
                <Mail className="w-5 h-5 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#111317] dark:text-white">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#EA4314]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#E5E7EB] dark:border-[#242933]">
                <Clock className="w-5 h-5 text-[#EA4314] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#111317] dark:text-white">
                    Opening Hours
                  </p>
                  <p className="text-[#4B5563] dark:text-[#9CA3AF] mt-0.5">
                    {BUSINESS_INFO.hoursWeekday}
                    <br />
                    {BUSINESS_INFO.hoursSunday}
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Message Us on WhatsApp
              </a>
            </div>

            {/* Demo location map embed */}
            <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl overflow-hidden">
              <iframe
                title="ApexCoat AutoWorks workshop demo location map"
                src={BUSINESS_INFO.mapEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p className="px-4 py-2.5 text-xs text-[#6B7280] dark:text-[#9CA3AF] border-t border-[#E5E7EB] dark:border-[#242933]">
                Demo location: Whitefield Cross, Bengaluru · {BUSINESS_INFO.gstNote}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-[#111317] dark:text-white">
                Send an Inquiry
              </h2>
              <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                Inquiries are also visible inside the Admin Demo inbox.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="ct-name" className="block text-sm font-medium mb-1.5">
                  Full Name *
                </label>
                <input
                  id="ct-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                />
                {errors.name && <p className="mt-1 text-xs text-[#DC2626]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="ct-phone" className="block text-sm font-medium mb-1.5">
                  Mobile Number (+91) *
                </label>
                <input
                  id="ct-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9845012345"
                  className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm font-mono tabular-nums"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#DC2626]">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="ct-email" className="block text-sm font-medium mb-1.5">
                  Email Address *
                </label>
                <input
                  id="ct-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.in"
                  className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                />
                {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="ct-subject" className="block text-sm font-medium mb-1.5">
                  Subject
                </label>
                <input
                  id="ct-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Fleet quote or PPF inquiry"
                  className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ct-message" className="block text-sm font-medium mb-1.5">
                Message *
              </label>
              <textarea
                id="ct-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share vehicle details, required paintwork, or questions..."
                className="w-full p-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm resize-y"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
