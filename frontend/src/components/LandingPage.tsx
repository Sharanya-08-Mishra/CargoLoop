import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Truck,
  Building2,
  ShoppingBag,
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

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [trackInput, setTrackInput] = useState('EM-PKG-0042');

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

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A635D]" aria-label="Primary">
            <a href="#how-it-works" className="hover:text-[#173F35] transition">How It Works</a>
            <a href="#workspaces" className="hover:text-[#173F35] transition">Workspaces</a>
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

      <main>
        {/* PRESERVED Hero Section */}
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

          {/* Clean Package Tracking Bar */}
          <form
            onSubmit={handleTrackSubmit}
            className="mt-14 bg-white border border-[#E3E1D8] rounded-[10px] p-2.5 sm:p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-xl mx-auto"
          >
            <div className="flex items-center gap-2.5 flex-1 px-2.5">
              <Search className="w-4 h-4 text-[#173F35] shrink-0" />
              <input
                value={trackInput}
                onChange={(e) => setTrackInput(e.target.value)}
                placeholder="Track a package (e.g. EM-PKG-0042)"
                aria-label="Package tracking ID"
                className="w-full text-sm font-mono text-[#202622] bg-transparent focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="cl-btn-primary px-5 py-2.5 text-xs inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              Track Package <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </section>

        {/* Section 1: Clean 3-Pillar Editorial Explanation */}
        <section id="how-it-works" className="bg-white border-y border-[#E3E1D8] py-20">
          <div className="max-w-7xl mx-auto px-6 space-y-12">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#173F35]">
                HOW CARGOLOOP WORKS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#202622] mt-2 leading-tight">
                Shared freight capacity. Verified down to the box.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              <article className="border-t-2 border-[#173F35] pt-6 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#173F35]">01</div>
                <h3 className="font-display text-lg font-bold text-[#202622]">
                  Fill empty return miles
                </h3>
                <p className="text-sm text-[#5A635D] leading-relaxed">
                  Match business shipments and reverse logistics onto trucks already travelling the corridor—cutting freight cost and deadhead emissions.
                </p>
              </article>

              <article className="border-t-2 border-[#D77B55] pt-6 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#D77B55]">02</div>
                <h3 className="font-display text-lg font-bold text-[#202622]">
                  Pool cargo safely
                </h3>
                <p className="text-sm text-[#5A635D] leading-relaxed">
                  Combine compatible loads from multiple companies into one vehicle while blocking unsafe cargo mixes and unprofitable detours.
                </p>
              </article>

              <article className="border-t-2 border-[#202622] pt-6 space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#202622]">03</div>
                <h3 className="font-display text-lg font-bold text-[#202622]">
                  Verify every package
                </h3>
                <p className="text-sm text-[#5A635D] leading-relaxed">
                  Every individual package carries a QR identity that prevents wrong-truck loading, tracks custody, and closes delivery with OTP.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Section 2: Three Connected Workspaces */}
        <section id="workspaces" className="max-w-7xl mx-auto px-6 py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#173F35]">
                BUILT FOR EVERY ROLE
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#202622] mt-2">
                Three workspaces. One live network.
              </h2>
            </div>
            <p className="text-xs font-mono text-[#5A635D]">
              BENGALURU · HYDERABAD · CHENNAI · PUNE · MUMBAI
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                role: 'customer' as const,
                icon: ShoppingBag,
                title: 'Customer',
                desc: 'Track individual orders on the India map, view delivery progress, and verify handover with OTP.',
                cta: 'Open Customer',
              },
              {
                role: 'company' as const,
                icon: Building2,
                title: 'Company',
                desc: 'Register products, match compatible trucks, pool space, and manage reverse logistics.',
                cta: 'Open Company',
              },
              {
                role: 'transporter' as const,
                icon: Truck,
                title: 'Transporter',
                desc: 'Optimize return journeys, scan package QR codes at loading, and simulate breakdowns.',
                cta: 'Open Transporter',
              },
            ].map((item) => (
              <div
                key={item.role}
                className="bg-white border border-[#E3E1D8] rounded-[10px] p-7 flex flex-col justify-between gap-6 hover:border-[#173F35] transition"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-[8px] bg-[#EDF2E8] text-[#173F35] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#202622]">{item.title}</h3>
                  <p className="text-sm text-[#5A635D] leading-relaxed">{item.desc}</p>
                </div>
                <button
                  onClick={() => onEnterApp(item.role)}
                  className="cl-btn-secondary w-full py-2.5 text-xs inline-flex items-center justify-center gap-1.5"
                >
                  {item.cta} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Minimal Forest Green Footer */}
      <footer className="bg-[#173F35] text-[#F7F6F0]">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <BrandMark dark />
          <p className="text-xs font-mono text-[#B7C9A8]">
            No wasted miles. No lost cargo. · Team Techx · WOXHACK 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
