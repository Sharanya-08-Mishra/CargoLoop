import { useState } from 'react';
import {
  ArrowRight,
  PackageSearch,
  QrCode,
  ShieldCheck,
  Recycle,
  Building2,
  Truck,
  ShoppingBag,
} from 'lucide-react';
import BrandMark from './BrandMark';

interface LandingPageProps {
  onEnterApp: (role: 'customer' | 'company' | 'transporter' | 'admin' | 'business', initialTab?: string) => void;
}

const STORY_STAGES = [
  {
    step: 1,
    title: 'Original delivery completed',
    caption: 'TRK-102 finishes unloading in Bengaluru — normally it drives 570 km back empty.',
    boxes: [{ label: 'Base', color: '#202622', w: 16 }],
  },
  {
    step: 2,
    title: 'Return cargo discovered',
    caption: 'CargoLoop predicts availability early and finds Hyderabad-bound shipments.',
    boxes: [
      { label: 'Base', color: '#202622', w: 16 },
      { label: 'Matched', color: '#B7C9A8', w: 20 },
    ],
  },
  {
    step: 3,
    title: 'Multiple companies share space',
    caption: 'Two businesses pool compatible cargo safely inside the same truck bay.',
    boxes: [
      { label: 'Base', color: '#202622', w: 16 },
      { label: 'Company A', color: '#173F35', w: 28 },
      { label: 'Company B', color: '#D77B55', w: 24 },
    ],
  },
  {
    step: 4,
    title: 'Reverse logistics collected',
    caption: 'Reusable crates and returns fill the remaining space along the return route.',
    boxes: [
      { label: 'Base', color: '#202622', w: 16 },
      { label: 'Company A', color: '#173F35', w: 28 },
      { label: 'Company B', color: '#D77B55', w: 24 },
      { label: 'Reverse', color: '#7D9B76', w: 18 },
    ],
  },
  {
    step: 5,
    title: 'Every package QR-verified',
    caption: 'Each individual package is scanned at loading — wrong-truck loads are blocked.',
    boxes: [
      { label: 'Base ✓', color: '#202622', w: 16 },
      { label: 'Co. A ✓', color: '#173F35', w: 28 },
      { label: 'Co. B ✓', color: '#D77B55', w: 24 },
      { label: 'Rev ✓', color: '#7D9B76', w: 18 },
    ],
    qrVerified: true,
  },
  {
    step: 6,
    title: 'Productive return completed',
    caption: '86% utilized · Zero wasted miles · Zero lost cargo.',
    boxes: [
      { label: 'Base ✓', color: '#202622', w: 16 },
      { label: 'Co. A ✓', color: '#173F35', w: 28 },
      { label: 'Co. B ✓', color: '#D77B55', w: 24 },
      { label: 'Rev ✓', color: '#7D9B76', w: 18 },
    ],
    qrVerified: true,
  },
];

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [stageIdx, setStageIdx] = useState(2);
  const stage = STORY_STAGES[stageIdx];

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202622]">
      {/* Minimal Header */}
      <header className="sticky top-0 z-30 bg-[#F7F6F0]/95 backdrop-blur border-b border-[#E3E1D8]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <BrandMark />
          <div className="flex items-center gap-3">
            <button
              onClick={() => onEnterApp('customer')}
              className="hidden sm:inline-flex text-xs font-semibold text-[#5A635D] hover:text-[#173F35] px-3 py-2 transition"
            >
              Track Package
            </button>
            <button
              onClick={() => onEnterApp('company')}
              className="cl-btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              Explore CargoLoop <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Immersive Visual Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-16">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#173F35]">
            No wasted miles. No lost cargo.
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#202622] leading-[1.06]">
            Every Truck Has Another Journey.
          </h1>
          <p className="text-base sm:text-lg text-[#5A635D] max-w-xl mx-auto">
            Turning empty return journeys into opportunities while keeping every package secure.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onEnterApp('company')}
              className="cl-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
            >
              Explore CargoLoop <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEnterApp('customer')}
              className="cl-btn-secondary px-6 py-3 text-sm inline-flex items-center gap-2"
            >
              <PackageSearch className="w-4 h-4 text-[#173F35]" /> Track My Package
            </button>
          </div>
        </div>

        {/* Large Custom Animated Logistics Scene */}
        <div className="mt-12 bg-white border border-[#E3E1D8] rounded-[14px] p-6 sm:p-8 overflow-hidden">
          <svg
            viewBox="0 0 920 260"
            className="w-full h-auto"
            role="img"
            aria-label="Animated logistics network showing CargoLoop trucks connecting warehouses with pooled packages"
          >
            {/* Soft clouds */}
            <g fill="#F0EFE9">
              <rect x="140" y="24" width="68" height="16" rx="8" />
              <rect x="520" y="18" width="84" height="18" rx="9" />
              <rect x="740" y="34" width="56" height="14" rx="7" />
            </g>

            {/* Distant minimal hills */}
            <path d="M0 198 Q180 148 360 198 T720 198 T920 185 V260 H0 Z" fill="#EDF2E8" />

            {/* Left Warehouse (Bengaluru Hub) */}
            <g transform="translate(44, 118)">
              <rect x="0" y="18" width="118" height="64" rx="4" fill="#FFFFFF" stroke="#173F35" strokeWidth="2.2" />
              <polygon points="-6,20 59,-8 124,20" fill="#173F35" />
              <rect x="16" y="42" width="32" height="40" rx="2" fill="#F7F6F0" stroke="#B7C9A8" strokeWidth="1.5" />
              <rect x="64" y="42" width="38" height="40" rx="2" fill="#EDF2E8" stroke="#173F35" strokeWidth="1.5" />
              {/* Waiting colour-coded packages */}
              <rect x="70" y="64" width="12" height="14" rx="2" fill="#D77B55" />
              <rect x="85" y="60" width="12" height="18" rx="2" fill="#173F35" />
              <text x="59" y="102" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#202622" fontWeight="600">
                BENGALURU HUB
              </text>
            </g>

            {/* Right Distribution Centre (Hyderabad Hub) */}
            <g transform="translate(756, 118)">
              <rect x="0" y="18" width="118" height="64" rx="4" fill="#FFFFFF" stroke="#173F35" strokeWidth="2.2" />
              <polygon points="-6,20 59,-8 124,20" fill="#D77B55" />
              <rect x="18" y="42" width="36" height="40" rx="2" fill="#FAF0EB" stroke="#D77B55" strokeWidth="1.5" />
              <rect x="66" y="42" width="34" height="40" rx="2" fill="#EDF2E8" stroke="#173F35" strokeWidth="1.5" />
              <text x="59" y="102" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono, monospace" fill="#202622" fontWeight="600">
                HYDERABAD HUB
              </text>
            </g>

            {/* Animated Highway Route */}
            <line x1="168" y1="196" x2="750" y2="196" stroke="#D5D2C7" strokeWidth="8" strokeLinecap="round" />
            <line
              x1="168"
              y1="196"
              x2="750"
              y2="196"
              stroke="#173F35"
              strokeWidth="2.5"
              strokeDasharray="10 10"
              className="cl-animated-route"
            />

            {/* Illustrated Moving CargoLoop Truck (Centre) */}
            <g transform="translate(345, 108)" className="cl-truck-body-bounce">
              <rect x="0" y="8" width="150" height="64" rx="5" fill="#FFFFFF" stroke="#173F35" strokeWidth="2.4" />
              {/* Colour-coded pooled cargo inside */}
              <rect x="8" y="20" width="36" height="44" rx="3" fill="#202622" />
              <rect x="48" y="20" width="44" height="44" rx="3" fill="#173F35" />
              <rect x="96" y="20" width="46" height="44" rx="3" fill="#D77B55" />
              <text x="26" y="46" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">A</text>
              <text x="70" y="46" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">B</text>
              <text x="119" y="46" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace">REV</text>
              {/* Forest Green Cab */}
              <path d="M154 22 H190 C198 22 204 28 208 38 L215 54 V72 H154 Z" fill="#173F35" />
              <path d="M172 28 H189 C194 28 197 32 200 38 L204 48 H172 Z" fill="#EDF2E8" />
              {/* Wheels */}
              <circle cx="36" cy="78" r="11" fill="#202622" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="122" cy="78" r="11" fill="#202622" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="186" cy="78" r="11" fill="#202622" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </section>

      {/* Signature Interactive Storytelling: One Truck. Endless Possibilities. */}
      <section className="bg-white border-y border-[#E3E1D8] py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#173F35]">
              INTERACTIVE JOURNEY
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#202622]">
              One Truck. Endless Possibilities.
            </h2>
          </div>

          {/* 6 Stage Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {STORY_STAGES.map((st, idx) => (
              <button
                key={st.step}
                onClick={() => setStageIdx(idx)}
                className={`p-3 rounded-[8px] border text-left transition ${
                  stageIdx === idx
                    ? 'bg-[#173F35] text-white border-[#173F35]'
                    : 'bg-[#F7F6F0] text-[#5A635D] border-[#E3E1D8] hover:border-[#173F35]'
                }`}
              >
                <div className="font-mono text-[10px] opacity-75">0{st.step}</div>
                <div className="text-xs font-semibold mt-0.5 leading-snug">{st.title}</div>
              </button>
            ))}
          </div>

          {/* Interactive Cutaway Truck Container Visual */}
          <div className="bg-[#F7F6F0] border border-[#E3E1D8] rounded-[12px] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="font-display font-bold text-lg text-[#202622]">{stage.title}</div>
              {stage.qrVerified && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#173F35] bg-[#EDF2E8] px-3 py-1 rounded-[6px] border border-[#B7C9A8]">
                  <ShieldCheck className="w-4 h-4" /> QR Custody Verified
                </span>
              )}
            </div>

            {/* Cutaway Truck Silhouette */}
            <div className="flex items-end gap-2 max-w-2xl mx-auto pt-2">
              {/* Cargo Container */}
              <div className="flex-1 h-28 bg-white border-2 border-[#173F35] rounded-[8px] p-2 flex items-stretch gap-1.5 overflow-hidden">
                {stage.boxes.map((b, i) => (
                  <div
                    key={i}
                    className="rounded-[5px] text-white font-mono text-[11px] font-semibold flex items-center justify-center transition-all duration-500"
                    style={{ width: `${b.w}%`, backgroundColor: b.color }}
                  >
                    {b.label}
                  </div>
                ))}
              </div>
              {/* Truck Cab */}
              <div className="w-20 h-20 bg-[#173F35] rounded-tr-[14px] rounded-br-[6px] rounded-tl-[4px] p-2 flex flex-col justify-between shrink-0">
                <div className="w-full h-8 bg-[#EDF2E8] rounded-tr-[8px] rounded-[2px]" />
                <div className="w-3 h-2 bg-[#D77B55] rounded-[1px] self-end" />
              </div>
            </div>

            <p className="text-sm text-[#5A635D] text-center">{stage.caption}</p>
          </div>
        </div>
      </section>

      {/* Clean Visual Role Entry Footer */}
      <footer className="bg-[#173F35] text-[#F7F6F0]">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <BrandMark dark />
            <p className="text-sm text-[#B7C9A8]">Choose a workspace to explore CargoLoop live.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onEnterApp('customer')}
              className="px-4 py-2.5 rounded-[8px] bg-[#F7F6F0] text-[#173F35] font-semibold text-xs hover:bg-white transition inline-flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4" /> Customer
            </button>
            <button
              onClick={() => onEnterApp('company')}
              className="px-4 py-2.5 rounded-[8px] bg-[#23584B] text-[#F7F6F0] font-semibold text-xs border border-[#B7C9A8]/30 hover:bg-[#102E27] transition inline-flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4" /> Company
            </button>
            <button
              onClick={() => onEnterApp('transporter')}
              className="px-4 py-2.5 rounded-[8px] bg-[#D77B55] text-white font-semibold text-xs hover:opacity-90 transition inline-flex items-center gap-1.5"
            >
              <Truck className="w-4 h-4" /> Transporter
            </button>
            <button
              onClick={() => onEnterApp('transporter', 'security')}
              className="px-4 py-2.5 rounded-[8px] bg-transparent text-[#F7F6F0] font-semibold text-xs border border-[#B7C9A8]/40 hover:bg-[#23584B] transition inline-flex items-center gap-1.5"
            >
              <QrCode className="w-4 h-4" /> QR Demo
            </button>
            <button
              onClick={() => onEnterApp('company', 'reverse')}
              className="px-4 py-2.5 rounded-[8px] bg-transparent text-[#F7F6F0] font-semibold text-xs border border-[#B7C9A8]/40 hover:bg-[#23584B] transition inline-flex items-center gap-1.5"
            >
              <Recycle className="w-4 h-4" /> Reverse
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
