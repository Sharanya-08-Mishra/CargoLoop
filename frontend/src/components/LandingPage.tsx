import { useState, useEffect } from 'react';
import {
  Truck,
  ShieldCheck,
  Recycle,
  ArrowRight,
  PackageCheck,
  Leaf,
  QrCode,
  Sparkles,
  CheckCircle2,
  Building2,
  BarChart3,
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: (role: 'business' | 'transporter' | 'admin', initialTab?: string) => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [simStep, setSimStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSimStep((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const simStates = [
    {
      badge: 'Before CargoLoop',
      title: 'TRK-102 returning empty from Bengaluru → Hyderabad',
      fillPct: 18,
      co2: '0 kg avoided',
      revenue: '₹0 extra revenue',
      statusColor: 'text-orange-600 bg-orange-50 border-orange-200',
      barColor: 'bg-orange-400',
    },
    {
      badge: 'Smart Matching Active',
      title: 'Matched 2 compatible shipments + reverse packaging crates',
      fillPct: 68,
      co2: '148 kg CO₂ avoided',
      revenue: '+₹7,800 earned',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      barColor: 'bg-emerald-500',
    },
    {
      badge: 'QR Verified & Optimized',
      title: 'Every individual package QR-verified for TRK-102 — zero misrouting',
      fillPct: 89,
      co2: '214 kg CO₂ avoided',
      revenue: '+₹12,400 earned',
      statusColor: 'text-emerald-800 bg-emerald-100 border-emerald-300',
      barColor: 'bg-emerald-600',
    },
  ];

  const current = simStates[simStep];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0F172A] flex items-center justify-center text-emerald-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-lg tracking-tight text-[#0F172A]">
                CargoLoop
              </span>
              <span className="ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                WOXHACK 2026
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#problem" className="hover:text-[#0F172A] transition">Problem</a>
            <a href="#how-it-works" className="hover:text-[#0F172A] transition">How It Works</a>
            <a href="#features" className="hover:text-[#0F172A] transition">Capabilities</a>
            <a href="#impact" className="hover:text-[#0F172A] transition">Sustainability</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onEnterApp('transporter')}
              className="text-sm font-medium text-slate-700 hover:text-[#0F172A] px-3 py-2"
            >
              Transporter Portal
            </button>
            <button
              onClick={() => onEnterApp('business')}
              className="text-sm font-semibold bg-[#0F172A] text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition flex items-center gap-1.5"
            >
              Launch Platform <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-700">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            Intelligent Capacity Optimization & Individual Package Security
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1]">
            No wasted miles.
            <br />
            <span className="text-emerald-600">No lost cargo.</span>
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            CargoLoop connects shippers with underutilized and empty-returning trucks across India,
            streamlines reverse logistics, and protects every individual package with QR-verified
            chain-of-custody and instant misrouting prevention.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onEnterApp('business')}
              className="px-5 py-3 rounded-xl bg-[#0F172A] text-white font-semibold text-sm hover:bg-slate-800 transition shadow-sm flex items-center gap-2"
            >
              <Building2 className="w-4 h-4 text-emerald-400" />
              Enter as Business / Shipper
            </button>
            <button
              onClick={() => onEnterApp('transporter')}
              className="px-5 py-3 rounded-xl bg-white text-[#0F172A] font-semibold text-sm border border-slate-300 hover:border-slate-400 transition shadow-sm flex items-center gap-2"
            >
              <Truck className="w-4 h-4 text-emerald-600" />
              Enter as Transporter
            </button>
            <button
              onClick={() => onEnterApp('admin', 'security')}
              className="px-5 py-3 rounded-xl bg-emerald-50 text-emerald-800 font-semibold text-sm border border-emerald-200 hover:bg-emerald-100 transition flex items-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              Try Wrong-Truck Demo
            </button>
          </div>
        </div>

        {/* Interactive Animated Logistics Visualization */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${current.statusColor}`}>
                {current.badge}
              </span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    onClick={() => setSimStep(i)}
                    className={`h-2 rounded-full transition-all ${
                      simStep === i ? 'w-6 bg-[#0F172A]' : 'w-2 bg-slate-300'
                    }`}
                    aria-label={`Step ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">{current.title}</h3>
              <p className="text-xs text-slate-500 mt-1">
                Corridor: Bengaluru → Anantapur → Kurnool → Hyderabad (570 km)
              </p>
            </div>

            {/* Visual Truck Cargo Bay */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>TRK-102 Cargo Bay Utilization</span>
                <span className="text-[#0F172A] font-bold">{current.fillPct}% Filled</span>
              </div>

              <div className="w-full h-12 bg-white rounded-lg border border-slate-300 p-1.5 flex gap-1.5 overflow-hidden">
                <div className="h-full w-[18%] bg-slate-700 rounded flex items-center justify-center text-[10px] font-bold text-white">
                  Base
                </div>
                <div
                  className={`h-full rounded flex items-center justify-center text-[10px] font-bold text-white transition-all duration-700 ${
                    simStep >= 1 ? 'w-[50%] bg-emerald-500 opacity-100' : 'w-0 opacity-0'
                  }`}
                >
                  {simStep >= 1 && 'Matched Shipments'}
                </div>
                <div
                  className={`h-full rounded flex items-center justify-center text-[10px] font-bold text-white transition-all duration-700 ${
                    simStep >= 2 ? 'w-[21%] bg-emerald-700 opacity-100' : 'w-0 opacity-0'
                  }`}
                >
                  {simStep >= 2 && 'Reverse'}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <div className="text-[11px] text-slate-500">Environmental Impact</div>
                  <div className="text-sm font-bold text-emerald-700 mt-0.5">{current.co2}</div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-slate-200">
                  <div className="text-[11px] text-slate-500">Transporter Earnings</div>
                  <div className="text-sm font-bold text-[#0F172A] mt-0.5">{current.revenue}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Live SQLite-backed matching engine
              </span>
              <button
                onClick={() => onEnterApp('admin', 'analytics')}
                className="font-semibold text-[#0F172A] hover:text-emerald-700 flex items-center gap-1"
              >
                View Live Analytics <BarChart3 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Features */}
      <section id="problem" className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Four interconnected logistics failures, solved in one loop.
            </h2>
            <p className="text-slate-600 mt-2">
              Over 30% of commercial highway miles are driven empty while individual packages are
              misrouted or lost at transit hubs.
            </p>
          </div>

          <div id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'Smart Capacity Matching',
                desc: 'Hard constraints + weighted scoring match shipments to underutilized trucks by route, weight, volume, and deadline.',
              },
              {
                icon: Recycle,
                title: 'Reverse Logistics',
                desc: 'Fill empty return journeys with returned goods, reusable crates, and recyclable packaging at lower freight cost.',
              },
              {
                icon: QrCode,
                title: 'Individual Package QR',
                desc: 'Every package gets its own QR identity and 7-step custody timeline—never just truck-level tracking.',
              },
              {
                icon: ShieldCheck,
                title: 'Misrouting Prevention',
                desc: 'Loading scans verify the assigned truck in real time and block wrong-vehicle loading before departure.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#0F172A]">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works & Sustainability */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Register Capacity & Shipments',
              desc: 'Transporters publish available truck space and return routes. Businesses register shipments and generate unique QR codes per package.',
            },
            {
              step: '02',
              title: 'Match & Consolidate',
              desc: 'CargoLoop scores compatible vehicles, prevents overbooking, and immediately updates remaining truck weight and volume.',
            },
            {
              step: '03',
              title: 'Scan, Verify & Recover',
              desc: 'Every handoff is QR-verified. Wrong-truck loads trigger instant security alerts, and missing packages enter the Cargo Recovery Centre.',
            },
          ].map((s) => (
            <div key={s.step} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-bold text-emerald-600 tracking-wider">STEP {s.step}</span>
              <h3 className="font-display font-bold text-lg text-[#0F172A] mt-2">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Sustainability CTA Banner */}
        <div
          id="impact"
          className="mt-12 bg-[#0F172A] text-white rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <PackageCheck className="w-4 h-4" />
              Ready for Live Demo
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Explore all 3 roles with realistic Indian logistics corridors.
            </h2>
            <p className="text-slate-300 text-sm">
              Switch seamlessly between Business, Transporter, and Administrator accounts—pre-seeded
              with Bengaluru, Hyderabad, Chennai, Pune, and Mumbai routes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onEnterApp('business')}
              className="px-5 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition"
            >
              Open Shipper Dashboard
            </button>
            <button
              onClick={() => onEnterApp('admin')}
              className="px-5 py-3 rounded-xl bg-slate-800 text-white font-semibold text-sm border border-slate-700 hover:bg-slate-700 transition"
            >
              Open Admin Control Tower
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
