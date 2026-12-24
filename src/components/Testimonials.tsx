import { useState } from 'react';
import toast from 'react-hot-toast';
import { Star } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface TestimonialsProps {
  showForm?: boolean;
  limit?: number;
}

export function Testimonials({ showForm = true, limit }: TestimonialsProps) {
  const { testimonials, addTestimonial } = useBooking();
  const approved = testimonials.filter((t) => t.approved);
  const visible = limit ? approved.slice(0, limit) : approved;

  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState('Vehicle Denting & Repair');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || comment.trim().length < 12) {
      toast.error('Please enter your name and a short review (at least 12 characters).');
      return;
    }
    addTestimonial({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      role: 'Verified Workshop Customer',
      vehicle: vehicle.trim() || 'Private Vehicle',
      service,
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      approved: true,
    });
    setName('');
    setVehicle('');
    setComment('');
    setRating(5);
    setFormOpen(false);
    toast.success('Thank you! Your review has been published.');
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((rev) => (
          <figure
            key={rev.id}
            className="flex flex-col justify-between bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-6"
          >
            <div>
              <div
                className="flex items-center gap-0.5 mb-4"
                aria-label={`Rated ${rev.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rev.rating
                        ? 'fill-[#EA4314] text-[#EA4314]'
                        : 'text-[#D1D5DB] dark:text-[#374151]'
                    }`}
                  />
                ))}
              </div>
              <blockquote className="text-sm text-[#374151] dark:text-[#D1D5DB] leading-relaxed">
                “{rev.comment}”
              </blockquote>
            </div>

            <figcaption className="mt-6 pt-4 border-t border-[#E5E7EB] dark:border-[#242933]">
              <p className="text-sm font-semibold text-[#111317] dark:text-white">
                {rev.name}
              </p>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-0.5">
                {rev.vehicle} · {rev.service}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {showForm && (
        <div className="pt-2">
          {!formOpen ? (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="px-5 py-2.5 text-sm font-medium border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#14171C] rounded-md hover:border-[#EA4314] hover:text-[#EA4314] transition-colors"
            >
              Share Your Workshop Feedback
            </button>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-2xl bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">Write a Customer Review</h3>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="text-xs text-[#6B7280] hover:text-[#111317] dark:hover:text-white"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                />
                <input
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="Vehicle model (e.g., Tata Nexon)"
                  className="h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                >
                  <option>Vehicle Denting &amp; Repair</option>
                  <option>Full Body Painting</option>
                  <option>Bike Painting</option>
                  <option>Ceramic Coating</option>
                  <option>Truck &amp; Bus Painting</option>
                  <option>Accident Damage Restoration</option>
                </select>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating
                            ? 'fill-[#EA4314] text-[#EA4314]'
                            : 'text-[#D1D5DB] dark:text-[#374151]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with paint quality, finish, or turnaround time *"
                className="w-full p-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
              />

              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
              >
                Publish Review
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
