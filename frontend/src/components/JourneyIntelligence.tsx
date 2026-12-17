import { useState, useEffect } from 'react';
import {
  Route,
  Layers,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Truck,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { api } from '../api';

export default function JourneyIntelligence() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState<number>(1);
  const [intel, setIntel] = useState<any>(null);
  const [simResult, setSimResult] = useState<any>(null);
  const [simLoading, setSimLoading] = useState(false);

  useEffect(() => {
    api.getVehicles().then((list) => {
      setVehicles(list);
      if (list.length > 0) setSelectedVehicleId(list[0].vehicle_id);
    });
  }, []);

  useEffect(() => {
    if (!selectedVehicleId) return;
    setSimResult(null);
    api.getJourneyIntelligence(selectedVehicleId).then(setIntel).catch(() => setIntel(null));
  }, [selectedVehicleId]);

  const runSimulation = async (scenario: 'VEHICLE_BREAKDOWN' | 'HIGHWAY_CLOSURE') => {
    setSimLoading(true);
    try {
      const res = await api.simulateDisruption({ vehicleId: selectedVehicleId, scenario });
      setSimResult(res);
    } finally {
      setSimLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Vehicle Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#173F35]">
            PREDICT · POOL · OPTIMIZE · RECOVER
          </div>
          <h1 className="font-display text-2xl font-bold text-[#202622]">
            Journey Intelligence Engine
          </h1>
          <p className="text-xs text-[#5A635D] mt-0.5">
            Predicts return availability before delivery, pools multi-business cargo safely, evaluates stop profitability, and simulates disruptions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-[#5A635D]">Analyze Vehicle:</label>
          <select
            value={selectedVehicleId}
            onChange={(e) => setSelectedVehicleId(Number(e.target.value))}
            className="px-3 py-2 rounded-[8px] border border-[#E3E1D8] bg-white font-mono text-xs font-semibold text-[#202622]"
          >
            {vehicles.map((v) => (
              <option key={v.vehicle_id} value={v.vehicle_id}>
                {v.code} ({v.origin_city} → {v.destination_city})
              </option>
            ))}
          </select>
        </div>
      </div>

      {intel && (
        <>
          {/* 1. Predictive Return-Load & Utilization Impact */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="cl-surface p-4">
              <div className="text-xs text-[#5A635D]">Predicted Return Corridor</div>
              <div className="font-mono text-sm font-semibold text-[#173F35] mt-1">
                {intel.prediction.predictedReturnCorridor}
              </div>
              <div className="text-[11px] text-[#5A635D] mt-0.5">
                Available at {intel.prediction.predictedLocation}
              </div>
            </div>

            <div className="cl-surface p-4">
              <div className="text-xs text-[#5A635D]">Utilization Lift (Pooled)</div>
              <div className="font-mono text-xl font-semibold text-[#202622] mt-1 flex items-center gap-1.5">
                <span>{intel.pooling.currentUtilizationPct}%</span>
                <ArrowRight className="w-4 h-4 text-[#173F35]" />
                <span className="text-[#173F35]">{intel.pooling.projectedUtilizationPct}%</span>
              </div>
              <div className="text-[11px] text-[#5A635D] mt-0.5">
                +{intel.pooling.pooledWeightAddedKg} kg across {intel.pooling.pooledCount} pooled load(s)
              </div>
            </div>

            <div className="cl-surface p-4">
              <div className="text-xs text-[#5A635D]">Projected Net Profit</div>
              <div className="font-mono text-xl font-semibold text-[#173F35] mt-1">
                ₹{intel.pooling.totalNetProfitInr.toLocaleString()}
              </div>
              <div className="text-[11px] text-[#5A635D] mt-0.5">After detour diesel & handling</div>
            </div>

            <div className="cl-surface p-4">
              <div className="text-xs text-[#5A635D]">Empty-km & Carbon Avoided</div>
              <div className="font-mono text-xl font-semibold text-[#202622] mt-1">
                {intel.pooling.emptyKmAvoided} km
              </div>
              <div className="text-[11px] text-[#173F35] font-mono mt-0.5">
                {intel.pooling.co2SavedKg} kg CO₂ avoided
              </div>
            </div>
          </div>

          {/* 2. Multi-Business Cargo Pooling & Compatibility */}
          <div className="cl-surface overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E3E1D8] bg-[#FAFAF7] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#202622]">
                <Layers className="w-4 h-4 text-[#173F35]" />
                Multi-Business Cargo Pool & Compatibility Verification ({intel.pooling.pooledCount} compatible loads)
              </div>
              <span className="font-mono text-[11px] text-[#173F35]">
                SAFE CO-LOADING VERIFIED
              </span>
            </div>

            {intel.pooling.shipments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E3E1D8] text-[#5A635D] bg-[#FAFAF7]">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Shipment</th>
                      <th className="py-2.5 px-4 font-semibold">Business</th>
                      <th className="py-2.5 px-4 font-semibold">Journey Leg</th>
                      <th className="py-2.5 px-4 font-semibold">Load & Type</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Net Profit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E1D8]">
                    {intel.pooling.shipments.map((s: any) => (
                      <tr key={s.shipmentId} className="hover:bg-[#FAFAF7]">
                        <td className="py-3 px-4">
                          <div className="font-mono font-semibold text-[#202622]">{s.trackingCode}</div>
                          <div className="text-[#5A635D]">{s.title}</div>
                        </td>
                        <td className="py-3 px-4 text-[#202622]">{s.businessName}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35] font-medium">
                            {s.leg}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-[#202622]">
                          {s.weightKg} kg · {s.cargoType}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold text-[#173F35]">
                          +₹{s.netProfitInr.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-5 text-xs text-[#5A635D]">
                No pending shipments currently meet both profitability and compatibility thresholds for {intel.vehicle.code}.
              </div>
            )}
          </div>

          {/* 3. Dynamic Multi-Stop Profitability Evaluator */}
          <div className="cl-surface overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E3E1D8] bg-[#FAFAF7] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#202622]">
                <Route className="w-4 h-4 text-[#173F35]" />
                Multi-Stop Profitability & Compatibility Audit
              </div>
              <span className="font-mono text-[11px] text-[#5A635D]">DIESEL ₹92/L · 4.2 KM/L</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E3E1D8] text-[#5A635D] bg-[#FAFAF7]">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Candidate Shipment</th>
                    <th className="py-2.5 px-4 font-semibold">Detour</th>
                    <th className="py-2.5 px-4 font-semibold">Extra Fuel</th>
                    <th className="py-2.5 px-4 font-semibold">Revenue</th>
                    <th className="py-2.5 px-4 font-semibold">Net Profit</th>
                    <th className="py-2.5 px-4 font-semibold">Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E1D8]">
                  {intel.profitabilityAnalysis.map((row: any) => (
                    <tr key={row.shipmentId} className="hover:bg-[#FAFAF7]">
                      <td className="py-3 px-4">
                        <div className="font-mono font-medium text-[#202622]">{row.trackingCode}</div>
                        <div className="text-[11px] text-[#5A635D]">{row.corridor} · {row.cargoType}</div>
                      </td>
                      <td className="py-3 px-4 font-mono">+{row.detourKm} km</td>
                      <td className="py-3 px-4 font-mono text-[#5A635D]">₹{row.fuelCostInr.toLocaleString()}</td>
                      <td className="py-3 px-4 font-mono">₹{row.revenueInr.toLocaleString()}</td>
                      <td className={`py-3 px-4 font-mono font-semibold ${row.netProfitInr >= 800 ? 'text-[#173F35]' : 'text-[#B91C1C]'}`}>
                        ₹{row.netProfitInr.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        {row.decision === 'RECOMMENDED' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35] font-medium">
                            <CheckCircle2 className="w-3 h-3" /> Pooled
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF0EB] text-[#D77B55] font-medium" title={row.decisionReason}>
                            <XCircle className="w-3 h-3" /> {row.decisionReason}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Logistics Digital Twin & Emergency Load Redistribution */}
          <div className="cl-surface p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E3E1D8] pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#D77B55] font-semibold">
                  LOGISTICS DIGITAL TWIN
                </div>
                <h2 className="font-display font-bold text-base text-[#202622]">
                  Disruption Simulation & Emergency Load Redistribution
                </h2>
                <p className="text-xs text-[#5A635D]">
                  Simulate a truck breakdown or highway closure on {intel.vehicle.code} to evaluate backup fleet redistribution before it happens.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  disabled={simLoading}
                  onClick={() => runSimulation('VEHICLE_BREAKDOWN')}
                  className="px-3.5 py-2 rounded-[8px] bg-[#D77B55] text-white text-xs font-semibold hover:opacity-90 transition inline-flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5" /> Simulate Truck Breakdown
                </button>
                <button
                  disabled={simLoading}
                  onClick={() => runSimulation('HIGHWAY_CLOSURE')}
                  className="cl-btn-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-[#D77B55]" /> Simulate Highway Closure
                </button>
              </div>
            </div>

            {simResult && (
              <div className="space-y-4">
                <div className="p-4 rounded-[8px] bg-[#FAF0EB] border border-[#D77B55]/40 text-xs text-[#202622]">
                  <strong>Simulation Result: </strong>
                  {simResult.summary}
                </div>

                {simResult.redistributions?.length > 0 && (
                  <div className="overflow-x-auto border border-[#E3E1D8] rounded-[8px]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAFAF7] border-b border-[#E3E1D8] text-[#5A635D]">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Affected Shipment</th>
                          <th className="py-2.5 px-4 font-semibold">Weight</th>
                          <th className="py-2.5 px-4 font-semibold">Backup Vehicle</th>
                          <th className="py-2.5 px-4 font-semibold">Transfer Distance</th>
                          <th className="py-2.5 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E3E1D8]">
                        {simResult.redistributions.map((r: any, i: number) => (
                          <tr key={i}>
                            <td className="py-2.5 px-4">
                              <div className="font-mono font-semibold text-[#202622]">{r.trackingCode}</div>
                              <div className="text-[11px] text-[#5A635D]">{r.title}</div>
                            </td>
                            <td className="py-2.5 px-4 font-mono">{r.weightKg} kg</td>
                            <td className="py-2.5 px-4 font-mono font-semibold text-[#173F35]">
                              <span className="inline-flex items-center gap-1">
                                <Truck className="w-3.5 h-3.5" /> {r.reassignedTo}
                              </span>
                            </td>
                            <td className="py-2.5 px-4 font-mono">
                              {r.distanceToTransferKm !== undefined ? `${r.distanceToTransferKm} km` : '—'}
                            </td>
                            <td className="py-2.5 px-4">
                              <span className="px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35] font-mono text-[10px]">
                                {r.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="space-y-1.5 text-xs">
                  <div className="font-mono text-[10px] uppercase text-[#5A635D]">Automated Notifications</div>
                  {simResult.notifications.map((n: string, idx: number) => (
                    <div key={idx} className="text-[#202622] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#173F35] shrink-0" />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
