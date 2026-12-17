import { useState, useEffect } from 'react';
import { Plus, QrCode, CheckCircle2, X } from 'lucide-react';
import { api, CITIES } from '../api';

export default function TransporterDashboard({
  onOpenScanner,
  onRefreshAll,
}: {
  onOpenScanner: () => void;
  onRefreshAll?: () => void;
}) {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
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
    setMsg(`Vehicle ${form.code.toUpperCase()} registered (${form.origin_city} → ${form.destination_city}).`);
    setForm((f) => ({ ...f, code: '', plate_number: '', driver_name: '' }));
    setShowForm(false);
    await loadVehicles();
    onRefreshAll?.();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-bold text-[#202622]">Fleet & Capacity</h1>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenScanner}
            className="cl-btn-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
          >
            <QrCode className="w-4 h-4 text-[#173F35]" /> Scan Package
          </button>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="cl-btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showForm ? 'Close' : 'Register Vehicle'}
          </button>
        </div>
      </div>

      {msg && (
        <div className="p-3.5 rounded-[8px] bg-[#EDF2E8] border border-[#B7C9A8] text-[#173F35] text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {msg}
        </div>
      )}

      {showForm && (
        <div className="cl-surface p-6">
          <h2 className="font-display font-bold text-base text-[#202622] mb-4">
            Register Vehicle & Planned Route
          </h2>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Vehicle Code</label>
              <input
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="TRK-501"
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] font-mono"
              />
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Plate Number</label>
              <input
                required
                value={form.plate_number}
                onChange={(e) => setForm({ ...form, plate_number: e.target.value })}
                placeholder="KA-05-MN-5012"
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] font-mono"
              />
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Driver Name</label>
              <input
                required
                value={form.driver_name}
                onChange={(e) => setForm({ ...form, driver_name: e.target.value })}
                placeholder="Rajesh Kumar"
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Vehicle Type</label>
              <input
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Origin City</label>
              <select
                value={form.origin_city}
                onChange={(e) => setForm({ ...form, origin_city: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] bg-white"
              >
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Destination City</label>
              <select
                value={form.destination_city}
                onChange={(e) => setForm({ ...form, destination_city: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] bg-white"
              >
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Max Weight (kg)</label>
              <input
                type="number"
                value={form.max_weight_kg}
                onChange={(e) => setForm({ ...form, max_weight_kg: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] font-mono"
              />
            </div>
            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Available Weight (kg)</label>
              <input
                type="number"
                value={form.available_weight_kg}
                onChange={(e) => setForm({ ...form, available_weight_kg: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] font-mono"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E3E1D8]">
              <label className="flex items-center gap-2 text-[#202622]">
                <input
                  type="checkbox"
                  checked={form.is_return_journey}
                  onChange={(e) => setForm({ ...form, is_return_journey: e.target.checked })}
                />
                <span>Empty / Partially-Empty Return Journey (Eligible for Reverse Logistics)</span>
              </label>
              <button type="submit" className="cl-btn-primary px-5 py-2 text-xs">
                Publish Vehicle Capacity
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Visual Illustrated Truck Capacity Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {vehicles.map((v) => {
          const usedPct = Math.round(((v.max_weight_kg - v.available_weight_kg) / v.max_weight_kg) * 100);
          return (
            <div key={v.vehicle_id} className="cl-surface p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm text-[#202622]">{v.code}</span>
                    {v.is_return_journey === 1 && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35]">
                        RETURN
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-[#202622] mt-0.5">
                    {v.origin_city} → {v.destination_city}
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#173F35]">
                  {usedPct}% full
                </span>
              </div>

              {/* Illustrated Side-View Truck Container */}
              <div className="flex items-end gap-1.5">
                <div className="flex-1 h-16 bg-[#F7F6F0] border-2 border-[#173F35] rounded-[6px] p-1 flex items-stretch overflow-hidden">
                  <div
                    className="bg-[#173F35] rounded-[3px] transition-all duration-500 flex items-center justify-center font-mono text-[10px] text-white"
                    style={{ width: `${Math.max(8, usedPct)}%` }}
                  >
                    {usedPct >= 25 ? `${v.max_weight_kg - v.available_weight_kg} kg` : ''}
                  </div>
                </div>
                <div className="w-11 h-12 bg-[#173F35] rounded-tr-[8px] rounded-br-[4px] p-1.5 flex flex-col justify-between shrink-0">
                  <div className="w-full h-4 bg-[#EDF2E8] rounded-tr-[4px]" />
                  <div className="w-2 h-1.5 bg-[#D77B55] self-end rounded-[1px]" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#5A635D] font-mono pt-1 border-t border-[#E3E1D8]">
                <span>{v.available_weight_kg} kg spare</span>
                <span>{v.driver_name} · {v.reliability_score}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
