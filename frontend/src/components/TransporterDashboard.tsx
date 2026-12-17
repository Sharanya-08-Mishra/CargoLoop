import { useState, useEffect } from 'react';
import { Truck, PlusCircle, CheckCircle2, QrCode, Shield } from 'lucide-react';
import { api, CITIES } from '../api';

export default function TransporterDashboard({
  onOpenScanner,
  onRefreshAll,
}: {
  onOpenScanner: () => void;
  onRefreshAll?: () => void;
}) {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [form, setForm] = useState({
    code: '',
    plate_number: '',
    type: '20ft Closed Container',
    driver_name: '',
    max_weight_kg: '8000',
    available_weight_kg: '5500',
    max_volume_m3: '32',
    available_volume_m3: '22',
    origin_city: 'Bengaluru',
    destination_city: 'Hyderabad',
    is_return_journey: true,
    base_rate_per_kg: '6.5',
  });

  const loadVehicles = async () => {
    const data = await api.getVehicles();
    setVehicles(data);
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    await api.createVehicle(form);
    setMsg(`Vehicle ${form.code.toUpperCase()} registered with route ${form.origin_city} → ${form.destination_city}`);
    setForm((f) => ({ ...f, code: '', plate_number: '', driver_name: '' }));
    await loadVehicles();
    onRefreshAll?.();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-display font-bold text-lg text-[#0F172A]">Transporter Fleet & Capacity Console</h2>
          <p className="text-xs text-slate-500">
            Publish unused truck capacity, monetize empty return trips, and verify package loading via QR.
          </p>
        </div>
        <button
          onClick={onOpenScanner}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition flex items-center gap-2 self-start"
        >
          <QrCode className="w-4 h-4" />
          Open Package QR Scanner
        </button>
      </div>

      {msg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {msg}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Register Vehicle Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <PlusCircle className="w-5 h-5 text-emerald-600" />
            <h3 className="font-display font-bold text-base text-[#0F172A]">Register Vehicle & Planned Route</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Vehicle Code</label>
                <input
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="TRK-501"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Plate Number</label>
                <input
                  required
                  value={form.plate_number}
                  onChange={(e) => setForm({ ...form, plate_number: e.target.value })}
                  placeholder="KA-05-MN-5012"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Driver Name</label>
                <input
                  required
                  value={form.driver_name}
                  onChange={(e) => setForm({ ...form, driver_name: e.target.value })}
                  placeholder="Rajesh Kumar"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Vehicle Type</label>
                <input
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Origin City</label>
                <select
                  value={form.origin_city}
                  onChange={(e) => setForm({ ...form, origin_city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Destination City</label>
                <select
                  value={form.destination_city}
                  onChange={(e) => setForm({ ...form, destination_city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Max Weight (kg)</label>
                <input
                  type="number"
                  value={form.max_weight_kg}
                  onChange={(e) => setForm({ ...form, max_weight_kg: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Available Weight (kg)</label>
                <input
                  type="number"
                  value={form.available_weight_kg}
                  onChange={(e) => setForm({ ...form, available_weight_kg: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                id="ret-trip"
                type="checkbox"
                checked={form.is_return_journey}
                onChange={(e) => setForm({ ...form, is_return_journey: e.target.checked })}
              />
              <label htmlFor="ret-trip" className="text-xs font-medium text-slate-700">
                Empty / Partially-Empty Return Journey (Eligible for Reverse Logistics)
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white font-semibold hover:bg-slate-800 transition"
            >
              Publish Vehicle Capacity
            </button>
          </form>
        </div>

        {/* Fleet List */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-display font-bold text-base text-[#0F172A] mb-4">
            Active Fleet ({vehicles.length} vehicles)
          </h3>

          <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
            {vehicles.map((v) => {
              const usedPct = Math.round(((v.max_weight_kg - v.available_weight_kg) / v.max_weight_kg) * 100);
              return (
                <div key={v.vehicle_id} className="p-4 rounded-xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#0F172A]" />
                      <span className="font-bold text-sm text-[#0F172A]">{v.code}</span>
                      <span className="text-xs text-slate-500">{v.plate_number}</span>
                      {v.is_return_journey === 1 && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          RETURN JOURNEY
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-emerald-600" />
                      {v.reliability_score}% reliable
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 flex items-center justify-between">
                    <span>Route: <strong>{v.origin_city} → {v.destination_city}</strong> ({v.distance_km} km)</span>
                    <span>Driver: {v.driver_name}</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                      <span>Utilization: {usedPct}%</span>
                      <span>Available: <strong>{v.available_weight_kg} kg</strong> / {v.max_weight_kg} kg</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${Math.min(100, Math.max(5, usedPct))}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
