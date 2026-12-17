import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { api } from '../api';

export default function ReverseLogisticsView({ onGoToShipper }: { onGoToShipper: () => void }) {
  const [data, setData] = useState<{ shipments: any[]; returningVehicles: any[] }>({
    shipments: [],
    returningVehicles: [],
  });

  useEffect(() => {
    api.getReverseLogistics().then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#202622]">Reverse Logistics</h1>
          <p className="text-xs text-[#5A635D] mt-0.5">
            Match product returns, reusable HDPE crates, and recyclables with empty returning vehicles.
          </p>
        </div>
        <button
          onClick={onGoToShipper}
          className="cl-btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5 self-start"
        >
          Match Reverse Shipments <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="cl-surface overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E3E1D8] bg-[#FAFAF7] text-xs font-semibold text-[#202622]">
            Reverse Logistics Requests ({data.shipments.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E3E1D8] text-[#5A635D] bg-[#FAFAF7]">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Category & Title</th>
                  <th className="py-2.5 px-4 font-semibold">Corridor</th>
                  <th className="py-2.5 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E1D8]">
                {data.shipments.map((s) => (
                  <tr key={s.id} className="hover:bg-[#FAFAF7]">
                    <td className="py-3 px-4">
                      <div className="font-mono text-[10px] text-[#173F35] uppercase">
                        {s.reverse_category || 'Reverse'}
                      </div>
                      <div className="font-medium text-[#202622]">{s.title}</div>
                    </td>
                    <td className="py-3 px-4 text-[#5A635D]">
                      {s.pickup_city} → {s.destination_city}
                      <div className="font-mono text-[11px]">{s.total_weight_kg} kg</div>
                    </td>
                    <td className="py-3 px-4 font-mono">
                      {s.vehicle_code ? (
                        <span className="px-2 py-0.5 rounded bg-[#EDF2E8] text-[#173F35]">{s.vehicle_code}</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-[#FAF0EB] text-[#D77B55]">Open</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="cl-surface overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E3E1D8] bg-[#FAFAF7] text-xs font-semibold text-[#202622]">
            Returning Vehicles ({data.returningVehicles.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E3E1D8] text-[#5A635D] bg-[#FAFAF7]">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Vehicle</th>
                  <th className="py-2.5 px-4 font-semibold">Return Corridor</th>
                  <th className="py-2.5 px-4 font-semibold">Available</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E1D8]">
                {data.returningVehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-[#FAFAF7]">
                    <td className="py-3 px-4">
                      <div className="font-mono font-semibold text-[#202622]">{v.code}</div>
                      <div className="text-[11px] text-[#5A635D]">{v.transporter_name}</div>
                    </td>
                    <td className="py-3 px-4 text-[#202622]">
                      {v.origin_city} → {v.destination_city}
                      <div className="text-[11px] text-[#173F35]">18% return discount</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[#202622]">{v.available_weight_kg} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
