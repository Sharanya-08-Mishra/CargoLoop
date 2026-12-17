import { useState, useEffect } from 'react';
import {
  Search,
  AlertOctagon,
  MapPin,
  UserCheck,
  Truck,
  CheckCircle2,
  PackageSearch,
} from 'lucide-react';
import { api, CITIES } from '../api';

export default function RecoveryCentre({ onRefreshAll }: { onRefreshAll?: () => void }) {
  const [cases, setCases] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [reportCode, setReportCode] = useState('');
  const [reportNotes, setReportNotes] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Metadata-based unidentified package matcher
  const [keywords, setKeywords] = useState('Pelican thermal calibration');
  const [destFilter, setDestFilter] = useState('Pune');
  const [approxWeight, setApproxWeight] = useState('18');
  const [matchResult, setMatchResult] = useState<any>(null);

  const loadData = async () => {
    const [c, v] = await Promise.all([api.getRecoveryCases(), api.getVehicles()]);
    setCases(c);
    setVehicles(v);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await api.reportMissing({
      packageCode: reportCode,
      reportedBy: 'Operations Desk',
      notes: reportNotes,
    });
    setStatusMsg(res.message);
    setReportCode('');
    setReportNotes('');
    await loadData();
    onRefreshAll?.();
  };

  const handleUnidentifiedMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.matchUnidentified({
      keywords,
      destinationCity: destFilter,
      approxWeightKg: approxWeight ? Number(approxWeight) : undefined,
    });
    setMatchResult(res);
  };

  const handleAssignRecovery = async (caseId: number, vehicleId: number) => {
    await api.updateRecoveryCase(caseId, {
      status: 'recovery_dispatched',
      matchedVehicleId: vehicleId,
      recoveryNotes: 'Compatible recovery vehicle assigned from Cargo Recovery Centre.',
    });
    await loadData();
    onRefreshAll?.();
  };

  const handleMarkRecovered = async (caseId: number) => {
    await api.updateRecoveryCase(caseId, {
      status: 'recovered',
      recoveryNotes: 'Package recovered and re-entered into active custody.',
    });
    await loadData();
    onRefreshAll?.();
  };

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {statusMsg}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Report Missing + Unidentified Metadata Matcher */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertOctagon className="w-5 h-5 text-orange-600" />
              <h2 className="font-display font-bold text-base text-[#0F172A]">Report Missing Package</h2>
            </div>
            <form onSubmit={handleReport} className="space-y-3 text-sm">
              <input
                required
                value={reportCode}
                onChange={(e) => setReportCode(e.target.value)}
                placeholder="Package ID (e.g., EM-PKG-0043)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-xs"
              />
              <textarea
                rows={2}
                value={reportNotes}
                onChange={(e) => setReportNotes(e.target.value)}
                placeholder="Describe where it went missing or missed checkpoint..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-orange-600 text-white text-xs font-semibold hover:bg-orange-700 transition"
              >
                Open Cargo Recovery Case
              </button>
            </form>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
            <div className="flex items-center gap-2">
              <PackageSearch className="w-5 h-5 text-emerald-600" />
              <h2 className="font-display font-bold text-base text-[#0F172A]">
                Unidentified Package Matcher
              </h2>
            </div>
            <p className="text-[11px] text-slate-500">
              Uses transparent <strong>metadata-based matching</strong> (keywords, destination,
              approximate weight) to match found/unlabelled packages against missing cargo records.
            </p>

            <form onSubmit={handleUnidentifiedMatch} className="space-y-3 text-xs">
              <input
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="Keywords (e.g., yellow case, calibration, crates)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={destFilter}
                  onChange={(e) => setDestFilter(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="">Any Destination</option>
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input
                  type="number"
                  value={approxWeight}
                  onChange={(e) => setApproxWeight(e.target.value)}
                  placeholder="Approx weight (kg)"
                  className="px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#0F172A] text-white font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" />
                Find Probable Missing Matches
              </button>
            </form>

            {matchResult && (
              <div className="pt-2 space-y-2">
                <div className="text-[11px] font-semibold text-slate-500">{matchResult.method}</div>
                {matchResult.candidates.length === 0 ? (
                  <div className="text-xs text-slate-500">No missing packages currently match.</div>
                ) : (
                  matchResult.candidates.map((c: any) => (
                    <div key={c.packageCode} className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                      <div className="flex justify-between font-bold text-[#0F172A]">
                        <span>{c.packageCode} — {c.productName}</span>
                        <span className="text-emerald-700">{c.confidenceScore}% match</span>
                      </div>
                      <div className="text-[11px] text-slate-600">
                        Matched on: {c.matchedFields.join(' • ') || 'Partial record'}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Active Recovery Cases */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-[#0F172A]">
              Cargo Recovery Centre ({cases.length} cases)
            </h2>
          </div>

          <div className="space-y-4">
            {cases.map((rc) => (
              <div key={rc.id} className="p-5 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-[#0F172A]">{rc.package_code}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          rc.status === 'recovered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {rc.status.replaceAll('_', ' ')}
                      </span>
                    </div>
                    <div className="font-semibold text-sm text-slate-800 mt-0.5">{rc.product_name}</div>
                    <div className="text-xs text-slate-500">Destination: {rc.destination_city} • {rc.weight_kg} kg</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-2 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <div className="text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> Last Verified</div>
                    <div className="font-semibold text-[#0F172A] mt-0.5">{rc.last_verified_location}</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <div className="text-slate-500 flex items-center gap-1"><UserCheck className="w-3 h-3" /> Last Handler</div>
                    <div className="font-semibold text-[#0F172A] mt-0.5">{rc.last_handler}</div>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <div className="text-slate-500 flex items-center gap-1"><Truck className="w-3 h-3" /> Last Vehicle</div>
                    <div className="font-semibold text-[#0F172A] mt-0.5">{rc.last_vehicle_code || 'N/A'}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600">{rc.recovery_notes}</p>

                {rc.status !== 'recovered' && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <select
                      onChange={(e) => {
                        if (e.target.value) handleAssignRecovery(rc.id, Number(e.target.value));
                      }}
                      defaultValue=""
                      className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                    >
                      <option value="" disabled>
                        {rc.matched_vehicle_code
                          ? `Recovery Truck: ${rc.matched_vehicle_code}`
                          : 'Assign Compatible Recovery Vehicle...'}
                      </option>
                      {vehicles.map((v) => (
                        <option key={v.vehicle_id} value={v.vehicle_id}>
                          {v.code} ({v.origin_city} → {v.destination_city})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleMarkRecovered(rc.id)}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                    >
                      Mark Package Recovered
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
