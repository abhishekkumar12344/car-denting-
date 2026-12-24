import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AlertCircle, Lock } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { PageMeta } from '../components/PageMeta';

export function AdminLogin() {
  const { loginAdmin } = useBooking();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@apexcoat.in');
  const [password, setPassword] = useState('apex2026');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(email, password);
    if (!ok) {
      setError('Invalid demo credentials. Use admin@apexcoat.in and apex2026.');
      return;
    }
    toast.success('Signed in to ApexCoat Admin Demo');
    navigate('/admin');
  };

  return (
    <div className="min-h-[78vh] flex items-center justify-center px-4 py-16 bg-[#F6F7F9] dark:bg-[#0B0D10]">
      <PageMeta
        title="Admin Demo Sign In"
        description="Frontend demo login for the ApexCoat AutoWorks management console."
      />

      <div className="w-full max-w-md bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#111317] dark:bg-[#EA4314] text-white flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#111317] dark:text-white">
              Admin Demo Login
            </h1>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              Workshop management interface preview
            </p>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-[#F6F7F9] dark:bg-[#0E1014] border border-[#E5E7EB] dark:border-[#242933] text-xs space-y-1.5">
          <p className="font-semibold text-[#111317] dark:text-white">Demo Credentials</p>
          <p className="font-mono text-[#374151] dark:text-[#D1D5DB]">
            Email: admin@apexcoat.in
          </p>
          <p className="font-mono text-[#374151] dark:text-[#D1D5DB]">
            Password: apex2026
          </p>
          <p className="text-[#6B7280] dark:text-[#9CA3AF] pt-1">
            Note: This is a frontend-only LocalStorage demo with no real backend
            authentication. Do not treat client-side login as secure for production data.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-xs text-[#DC2626] p-3 rounded-md bg-[#DC2626]/10 border border-[#DC2626]/20">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="adm-email" className="block text-sm font-medium mb-1.5">
              Email
            </label>
            <input
              id="adm-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
            />
          </div>

          <div>
            <label htmlFor="adm-pass" className="block text-sm font-medium mb-1.5">
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="w-full h-11 px-3.5 rounded-md border border-[#D1D5DB] dark:border-[#2C333F] bg-white dark:bg-[#181C23] text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
          >
            Enter Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
