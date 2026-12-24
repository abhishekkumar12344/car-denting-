import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before Repair',
  afterLabel = 'After Restoration',
  alt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, ratio)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="slider"
        tabIndex={0}
        aria-label="Before and after repair comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
          if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
        }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E7EB] dark:border-[#242933] bg-[#181B21] select-none touch-none cursor-ew-resize"
      >
        {/* After image (base full layer) */}
        <SmartImage
          src={afterImage}
          alt={`${alt} — ${afterLabel}`}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Before image (clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SmartImage
            src={beforeImage}
            alt={`${alt} — ${beforeLabel}`}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Minimal corner labels */}
        <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/75 text-white text-xs font-medium">
          {beforeLabel}
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#EA4314] text-white text-xs font-medium">
          {afterLabel}
        </div>

        {/* Divider line & drag handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#111317] shadow-lg flex items-center justify-center border border-black/10">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF]">
        <span>Drag handle or use arrow keys to inspect repair blend</span>
        <span className="font-mono tabular-nums">{Math.round(position)}% / {100 - Math.round(position)}%</span>
      </div>
    </div>
  );
}
