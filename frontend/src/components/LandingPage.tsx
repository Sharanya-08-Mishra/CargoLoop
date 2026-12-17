import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldAlert,
  QrCode,
  Recycle,
  Search,
  Truck,
  Building2,
  BarChart3,
} from 'lucide-react';
import BrandMark from './BrandMark';
import CraneContainerHero from './CraneContainerHero';

interface LandingPageProps {
  onEnterApp: (role: 'business' | 'transporter' | 'admin', initialTab?: string) => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202622]">
      {/* Navigation */}
      <header className="sticky top-0 z-30 bg-[#F7F6F0]/95 backdrop-blur border-b border-[#E3E1D8]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <BrandMark />

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A635D]">
            <a href="#empty-miles" className="hover:text-[#173F35] transition">The Problem</a>
            <a href="#matching" className="hover:text-[#173F35] transition">Matching</a>
            <a href="#security" className="hover:text-[#173F35] transition">Package Security</a>
            <a href="#reverse-recovery" className="hover:text-[#173F35] transition">Reverse & Recovery</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onEnterApp('transporter')}
              className="hidden sm:inline-flex text-sm font-medium text-[#202622] hover:text-[#173F35] px-3 py-2 transition"
            >
              Transporter Login
            </button>
            <button
              onClick={() => onEnterApp('business')}
              className="cl-btn-primary px-4 py-2 text-sm inline-flex items-center gap-1.5"
            >
              Open Dashboard <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Split-Screen Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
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
                onClick={() => onEnterApp('business')}
                className="cl-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Find a vehicle <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onEnterApp('admin', 'analytics')}
                className="cl-btn-secondary px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Explore platform <ArrowUpRight className="w-4 h-4 text-[#5A635D]" />
              </button>
            </div>

            <div className="pt-4 border-t border-[#E3E1D8] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#5A635D]">
              <span className="font-mono">NO WASTED MILES.</span>
              <span className="font-mono">NO LOST CARGO.</span>
              <span className="font-mono text-[#173F35]">CORRIDORS: BLR · HYD · MAA · PNQ · BOM</span>
            </div>
          </div>

          {/* Right Crane-Drop Shipping Container Hero Animation */}
          <div className="lg:col-span-6">
            <CraneContainerHero />
          </div>
        </div>
      </section>

      {/* Section 1: The Empty-Mile Problem */}
      <section id="empty-miles" className="bg-white border-y border-[#E3E1D8] py-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D77B55]">
              01 / THE PROBLEM
            </p>
            <h2 className="font-display text-3xl font-bold text-[#202622] leading-tight mt-2">
              Empty return miles. Unverified packages.
            </h2>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            <div className="border-l-2 border-[#D77B55] pl-4 space-y-1">
              <div className="font-display font-bold text-[#202622]">Unused Capacity</div>
              <p className="text-sm text-[#5A635D]">
                Trucks return empty while nearby shipments wait for dedicated fleets.
              </p>
            </div>
            <div className="border-l-2 border-[#173F35] pl-4 space-y-1">
              <div className="font-display font-bold text-[#202622]">Package Blind Spots</div>
              <p className="text-sm text-[#5A635D]">
                Truck-level GPS misses wrong-vehicle loading and hub handoff losses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Smart Capacity Matching */}
      <section id="matching" className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#173F35]">
              02 / SMART MATCHING
            </p>
            <h2 className="font-display text-3xl font-bold text-[#202622] leading-tight">
              Hard constraints first. Weighted ranking second.
            </h2>
            <ul className="space-y-2 text-sm text-[#202622] pt-1">
              {[
                'Overbooking prevented on every booking',
                '18% backhaul discount on return corridors',
                'Live weight and volume updates in SQLite',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173F35] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onEnterApp('business')}
              className="cl-btn-secondary px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              Try Smart Matching <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E3E1D8] rounded-[10px] overflow-hidden">
            <div className="px-5 py-3 border-b border-[#E3E1D8] bg-[#FAFAF7] flex items-center justify-between text-xs">
              <span className="font-mono font-medium text-[#202622]">MATCH PREVIEW · BLR → HYD (1,850 KG)</span>
              <span className="text-[#5A635D]">Live Engine Output</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E3E1D8] text-[#5A635D] bg-[#FAFAF7]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Vehicle</th>
                    <th className="py-3 px-4 font-semibold">Corridor</th>
                    <th className="py-3 px-4 font-semibold">Available</th>
                    <th className="py-3 px-4 font-semibold">Score</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E1D8]">
                  <tr>
                    <td className="py-3.5 px-4 font-mono font-semibold text-[#202622]">TRK-102</td>
                    <td className="py-3.5 px-4 text-[#5A635D]">Bengaluru → Hyderabad</td>
                    <td className="py-3.5 px-4 font-mono">4,200 kg</td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-[#173F35]">81.3%</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35] font-medium">
                        Recommended
                      </span>
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAF7]/60 text-[#5A635D]">
                    <td className="py-3.5 px-4 font-mono">TRK-108</td>
                    <td className="py-3.5 px-4">Bengaluru → Chennai</td>
                    <td className="py-3.5 px-4 font-mono">6,500 kg</td>
                    <td className="py-3.5 px-4 font-mono">—</td>
                    <td className="py-3.5 px-4">Filtered (Route mismatch)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Individual Package Security & Wrong-Vehicle Prevention */}
      <section id="security" className="bg-white border-y border-[#E3E1D8] py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="border border-[#E3E1D8] rounded-[10px] p-6 bg-[#F7F6F0] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#B91C1C] font-semibold text-xs font-mono">
                  <ShieldAlert className="w-4 h-4" />
                  WRONG VEHICLE DETECTED · LOADING BLOCKED
                </div>
                <span className="font-mono text-[11px] text-[#5A635D]">EM-PKG-0042</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-white border border-[#E3E1D8] rounded-[8px] p-3.5">
                  <div className="text-[#5A635D]">Assigned Vehicle</div>
                  <div className="font-mono font-semibold text-[#173F35] text-sm mt-0.5">TRK-102</div>
                  <div className="text-[#5A635D]">Bengaluru → Hyderabad</div>
                </div>
                <div className="bg-[#FEF2F2] border border-red-200 rounded-[8px] p-3.5">
                  <div className="text-[#B91C1C]">Scanned at Bay</div>
                  <div className="font-mono font-semibold text-[#B91C1C] text-sm mt-0.5">TRK-108</div>
                  <div className="text-red-800/80">Bengaluru → Chennai</div>
                </div>
              </div>

              <p className="text-xs text-[#5A635D] leading-relaxed">
                Loading confirmation is automatically rejected, a security incident is logged, and
                the operator is directed to move <span className="font-mono text-[#202622]">EM-PKG-0042</span> to{' '}
                <span className="font-mono text-[#173F35]">TRK-102</span> before re-scanning.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#173F35]">
              03 / PACKAGE SECURITY
            </p>
            <h2 className="font-display text-3xl font-bold text-[#202622] leading-tight">
              Every package carries its own QR identity.
            </h2>
            <p className="text-sm text-[#5A635D]">
              Verified at pickup, loading, checkpoints, and OTP delivery. Privacy-safe QR codes encode only the package ID.
            </p>
            <button
              onClick={() => onEnterApp('admin', 'security')}
              className="cl-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-2"
            >
              <QrCode className="w-4 h-4" />
              Test Wrong-Vehicle Detection
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Reverse Logistics & Cargo Recovery */}
      <section id="reverse-recovery" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E3E1D8] rounded-[10px] p-8 space-y-4">
            <div className="w-9 h-9 rounded-[8px] bg-[#EDF2E8] text-[#173F35] flex items-center justify-center">
              <Recycle className="w-4 h-4" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#202622]">Reverse Logistics</h3>
            <p className="text-sm text-[#5A635D] leading-relaxed">
              Route product returns, reusable HDPE crates, empty containers, and recyclable
              corrugated materials onto compatible returning trucks—eliminating dedicated return
              journeys.
            </p>
            <button
              onClick={() => onEnterApp('business', 'reverse')}
              className="text-xs font-semibold text-[#173F35] hover:underline inline-flex items-center gap-1"
            >
              Open Reverse Logistics <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white border border-[#E3E1D8] rounded-[10px] p-8 space-y-4">
            <div className="w-9 h-9 rounded-[8px] bg-[#FAF0EB] text-[#D77B55] flex items-center justify-center">
              <Search className="w-4 h-4" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#202622]">Cargo Recovery Centre</h3>
            <p className="text-sm text-[#5A635D] leading-relaxed">
              Investigate missed checkpoints, view the last verified handler and hub, match
              unidentified packages using transparent metadata scoring, and dispatch a compatible
              recovery vehicle.
            </p>
            <button
              onClick={() => onEnterApp('admin', 'recovery')}
              className="text-xs font-semibold text-[#173F35] hover:underline inline-flex items-center gap-1"
            >
              Open Recovery Workspace <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Forest Green Footer CTA Band */}
      <footer className="bg-[#173F35] text-[#F7F6F0]">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <BrandMark dark />
            <h2 className="font-display text-2xl sm:text-3xl font-bold pt-2">
              Explore CargoLoop across all three operational roles.
            </h2>
            <p className="text-sm text-[#B7C9A8]">
              Switch instantaneously between Business, Transporter, and Administrator workspaces
              using live SQLite data across Indian logistics corridors.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onEnterApp('business')}
              className="px-4 py-2.5 rounded-[8px] bg-[#F7F6F0] text-[#173F35] font-semibold text-xs hover:bg-white transition inline-flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4" /> Business / Shipper
            </button>
            <button
              onClick={() => onEnterApp('transporter')}
              className="px-4 py-2.5 rounded-[8px] bg-[#23584B] text-[#F7F6F0] font-semibold text-xs border border-[#B7C9A8]/30 hover:bg-[#102E27] transition inline-flex items-center gap-1.5"
            >
              <Truck className="w-4 h-4" /> Transporter
            </button>
            <button
              onClick={() => onEnterApp('admin', 'analytics')}
              className="px-4 py-2.5 rounded-[8px] bg-[#D77B55] text-white font-semibold text-xs hover:opacity-90 transition inline-flex items-center gap-1.5"
            >
              <BarChart3 className="w-4 h-4" /> Admin Control Tower
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
