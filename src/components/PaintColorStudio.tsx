import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PAINT_COLORS } from '../data/vehicles';
import { formatINR } from '../utils/storage';

export function PaintColorStudio() {
  const [selected, setSelected] = useState(PAINT_COLORS[1]); // Apex Racing Orange default
  const isMatte = selected.finish === 'Matte';

  return (
    <div className="bg-white dark:bg-[#14171C] border border-[#E5E7EB] dark:border-[#242933] rounded-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Live SVG automotive paint finish preview */}
        <div className="lg:col-span-7 bg-gradient-to-b from-[#1A1D23] via-[#13161B] to-[#0D0F12] p-6 sm:p-10 flex flex-col justify-between min-h-[300px]">
          <div className="flex items-center justify-between gap-4 text-xs text-[#9CA3AF]">
            <span className="font-mono">{selected.code}</span>
            <span>{selected.finish} clear-coat simulation</span>
          </div>

          <div className="my-6 flex items-center justify-center">
            <svg
              viewBox="0 0 640 240"
              className="w-full max-w-[560px] h-auto"
              role="img"
              aria-label={`Sedan paint preview in ${selected.name} ${selected.finish}`}
            >
              <defs>
                <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={selected.highlight} />
                  <stop offset="42%" stopColor={selected.hex} />
                  <stop offset="100%" stopColor={selected.shadow} />
                </linearGradient>
                <linearGradient id="specularSheen" x1="0%" y1="0%" x2="100%" y2="25%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isMatte ? '0.08' : '0.45'} />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity={isMatte ? '0.02' : '0.08'} />
                  <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity={isMatte ? '0.05' : '0.24'} />
                </linearGradient>
                <linearGradient id="glassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3B4554" />
                  <stop offset="100%" stopColor="#0E1217" />
                </linearGradient>
                <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={selected.hex} stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0D0F12" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft workshop floor reflection */}
              <ellipse cx="320" cy="204" rx="260" ry="22" fill="url(#floorGlow)" />
              <ellipse cx="320" cy="200" rx="240" ry="10" fill="#000000" opacity="0.65" />

              {/* Body silhouette */}
              <path
                d="M72 156 L82 126 Q98 112 152 104 L232 62 Q288 48 392 54 L484 102 Q546 108 574 128 L582 156 Q582 168 566 170 L520 170 A40 40 0 0 0 440 170 L204 170 A40 40 0 0 0 124 170 L84 170 Q70 168 72 156 Z"
                fill="url(#carBodyGrad)"
              />
              {/* Gloss/matte specular sweep */}
              <path
                d="M72 156 L82 126 Q98 112 152 104 L232 62 Q288 48 392 54 L484 102 Q546 108 574 128 L582 156 Q582 168 566 170 L520 170 A40 40 0 0 0 440 170 L204 170 A40 40 0 0 0 124 170 L84 170 Q70 168 72 156 Z"
                fill="url(#specularSheen)"
              />

              {/* Shoulder crease line */}
              <path
                d="M92 132 Q260 116 558 128"
                stroke="#FFFFFF"
                strokeOpacity={isMatte ? '0.16' : '0.45'}
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M210 158 L434 158"
                stroke="#000000"
                strokeOpacity="0.35"
                strokeWidth="3"
                fill="none"
              />

              {/* Cabin windows */}
              <path
                d="M238 69 Q296 58 342 60 L342 101 L182 102 Z"
                fill="url(#glassGrad)"
              />
              <path
                d="M352 60 Q402 62 464 101 L352 101 Z"
                fill="url(#glassGrad)"
              />
              {/* Door seams */}
              <path
                d="M346 60 L346 164 M236 103 L228 164 M460 103 L452 164"
                stroke="#000000"
                strokeOpacity="0.38"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Door handles */}
              <rect x="296" y="121" width="22" height="4" rx="2" fill={selected.highlight} />
              <rect x="404" y="121" width="22" height="4" rx="2" fill={selected.highlight} />

              {/* Headlight & taillight */}
              <path d="M538 121 L574 128 L576 138 L544 134 Z" fill="#F8FAFC" opacity="0.92" />
              <path d="M77 129 L106 123 L103 136 L75 138 Z" fill="#DC2626" opacity="0.92" />

              {/* Wheels */}
              {[164, 480].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="170" r="34" fill="#121417" stroke="#2D333B" strokeWidth="3" />
                  <circle cx={cx} cy="170" r="22" fill="#252A32" stroke="#9AA3AE" strokeWidth="2.5" />
                  <circle cx={cx} cy="170" r="6" fill="#D1D5DB" />
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <line
                      key={deg}
                      x1={cx}
                      y1="170"
                      x2={cx + Math.cos((deg * Math.PI) / 180) * 20}
                      y2={170 + Math.sin((deg * Math.PI) / 180) * 20}
                      stroke="#C7CDD6"
                      strokeWidth="3"
                    />
                  ))}
                </g>
              ))}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs text-[#9CA3AF]">
            <span>Sample lighting: Downdraft daylight LED bay</span>
            <span>Digital match verified before spray</span>
          </div>
        </div>

        {/* Swatch selector panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Interactive Color Studio
            </p>
            <h3 className="font-display text-2xl font-bold text-[#111317] dark:text-white mb-2">
              {selected.name}
            </h3>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed mb-6">
              {selected.description}
            </p>

            <p className="text-xs font-medium text-[#111317] dark:text-[#E5E7EB] mb-3">
              Select a finish swatch
            </p>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {PAINT_COLORS.map((swatch) => {
                const active = swatch.id === selected.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelected(swatch)}
                    aria-label={`${swatch.name} (${swatch.finish})`}
                    title={`${swatch.name} — ${swatch.finish}`}
                    className={`group flex flex-col items-start gap-1.5 text-left transition-transform ${
                      active ? 'scale-[1.03]' : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-full h-11 rounded-md border-2 transition-colors ${
                        active
                          ? 'border-[#EA4314] ring-2 ring-[#EA4314]/30'
                          : 'border-[#D1D5DB] dark:border-[#303744]'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${swatch.highlight} 0%, ${swatch.hex} 52%, ${swatch.shadow} 100%)`,
                      }}
                    />
                    <span className="text-[11px] font-medium text-[#374151] dark:text-[#D1D5DB] truncate w-full">
                      {swatch.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-5 border-t border-[#E5E7EB] dark:border-[#242933] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6B7280] dark:text-[#9CA3AF]">
                Shade upgrade vs solid
              </span>
              <span className="font-mono font-semibold text-[#111317] dark:text-white tabular-nums">
                {selected.priceDelta === 0
                  ? 'Included'
                  : `+ ${formatINR(selected.priceDelta)}`}
              </span>
            </div>
            <Link
              to={`/booking?service=full-body-painting&note=${encodeURIComponent(
                `Preferred paint shade: ${selected.name} (${selected.code}, ${selected.finish})`
              )}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA4314] hover:bg-[#D0390E] rounded-md transition-colors"
            >
              Reserve This Color Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
