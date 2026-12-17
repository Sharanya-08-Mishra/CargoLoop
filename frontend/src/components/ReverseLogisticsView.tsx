import { useState, useEffect } from 'react';
import { Recycle, Truck, Leaf, ArrowRight, Sparkles } from 'lucide-react';
import { api } from '../api';

export default function ReverseLogisticsView({
  onGoToShipper,
}: {
  onGoToShipper: () => void;
}) {
  const [data, setData] = useState<{ shipments: any[]; returningVehicles: any[] }>({
    shipments: [],
    returningVehicles: [],
  });

  useEffect(() => {
    api.getReverseLogistics().then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-[#0F172A] text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Recycle className="w-4 h-4" />
            Circular Reverse Logistics
          </div>
          <h2 className="font-display text-xl font-bold">
            Turn empty return journeys into circular supply chains.
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl">
            Match product returns, reusable HDPE crates, empty containers, and recyclable packaging
            with verified returning trucks—cutting reverse freight cost by up to 18% and avoiding
            dedicated return trips.
          </p>
        </div>
        <button
          onClick={onGoToShipper}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition flex items-center gap-1.5"
        >
          Match Reverse Shipments <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Reverse Logistics Requests */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <h3 className="font-display font-bold text-base text-[#0F172A]">
            Active Reverse Logistics Requests ({data.shipments.length})
          </h3>
          <div className="space-y-3">
            {data.shipments.map((s) => (
              <div key={s.id} className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                    {s.reverse_category || 'Reverse Cargo'}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{s.tracking_code}</span>
                </div>
                <div className="font-semibold text-sm text-[#0F172A]">{s.title}</div>
                <div className="text-xs text-slate-600 flex items-center justify-between">
                  <span>{s.pickup_city} → {s.destination_city} ({s.total_weight_kg} kg)</span>
                  <span className="font-semibold text-emerald-700">
                    {s.vehicle_code ? `Matched: ${s.vehicle_code}` : 'Ready to Match'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Returning Vehicles */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <h3 className="font-display font-bold text-base text-[#0F172A]">
            Compatible Returning Vehicles ({data.returningVehicles.length})
          </h3>
          <div className="space-y-3">
            {data.returningVehicles.map((v) => (
              <div key={v.id} className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-sm text-[#0F172A]">{v.code}</span>
                    <span className="text-xs text-slate-500">{v.transporter_name}</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <Leaf className="w-3.5 h-3.5" /> 18% Return Discount
                  </span>
                </div>
                <div className="text-xs text-slate-600 flex items-center justify-between">
                  <span>Route: <strong>{v.origin_city} → {v.destination_city}</strong> ({v.distance_km} km)</span>
                  <span>Available: <strong>{v.available_weight_kg} kg</strong></span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  Accepts: {v.cargo_types}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
