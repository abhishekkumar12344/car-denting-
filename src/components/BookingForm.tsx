import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CalendarCheck, CheckCircle2, ImagePlus, Trash2 } from 'lucide-react';
import { Booking, VehicleCategoryId } from '../types';
import { useBooking } from '../context/BookingContext';
import { formatINR, generateBookingId } from '../utils/storage';

interface BookingFormProps {
  defaultServiceId?: string;
  defaultCategory?: VehicleCategoryId;
  defaultModel?: string;
  defaultEstimate?: number;
  defaultNote?: string;
}

const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

const VEHICLE_CATEGORIES: { id: VehicleCategoryId; label: string }[] = [
  { id: 'two-wheeler', label: 'Two-Wheeler (Bike / Scooter)' },
  { id: 'four-wheeler', label: 'Four-Wheeler (Car / SUV / Luxury)' },
  { id: 'commercial', label: 'Commercial (Van / Pickup / Taxi)' },
  { id: 'heavy', label: 'Heavy Vehicle (Truck / Bus / Trailer)' },
];

export function BookingForm({
  defaultServiceId,
  defaultCategory,
  defaultModel,
  defaultEstimate,
  defaultNote,
}: BookingFormProps) {
  const { services, addBooking } = useBooking();

  const tomorrowIso = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategoryId>(
    defaultCategory || 'four-wheeler'
  );
  const [vehicleModel, setVehicleModel] = useState(defaultModel || '');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [serviceId, setServiceId] = useState(
    defaultServiceId && services.some((s) => s.id === defaultServiceId)
      ? defaultServiceId
      : services[0]?.id || 'vehicle-denting-repair'
  );
  const [preferredDate, setPreferredDate] = useState(tomorrowIso);
  const [preferredTime, setPreferredTime] = useState('10:00 AM');
  const [description, setDescription] = useState(defaultNote || '');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>();
  const [photoName, setPhotoName] = useState<string | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select a JPG, PNG, or WebP image file.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      toast.error('Image must be under 3 MB for demo browser storage.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
        setPhotoName(file.name);
        toast.success('Damage photo attached');
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    const digits = mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (vehicleModel.trim().length < 2) {
      next.vehicleModel = 'Enter vehicle brand and model (e.g., Hyundai Creta).';
    }
    if (registrationNumber.trim().length < 4) {
      next.registrationNumber = 'Enter registration number (e.g., KA 03 MQ 7421).';
    }
    if (!preferredDate) {
      next.preferredDate = 'Select a preferred appointment date.';
    }
    if (description.trim().length < 8) {
      next.description = 'Briefly describe the dent, scratch, or paint work needed.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please review the highlighted booking fields.');
      return;
    }

    setSubmitting(true);
    const chosenService = services.find((s) => s.id === serviceId);
    const newBooking: Booking = {
      id: generateBookingId(),
      customerName: customerName.trim(),
      mobile: mobile.replace(/\D/g, ''),
      email: email.trim(),
      vehicleCategory,
      vehicleModel: vehicleModel.trim(),
      registrationNumber: registrationNumber.trim().toUpperCase(),
      serviceId,
      serviceName: chosenService?.title || 'Vehicle Denting & Repair',
      preferredDate,
      preferredTime,
      description: description.trim(),
      estimatedPrice: defaultEstimate || chosenService?.startingPrice,
      photoDataUrl,
      photoName,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      addBooking(newBooking);
      setConfirmed(newBooking);
      setSubmitting(false);
      toast.success(`Appointment confirmed · ${newBooking.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 350);
  };

  if (confirmed) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 sm:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#16A34A]">Appointment Saved</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111317] dark:text-white mt-0.5">
              Booking Confirmed
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
              Your inspection request has been stored locally for this demo and is immediately
              visible inside the Admin Portal.
            </p>
          </div>
        </div>

        <div className="bg-[#F6F7F9] dark:bg-[#0E1014] rounded-lg p-5 flex flex-wrap items-center justify-between gap-4 border border-[#E5E7EB] dark:border-[#242933]">
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Demo Booking ID</p>
            <p className="font-mono text-2xl font-bold text-[#111317] dark:text-white tabular-nums mt-0.5">
              {confirmed.id}
            </p>
          </div>
          <span className="text-sm font-medium text-[#D97706]">Status: {confirmed.status}</span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-[#E5E7EB] dark:border-[#242933] py-5">
          <div>
            <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Customer</dt>
            <dd className="font-medium mt-0.5">{confirmed.customerName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Mobile</dt>
            <dd className="font-mono tabular-nums mt-0.5">+91 {confirmed.mobile}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Vehicle</dt>
            <dd className="font-medium mt-0.5">
              {confirmed.vehicleModel} ({confirmed.registrationNumber})
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Service</dt>
            <dd className="font-medium mt-0.5">{confirmed.serviceName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Preferred Slot</dt>
            <dd className="font-medium mt-0.5">
              {confirmed.preferredDate} · {confirmed.preferredTime}
            </dd>
          </div>
          {confirmed.estimatedPrice && (
            <div>
              <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Reference Estimate</dt>
              <dd className="font-mono font-semibold tabular-nums mt-0.5">
                {formatINR(confirmed.estimatedPrice)}
              </dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setDescription('');
              setPhotoDataUrl(undefined);
              setPhotoName(undefined);
            }}
            className="px-5 py-3 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
          >
            Book Another Vehicle
          </button>
          <Link
            to="/admin"
            className="px-5 py-3 text-sm font-medium border border-[#D1D5DB] dark:border-[#2C333F] rounded-md hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B] transition-colors"
          >
            View in Admin Demo
          </Link>
          <Link
            to="/"
            className="px-5 py-3 text-sm font-medium text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111317] dark:hover:text-white transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 sm:p-8 space-y-6"
    >
      {defaultEstimate && (
        <div className="p-4 rounded-lg bg-[#F6F7F9] dark:bg-[#0E1014] border border-[#E5E7EB] dark:border-[#242933] flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-[#4B5563] dark:text-[#D1D5DB]">
            Attached calculator reference estimate
          </span>
          <span className="font-mono text-base font-bold text-[#EA4314] tabular-nums">
            {formatINR(defaultEstimate)}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="bk-name" className="block text-sm font-medium mb-1.5">
            Customer Name *
          </label>
          <input
            id="bk-name"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g., Arjun Rao"
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label htmlFor="bk-mobile" className="block text-sm font-medium mb-1.5">
            Mobile Number (+91) *
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-[#D1D5DB] dark:border-[#2C333F] bg-[#F3F4F6] dark:bg-[#1E232B] text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
              +91
            </span>
            <input
              id="bk-mobile"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="9845012345"
              className="w-full h-11 px-3.5 rounded-r-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm font-mono tabular-nums"
            />
          </div>
          {errors.mobile && <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="bk-email" className="block text-sm font-medium mb-1.5">
            Email Address *
          </label>
          <input
            id="bk-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.in"
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
          />
          {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="bk-category" className="block text-sm font-medium mb-1.5">
            Vehicle Category *
          </label>
          <select
            id="bk-category"
            value={vehicleCategory}
            onChange={(e) => setVehicleCategory(e.target.value as VehicleCategoryId)}
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
          >
            {VEHICLE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bk-model" className="block text-sm font-medium mb-1.5">
            Vehicle Brand &amp; Model *
          </label>
          <input
            id="bk-model"
            type="text"
            value={vehicleModel}
            onChange={(e) => setVehicleModel(e.target.value)}
            placeholder="e.g., Tata Nexon / RE Classic 350"
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
          />
          {errors.vehicleModel && (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.vehicleModel}</p>
          )}
        </div>

        <div>
          <label htmlFor="bk-reg" className="block text-sm font-medium mb-1.5">
            Registration Number *
          </label>
          <input
            id="bk-reg"
            type="text"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value.toUpperCase())}
            placeholder="e.g., KA 03 MQ 7421"
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm font-mono uppercase"
          />
          {errors.registrationNumber && (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.registrationNumber}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bk-service" className="block text-sm font-medium mb-1.5">
            Required Service *
          </label>
          <select
            id="bk-service"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
          >
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} (from {formatINR(s.startingPrice)})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bk-date" className="block text-sm font-medium mb-1.5">
            Preferred Date *
          </label>
          <input
            id="bk-date"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm tabular-nums"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="bk-time" className="block text-sm font-medium mb-1.5">
            Preferred Time Slot *
          </label>
          <select
            id="bk-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="bk-desc" className="block text-sm font-medium mb-1.5">
          Description of Vehicle Damage *
        </label>
        <textarea
          id="bk-desc"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us which panels are dented or scratched, any preferred paint shade, or insurance details..."
          className="w-full p-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm resize-y"
        />
        {errors.description && (
          <p className="mt-1 text-xs text-[#DC2626]">{errors.description}</p>
        )}
      </div>

      {/* Optional photo upload */}
      <div>
        <span className="block text-sm font-medium mb-1.5">
          Upload Damage Photo (Optional)
        </span>
        {photoDataUrl ? (
          <div className="flex items-center gap-4 p-3 rounded-lg border border-[#E5E7EB] dark:border-[#2C333F] bg-[#F9FAFB] dark:bg-[#0E1014]">
            <img
              src={photoDataUrl}
              alt="Uploaded vehicle damage preview"
              className="w-20 h-16 object-cover rounded-md shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{photoName}</p>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                Attached for workshop review
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPhotoDataUrl(undefined);
                setPhotoName(undefined);
              }}
              aria-label="Remove uploaded photo"
              className="p-2 text-[#DC2626] hover:bg-[#DC2626]/10 rounded-md"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-lg border border-dashed border-[#9CA3AF] dark:border-[#374151] hover:border-[#EA4314] cursor-pointer transition-colors text-center">
            <ImagePlus className="w-6 h-6 text-[#6B7280] dark:text-[#9CA3AF]" />
            <span className="text-sm font-medium">Click to attach a photo of the damage</span>
            <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              JPG, PNG, or WebP up to 3 MB (stored locally in browser)
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="sr-only"
            />
          </label>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E5E7EB] dark:border-[#242933]">
        <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          No advance payment required. Pay only after inspection approval.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
        >
          <CalendarCheck className="w-4 h-4" />
          {submitting ? 'Confirming Slot...' : 'Confirm Appointment'}
        </button>
      </div>
    </form>
  );
}
