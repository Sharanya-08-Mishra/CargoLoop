import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  Leaf,
  IndianRupee,
  Truck,
  ShieldAlert,
  PackageCheck,
  Fuel,
  CheckCircle2,
} from 'lucide-react';
import { api } from '../api';

export default function AnalyticsDashboard({ refreshKey }: { refreshKey?: number }) {
  const [overview, setOverview] = useState<any>(null);
  const [incidents, setIncidents] = useState<any[]>([]);

  const load = async () => {
    const [ov, inc] = await Promise.all([api.getOverview(), api.getIncidents()]);
    setOverview(ov);
    setIncidents(inc);
  };

  useEffect(() => {
    load();
  }, [refreshKey]);

  const handleResolve = async (id: number) => {
    await api.updateIncident(id, 'resolved');
    await load();
  };

  if (!overview) {
    return <div className="p-8 text-center text-sm text-slate-500">Computing live analytics...</div>;
  }

  const m = overview.metrics;

  const kpis = [
    { label: 'Avg Cargo Utilization', value: `${m.avgCargoUtilizationPct}%`, icon: Truck, accent: 'text-[#0F172A]' },
    { label: 'Empty Journeys Avoided', value: m.emptyJourneysAvoided, icon: CheckCircle2, accent: 'text-emerald-600' },
    { label: 'Est. Cost Savings', value: `₹${m.estimatedSavingsInr.toLocaleString()}`, icon: IndianRupee, accent: 'text-emerald-700' },
    { label: 'CO₂ Emissions Avoided', value: `${m.estimatedCo2SavedKg} kg`, icon: Leaf, accent: 'text-emerald-600' },
    { label: 'Fuel Saved (Est.)', value: `${m.estimatedFuelSavedLiters} L`, icon: Fuel, accent: 'text-emerald-700' },
    { label: 'Misrouting Blocked', value: m.misroutingPrevented, icon: ShieldAlert, accent: 'text-orange-600' },
    { label: 'Packages Delivered', value: `${m.deliveredPackages}/${m.totalPackages}`, icon: PackageCheck, accent: 'text-[#0F172A]' },
    { label: 'Missing / Recovered', value: `${m.missingPackages} / ${m.recoveredPackages}`, icon: ShieldAlert, accent: 'text-red-600' },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{k.label}</span>
              <k.icon className={`w-4 h-4 ${k.accent}`} />
            </div>
            <div className={`font-display text-2xl font-extrabold mt-2 ${k.accent}`}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Corridor Utilization Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-display font-bold text-base text-[#0F172A] mb-4">
            Corridor Truck Utilization (%)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overview.corridorBreakdown} margin={{ top: 10, right: 16, left: -12, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="corridor" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="utilizationPct" name="Utilization %" fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
            <strong>Transparent Calculation Assumptions: </strong>
            CO₂ avoided = {overview.assumptions.co2PerKmConsolidatedKg} kg/km consolidated;
            Diesel fuel saved = CO₂ ÷ {overview.assumptions.dieselEmissionFactorKgPerLiter} kg/L;
            Standalone baseline = ₹{overview.assumptions.standaloneFreightRateInrPerKg}/kg.{' '}
            {overview.assumptions.note}
          </div>
        </div>

        {/* Security Incidents Feed */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#0F172A]">
              Security & Misrouting Alerts ({incidents.length})
            </h3>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {incidents.map((inc) => (
              <div
                key={inc.id}
                className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                  inc.status === 'open'
                    ? 'bg-red-50/60 border-red-200'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-red-700">{inc.incident_type.replaceAll('_', ' ')}</span>
                  <span className="font-mono text-[11px] text-slate-600">{inc.package_code}</span>
                </div>
                <p className="text-slate-700">{inc.description}</p>
                {inc.status === 'open' ? (
                  <button
                    onClick={() => handleResolve(inc.id)}
                    className="text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    Mark Incident Resolved
                  </button>
                ) : (
                  <span className="text-[11px] font-semibold text-emerald-700">Resolved ✓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
