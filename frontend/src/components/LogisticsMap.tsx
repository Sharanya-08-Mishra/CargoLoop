import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polyline, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Play, Pause, Info } from 'lucide-react';
import { api } from '../api';

export default function LogisticsMap() {
  const [mapData, setMapData] = useState<any>(null);
  const [simulating, setSimulating] = useState(true);
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    api.getMapData().then(setMapData);
  }, []);

  useEffect(() => {
    if (!simulating) return;
    const t = setInterval(() => {
      setProgress((p) => (p >= 0.92 ? 0.1 : Number((p + 0.04).toFixed(2))));
    }, 1500);
    return () => clearInterval(t);
  }, [simulating]);

  if (!mapData) {
    return <div className="p-8 text-center text-sm text-slate-500">Loading interactive logistics map...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs text-slate-600">
          <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#0F172A]">Simulated Demonstration Coordinates: </strong>
            {mapData.notice}
          </div>
        </div>
        <button
          onClick={() => setSimulating((s) => !s)}
          className="shrink-0 px-3.5 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition flex items-center gap-1.5"
        >
          {simulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {simulating ? 'Pause Simulation' : 'Simulate Movement'}
        </button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs px-1">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" /> Returning / Available Truck</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#0F172A] inline-block" /> Active Fleet Truck</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-600 inline-block" /> Missing Cargo / Security Alert</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-[500px]">
        <MapContainer center={[15.8, 76.8]} zoom={6} className="h-full w-full z-0">
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Routes & Vehicles */}
          {mapData.vehicles.map((v: any) => {
            const hasRoute = v.origin_lat && v.destination_lat;
            const simLat = hasRoute
              ? v.origin_lat + (v.destination_lat - v.origin_lat) * progress
              : v.current_lat;
            const simLng = hasRoute
              ? v.origin_lng + (v.destination_lng - v.origin_lng) * progress
              : v.current_lng;

            return (
              <div key={v.id}>
                {hasRoute && (
                  <Polyline
                    positions={[
                      [v.origin_lat, v.origin_lng],
                      [v.destination_lat, v.destination_lng],
                    ]}
                    pathOptions={{
                      color: v.is_return_trip ? '#059669' : '#1E293B',
                      weight: 3,
                      dashArray: v.is_return_trip ? '6 6' : undefined,
                    }}
                  />
                )}
                <CircleMarker
                  center={[simLat, simLng]}
                  radius={9}
                  pathOptions={{
                    color: '#ffffff',
                    weight: 2,
                    fillColor: v.is_return_trip ? '#059669' : '#0F172A',
                    fillOpacity: 0.95,
                  }}
                >
                  <Popup>
                    <div className="text-xs space-y-1">
                      <div className="font-bold">{v.code} ({v.type})</div>
                      <div>Route: {v.origin_city} → {v.destination_city}</div>
                      <div>Available: {v.available_weight_kg} / {v.max_weight_kg} kg</div>
                      <div className="text-[10px] text-slate-500">Simulated GPS position</div>
                    </div>
                  </Popup>
                </CircleMarker>
              </div>
            );
          })}

          {/* Missing Packages */}
          {mapData.missingPackages.map((m: any) => (
            <CircleMarker
              key={`missing-${m.id}`}
              center={[m.last_verified_lat, m.last_verified_lng]}
              radius={11}
              pathOptions={{
                color: '#ffffff',
                weight: 2,
                fillColor: '#DC2626',
                fillOpacity: 0.95,
              }}
            >
              <Popup>
                <div className="text-xs space-y-1">
                  <div className="font-bold text-red-700">MISSING: {m.package_code}</div>
                  <div>{m.product_name}</div>
                  <div>Last Verified: {m.last_verified_location}</div>
                  <div>Handler: {m.last_handler_name}</div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
