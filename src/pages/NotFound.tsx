import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-[#F6F7F9] dark:bg-[#0B0D10]">
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on ApexCoat AutoWorks."
      />
      <div className="max-w-md text-center space-y-5">
        <p className="font-mono text-6xl font-bold text-[#EA4314] tabular-nums">404</p>
        <h1 className="font-display text-3xl font-bold text-[#111317] dark:text-white">
          Bay Not Found
        </h1>
        <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
          The page you are looking for has been moved or does not exist. Head back to the
          workshop home page or browse all 14 services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            to="/services"
            className="px-5 py-3 text-sm font-medium border border-[#D1D5DB] dark:border-[#2C333F] rounded-md hover:border-[#EA4314] transition-colors"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
