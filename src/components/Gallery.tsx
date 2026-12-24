import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { GALLERY_CATEGORIES } from '../data/gallery';
import { SmartImage } from './SmartImage';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface GalleryProps {
  items: GalleryItem[];
  showFilters?: boolean;
}

export function Gallery({ items, showFilters = true }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === 'All'
      ? items
      : items.filter((item) => item.category === activeFilter);

  const activeItem =
    lightboxIndex !== null && filtered[lightboxIndex]
      ? filtered[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % filtered.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filtered.length]);

  return (
    <div className="space-y-8">
      {showFilters && (
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="flex flex-wrap items-center gap-2"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#111317] dark:bg-[#EA4314] text-white'
                    : 'bg-white dark:bg-[#14171C] text-[#4B5563] dark:text-[#D1D5DB] border border-[#E5E7EB] dark:border-[#242933] hover:border-[#9CA3AF]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl">
          <p className="text-base font-medium text-[#111317] dark:text-white">
            No projects found in {activeFilter}
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('All')}
            className="mt-3 text-sm font-semibold text-[#EA4314] hover:underline"
          >
            Show all gallery items
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-lg overflow-hidden transition-colors hover:border-[#9CA3AF] dark:hover:border-[#3D4554]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181B21]">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                  <span className="text-xs font-medium text-white">
                    {item.beforeImage && item.afterImage
                      ? 'Open Before & After View'
                      : 'View Project'}
                  </span>
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
                  {item.category} · {item.duration}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#111317] dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                  {item.vehicle}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#121418] text-white border border-white/10 rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
              <div className="text-xs text-[#9CA3AF]">
                {activeItem.category} · {activeItem.location} ·{' '}
                <span className="font-mono tabular-nums">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="Previous image"
                      className="w-9 h-9 rounded-md border border-white/15 hover:bg-white/10 flex items-center justify-center"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filtered.length)
                      }
                      aria-label="Next image"
                      className="w-9 h-9 rounded-md border border-white/15 hover:bg-white/10 flex items-center justify-center"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {activeItem.beforeImage && activeItem.afterImage ? (
                <BeforeAfterSlider
                  beforeImage={activeItem.beforeImage}
                  afterImage={activeItem.afterImage}
                  alt={activeItem.title}
                />
              ) : (
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#181B21]">
                  <SmartImage
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="mt-5 space-y-2">
                <h3 className="font-display text-2xl font-bold">{activeItem.title}</h3>
                <p className="text-sm text-[#9CA3AF]">
                  {activeItem.vehicle} · {activeItem.workType} · Completed in{' '}
                  {activeItem.duration}
                </p>
                <p className="text-sm text-[#D1D5DB] leading-relaxed pt-1">
                  {activeItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
