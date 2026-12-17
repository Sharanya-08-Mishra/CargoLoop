import { useState, useEffect } from 'react';
import {
  Truck,
  Package,
  QrCode,
  ShieldAlert,
  Recycle,
  Map,
  BarChart3,
  ArrowLeft,
  Bell,
  Menu,
  X,
  ChevronRight,
  Route,
} from 'lucide-react';
import BrandMark from './components/BrandMark';
import LandingPage from './components/LandingPage';
import ShipperDashboard from './components/ShipperDashboard';
import TransporterDashboard from './components/TransporterDashboard';
import PackageSecurityHub from './components/PackageSecurityHub';
import RecoveryCentre from './components/RecoveryCentre';
import ReverseLogisticsView from './components/ReverseLogisticsView';
import LogisticsMap from './components/LogisticsMap';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import JourneyIntelligence from './components/JourneyIntelligence';
import CargoPilotWidget from './components/CargoPilotWidget';
import { api } from './api';

type Role = 'business' | 'transporter' | 'admin';

const ROLE_META: Record<Role, { label: string; user: string; org: string }> = {
  business: { label: 'Shipper', user: 'Ananya Rao', org: 'Deccan Electronics' },
  transporter: { label: 'Transporter', user: 'Vikram Reddy', org: 'SouthCorridor Freight' },
  admin: { label: 'Admin', user: 'Meera Deshmukh', org: 'CargoLoop Control' },
};

const NAV_GROUPS = [
  {
    title: 'Operations',
    items: [
      { id: 'journey', label: 'Journey Intelligence', icon: Route },
      { id: 'shipper', label: 'Shipments & Matching', icon: Package },
      { id: 'transporter', label: 'Fleet & Capacity', icon: Truck },
      { id: 'reverse', label: 'Reverse Logistics', icon: Recycle },
    ],
  },
  {
    title: 'Security & Custody',
    items: [
      { id: 'security', label: 'Package QR & Security', icon: QrCode },
      { id: 'recovery', label: 'Cargo Recovery', icon: ShieldAlert },
    ],
  },
  {
    title: 'Visibility',
    items: [
      { id: 'map', label: 'Corridor Map', icon: Map },
      { id: 'analytics', label: 'Analytics & Impact', icon: BarChart3 },
    ],
  },
];

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [role, setRole] = useState<Role>('business');
  const [activeTab, setActiveTab] = useState<string>('shipper');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [openIncidents, setOpenIncidents] = useState(0);

  useEffect(() => {
    api.getOverview()
      .then((d) => setOpenIncidents(d?.metrics?.openIncidents || 0))
      .catch(() => {});
  }, [refreshKey, view]);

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

  const allItems = NAV_GROUPS.flatMap((g) => g.items);
  const activeItem = allItems.find((i) => i.id === activeTab) || allItems[0];

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202622] flex">
      {/* Desktop Compact Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-60 shrink-0 bg-white border-r border-[#E3E1D8] sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center border-b border-[#E3E1D8]">
          <button onClick={() => setView('landing')} className="hover:opacity-80 transition">
            <BrandMark />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <div className="px-2.5 mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A635D]">
                {group.title}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-[8px] text-[13px] font-medium transition ${
                        active
                          ? 'bg-[#173F35] text-white'
                          : 'text-[#5A635D] hover:bg-[#F7F6F0] hover:text-[#202622]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {item.id === 'recovery' && openIncidents > 0 && (
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                            active ? 'bg-[#D77B55] text-white' : 'bg-[#FEF2F2] text-[#B91C1C]'
                          }`}
                        >
                          {openIncidents}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-[#E3E1D8] space-y-3 bg-[#FAFAF7]">
          <div className="text-xs">
            <div className="font-semibold text-[#202622]">{ROLE_META[role].user}</div>
            <div className="text-[11px] text-[#5A635D]">{ROLE_META[role].org}</div>
          </div>
          <button
            onClick={() => setView('landing')}
            className="w-full py-1.5 px-2.5 rounded-[6px] border border-[#E3E1D8] bg-white text-xs font-medium text-[#5A635D] hover:text-[#202622] flex items-center justify-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Landing
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#202622]/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-64 bg-white h-full flex flex-col border-r border-[#E3E1D8] z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#E3E1D8]">
              <BrandMark />
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X className="w-5 h-5 text-[#5A635D]" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
              {NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <div className="px-2.5 mb-1 font-mono text-[10px] uppercase tracking-wider text-[#5A635D]">
                    {group.title}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-sm font-medium ${
                          active ? 'bg-[#173F35] text-white' : 'text-[#5A635D]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-[#E3E1D8] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-[6px] border border-[#E3E1D8] text-[#202622]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 text-xs text-[#5A635D] truncate">
              <span className="hidden sm:inline">CargoLoop</span>
              <ChevronRight className="w-3.5 h-3.5 hidden sm:inline" />
              <span className="font-display font-bold text-sm text-[#202622] truncate">
                {activeItem.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <button
              onClick={() => setActiveTab('analytics')}
              className="relative p-2 rounded-[8px] border border-[#E3E1D8] bg-[#F7F6F0] hover:bg-white transition"
              title="Security & operational alerts"
            >
              <Bell className="w-4 h-4 text-[#202622]" />
              {openIncidents > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B91C1C] text-white font-mono text-[10px] flex items-center justify-center">
                  {openIncidents}
                </span>
              )}
            </button>

            {/* Role Switcher */}
            <div className="inline-flex rounded-[8px] bg-[#F7F6F0] p-0.5 border border-[#E3E1D8]">
              {(['business', 'transporter', 'admin'] as Role[]).map((r) => (
                <button
                  key={r}
                  onClick={() => handleEnterApp(r)}
                  className={`px-2.5 py-1.5 rounded-[6px] text-xs font-semibold transition ${
                    role === r
                      ? 'bg-[#173F35] text-white'
                      : 'text-[#5A635D] hover:text-[#202622]'
                  }`}
                >
                  {ROLE_META[r].label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
          {activeTab === 'journey' && <JourneyIntelligence />}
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
      <CargoPilotWidget role={role} />
    </div>
  );
}
