import { useState, useEffect } from 'react';
import {
  PackagePlus,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Truck,
  ArrowRight,
  Leaf,
  IndianRupee,
  Upload,
} from 'lucide-react';
import { api, CITIES } from '../api';

export default function ShipperDashboard({ onRefreshAll }: { onRefreshAll?: () => void }) {
  const [shipments, setShipments] = useState<any[]>([]);
  const [selectedShipment, setSelectedShipment] = useState<any>(null);
  const [matchData, setMatchData] = useState<any>(null);
  const [loadingMatch, setLoadingMatch] = useState(false);
  const [bookingMsg, setBookingMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: '',
    cargo_type: 'electronics',
    is_reverse_logistics: false,
    reverse_category: 'Returned Products',
    pickup_city: 'Bengaluru',
    destination_city: 'Hyderabad',
    total_weight_kg: '950',
    total_volume_m3: '4.5',
    deadline: '2026-12-19T18:00:00',
    package_name: '',
    dimensions_cm: '60x45x40',
    photo_url: '',
  });
  const [uploading, setUploading] = useState(false);

  const loadShipments = async () => {
    const data = await api.getShipments();
    setShipments(data);
  };

  useEffect(() => {
    loadShipments();
  }, []);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await api.uploadPhoto(file);
      setForm((f) => ({ ...f, photo_url: url }));
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setBookingMsg(null);
    try {
      const res = await api.createShipment({
        ...form,
        total_weight_kg: Number(form.total_weight_kg),
        total_volume_m3: Number(form.total_volume_m3),
        reverse_category: form.is_reverse_logistics ? form.reverse_category : null,
      });
      setBookingMsg(`Shipment ${res.tracking_code} & Package ${res.package_code} registered!`);
      setForm((f) => ({ ...f, title: '', package_name: '', photo_url: '' }));
      await loadShipments();
      onRefreshAll?.();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  const handleFindMatches = async (shipment: any) => {
    setSelectedShipment(shipment);
    setLoadingMatch(true);
    setErrorMsg(null);
    setBookingMsg(null);
    try {
      const data = await api.matchShipment(shipment.id);
      setMatchData(data);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoadingMatch(false);
    }
  };

  const handleBook = async (match: any) => {
    if (!selectedShipment) return;
    setErrorMsg(null);
    try {
      const res = await api.createBooking({
        shipmentId: selectedShipment.id,
        vehicleId: match.vehicleId,
        routeId: match.routeId,
        matchScore: match.matchScore,
        agreedCostInr: match.estimatedCostInr,
        detourKm: match.detourKm,
        savingsInr: match.savingsInr,
        co2SavedKg: match.co2SavedKg,
      });
      setBookingMsg(res.message);
      setMatchData(null);
      setSelectedShipment(null);
      await loadShipments();
      onRefreshAll?.();
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {bookingMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {bookingMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Register Shipment Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <PackagePlus className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display font-bold text-lg text-[#0F172A]">Register Shipment & Package</h2>
          </div>

          <form onSubmit={handleCreateShipment} className="space-y-3.5 text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Shipment Title</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Solar Inverter Batch #14"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0F172A]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Pickup City</label>
                <select
                  value={form.pickup_city}
                  onChange={(e) => setForm({ ...form, pickup_city: e.target.value })}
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

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={form.total_weight_kg}
                  onChange={(e) => setForm({ ...form, total_weight_kg: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Volume (m³)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  min={0.1}
                  value={form.total_volume_m3}
                  onChange={(e) => setForm({ ...form, total_volume_m3: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Cargo Type</label>
                <select
                  value={form.cargo_type}
                  onChange={(e) => setForm({ ...form, cargo_type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="electronics">Electronics</option>
                  <option value="general">General</option>
                  <option value="pharma">Pharma</option>
                  <option value="returns">Returns</option>
                  <option value="packaging">Reusable Packaging</option>
                  <option value="recyclables">Recyclables</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                id="rev-toggle"
                type="checkbox"
                checked={form.is_reverse_logistics}
                onChange={(e) => setForm({ ...form, is_reverse_logistics: e.target.checked })}
                className="rounded border-slate-300 text-emerald-600"
              />
              <label htmlFor="rev-toggle" className="text-xs font-medium text-slate-700">
                Reverse Logistics Request (Returns / Reusable Packaging / Recyclables)
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Package Photograph (Optional)
              </label>
              <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-slate-300 hover:border-slate-400 cursor-pointer text-xs text-slate-600">
                <Upload className="w-4 h-4 text-slate-400" />
                {uploading ? 'Uploading...' : form.photo_url ? 'Photo attached ✓' : 'Upload package image'}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white font-semibold hover:bg-slate-800 transition"
            >
              Register Shipment & Generate Package QR
            </button>
          </form>
        </div>

        {/* Shipments List */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg text-[#0F172A]">Active Shipments</h2>
            <span className="text-xs text-slate-500">{shipments.length} total shipments</span>
          </div>

          <div className="space-y-3 max-h-[430px] overflow-y-auto pr-1">
            {shipments.map((s) => (
              <div
                key={s.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-slate-500">{s.tracking_code}</span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        s.status === 'pending'
                          ? 'bg-orange-50 text-orange-700 border border-orange-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {s.status.toUpperCase()}
                    </span>
                    {s.is_reverse_logistics === 1 && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                        REVERSE
                      </span>
                    )}
                  </div>
                  <div className="font-semibold text-sm text-[#0F172A]">{s.title}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
                    <span>{s.pickup_city} → {s.destination_city}</span>
                    <span>•</span>
                    <span>{s.total_weight_kg} kg / {s.total_volume_m3} m³</span>
                    {s.vehicle_code && (
                      <>
                        <span>•</span>
                        <span className="font-semibold text-emerald-700">Assigned: {s.vehicle_code}</span>
                      </>
                    )}
                  </div>
                </div>

                {s.status === 'pending' && (
                  <button
                    onClick={() => handleFindMatches(s)}
                    className="shrink-0 px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Smart Match
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Smart Cargo Matching Engine Results */}
      {selectedShipment && (
        <div className="bg-white rounded-2xl border-2 border-emerald-200 shadow-md p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Smart Cargo Matching Engine
              </span>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Matches for {selectedShipment.title} ({selectedShipment.pickup_city} → {selectedShipment.destination_city})
              </h3>
            </div>
            <button
              onClick={() => { setSelectedShipment(null); setMatchData(null); }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Close
            </button>
          </div>

          {loadingMatch ? (
            <div className="py-8 text-center text-sm text-slate-500">Running weighted constraint matching...</div>
          ) : matchData?.matches?.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {matchData.matches.map((m: any) => (
                <div key={m.vehicleId} className="p-5 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-[#0F172A]" />
                        <span className="font-bold text-[#0F172A]">{m.vehicleCode}</span>
                        <span className="text-xs text-slate-500">({m.vehicleType})</span>
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {m.transporterName} • {m.originCity} → {m.destinationCity}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-extrabold text-emerald-600">{m.matchScore}%</div>
                      <div className="text-[10px] font-semibold uppercase text-slate-500">Match Score</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <div className="text-slate-500">Est. Cost</div>
                      <div className="font-bold text-[#0F172A] flex items-center">
                        <IndianRupee className="w-3 h-3" />{m.estimatedCostInr.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <div className="text-slate-500">Savings</div>
                      <div className="font-bold text-emerald-700">₹{m.savingsInr.toLocaleString()}</div>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <div className="text-slate-500">CO₂ Avoided</div>
                      <div className="font-bold text-emerald-700 flex items-center gap-0.5">
                        <Leaf className="w-3 h-3" />{m.co2SavedKg} kg
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-1 text-xs text-slate-600">
                    {m.explanation.map((ex: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleBook(m)}
                    className="w-full py-2.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-1.5"
                  >
                    Book Space on {m.vehicleCode} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 text-sm text-orange-800">
              No compatible vehicles met all hard constraints (route corridor, weight, volume, cargo type, deadline).
            </div>
          )}

          {matchData?.rejected?.length > 0 && (
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Filtered out by hard constraints ({matchData.rejected.length} vehicles):
              </div>
              <div className="flex flex-wrap gap-2">
                {matchData.rejected.map((r: any) => (
                  <span
                    key={r.vehicleId}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 border border-slate-200"
                  >
                    <strong>{r.vehicleCode}</strong> ({r.route}): {r.reasons[0]}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
