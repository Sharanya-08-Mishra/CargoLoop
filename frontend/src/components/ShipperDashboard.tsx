import { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Upload,
  X,
} from 'lucide-react';
import { api, CITIES } from '../api';

export default function ShipperDashboard({ onRefreshAll }: { onRefreshAll?: () => void }) {
  const [shipments, setShipments] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'booked'>('all');
  const [showCreateForm, setShowCreateForm] = useState(false);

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
      setBookingMsg(`Shipment ${res.tracking_code} and individual package ${res.package_code} registered.`);
      setForm((f) => ({ ...f, title: '', package_name: '', photo_url: '' }));
      setShowCreateForm(false);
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

  const filtered = shipments.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tracking_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.pickup_city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.destination_city.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter === 'pending') return s.status === 'pending';
    if (statusFilter === 'booked') return s.status !== 'pending';
    return true;
  });

  const pendingCount = shipments.filter((s) => s.status === 'pending').length;
  const bookedCount = shipments.length - pendingCount;

  return (
    <div className="space-y-6">
      {/* Top Action & Summary Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#202622]">Shipments & Capacity Matching</h1>
          <p className="text-xs text-[#5A635D] mt-0.5">
            Register shipments, compare compatible vehicles, and book unused truck capacity.
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm((v) => !v)}
          className="cl-btn-primary px-4 py-2.5 text-xs inline-flex items-center gap-1.5 self-start"
        >
          {showCreateForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showCreateForm ? 'Close Form' : 'Create Shipment'}
        </button>
      </div>

      {/* Compact Summary Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="cl-surface p-4">
          <div className="text-xs text-[#5A635D]">Total Shipments</div>
          <div className="font-mono text-2xl font-semibold text-[#202622] mt-1">{shipments.length}</div>
        </div>
        <div className="cl-surface p-4">
          <div className="text-xs text-[#5A635D]">Awaiting Vehicle Match</div>
          <div className="font-mono text-2xl font-semibold text-[#D77B55] mt-1">{pendingCount}</div>
        </div>
        <div className="cl-surface p-4">
          <div className="text-xs text-[#5A635D]">Booked / In Transit</div>
          <div className="font-mono text-2xl font-semibold text-[#173F35] mt-1">{bookedCount}</div>
        </div>
      </div>

      {bookingMsg && (
        <div className="p-3.5 rounded-[8px] bg-[#EDF2E8] border border-[#B7C9A8] text-[#173F35] text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {bookingMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-[8px] bg-[#FEF2F2] border border-red-200 text-[#B91C1C] text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      {/* Collapsible Create Shipment Form */}
      {showCreateForm && (
        <div className="cl-surface p-6">
          <h2 className="font-display font-bold text-base text-[#202622] mb-4">
            Register New Shipment & Individual Package
          </h2>
          <form onSubmit={handleCreateShipment} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="block font-medium text-[#5A635D] mb-1">Shipment Title</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Solar Inverter Batch #14"
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] focus:outline-none focus:border-[#173F35]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Pickup City</label>
              <select
                value={form.pickup_city}
                onChange={(e) => setForm({ ...form, pickup_city: e.target.value })}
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
              <label className="block font-medium text-[#5A635D] mb-1">Weight (kg)</label>
              <input
                type="number"
                required
                min={1}
                value={form.total_weight_kg}
                onChange={(e) => setForm({ ...form, total_weight_kg: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] font-mono"
              />
            </div>

            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Volume (m³)</label>
              <input
                type="number"
                step="0.1"
                required
                min={0.1}
                value={form.total_volume_m3}
                onChange={(e) => setForm({ ...form, total_volume_m3: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] font-mono"
              />
            </div>

            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Cargo Type</label>
              <select
                value={form.cargo_type}
                onChange={(e) => setForm({ ...form, cargo_type: e.target.value })}
                className="w-full px-3 py-2 rounded-[6px] border border-[#E3E1D8] bg-white"
              >
                <option value="electronics">Electronics</option>
                <option value="general">General</option>
                <option value="pharma">Pharma</option>
                <option value="returns">Returns</option>
                <option value="packaging">Reusable Packaging</option>
                <option value="recyclables">Recyclables</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-[#5A635D] mb-1">Package Photo</label>
              <label className="flex items-center gap-2 px-3 py-2 rounded-[6px] border border-dashed border-[#D5D2C7] hover:border-[#173F35] cursor-pointer text-[#5A635D]">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Uploading...' : form.photo_url ? 'Attached ✓' : 'Upload image'}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>

            <div className="sm:col-span-2 lg:col-span-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E3E1D8]">
              <label className="flex items-center gap-2 text-[#202622]">
                <input
                  type="checkbox"
                  checked={form.is_reverse_logistics}
                  onChange={(e) => setForm({ ...form, is_reverse_logistics: e.target.checked })}
                />
                <span>Reverse Logistics Request (Returns, Reusable Packaging, Recyclables)</span>
              </label>
              <button type="submit" className="cl-btn-primary px-5 py-2 text-xs">
                Register Shipment & Generate QR
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Smart Cargo Matching Comparison Table */}
      {selectedShipment && (
        <div className="cl-surface border-[#173F35] overflow-hidden">
          <div className="px-5 py-3.5 bg-[#EDF2E8] border-b border-[#B7C9A8] flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#173F35] font-semibold">
                Smart Cargo Matching Engine
              </span>
              <h3 className="font-display font-bold text-sm text-[#202622]">
                Compatible Vehicles for {selectedShipment.tracking_code} ({selectedShipment.pickup_city} → {selectedShipment.destination_city})
              </h3>
            </div>
            <button
              onClick={() => { setSelectedShipment(null); setMatchData(null); }}
              className="text-xs font-medium text-[#5A635D] hover:text-[#202622]"
            >
              Close
            </button>
          </div>

          {loadingMatch ? (
            <div className="p-8 text-center text-xs text-[#5A635D]">Evaluating hard constraints and weighted scores...</div>
          ) : matchData?.matches?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFAF7] border-b border-[#E3E1D8] text-[#5A635D]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Vehicle & Carrier</th>
                    <th className="py-3 px-4 font-semibold">Corridor & Detour</th>
                    <th className="py-3 px-4 font-semibold">Available Capacity</th>
                    <th className="py-3 px-4 font-semibold">Est. Cost / Savings</th>
                    <th className="py-3 px-4 font-semibold">Match Score</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E1D8]">
                  {matchData.matches.map((m: any) => (
                    <tr key={m.vehicleId} className="hover:bg-[#FAFAF7]">
                      <td className="py-3.5 px-4">
                        <div className="font-mono font-semibold text-[#202622]">{m.vehicleCode}</div>
                        <div className="text-[11px] text-[#5A635D]">{m.transporterName}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-[#202622]">{m.originCity} → {m.destinationCity}</div>
                        <div className="text-[11px] text-[#5A635D] font-mono">+{m.detourKm} km detour</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#202622]">
                        {m.availableWeightKg} kg · {m.availableVolumeM3} m³
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-mono font-semibold text-[#202622]">₹{m.estimatedCostInr.toLocaleString()}</div>
                        <div className="text-[11px] text-[#173F35]">
                          Save ₹{m.savingsInr.toLocaleString()} · {m.co2SavedKg} kg CO₂
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono font-semibold px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35]">
                          {m.matchScore}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleBook(m)}
                          className="cl-btn-primary px-3 py-1.5 text-xs inline-flex items-center gap-1"
                        >
                          Book <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-5 text-xs text-[#D77B55]">
              No vehicles met all hard constraints (route corridor, weight, volume, cargo type, deadline).
            </div>
          )}

          {matchData?.rejected?.length > 0 && (
            <div className="px-5 py-3 bg-[#FAFAF7] border-t border-[#E3E1D8] text-[11px] text-[#5A635D]">
              <strong>Filtered out ({matchData.rejected.length}): </strong>
              {matchData.rejected.map((r: any) => `${r.vehicleCode} (${r.reasons[0]})`).join(' · ')}
            </div>
          )}
        </div>
      )}

      {/* Shipments Data Table */}
      <div className="cl-surface overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E3E1D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#5A635D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ID, title, or city..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-[6px] border border-[#E3E1D8] bg-[#F7F6F0] focus:bg-white focus:outline-none focus:border-[#173F35]"
            />
          </div>
          <div className="inline-flex rounded-[6px] bg-[#F7F6F0] p-0.5 border border-[#E3E1D8] text-xs">
            {(['all', 'pending', 'booked'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-2.5 py-1 rounded-[4px] font-medium capitalize transition ${
                  statusFilter === f ? 'bg-white text-[#202622] shadow-sm' : 'text-[#5A635D]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF7] border-b border-[#E3E1D8] text-[#5A635D]">
              <tr>
                <th className="py-3 px-4 font-semibold">Tracking ID</th>
                <th className="py-3 px-4 font-semibold">Shipment</th>
                <th className="py-3 px-4 font-semibold">Corridor</th>
                <th className="py-3 px-4 font-semibold">Load</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E1D8]">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-[#FAFAF7]">
                  <td className="py-3.5 px-4 font-mono font-medium text-[#202622]">{s.tracking_code}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-[#202622]">{s.title}</div>
                    {s.is_reverse_logistics === 1 && (
                      <span className="font-mono text-[10px] text-[#173F35]">REVERSE LOGISTICS</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-[#5A635D]">
                    {s.pickup_city} → {s.destination_city}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#202622]">
                    {s.total_weight_kg} kg · {s.total_volume_m3} m³
                  </td>
                  <td className="py-3.5 px-4">
                    {s.status === 'pending' ? (
                      <span className="px-2 py-0.5 rounded bg-[#FAF0EB] text-[#D77B55] font-medium">
                        Pending Match
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35] font-mono font-medium">
                        {s.vehicle_code || s.status}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {s.status === 'pending' ? (
                      <button
                        onClick={() => handleFindMatches(s)}
                        className="cl-btn-primary px-3 py-1.5 text-xs"
                      >
                        Find Vehicle
                      </button>
                    ) : (
                      <span className="text-[#5A635D] font-mono">Assigned</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
