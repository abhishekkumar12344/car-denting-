import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Calendar,
  Eye,
  EyeOff,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { Booking, BookingStatus, GalleryItem } from '../types';
import { formatINR } from '../utils/storage';
import { IMAGES } from '../data/assets';
import { PageMeta } from '../components/PageMeta';
import { AdminLogin } from './AdminLogin';
import { SmartImage } from '../components/SmartImage';

type AdminTab = 'overview' | 'bookings' | 'services' | 'gallery' | 'reviews' | 'inquiries';

const MONTHLY_DEMO_REVENUE = [
  { month: 'Jul', value: 412000 },
  { month: 'Aug', value: 486000 },
  { month: 'Sep', value: 455000 },
  { month: 'Oct', value: 538000 },
  { month: 'Nov', value: 612000 },
  { month: 'Dec', value: 684000 },
];

const STATUS_STYLES: Record<BookingStatus, string> = {
  Pending: 'text-[#D97706]',
  'In Progress': 'text-[#2563EB] dark:text-[#60A5FA]',
  Completed: 'text-[#16A34A]',
  Cancelled: 'text-[#DC2626]',
};

export function AdminDashboard() {
  const {
    bookings,
    services,
    gallery,
    testimonials,
    inquiries,
    isAdminAuthenticated,
    logoutAdmin,
    updateBookingStatus,
    deleteBooking,
    updateServicePrice,
    toggleServiceFeatured,
    addGalleryItem,
    deleteGalleryItem,
    toggleTestimonialApproved,
    deleteTestimonial,
    resetDemoData,
  } = useBooking();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [viewingBooking, setViewingBooking] = useState<Booking | null>(null);

  // Add gallery demo form
  const [galTitle, setGalTitle] = useState('');
  const [galVehicle, setGalVehicle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryItem['category']>('Cars');
  const [galPresetImg, setGalPresetImg] = useState<string>(IMAGES.heroBooth);

  const stats = useMemo(() => {
    const pending = bookings.filter((b) => b.status === 'Pending').length;
    const inProgress = bookings.filter((b) => b.status === 'In Progress').length;
    const completed = bookings.filter((b) => b.status === 'Completed').length;
    const bookedRevenue = bookings.reduce(
      (sum, b) => sum + (b.status !== 'Cancelled' ? b.estimatedPrice || 0 : 0),
      0
    );
    return {
      total: bookings.length,
      pending,
      inProgress,
      completed,
      bookedRevenue,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      const statusOk = statusFilter === 'All' || b.status === statusFilter;
      const searchOk =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.vehicleModel.toLowerCase().includes(q) ||
        b.registrationNumber.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }, [bookings, search, statusFilter]);

  if (!isAdminAuthenticated) {
    return <AdminLogin />;
  }

  const maxRev = Math.max(...MONTHLY_DEMO_REVENUE.map((d) => d.value));

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: <Calendar className="w-4 h-4" />,
      count: bookings.length,
    },
    {
      id: 'services',
      label: 'Services',
      icon: <Wrench className="w-4 h-4" />,
      count: services.length,
    },
    {
      id: 'gallery',
      label: 'Gallery',
      icon: <ImageIcon className="w-4 h-4" />,
      count: gallery.length,
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: <Star className="w-4 h-4" />,
      count: testimonials.length,
    },
    {
      id: 'inquiries',
      label: 'Inquiries',
      icon: <MessageSquare className="w-4 h-4" />,
      count: inquiries.length,
    },
  ];

  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galVehicle.trim()) {
      toast.error('Please enter both a project title and vehicle description.');
      return;
    }
    addGalleryItem({
      id: `gal-${Date.now()}`,
      title: galTitle.trim(),
      vehicle: galVehicle.trim(),
      category: galCategory,
      workType: 'Demo Workshop Addition',
      duration: '3 days',
      location: 'Main Booth',
      image: galPresetImg,
      description: 'Added via the ApexCoat frontend demo admin dashboard.',
      date: new Date().toISOString().split('T')[0],
    });
    setGalTitle('');
    setGalVehicle('');
    toast.success('Gallery project added (saved in LocalStorage)');
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] dark:bg-[#0B0D10]">
      <PageMeta
        title="Admin Dashboard (Demo)"
        description="Manage workshop bookings, services, gallery entries, reviews, and inquiries in the ApexCoat frontend demo dashboard."
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 xl:col-span-2 bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-4 space-y-4">
            <div className="px-2 pb-3 border-b border-[#E5E7EB] dark:border-[#242933]">
              <p className="font-display font-bold text-base">Workshop Console</p>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                Frontend demo data
              </p>
            </div>

            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {navItems.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#111317] dark:bg-[#EA4314] text-white'
                        : 'text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      {item.label}
                    </span>
                    {typeof item.count === 'number' && (
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          active ? 'text-white/80' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#242933] flex lg:flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  toast.success('Demo dataset reset to defaults');
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#111317] dark:hover:text-white rounded-md hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Demo Data
              </button>
              <button
                type="button"
                onClick={() => {
                  logoutAdmin();
                  toast.success('Signed out of Admin Demo');
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#DC2626] rounded-md hover:bg-[#DC2626]/10"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="lg:col-span-9 xl:col-span-10 space-y-6">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  ApexCoat Admin / {navItems.find((n) => n.id === tab)?.label}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111317] dark:text-white mt-0.5">
                  {navItems.find((n) => n.id === tab)?.label}
                </h1>
              </div>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                All updates persist locally in browser storage
              </p>
            </div>

            {/* OVERVIEW */}
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-5">
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      Total Bookings
                    </p>
                    <p className="font-mono text-3xl font-bold tabular-nums mt-1">
                      {stats.total}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-5">
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      Pending Appointments
                    </p>
                    <p className="font-mono text-3xl font-bold text-[#D97706] tabular-nums mt-1">
                      {stats.pending}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-5">
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      Completed Jobs
                    </p>
                    <p className="font-mono text-3xl font-bold text-[#16A34A] tabular-nums mt-1">
                      {stats.completed}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-5">
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      Active Booked Value
                    </p>
                    <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums mt-1">
                      {formatINR(stats.bookedRevenue)}
                    </p>
                  </div>
                </div>

                {/* Revenue chart + recent bookings */}
                <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                    <div>
                      <h2 className="font-display text-lg font-semibold">
                        Demo Monthly Workshop Revenue
                      </h2>
                      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        Sample 2026 H2 figures (INR)
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#EA4314]">
                      Dec: {formatINR(684000)}
                    </span>
                  </div>

                  <div className="grid grid-cols-6 gap-3 sm:gap-6 items-end h-48 pt-6 border-b border-[#E5E7EB] dark:border-[#242933]">
                    {MONTHLY_DEMO_REVENUE.map((d) => {
                      const heightPct = Math.round((d.value / maxRev) * 100);
                      return (
                        <div
                          key={d.month}
                          className="flex flex-col items-center justify-end h-full gap-2"
                        >
                          <span className="font-mono text-[10px] sm:text-xs text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                            ₹{(d.value / 100000).toFixed(1)}L
                          </span>
                          <div
                            className={`w-full max-w-[48px] rounded-t-md transition-all ${
                              d.month === 'Dec'
                                ? 'bg-[#EA4314]'
                                : 'bg-[#111317] dark:bg-[#374151]'
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-6 gap-3 sm:gap-6 pt-2 text-center text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    {MONTHLY_DEMO_REVENUE.map((d) => (
                      <span key={d.month}>{d.month}</span>
                    ))}
                  </div>
                </div>

                {/* Recent bookings table */}
                <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-[#242933] flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold">Recent Bookings</h2>
                    <button
                      type="button"
                      onClick={() => setTab('bookings')}
                      className="text-xs font-semibold text-[#EA4314] hover:underline"
                    >
                      Manage all
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm min-w-[680px]">
                      <thead className="bg-[#F9FAFB] dark:bg-[#181C23] border-b border-[#E5E7EB] dark:border-[#242933] text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        <tr>
                          <th className="py-3 px-5 font-medium">Booking ID</th>
                          <th className="py-3 px-5 font-medium">Customer</th>
                          <th className="py-3 px-5 font-medium">Vehicle</th>
                          <th className="py-3 px-5 font-medium">Service</th>
                          <th className="py-3 px-5 font-medium text-right">Estimate</th>
                          <th className="py-3 px-5 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                        {bookings.slice(0, 5).map((b) => (
                          <tr
                            key={b.id}
                            className="hover:bg-[#F9FAFB] dark:hover:bg-[#181C23]"
                          >
                            <td className="py-3 px-5 font-mono text-xs tabular-nums">
                              {b.id}
                            </td>
                            <td className="py-3 px-5 font-medium">{b.customerName}</td>
                            <td className="py-3 px-5 text-[#4B5563] dark:text-[#9CA3AF]">
                              {b.vehicleModel}
                            </td>
                            <td className="py-3 px-5">{b.serviceName}</td>
                            <td className="py-3 px-5 font-mono text-right tabular-nums">
                              {b.estimatedPrice ? formatINR(b.estimatedPrice) : '—'}
                            </td>
                            <td className={`py-3 px-5 font-medium text-xs ${STATUS_STYLES[b.status]}`}>
                              {b.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* BOOKINGS MANAGER */}
            {tab === 'bookings' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by ID, name, model, reg no..."
                      className="w-full h-10 pl-10 pr-4 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#14171C] text-sm"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['All', 'Pending', 'In Progress', 'Completed', 'Cancelled'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                            statusFilter === st
                              ? 'bg-[#111317] dark:bg-[#EA4314] text-white'
                              : 'bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] text-[#4B5563] dark:text-[#D1D5DB]'
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl overflow-hidden">
                  {filteredBookings.length === 0 ? (
                    <div className="p-12 text-center text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                      No bookings match your current filter.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm min-w-[820px]">
                        <thead className="bg-[#F9FAFB] dark:bg-[#181C23] border-b border-[#E5E7EB] dark:border-[#242933] text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                          <tr>
                            <th className="py-3 px-4 font-medium">ID &amp; Date</th>
                            <th className="py-3 px-4 font-medium">Customer</th>
                            <th className="py-3 px-4 font-medium">Vehicle / Reg</th>
                            <th className="py-3 px-4 font-medium">Service</th>
                            <th className="py-3 px-4 font-medium text-right">Estimate</th>
                            <th className="py-3 px-4 font-medium">Status</th>
                            <th className="py-3 px-4 font-medium text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                          {filteredBookings.map((b) => (
                            <tr
                              key={b.id}
                              className="hover:bg-[#F9FAFB] dark:hover:bg-[#181C23]"
                            >
                              <td className="py-3 px-4">
                                <div className="font-mono text-xs font-medium tabular-nums">
                                  {b.id}
                                </div>
                                <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                                  {b.preferredDate} · {b.preferredTime}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-medium">{b.customerName}</div>
                                <div className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                                  +91 {b.mobile}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div>{b.vehicleModel}</div>
                                <div className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                                  {b.registrationNumber}
                                </div>
                              </td>
                              <td className="py-3 px-4 text-xs">{b.serviceName}</td>
                              <td className="py-3 px-4 font-mono text-xs text-right tabular-nums">
                                {b.estimatedPrice ? formatINR(b.estimatedPrice) : '—'}
                              </td>
                              <td className="py-3 px-4">
                                <select
                                  aria-label={`Status for ${b.id}`}
                                  value={b.status}
                                  onChange={(e) => {
                                    updateBookingStatus(
                                      b.id,
                                      e.target.value as BookingStatus
                                    );
                                    toast.success(`${b.id} updated to ${e.target.value}`);
                                  }}
                                  className={`h-8 px-2 text-xs font-medium rounded border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] ${STATUS_STYLES[b.status]}`}
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="In Progress">In Progress</option>
                                  <option value="Completed">Completed</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => setViewingBooking(b)}
                                  className="px-2.5 py-1 text-xs font-medium hover:text-[#EA4314]"
                                >
                                  Details
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete ${b.id}`}
                                  onClick={() => {
                                    deleteBooking(b.id);
                                    toast.success(`Removed ${b.id}`);
                                  }}
                                  className="p-1.5 text-[#DC2626] hover:bg-[#DC2626]/10 rounded"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SERVICES MANAGER */}
            {tab === 'services' && (
              <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm min-w-[680px]">
                    <thead className="bg-[#F9FAFB] dark:bg-[#181C23] border-b border-[#E5E7EB] dark:border-[#242933] text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      <tr>
                        <th className="py-3 px-5 font-medium">Service</th>
                        <th className="py-3 px-5 font-medium">Category</th>
                        <th className="py-3 px-5 font-medium">Starting Price (₹)</th>
                        <th className="py-3 px-5 font-medium">Featured on Home</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#242933]">
                      {services.map((s) => (
                        <tr key={s.id}>
                          <td className="py-3 px-5 font-medium">{s.title}</td>
                          <td className="py-3 px-5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                            {s.category}
                          </td>
                          <td className="py-3 px-5">
                            <input
                              type="number"
                              min={500}
                              step={100}
                              value={s.startingPrice}
                              aria-label={`Starting price for ${s.title}`}
                              onChange={(e) =>
                                updateServicePrice(s.id, Number(e.target.value) || 500)
                              }
                              className="w-32 h-9 px-2.5 font-mono text-xs tabular-nums rounded border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23]"
                            />
                          </td>
                          <td className="py-3 px-5">
                            <button
                              type="button"
                              onClick={() => {
                                toggleServiceFeatured(s.id);
                                toast.success(`Updated featured status for ${s.title}`);
                              }}
                              className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${
                                s.featured
                                  ? 'bg-[#EA4314] text-white border-[#EA4314]'
                                  : 'border-[#D1D5DB] dark:border-[#2C333F] text-[#4B5563] dark:text-[#D1D5DB]'
                              }`}
                            >
                              {s.featured ? 'Featured' : 'Standard'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* GALLERY MANAGER */}
            {tab === 'gallery' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddGallery}
                  className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
                >
                  <div className="md:col-span-3">
                    <label className="block text-xs font-medium mb-1">Project Title</label>
                    <input
                      type="text"
                      value={galTitle}
                      onChange={(e) => setGalTitle(e.target.value)}
                      placeholder="e.g., XUV700 Ceramic Polish"
                      className="w-full h-10 px-3 rounded border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="block text-xs font-medium mb-1">Vehicle Details</label>
                    <input
                      type="text"
                      value={galVehicle}
                      onChange={(e) => setGalVehicle(e.target.value)}
                      placeholder="e.g., SUV · Midnight Black"
                      className="w-full h-10 px-3 rounded border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">Category</label>
                    <select
                      value={galCategory}
                      onChange={(e) =>
                        setGalCategory(e.target.value as GalleryItem['category'])
                      }
                      className="w-full h-10 px-2.5 rounded border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                    >
                      <option>Cars</option>
                      <option>Bikes</option>
                      <option>Trucks &amp; Buses</option>
                      <option>Denting</option>
                      <option>Painting</option>
                      <option>Restoration</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">Demo Photo</label>
                    <select
                      value={galPresetImg}
                      onChange={(e) => setGalPresetImg(e.target.value)}
                      className="w-full h-10 px-2.5 rounded border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
                    >
                      <option value={IMAGES.heroBooth}>Paint Booth Sedan</option>
                      <option value={IMAGES.ceramicPolish}>Ceramic Polish SUV</option>
                      <option value={IMAGES.motorcycleRepaint}>Motorcycle Tank</option>
                      <option value={IMAGES.truckPaint}>Commercial Truck</option>
                      <option value={IMAGES.dentAfter}>Restored Silver Sedan</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="md:col-span-2 h-10 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md"
                  >
                    <Plus className="w-4 h-4" />
                    Add Item
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {gallery.map((g) => (
                    <div
                      key={g.id}
                      className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg overflow-hidden flex flex-col"
                    >
                      <SmartImage
                        src={g.image}
                        alt={g.title}
                        className="w-full aspect-[4/3] object-cover"
                      />
                      <div className="p-4 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                            {g.category}
                          </p>
                          <p className="font-semibold text-sm truncate">{g.title}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${g.title}`}
                          onClick={() => {
                            deleteGalleryItem(g.id);
                            toast.success('Gallery entry removed');
                          }}
                          className="p-1.5 text-[#DC2626] hover:bg-[#DC2626]/10 rounded shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REVIEWS MANAGER */}
            {tab === 'reviews' && (
              <div className="space-y-4">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        <span className="font-semibold text-[#111317] dark:text-white text-sm">
                          {t.name}
                        </span>
                        <span>·</span>
                        <span>{t.vehicle}</span>
                        <span>·</span>
                        <span className="font-mono tabular-nums">{t.rating}/5 stars</span>
                        <span>·</span>
                        <span className={t.approved ? 'text-[#16A34A]' : 'text-[#D97706]'}>
                          {t.approved ? 'Visible' : 'Hidden'}
                        </span>
                      </div>
                      <p className="text-sm text-[#374151] dark:text-[#D1D5DB] leading-relaxed">
                        {t.comment}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          toggleTestimonialApproved(t.id);
                          toast.success(
                            t.approved ? 'Review hidden from public site' : 'Review published'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D1D5DB] dark:border-[#2C333F] rounded hover:border-[#EA4314]"
                      >
                        {t.approved ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" /> Hide
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" /> Publish
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteTestimonial(t.id);
                          toast.success('Review deleted');
                        }}
                        aria-label={`Delete review by ${t.name}`}
                        className="p-2 text-[#DC2626] hover:bg-[#DC2626]/10 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* INQUIRIES */}
            {tab === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="p-12 text-center bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                    No contact inquiries yet.
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg p-5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-semibold text-base">{inq.subject}</h3>
                        <span className="font-mono text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                          {inq.id}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        {inq.name} · +91 {inq.phone} · {inq.email}
                      </p>
                      <p className="text-sm text-[#374151] dark:text-[#D1D5DB] pt-1">
                        {inq.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking detail modal */}
      {viewingBooking && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setViewingBooking(null)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-[#EA4314]">{viewingBooking.id}</p>
                <h2 className="font-display text-xl font-bold">
                  {viewingBooking.customerName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setViewingBooking(null)}
                aria-label="Close booking details"
                className="p-1.5 rounded hover:bg-[#F3F4F6] dark:hover:bg-[#1E232B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm pt-2 border-t border-[#E5E7EB] dark:border-[#242933]">
              <div>
                <dt className="text-xs text-[#6B7280]">Vehicle</dt>
                <dd className="font-medium">{viewingBooking.vehicleModel}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B7280]">Reg Number</dt>
                <dd className="font-mono">{viewingBooking.registrationNumber}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B7280]">Mobile</dt>
                <dd className="font-mono tabular-nums">+91 {viewingBooking.mobile}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B7280]">Service</dt>
                <dd className="font-medium">{viewingBooking.serviceName}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-[#6B7280]">Damage Notes</dt>
                <dd className="mt-0.5 text-[#374151] dark:text-[#D1D5DB]">
                  {viewingBooking.description}
                </dd>
              </div>
            </dl>
            {viewingBooking.photoDataUrl && (
              <div>
                <p className="text-xs text-[#6B7280] mb-1.5">Attached Damage Photo</p>
                <img
                  src={viewingBooking.photoDataUrl}
                  alt="Customer uploaded vehicle damage"
                  className="w-full max-h-56 object-cover rounded-lg border border-[#E5E7EB] dark:border-[#242933]"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
