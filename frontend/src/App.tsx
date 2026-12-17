import { useState } from 'react';
import {
  Truck,
  Package,
  QrCode,
  ShieldAlert,
  Recycle,
  Map,
  BarChart3,
  Home,
  UserCircle2,
} from 'lucide-react';
import LandingPage from './components/LandingPage';
import ShipperDashboard from './components/ShipperDashboard';
import TransporterDashboard from './components/TransporterDashboard';
import PackageSecurityHub from './components/PackageSecurityHub';
import RecoveryCentre from './components/RecoveryCentre';
import ReverseLogisticsView from './components/ReverseLogisticsView';
import LogisticsMap from './components/LogisticsMap';
import AnalyticsDashboard from './components/AnalyticsDashboard';

type Role = 'business' | 'transporter' | 'admin';

const ROLE_LABELS: Record<Role, { name: string; user: string }> = {
  business: { name: 'Business / Shipper', user: 'Ananya Rao • Deccan Electronics' },
  transporter: { name: 'Transporter', user: 'Vikram Reddy • SouthCorridor Freight' },
  admin: { name: 'Administrator', user: 'Meera Deshmukh • CargoLoop Ops' },
};

const NAV_ITEMS = [
  { id: 'shipper', label: 'Shipments & Matching', icon: Package },
  { id: 'transporter', label: 'Transporter Fleet', icon: Truck },
  { id: 'security', label: 'Package QR & Security', icon: QrCode },
  { id: 'recovery', label: 'Cargo Recovery', icon: ShieldAlert },
  { id: 'reverse', label: 'Reverse Logistics', icon: Recycle },
  { id: 'map', label: 'Interactive Map', icon: Map },
  { id: 'analytics', label: 'Analytics & Impact', icon: BarChart3 },
];

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [role, setRole] = useState<Role>('business');
  const [activeTab, setActiveTab] = useState<string>('shipper');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEnterApp = (selectedRole: Role, initialTab?: string) => {
    setRole(selectedRole);
    if (initialTab) {
      setActiveTab(initialTab);
    } else if (selectedRole === 'business') {
      setActiveTab('shipper');
    } else if (selectedRole === 'transporter') {
      setActiveTab('transporter');
    } else {
      setActiveTab('analytics');
    }
    setView('app');
  };

  if (view === 'landing') {
    return <LandingPage onEnterApp={handleEnterApp} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView('landing')}
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <div className="w-8 h-8 rounded-lg bg-[#0F172A] flex items-center justify-center text-emerald-400">
                <Truck className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-base tracking-tight">CargoLoop</span>
            </button>
            <button
              onClick={() => setView('landing')}
              className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0F172A] px-2 py-1 rounded-md hover:bg-slate-100"
            >
              <Home className="w-3.5 h-3.5" /> Landing
            </button>
          </div>

          {/* Demo Role Switcher */}
          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-slate-500 mr-1">
              <UserCircle2 className="w-4 h-4 text-emerald-600" />
              {ROLE_LABELS[role].user}
            </span>
            <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
              {(['business', 'transporter', 'admin'] as Role[]).map((r) => (
                <button
                  key={r}
                  onClick={() => handleEnterApp(r)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                    role === r
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {r === 'business' ? 'Shipper' : r === 'transporter' ? 'Transporter' : 'Admin'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Module Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto border-t border-slate-100">
          <nav className="flex items-center gap-1 py-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                    active
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'shipper' && (
          <ShipperDashboard onRefreshAll={() => setRefreshKey((k) => k + 1)} />
        )}
        {activeTab === 'transporter' && (
          <TransporterDashboard
            onOpenScanner={() => setActiveTab('security')}
            onRefreshAll={() => setRefreshKey((k) => k + 1)}
          />
        )}
        {activeTab === 'security' && (
          <PackageSecurityHub onRefreshAll={() => setRefreshKey((k) => k + 1)} />
        )}
        {activeTab === 'recovery' && (
          <RecoveryCentre onRefreshAll={() => setRefreshKey((k) => k + 1)} />
        )}
        {activeTab === 'reverse' && (
          <ReverseLogisticsView onGoToShipper={() => setActiveTab('shipper')} />
        )}
        {activeTab === 'map' && <LogisticsMap />}
        {activeTab === 'analytics' && <AnalyticsDashboard refreshKey={refreshKey} />}
      </main>
    </div>
  );
}
