import { useState, useEffect } from 'react';
import {
  Package,
  MapPin,
  Truck,
  KeyRound,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Map,
} from 'lucide-react';
import { api } from '../api';
import AnimatedIndiaMap from './AnimatedIndiaMap';

const STEPS = [
  { step: 1, label: 'Order Registered' },
  { step: 2, label: 'Picked Up' },
  { step: 3, label: 'Loaded' },
  { step: 4, label: 'In Transit' },
  { step: 5, label: 'Checkpoint' },
  { step: 6, label: 'Out for Delivery' },
  { step: 7, label: 'Delivered' },
];

export default function CustomerDashboard({ onRefreshAll }: { onRefreshAll?: () => void }) {
  const [packages, setPackages] = useState<any[]>([]);
  const [selectedCode, setSelectedCode] = useState<string>('');
  const [detail, setDetail] = useState<any>(null);
  const [showMap, setShowMap] = useState(false);

  const [otpInput, setOtpInput] = useState('');
  const [conditionNotes, setConditionNotes] = useState('Received in good condition');
  const [damageReported, setDamageReported] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const loadOrders = async () => {
    const list = await api.getPackages();
    setPackages(list);
    if (list.length > 0 && !selectedCode) {
      setSelectedCode(list[0].package_code);
    }
  };

  const loadDetail = async (code: string) => {
    try {
      const d = await api.getPackageDetail(code);
      setDetail(d);
    } catch {
      setDetail(null);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    if (selectedCode) {
      setFeedback(null);
      loadDetail(selectedCode);
    }
  }, [selectedCode]);

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      const res = await api.verifyDelivery(selectedCode, {
        otp: otpInput,
        verifiedBy: detail?.package?.receiver_name || 'Customer',
        conditionNotes,
        damageReported,
      });
      setFeedback({ type: 'ok', text: res.message });
      setOtpInput('');
      await loadDetail(selectedCode);
      await loadOrders();
      onRefreshAll?.();
    } catch (err: any) {
      setFeedback({ type: 'err', text: err.message });
    }
  };

  const handleReportMissing = async () => {
    if (!selectedCode) return;
    setFeedback(null);
    try {
      const res = await api.reportMissing({
        packageCode: selectedCode,
        reportedBy: 'Customer Portal',
        notes: 'Customer reported package missing or delayed.',
      });
      setFeedback({ type: 'ok', text: res.message });
      await loadDetail(selectedCode);
      await loadOrders();
      onRefreshAll?.();
    } catch (err: any) {
      setFeedback({ type: 'err', text: err.message });
    }
  };

  const currentStep = detail?.events?.length
    ? Math.max(...detail.events.map((e: any) => e.status_step))
    : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#202622]">My Orders & Delivery Tracking</h1>
          <p className="text-xs text-[#5A635D] mt-0.5">
            Track your individual packages in real time, verify delivery with OTP, or report issues.
          </p>
        </div>
        <button
          onClick={() => setShowMap((v) => !v)}
          className="cl-btn-secondary px-3.5 py-2 text-xs inline-flex items-center gap-1.5 self-start"
        >
          <Map className="w-3.5 h-3.5 text-[#173F35]" />
          {showMap ? 'Hide Live Tracking Map' : 'View Live India Tracking Map'}
        </button>
      </div>

      {showMap && <AnimatedIndiaMap />}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* My Orders List */}
        <div className="lg:col-span-4 cl-surface p-5 space-y-3">
          <div className="font-display font-bold text-sm text-[#202622] flex items-center gap-2">
            <Package className="w-4 h-4 text-[#173F35]" /> My Orders ({packages.length})
          </div>
          <div className="divide-y divide-[#E3E1D8] max-h-[520px] overflow-y-auto">
            {packages.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedCode(p.package_code)}
                className={`w-full text-left py-3 px-2.5 transition rounded-[6px] ${
                  selectedCode === p.package_code ? 'bg-[#EDF2E8]' : 'hover:bg-[#FAFAF7]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#202622]">{p.package_code}</span>
                  <span
                    className={`font-mono text-[10px] uppercase px-1.5 py-0.5 rounded ${
                      p.is_missing
                        ? 'bg-[#FEF2F2] text-[#B91C1C]'
                        : p.status === 'delivered'
                        ? 'bg-[#EDF2E8] text-[#173F35]'
                        : 'bg-[#F7F6F0] text-[#5A635D]'
                    }`}
                  >
                    {p.status.replaceAll('_', ' ')}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#202622] mt-1 truncate">{p.product_name}</div>
                <div className="text-[11px] text-[#5A635D] mt-0.5">
                  To {p.destination_city} · {p.assigned_vehicle_code || 'Assigning vehicle'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Order Tracking Details */}
        <div className="lg:col-span-8">
          {detail?.package ? (
            <div className="cl-surface p-6 space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E3E1D8] pb-4">
                <div>
                  <div className="font-mono text-xs text-[#173F35] font-semibold">
                    {detail.package.package_code}
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#202622] mt-0.5">
                    {detail.package.product_name}
                  </h2>
                  <p className="text-xs text-[#5A635D] mt-1">
                    Sent by <strong className="text-[#202622]">{detail.package.sender_name}</strong> · Destination:{' '}
                    <strong className="text-[#202622]">{detail.package.destination_city}</strong>
                  </p>
                </div>
                <div className="text-xs sm:text-right">
                  <div className="text-[#5A635D]">Assigned Vehicle</div>
                  <div className="font-mono font-semibold text-[#173F35] text-sm mt-0.5 inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5" />
                    {detail.package.assigned_vehicle_code || 'Awaiting Assignment'}
                  </div>
                </div>
              </div>

              {/* Security / Misrouting Alert if present */}
              {detail.incidents?.some((i: any) => i.status === 'open') && (
                <div className="p-3.5 rounded-[8px] bg-[#FEF2F2] border border-red-200 text-xs text-[#B91C1C] flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <strong>Active Delivery Alert: </strong>
                    {detail.incidents.find((i: any) => i.status === 'open')?.description}
                  </div>
                </div>
              )}

              {/* Last Verified Location */}
              <div className="p-4 rounded-[8px] bg-[#F7F6F0] border border-[#E3E1D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#173F35] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#5A635D]">Last Verified Package Location</div>
                    <div className="font-semibold text-[#202622]">{detail.package.last_verified_location}</div>
                  </div>
                </div>
                {detail.package.status !== 'delivered' && !detail.package.is_missing && (
                  <button
                    onClick={handleReportMissing}
                    className="text-xs font-medium text-[#D77B55] hover:underline self-start sm:self-center"
                  >
                    Report Missing / Delayed
                  </button>
                )}
              </div>

              {/* 7-Stage Progress */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#5A635D] mb-2.5">
                  Delivery Progress
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {STEPS.map((st) => {
                    const done = currentStep >= st.step;
                    return (
                      <div key={st.step} className="text-center">
                        <div className={`h-2 rounded-[2px] mb-1.5 ${done ? 'bg-[#173F35]' : 'bg-[#E3E1D8]'}`} />
                        <div className={`text-[10px] leading-tight ${done ? 'font-semibold text-[#202622]' : 'text-[#5A635D]'}`}>
                          {st.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tracking History */}
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#5A635D]">
                  Package Tracking History
                </div>
                <div className="divide-y divide-[#E3E1D8] border border-[#E3E1D8] rounded-[8px] max-h-44 overflow-y-auto">
                  {detail.events.map((ev: any) => (
                    <div key={ev.id} className="p-3 text-xs flex items-start justify-between gap-3 bg-white">
                      <div>
                        <span className="font-mono font-semibold text-[#173F35] uppercase">
                          {ev.event_type.replaceAll('_', ' ')}
                        </span>
                        <span className="text-[#5A635D]"> · {ev.location}</span>
                        <div className="text-[#202622] mt-0.5">{ev.notes}</div>
                      </div>
                      <span className="font-mono text-[10px] text-[#5A635D] shrink-0 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {ev.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* OTP Delivery Verification */}
              {detail.package.status !== 'delivered' ? (
                <form onSubmit={handleVerifyOtp} className="p-4 rounded-[8px] bg-[#EDF2E8]/60 border border-[#B7C9A8] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#173F35] flex items-center gap-1.5">
                      <KeyRound className="w-4 h-4" /> Confirm Delivery with OTP
                    </span>
                    <span className="font-mono text-[11px] text-[#5A635D]">
                      Your OTP: <strong className="text-[#202622]">{detail.package.delivery_otp}</strong>
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <input
                      required
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="px-3 py-2 rounded-[6px] border border-[#E3E1D8] bg-white font-mono"
                    />
                    <input
                      value={conditionNotes}
                      onChange={(e) => setConditionNotes(e.target.value)}
                      placeholder="Package condition notes"
                      className="px-3 py-2 rounded-[6px] border border-[#E3E1D8] bg-white"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs text-[#5A635D]">
                      <input
                        type="checkbox"
                        checked={damageReported}
                        onChange={(e) => setDamageReported(e.target.checked)}
                      />
                      Report damaged product
                    </label>
                    <button type="submit" className="cl-btn-primary px-4 py-2 text-xs">
                      Verify OTP & Confirm Delivery
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-3.5 rounded-[8px] bg-[#EDF2E8] border border-[#B7C9A8] text-[#173F35] text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Delivery verified and completed.
                </div>
              )}

              {feedback && (
                <div
                  className={`p-3 rounded-[8px] text-xs font-medium ${
                    feedback.type === 'ok'
                      ? 'bg-[#EDF2E8] text-[#173F35]'
                      : 'bg-[#FEF2F2] text-[#B91C1C]'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </div>
          ) : (
            <div className="cl-surface p-8 text-center text-xs text-[#5A635D]">
              Select an order to view live tracking details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
