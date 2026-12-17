import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Check,
  QrCode,
  ShieldCheck,
  Recycle,
  Truck,
  Building2,
  ShoppingBag,
  Package,
  KeyRound,
} from 'lucide-react';
import BrandMark from './BrandMark';
import CraneContainerHero from './CraneContainerHero';

interface LandingPageProps {
  onEnterApp: (
    role: 'customer' | 'company' | 'transporter' | 'admin' | 'business',
    initialTab?: string,
    packageCode?: string
  ) => void;
}

const POOL_COMPANIES = [
  { id: 'A', name: 'Company A', cargo: 'Smart Meters', kg: 200, color: '#173F35' },
  { id: 'B', name: 'Company B', cargo: 'Edge Routers', kg: 300, color: '#D77B55' },
  { id: 'C', name: 'Company C', cargo: 'Reusable Crates', kg: 250, color: '#7D9B76' },
];

const PACKAGE_STAGES = [
  { id: 1, label: 'Collection', icon: Package, note: 'Picked up at origin warehouse and tagged.' },
  { id: 2, label: 'QR Verification', icon: QrCode, note: 'Privacy-safe ID-only QR code generated & scanned.' },
  { id: 3, label: 'Loading', icon: ShieldCheck, note: 'Loading gate verifies the exact assigned truck.' },
  { id: 4, label: 'Transportation', icon: Truck, note: 'Tracked along Indian highway corridors.' },
  { id: 5, label: 'Delivery', icon: ShoppingBag, note: 'Arrives at destination hub with full custody log.' },
  { id: 6, label: 'OTP Confirmation', icon: KeyRound, note: '6-digit OTP closes delivery securely.' },
];

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [trackInput, setTrackInput] = useState('EM-PKG-0042');
  const [storyStep, setStoryStep] = useState(2);
  const [selectedPool, setSelectedPool] = useState<string[]>(['A', 'B']);
  const [pkgStage, setPkgStage] = useState(2);

  const togglePool = (id: string) => {
    setSelectedPool((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pooledKg = POOL_COMPANIES.filter((c) => selectedPool.includes(c.id)).reduce((a, c) => a + c.kg, 0);
  const spareKg = 1000 - pooledKg;

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = trackInput.trim().toUpperCase() || 'EM-PKG-0042';
    onEnterApp('customer', 'customer', code);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202622]">
      {/* Navigation */}
      <header className="sticky top-0 z-30 bg-[#F7F6F0]/95 backdrop-blur border-b border-[#E3E1D8]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <BrandMark />

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A635D]">
            <a href="#one-truck" className="hover:text-[#173F35] transition">Journey</a>
            <a href="#pooling" className="hover:text-[#173F35] transition">Cargo Pooling</a>
            <a href="#package-story" className="hover:text-[#173F35] transition">Package Story</a>
            <a href="#reverse" className="hover:text-[#173F35] transition">Reverse</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onEnterApp('customer')}
              className="hidden sm:inline-flex text-sm font-medium text-[#202622] hover:text-[#173F35] px-3 py-2 transition"
            >
              Track Order
            </button>
            <button
              onClick={() => onEnterApp('company')}
              className="cl-btn-primary px-4 py-2 text-sm inline-flex items-center gap-1.5"
            >
              Open Dashboard <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* PRESERVED Hero Section (Exact two lines + Crane-Drop Container) */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#173F35]">
              SMARTER LOGISTICS. SAFER CARGO.
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#202622] leading-[1.06]">
              Every mile matters.
              <br />
              Every package counts.
            </h1>

            <p className="text-base sm:text-lg text-[#5A635D] leading-relaxed max-w-xl">
              CargoLoop connects unused vehicle capacity with businesses that need transportation,
              while keeping every individual package traceable from pickup to delivery.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onEnterApp('company')}
                className="cl-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Find a vehicle <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onEnterApp('transporter')}
                className="cl-btn-secondary px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Explore platform <ArrowUpRight className="w-4 h-4 text-[#5A635D]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CraneContainerHero />
          </div>
        </div>

        {/* Prominent Functional Package Tracking Bar */}
        <form
          onSubmit={handleTrackSubmit}
          className="mt-12 bg-white border border-[#E3E1D8] rounded-[12px] p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl mx-auto shadow-sm"
        >
          <div className="flex items-center gap-2.5 flex-1 px-2">
            <Search className="w-4 h-4 text-[#173F35] shrink-0" />
            <input
              value={trackInput}
              onChange={(e) => setTrackInput(e.target.value)}
              placeholder="Enter Package ID (e.g. EM-PKG-0042)"
              className="w-full text-sm font-mono text-[#202622] bg-transparent focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="cl-btn-primary px-5 py-2.5 text-xs inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            Track My Package <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      </section>

      {/* Section A — One Truck. Endless Possibilities. */}
      <section id="one-truck" className="bg-white border-y border-[#E3E1D8] py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#202622]">
              One Truck. Endless Possibilities.
            </h2>
            <p className="text-sm text-[#5A635D]">Click each stage to watch an empty return trip transform.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { i: 0, label: '1. Empty Return', pct: 18 },
              { i: 1, label: '2. Return Cargo Found', pct: 46 },
              { i: 2, label: '3. Multi-Company Pool', pct: 76 },
              { i: 3, label: '4. Optimized Route', pct: 88 },
            ].map((s) => (
              <button
                key={s.i}
                onClick={() => setStoryStep(s.i)}
                className={`p-3.5 rounded-[10px] border text-left transition ${
                  storyStep === s.i
                    ? 'bg-[#173F35] text-white border-[#173F35]'
                    : 'bg-[#F7F6F0] text-[#5A635D] border-[#E3E1D8] hover:border-[#173F35]'
                }`}
              >
                <div className="text-xs font-semibold">{s.label}</div>
                <div className="font-mono text-[11px] opacity-80 mt-0.5">{s.pct}% filled</div>
              </button>
            ))}
          </div>

          {/* Illustrated Cutaway Truck */}
          <div className="bg-[#F7F6F0] border border-[#E3E1D8] rounded-[12px] p-8 flex flex-col items-center gap-6">
            <div className="flex items-end gap-2 w-full max-w-xl">
              <div className="flex-1 h-28 bg-white border-2 border-[#173F35] rounded-[8px] p-2 flex gap-1.5 overflow-hidden">
                <div className="w-[18%] bg-[#202622] rounded-[4px] text-white font-mono text-[10px] flex items-center justify-center">
                  Base
                </div>
                {storyStep >= 1 && (
                  <div className="w-[28%] bg-[#173F35] rounded-[4px] text-white font-mono text-[10px] flex items-center justify-center">
                    Return Load
                  </div>
                )}
                {storyStep >= 2 && (
                  <div className="w-[30%] bg-[#D77B55] rounded-[4px] text-white font-mono text-[10px] flex items-center justify-center">
                    Pooled Cargo
                  </div>
                )}
                {storyStep >= 3 && (
                  <div className="w-[14%] bg-[#7D9B76] rounded-[4px] text-white font-mono text-[10px] flex items-center justify-center">
                    Rev
                  </div>
                )}
              </div>
              <div className="w-20 h-20 bg-[#173F35] rounded-tr-[14px] rounded-br-[6px] p-2 flex flex-col justify-between shrink-0">
                <div className="w-full h-8 bg-[#EDF2E8] rounded-tr-[8px]" />
                <div className="w-3 h-2 bg-[#D77B55] self-end rounded-[1px]" />
              </div>
            </div>
            <div className="font-mono text-xs text-[#173F35]">
              {storyStep === 0 && 'TRK-102 unloaded in Bengaluru — 82% empty space available.'}
              {storyStep === 1 && 'CargoLoop predicts availability and matches Hyderabad-bound cargo.'}
              {storyStep === 2 && 'Compatible shipments from multiple companies share the same bay.'}
              {storyStep === 3 && 'Optimized NH-44 return route active · 88% utilized · Zero wasted miles.'}
            </div>
          </div>
        </div>
      </section>

      {/* Section B — Share the Space. Share the Savings. (Interactive Pooling Playground) */}
      <section id="pooling" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-3xl font-extrabold text-[#202622]">
              Share the Space. Share the Savings.
            </h2>
            <p className="text-sm text-[#5A635D]">
              Toggle companies below to watch their packages load into a 1,000 kg truck container.
            </p>
            <div className="space-y-2.5 pt-1">
              {POOL_COMPANIES.map((c) => {
                const active = selectedPool.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => togglePool(c.id)}
                    className={`w-full p-3.5 rounded-[10px] border flex items-center justify-between text-xs transition ${
                      active
                        ? 'bg-white border-[#173F35] shadow-sm'
                        : 'bg-[#F7F6F0] border-[#E3E1D8] opacity-70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-3.5 h-3.5 rounded-[3px]" style={{ backgroundColor: c.color }} />
                      <span className="font-semibold text-[#202622]">{c.name}</span>
                      <span className="text-[#5A635D]">· {c.cargo}</span>
                    </div>
                    <span className="font-mono font-semibold text-[#173F35] flex items-center gap-1.5">
                      {c.kg} kg {active && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E3E1D8] rounded-[12px] p-8 space-y-5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#202622] font-semibold">1,000 KG TRUCK CONTAINER</span>
              <span className="text-[#173F35] font-bold">{pooledKg} kg loaded · {spareKg} kg spare</span>
            </div>

            <div className="h-32 bg-[#F7F6F0] border-2 border-[#173F35] rounded-[8px] p-2.5 flex gap-2 overflow-hidden">
              {POOL_COMPANIES.filter((c) => selectedPool.includes(c.id)).map((c) => (
                <div
                  key={c.id}
                  className="rounded-[6px] text-white font-mono text-xs font-semibold flex flex-col items-center justify-center transition-all duration-300"
                  style={{ width: `${(c.kg / 1000) * 100}%`, backgroundColor: c.color }}
                >
                  <span>{c.name}</span>
                  <span className="text-[10px] opacity-90">{c.kg} kg</span>
                </div>
              ))}
              {spareKg > 0 && (
                <div
                  className="rounded-[6px] border-2 border-dashed border-[#B7C9A8] text-[#5A635D] font-mono text-[11px] flex items-center justify-center"
                  style={{ width: `${(spareKg / 1000) * 100}%` }}
                >
                  {spareKg} kg free
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section C — Every Package Has a Story. */}
      <section id="package-story" className="bg-white border-y border-[#E3E1D8] py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-[#202622]">
              Every Package Has a Story.
            </h2>
            <p className="text-sm text-[#5A635D]">Select any stage to see how individual packages stay protected.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {PACKAGE_STAGES.map((st, idx) => {
              const Icon = st.icon;
              const active = pkgStage === idx;
              return (
                <button
                  key={st.id}
                  onClick={() => setPkgStage(idx)}
                  className={`p-4 rounded-[10px] border text-center space-y-2 transition ${
                    active
                      ? 'bg-[#173F35] text-white border-[#173F35]'
                      : 'bg-[#F7F6F0] text-[#202622] border-[#E3E1D8] hover:border-[#173F35]'
                  }`}
                >
                  <Icon className="w-5 h-5 mx-auto" />
                  <div className="text-xs font-semibold">{st.label}</div>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-[10px] bg-[#EDF2E8] border border-[#B7C9A8] text-center text-sm font-medium text-[#173F35]">
            {PACKAGE_STAGES[pkgStage].note}
          </div>
        </div>
      </section>

      {/* Section D — Give Every Return Journey a Purpose. */}
      <section id="reverse" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-white border border-[#E3E1D8] rounded-[12px] p-8 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-3xl font-extrabold text-[#202622]">
              Give Every Return Journey a Purpose.
            </h2>
            <p className="text-sm text-[#5A635D]">
              Turn empty backhauls into circular supply chains for returns, reusable pallets, and recyclables.
            </p>
            <button
              onClick={() => onEnterApp('company', 'reverse')}
              className="cl-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-1.5"
            >
              Open Reverse Marketplace <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <svg viewBox="0 0 360 180" className="w-full max-w-sm h-auto" role="img" aria-label="Circular reverse logistics diagram">
              <path d="M70 50 H290" stroke="#173F35" strokeWidth="3" strokeDasharray="8 6" className="cl-animated-route" />
              <path d="M290 130 H70" stroke="#D77B55" strokeWidth="3" strokeDasharray="8 6" className="cl-animated-route" />
              <rect x="20" y="25" width="90" height="130" rx="8" fill="#EDF2E8" stroke="#173F35" strokeWidth="2" />
              <text x="65" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="#173F35" fontFamily="Manrope">Warehouse</text>
              <rect x="250" y="25" width="90" height="130" rx="8" fill="#FAF0EB" stroke="#D77B55" strokeWidth="2" />
              <text x="295" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="#D77B55" fontFamily="Manrope">Returns Hub</text>
              <text x="180" y="38" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#173F35">FORWARD CARGO →</text>
              <text x="180" y="150" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#D77B55">← RETURNS & PALLETS</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Section E — Built for Everyone. */}
      <section className="bg-white border-t border-[#E3E1D8] py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <h2 className="font-display text-3xl font-extrabold text-[#202622] text-center">
            Built for Everyone.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { role: 'customer' as const, icon: ShoppingBag, title: 'Customer', sub: 'Track your delivery.', cta: 'Open Customer' },
              { role: 'company' as const, icon: Building2, title: 'Company', sub: 'Find smarter shipping.', cta: 'Open Company' },
              { role: 'transporter' as const, icon: Truck, title: 'Transporter', sub: 'Make every mile count.', cta: 'Open Transporter' },
            ].map((c) => (
              <div key={c.role} className="p-6 rounded-[12px] bg-[#F7F6F0] border border-[#E3E1D8] flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-[10px] bg-[#173F35] text-white flex items-center justify-center">
                    <c.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#202622]">{c.title}</h3>
                  <p className="text-sm text-[#5A635D]">{c.sub}</p>
                </div>
                <button
                  onClick={() => onEnterApp(c.role)}
                  className="cl-btn-primary w-full py-2.5 text-xs inline-flex items-center justify-center gap-1.5"
                >
                  {c.cta} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#173F35] text-[#F7F6F0]">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <BrandMark dark />
          <div className="text-xs text-[#B7C9A8] font-mono">
            No wasted miles. No lost cargo. · Team Techx · WOXHACK 2026
          </div>
        </div>
      </footer>
    </div>
  );
}
