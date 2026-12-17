import { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import {
  QrCode,
  ShieldAlert,
  CheckCircle2,
  Camera,
  CameraOff,
  MapPin,
  Clock,
  Truck,
  KeyRound,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { api } from '../api';

const TIMELINE_STEPS = [
  { step: 1, key: 'registered', label: 'Package Registered' },
  { step: 2, key: 'pickup_verified', label: 'Pickup Verified' },
  { step: 3, key: 'loaded', label: 'Loaded onto Assigned Vehicle' },
  { step: 4, key: 'in_transit', label: 'In Transit' },
  { step: 5, key: 'checkpoint_verified', label: 'Checkpoint Verified' },
  { step: 6, key: 'out_for_delivery', label: 'Out for Delivery' },
  { step: 7, key: 'delivered', label: 'Delivered' },
];

export default function PackageSecurityHub({ onRefreshAll }: { onRefreshAll?: () => void }) {
  const [packages, setPackages] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [selectedCode, setSelectedCode] = useState('EM-PKG-0042');
  const [detail, setDetail] = useState<any>(null);

  // Scanner state
  const [scanCode, setScanCode] = useState('EM-PKG-0042');
  const [scanAction, setScanAction] = useState('loaded');
  const [scanVehicle, setScanVehicle] = useState('TRK-108');
  const [scanLocation, setScanLocation] = useState('Electronic City Hub, Bengaluru');
  const [scanHandler, setScanHandler] = useState('Loading Bay Operator');
  const [cameraActive, setCameraActive] = useState(false);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  // Alert / feedback state
  const [securityAlert, setSecurityAlert] = useState<any>(null);
  const [scanSuccess, setScanSuccess] = useState<string | null>(null);

  // Delivery OTP state
  const [otpInput, setOtpInput] = useState('');
  const [conditionNotes, setConditionNotes] = useState('Intact, tamper-evident seal verified');
  const [damageReported, setDamageReported] = useState(false);
  const [otpMessage, setOtpMessage] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | null>(null);

  const loadAll = async () => {
    const [pkgs, vehs] = await Promise.all([api.getPackages(), api.getVehicles()]);
    setPackages(pkgs);
    setVehicles(vehs);
  };

  const loadDetail = async (code: string) => {
    try {
      const data = await api.getPackageDetail(code);
      setDetail(data);
    } catch {
      setDetail(null);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    if (selectedCode) loadDetail(selectedCode);
  }, [selectedCode]);

  useEffect(() => {
    if (cameraActive) {
      const scanner = new Html5QrcodeScanner(
        'qr-reader-region',
        { fps: 10, qrbox: { width: 220, height: 220 } },
        false
      );
      scanner.render(
        (decodedText) => {
          setScanCode(decodedText.trim());
          setSelectedCode(decodedText.trim());
          setCameraActive(false);
          scanner.clear().catch(() => {});
        },
        () => {}
      );
      scannerRef.current = scanner;
      return () => {
        scanner.clear().catch(() => {});
      };
    }
  }, [cameraActive]);

  const executeScan = async (
    codeOverride?: string,
    vehicleOverride?: string,
    actionOverride?: string
  ) => {
    const targetCode = codeOverride || scanCode;
    const targetVehicle = vehicleOverride || scanVehicle;
    const targetAction = actionOverride || scanAction;

    setSecurityAlert(null);
    setScanSuccess(null);

    try {
      const res = await api.scanPackage(targetCode, {
        action: targetAction,
        vehicleCode: targetVehicle,
        location: scanLocation,
        handlerName: scanHandler,
      });
      setScanSuccess(res.message);
      setSelectedCode(targetCode);
      await loadDetail(targetCode);
      await loadAll();
      onRefreshAll?.();
    } catch (err: any) {
      if (err.status === 409 && err.data?.alert) {
        setSecurityAlert(err.data);
        setSelectedCode(targetCode);
        await loadDetail(targetCode);
        onRefreshAll?.();
      } else {
        setSecurityAlert({ error: err.message });
      }
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpMessage(null);
    setOtpError(null);
    try {
      const res = await api.verifyDelivery(selectedCode, {
        otp: otpInput,
        verifiedBy: detail?.package?.receiver_name,
        conditionNotes,
        damageReported,
      });
      setOtpMessage(res.message);
      setOtpInput('');
      await loadDetail(selectedCode);
      await loadAll();
      onRefreshAll?.();
    } catch (err: any) {
      setOtpError(err.message);
    }
  };

  const currentStep = detail?.events?.length
    ? Math.max(...detail.events.map((e: any) => e.status_step))
    : 1;

  return (
    <div className="space-y-6">
      {/* Prominent Misrouting / Wrong Vehicle Security Alert */}
      {securityAlert && (
        <div className="p-6 rounded-2xl bg-red-50 border-2 border-red-400 shadow-md space-y-4 animate-pulse-once">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-red-700">
                  Critical Security Incident #{securityAlert.incidentId} • Loading Rejected
                </div>
                <h3 className="font-display text-lg font-extrabold text-red-900">
                  {securityAlert.error}
                </h3>
              </div>
            </div>
            <button
              onClick={() => setSecurityAlert(null)}
              className="text-xs font-semibold text-red-700 hover:underline"
            >
              Dismiss
            </button>
          </div>

          {securityAlert.expectedVehicle && (
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-xl border border-red-200">
                <div className="text-slate-500">Expected Assigned Vehicle</div>
                <div className="font-bold text-emerald-700 text-sm mt-0.5">
                  {securityAlert.expectedVehicle.code}
                </div>
                <div className="text-slate-600">{securityAlert.expectedVehicle.route}</div>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-red-300">
                <div className="text-slate-500">Incorrectly Scanned Vehicle</div>
                <div className="font-bold text-red-700 text-sm mt-0.5">
                  {securityAlert.scannedVehicle.code}
                </div>
                <div className="text-slate-600">{securityAlert.scannedVehicle.route}</div>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-red-200">
                <div className="text-slate-500">Intended Destination</div>
                <div className="font-bold text-[#0F172A] text-sm mt-0.5">
                  {securityAlert.intendedDestination}
                </div>
                <div className="text-slate-600">Package: {securityAlert.packageCode}</div>
              </div>
            </div>
          )}

          {securityAlert.recommendedAction && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-red-200">
              <div className="text-xs text-slate-700">
                <strong className="text-red-800">Recommended Corrective Action: </strong>
                {securityAlert.recommendedAction}
              </div>
              <button
                onClick={() => {
                  setScanVehicle(securityAlert.expectedVehicle.code);
                  executeScan(securityAlert.packageCode, securityAlert.expectedVehicle.code, 'loaded');
                }}
                className="shrink-0 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Correct & Re-Scan onto {securityAlert.expectedVehicle.code}
              </button>
            </div>
          )}
        </div>
      )}

      {scanSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {scanSuccess}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: QR Scanner & Wrong-Vehicle Loading Gate */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-emerald-600" />
                <h2 className="font-display font-bold text-base text-[#0F172A]">
                  Package QR Scanner & Loading Gate
                </h2>
              </div>
              <button
                onClick={() => setCameraActive((v) => !v)}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 flex items-center gap-1.5"
              >
                {cameraActive ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
                {cameraActive ? 'Close Camera' : 'Camera Scan'}
              </button>
            </div>

            {cameraActive && (
              <div id="qr-reader-region" className="rounded-xl overflow-hidden border border-slate-200" />
            )}

            {/* One-Click Hackathon Demo Trigger */}
            <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 space-y-2">
              <div className="text-xs font-bold text-orange-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                Live Misrouting Prevention Demo
              </div>
              <p className="text-[11px] text-orange-800">
                <strong>EM-PKG-0042</strong> is assigned to <strong>TRK-102</strong> (Bengaluru → Hyderabad).
                Test loading it onto <strong>TRK-108</strong> (Bengaluru → Chennai).
              </p>
              <button
                onClick={() => {
                  setScanCode('EM-PKG-0042');
                  setScanVehicle('TRK-108');
                  setScanAction('loaded');
                  executeScan('EM-PKG-0042', 'TRK-108', 'loaded');
                }}
                className="w-full py-2 rounded-lg bg-orange-600 text-white text-xs font-semibold hover:bg-orange-700 transition"
              >
                Simulate Wrong-Truck Load (EM-PKG-0042 → TRK-108)
              </button>
            </div>

            {/* Manual Scan Form */}
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Package ID (Manual Entry or QR)
                </label>
                <input
                  value={scanCode}
                  onChange={(e) => setScanCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-xs"
                  placeholder="EM-PKG-0042"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Scan Event</label>
                  <select
                    value={scanAction}
                    onChange={(e) => setScanAction(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                  >
                    <option value="pickup_verified">Pickup Verified</option>
                    <option value="loaded">Load onto Vehicle</option>
                    <option value="in_transit">In Transit</option>
                    <option value="checkpoint_verified">Checkpoint Verified</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Vehicle at Bay</label>
                  <select
                    value={scanVehicle}
                    onChange={(e) => setScanVehicle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                  >
                    {vehicles.map((v) => (
                      <option key={v.vehicle_id} value={v.code}>
                        {v.code} ({v.origin_city}→{v.destination_city})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Location</label>
                  <input
                    value={scanLocation}
                    onChange={(e) => setScanLocation(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Handler Name</label>
                  <input
                    value={scanHandler}
                    onChange={(e) => setScanHandler(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <button
                onClick={() => executeScan()}
                className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition"
              >
                Verify & Record Package Scan
              </button>
            </div>
          </div>

          {/* Package Selector */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-display font-bold text-sm text-[#0F172A] mb-3">
              Tracked Individual Packages ({packages.length})
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {packages.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedCode(p.package_code);
                    setScanCode(p.package_code);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                    selectedCode === p.package_code
                      ? 'border-[#0F172A] bg-slate-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="font-mono font-bold text-xs text-[#0F172A]">{p.package_code}</div>
                    <div className="text-xs text-slate-600 truncate max-w-[200px]">{p.product_name}</div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      p.is_missing
                        ? 'bg-red-100 text-red-700'
                        : p.status === 'delivered'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {p.status.replaceAll('_', ' ')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Digital Identity, QR Code, 7-Step Timeline & Delivery OTP */}
        <div className="lg:col-span-7 space-y-5">
          {detail?.package ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-lg text-[#0F172A]">
                      {detail.package.package_code}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {detail.package.status.replaceAll('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-800">
                    {detail.package.product_name}
                  </h3>
                  <p className="text-xs text-slate-500">{detail.package.description}</p>
                  <div className="text-xs text-slate-600 flex flex-wrap gap-3 pt-1">
                    <span>Weight: <strong>{detail.package.weight_kg} kg</strong></span>
                    <span>Dims: <strong>{detail.package.dimensions_cm} cm</strong></span>
                    <span>Dest: <strong>{detail.package.destination_city}</strong></span>
                    <span>Vehicle: <strong>{detail.package.assigned_vehicle_code || 'Unassigned'}</strong></span>
                  </div>
                </div>

                {/* Privacy-safe QR Code (encodes only package_code) */}
                <div className="flex flex-col items-center p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 shrink-0">
                  <QRCodeSVG value={detail.package.package_code} size={96} level="M" />
                  <span className="text-[10px] font-mono text-slate-500 mt-1.5">
                    Safe QR • ID Only
                  </span>
                </div>
              </div>

              {/* Vehicle Location vs Package Last Verified Location Gap */}
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    Package Last Verified Scan
                  </div>
                  <div className="font-bold text-[#0F172A] mt-1">
                    {detail.package.last_verified_location}
                  </div>
                  <div className="text-slate-500 mt-0.5">
                    Handler: {detail.package.last_handler_name}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-slate-500 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#0F172A]" />
                    Assigned Vehicle Position (Simulated)
                  </div>
                  <div className="font-bold text-[#0F172A] mt-1">
                    {detail.package.vehicle_current_city || 'Not Assigned'}
                  </div>
                  <div
                    className={`mt-0.5 font-semibold ${
                      detail.locationGapKm > 50 ? 'text-orange-600' : 'text-emerald-700'
                    }`}
                  >
                    Gap from last verified scan: {detail.locationGapKm} km
                  </div>
                </div>
              </div>

              {/* 7-Step Progress Bar */}
              <div>
                <div className="text-xs font-bold text-slate-700 mb-3">
                  7-Stage Individual Package Custody Timeline
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {TIMELINE_STEPS.map((st) => {
                    const active = currentStep >= st.step;
                    return (
                      <div key={st.key} className="text-center">
                        <div
                          className={`h-2 rounded-full mb-1.5 ${
                            active ? 'bg-emerald-500' : 'bg-slate-200'
                          }`}
                        />
                        <div
                          className={`text-[10px] leading-tight ${
                            active ? 'font-semibold text-[#0F172A]' : 'text-slate-400'
                          }`}
                        >
                          {st.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Event Log */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-700">Chain-of-Custody Audit Log</div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {detail.events.map((ev: any) => (
                    <div
                      key={ev.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-start justify-between gap-3"
                    >
                      <div>
                        <span className="font-bold text-[#0F172A] uppercase">
                          {ev.event_type.replaceAll('_', ' ')}
                        </span>
                        <span className="text-slate-500"> • {ev.location}</span>
                        <div className="text-slate-600 mt-0.5">{ev.notes}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Handler: {ev.handler_name} {ev.vehicle_code ? `• Vehicle: ${ev.vehicle_code}` : ''}
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-400 shrink-0 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {ev.timestamp}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery OTP Verification */}
              {detail.package.status !== 'delivered' && (
                <form
                  onSubmit={handleVerifyOtp}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                      <KeyRound className="w-4 h-4 text-emerald-600" />
                      Delivery OTP Verification & Condition Sign-off
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">
                      Demo OTP: <strong>{detail.package.delivery_otp}</strong>
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <input
                      required
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="Enter 6-digit Receiver OTP"
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                    />
                    <input
                      value={conditionNotes}
                      onChange={(e) => setConditionNotes(e.target.value)}
                      placeholder="Package condition notes"
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={damageReported}
                        onChange={(e) => setDamageReported(e.target.checked)}
                      />
                      Report package damage
                    </label>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                    >
                      Verify OTP & Complete Delivery
                    </button>
                  </div>
                  {otpMessage && <div className="text-xs font-semibold text-emerald-700">{otpMessage}</div>}
                  {otpError && <div className="text-xs font-semibold text-red-600">{otpError}</div>}
                </form>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              Select a package to view its digital identity and custody timeline.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
