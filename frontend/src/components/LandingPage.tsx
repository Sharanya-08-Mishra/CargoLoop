import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldAlert,
  QrCode,
  Recycle,
  Route,
  Truck,
  Building2,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import BrandMark from './BrandMark';
import CraneContainerHero from './CraneContainerHero';

interface LandingPageProps {
  onEnterApp: (role: 'customer' | 'company' | 'transporter' | 'admin' | 'business', initialTab?: string) => void;
}

const SUITE_TABS = [
  {
    id: 'matching',
    label: 'Smart Matching',
    icon: Sparkles,
    eyebrow: 'CAPACITY OPTIMIZATION',
    title: 'Match partial loads to underutilized trucks in seconds.',
    points: [
      'Filters by route corridor, weight, volume, cargo type, and deadline',
      'Prevents overbooking with live SQLite capacity deduction',
      '18% backhaul discount on empty return journeys',
    ],
    cta: 'Open Company Dashboard',
    targetRole: 'company' as const,
    targetTab: 'company',
    preview: (
      <div className="bg-[#F7F6F0] border border-[#E3E1D8] rounded-[10px] p-5 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-semibold text-[#173F35]">BLR → HYD · 1,850 KG</span>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35]">81.3% MATCH</span>
        </div>
        <div className="bg-white border border-[#E3E1D8] rounded-[8px] p-4 flex items-center justify-between">
          <div>
            <div className="font-mono font-bold text-sm text-[#202622]">TRK-102</div>
            <div className="text-xs text-[#5A635D]">4,200 kg spare · Return Journey</div>
          </div>
          <div className="text-right">
            <div className="font-mono font-bold text-sm text-[#173F35]">₹7,800</div>
            <div className="text-[11px] text-[#D77B55]">Save ₹4,600 · 148 kg CO₂</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'journey',
    label: 'Journey Intelligence',
    icon: Route,
    eyebrow: 'PREDICTIVE POOLING',
    title: 'Predict return loads before the truck even finishes unloading.',
    points: [
      'Pools compatible shipments from multiple businesses into one truck',
      'Enforces refrigeration, fragile, and hazardous separation rules',
      'Calculates net profit after detour diesel and handling costs',
    ],
    cta: 'Open Journey Intelligence',
    targetRole: 'transporter' as const,
    targetTab: 'journey',
    preview: (
      <div className="bg-[#F7F6F0] border border-[#E3E1D8] rounded-[10px] p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#202622] font-semibold">TRK-102 UTILIZATION LIFT</span>
          <span className="text-[#173F35] font-bold">48% → 71%</span>
        </div>
        <div className="w-full h-8 bg-white rounded-[6px] border border-[#E3E1D8] p-1 flex gap-1">
          <div className="w-[48%] bg-[#202622] rounded-[3px] text-[10px] font-mono text-white flex items-center justify-center">Base</div>
          <div className="w-[23%] bg-[#173F35] rounded-[3px] text-[10px] font-mono text-white flex items-center justify-center">Pooled</div>
          <div className="w-[15%] bg-[#D77B55] rounded-[3px] text-[10px] font-mono text-white flex items-center justify-center">Reverse</div>
        </div>
        <div className="text-xs text-[#5A635D] font-mono">Net Profit: +₹10,613 · Live Open-Meteo weather checked</div>
      </div>
    ),
  },
  {
    id: 'security',
    label: 'QR Security',
    icon: QrCode,
    eyebrow: 'INDIVIDUAL PACKAGE IDENTITY',
    title: 'Block wrong-truck loading before departure.',
    points: [
      'Every individual package carries a privacy-safe ID-only QR code',
      'Loading scans automatically reject mismatched vehicles',
      '7-stage custody timeline closed with 6-digit OTP verification',
    ],
    cta: 'Test Wrong-Truck Demo',
    targetRole: 'transporter' as const,
    targetTab: 'security',
    preview: (
      <div className="bg-[#FEF2F2] border border-red-200 rounded-[10px] p-5 space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#B91C1C]">
          <ShieldAlert className="w-4 h-4" /> WRONG VEHICLE BLOCKED · EM-PKG-0042
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="bg-white p-3 rounded-[6px] border border-[#E3E1D8]">
            <div className="text-[#5A635D]">Assigned</div>
            <div className="font-mono font-bold text-[#173F35]">TRK-102 (HYD)</div>
          </div>
          <div className="bg-white p-3 rounded-[6px] border border-red-200">
            <div className="text-[#B91C1C]">Scanned</div>
            <div className="font-mono font-bold text-[#B91C1C]">TRK-108 (MAA)</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'reverse',
    label: 'Reverse Logistics',
    icon: Recycle,
    eyebrow: 'CIRCULAR SUPPLY CHAIN',
    title: 'Fill empty backhauls with returns and reusable packaging.',
    points: [
      'Supports e-commerce returns, HDPE crates, pallets, and recyclables',
      'Built-in non-hazardous safety confirmation guardrail',
      'Coexists seamlessly with forward commercial cargo',
    ],
    cta: 'Explore Marketplace',
    targetRole: 'company' as const,
    targetTab: 'reverse',
    preview: (
      <div className="bg-[#F7F6F0] border border-[#E3E1D8] rounded-[10px] p-5 space-y-2.5 text-xs">
        <div className="bg-white p-3 rounded-[8px] border border-[#E3E1D8] flex justify-between items-center">
          <span className="font-medium text-[#202622]">Reusable HDPE Crates (HYD → PNQ)</span>
          <span className="font-mono text-[#173F35] bg-[#EDF2E8] px-2 py-0.5 rounded">TRK-309</span>
        </div>
        <div className="bg-white p-3 rounded-[8px] border border-[#E3E1D8] flex justify-between items-center">
          <span className="font-medium text-[#202622]">Returned Diagnostics Kits (PNQ → BOM)</span>
          <span className="font-mono text-[#D77B55] bg-[#FAF0EB] px-2 py-0.5 rounded">Open</span>
        </div>
      </div>
    ),
  },
  {
    id: 'twin',
    label: 'Digital Twin',
    icon: Zap,
    eyebrow: 'RESILIENT NETWORK',
    title: 'Simulate breakdowns and redistribute cargo safely.',
    points: [
      '5 isolated scenarios: breakdown, closure, cancellation, surge, delay',
      'Matches affected shipments to nearest backup trucks with spare space',
      'Requires QR verification before confirming emergency transfers',
    ],
    cta: 'Open Simulation Lab',
    targetRole: 'transporter' as const,
    targetTab: 'journey',
    preview: (
      <div className="bg-[#FAF0EB] border border-[#D77B55]/40 rounded-[10px] p-5 space-y-2.5 text-xs">
        <div className="font-mono font-semibold text-[#202622]">BREAKDOWN SIMULATION · TRK-309</div>
        <div className="bg-white p-3 rounded-[8px] border border-[#E3E1D8] flex justify-between items-center">
          <span className="text-[#5A635D]">Backup Dispatched</span>
          <span className="font-mono font-bold text-[#173F35]">TRK-205 · QR Transfer</span>
        </div>
      </div>
    ),
  },
];

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [activeSuite, setActiveSuite] = useState(SUITE_TABS[0].id);
  const currentTab = SUITE_TABS.find((t) => t.id === activeSuite) || SUITE_TABS[0];

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202622]">
      {/* Navigation */}
      <header className="sticky top-0 z-30 bg-[#F7F6F0]/95 backdrop-blur border-b border-[#E3E1D8]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <BrandMark />

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A635D]">
            <a href="#suite" className="hover:text-[#173F35] transition">Platform</a>
            <a href="#workflow" className="hover:text-[#173F35] transition">How It Works</a>
            <a href="#roles" className="hover:text-[#173F35] transition">Workspaces</a>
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

      {/* PRESERVED Editorial Split-Screen Hero + Crane-Drop Container */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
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
                onClick={() => onEnterApp('customer')}
                className="cl-btn-secondary px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Track a package <ArrowUpRight className="w-4 h-4 text-[#5A635D]" />
              </button>
            </div>

            <div className="pt-4 border-t border-[#E3E1D8] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#5A635D]">
              <span className="font-mono">NO WASTED MILES.</span>
              <span className="font-mono">NO LOST CARGO.</span>
              <span className="font-mono text-[#173F35]">BLR · HYD · MAA · PNQ · BOM</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CraneContainerHero />
          </div>
        </div>
      </section>

      {/* Shiprocket-Inspired Corridor Strip */}
      <section className="bg-white border-y border-[#E3E1D8] py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#5A635D]">
          <span>ACTIVE CORRIDORS: BENGALURU · HYDERABAD · CHENNAI · PUNE · MUMBAI</span>
          <span className="text-[#173F35] font-semibold">OSRM ROUTING · OPEN-METEO WEATHER · GEMINI CARGOPILOT</span>
        </div>
      </section>

      {/* Shiprocket-Inspired Interactive Tabbed Logistics Suite */}
      <section id="suite" className="max-w-7xl mx-auto px-6 py-20 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#173F35]">
            ALL-IN-ONE LOGISTICS PLATFORM
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#202622]">
            Everything your supply chain needs in one loop.
          </h2>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="flex flex-wrap gap-2">
          {SUITE_TABS.map((t) => {
            const Icon = t.icon;
            const active = activeSuite === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveSuite(t.id)}
                className={`px-4 py-2.5 rounded-[8px] text-xs font-semibold border transition inline-flex items-center gap-2 ${
                  active
                    ? 'bg-[#173F35] text-white border-[#173F35]'
                    : 'bg-white text-[#5A635D] border-[#E3E1D8] hover:border-[#173F35] hover:text-[#202622]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Showcase Card */}
        <div className="bg-white border border-[#E3E1D8] rounded-[12px] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D77B55]">
              {currentTab.eyebrow}
            </div>
            <h3 className="font-display text-2xl font-bold text-[#202622] leading-snug">
              {currentTab.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5A635D]">
              {currentTab.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#173F35] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onEnterApp(currentTab.targetRole, currentTab.targetTab)}
              className="cl-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-1.5 mt-2"
            >
              {currentTab.cta} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="lg:col-span-6">{currentTab.preview}</div>
        </div>
      </section>

      {/* 3-Step Visual Flow */}
      <section id="workflow" className="bg-white border-y border-[#E3E1D8] py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202622]">
            From pickup to OTP delivery in three steps.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '01', title: 'Register & Generate QR', desc: 'Companies post shipments or reverse cargo; every package receives a unique QR identity.' },
              { n: '02', title: 'Match & Pool Capacity', desc: 'Transporters fill unused outbound and return truck space with compatible, profitable loads.' },
              { n: '03', title: 'Verify & Deliver', desc: 'QR loading gates block misrouting; customers track live on the India map and confirm via OTP.' },
            ].map((s) => (
              <div key={s.n} className="p-6 rounded-[10px] bg-[#F7F6F0] border border-[#E3E1D8] space-y-2">
                <span className="font-mono text-xs font-bold text-[#D77B55]">STEP {s.n}</span>
                <h3 className="font-display font-bold text-base text-[#202622]">{s.title}</h3>
                <p className="text-xs text-[#5A635D] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Every Role (Customer | Company | Transporter) */}
      <section id="roles" className="max-w-7xl mx-auto px-6 py-20 space-y-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202622]">
          Three connected workspaces. One live database.
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              role: 'customer' as const,
              icon: ShoppingBag,
              title: 'Customer',
              desc: 'Track individual packages on the India map, view custody history, and confirm delivery with OTP.',
              cta: 'Open Customer Portal',
            },
            {
              role: 'company' as const,
              icon: Building2,
              title: 'Company',
              desc: 'Register products, find compatible vehicles, pool cargo, and post reverse logistics requests.',
              cta: 'Open Company Portal',
            },
            {
              role: 'transporter' as const,
              icon: Truck,
              title: 'Transporter',
              desc: 'Use Journey Intelligence, verify QR loading, run Digital Twin simulations, and recover cargo.',
              cta: 'Open Transporter Portal',
            },
          ].map((card) => (
            <div key={card.role} className="bg-white border border-[#E3E1D8] rounded-[10px] p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-[8px] bg-[#EDF2E8] text-[#173F35] flex items-center justify-center">
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#202622]">{card.title}</h3>
                <p className="text-xs text-[#5A635D] leading-relaxed">{card.desc}</p>
              </div>
              <button
                onClick={() => onEnterApp(card.role)}
                className="cl-btn-secondary w-full py-2 text-xs inline-flex items-center justify-center gap-1.5"
              >
                {card.cta} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Forest Green Footer */}
      <footer className="bg-[#173F35] text-[#F7F6F0]">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <BrandMark dark />
            <p className="text-xs text-[#B7C9A8]">No wasted miles. No lost cargo. · Team Techx · WOXHACK 2026</p>
          </div>
          <button
            onClick={() => onEnterApp('company')}
            className="px-5 py-2.5 rounded-[8px] bg-[#F7F6F0] text-[#173F35] font-semibold text-xs hover:bg-white transition inline-flex items-center gap-1.5 self-start sm:self-center"
          >
            Launch CargoLoop <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
