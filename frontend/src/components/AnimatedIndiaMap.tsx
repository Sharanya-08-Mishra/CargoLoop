import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Maximize2, Minimize2, Info } from 'lucide-react';

interface StoryBeat {
  step: number;
  tag: string;
  title: string;
  detail: string;
  utilPct: number;
  savingsInr: number;
  co2Kg: number;
  alert?: string;
  trucks: { id: string; x: number; y: number; color: string; label: string }[];
}

const CITIES_SVG = [
  { code: 'BOM', name: 'Mumbai', x: 145, y: 278 },
  { code: 'PNQ', name: 'Pune', x: 168, y: 294 },
  { code: 'SLP', name: 'Solapur', x: 205, y: 316 },
  { code: 'HYD', name: 'Hyderabad', x: 256, y: 312 },
  { code: 'KNL', name: 'Kurnool', x: 248, y: 348 },
  { code: 'BLR', name: 'Bengaluru', x: 238, y: 398 },
  { code: 'MAA', name: 'Chennai', x: 292, y: 396 },
];

const STORY_BEATS: StoryBeat[] = [
  {
    step: 1,
    tag: '01 · PREDICTIVE RETURN-LOAD',
    title: 'TRK-102 approaches Bengaluru; return load predicted before arrival',
    detail: 'Journey Intelligence predicts TRK-102 availability at BLR and identifies Hyderabad-bound demand proactively.',
    utilPct: 18,
    savingsInr: 0,
    co2Kg: 0,
    trucks: [
      { id: 'TRK-102', x: 242, y: 382, color: '#173F35', label: 'TRK-102 (18%)' },
      { id: 'TRK-309', x: 256, y: 312, color: '#202622', label: 'TRK-309' },
      { id: 'TRK-205', x: 168, y: 294, color: '#D77B55', label: 'TRK-205' },
    ],
  },
  {
    step: 2,
    tag: '02 · MULTI-BUSINESS POOLING',
    title: 'Compatible cargo pooled from Business A & Business B onto TRK-102',
    detail: 'Smart Meters (1,200 kg) + Edge Routers (1,850 kg) safely combined; compatibility rules verified.',
    utilPct: 56,
    savingsInr: 4600,
    co2Kg: 148,
    trucks: [
      { id: 'TRK-102', x: 238, y: 398, color: '#173F35', label: 'TRK-102 (56%)' },
      { id: 'TRK-309', x: 236, y: 314, color: '#202622', label: 'TRK-309' },
      { id: 'TRK-205', x: 162, y: 290, color: '#D77B55', label: 'TRK-205' },
    ],
  },
  {
    step: 3,
    tag: '03 · UTILIZATION LIFT',
    title: 'TRK-102 utilization climbs from 18% to 74% before departure',
    detail: 'Profitability engine confirms +₹10,613 net profit after detour diesel and handling costs.',
    utilPct: 74,
    savingsInr: 7800,
    co2Kg: 214,
    trucks: [
      { id: 'TRK-102', x: 240, y: 386, color: '#173F35', label: 'TRK-102 (74%)' },
      { id: 'TRK-309', x: 222, y: 315, color: '#202622', label: 'TRK-309' },
      { id: 'TRK-205', x: 155, y: 285, color: '#D77B55', label: 'TRK-205' },
    ],
  },
  {
    step: 4,
    tag: '04 · REVERSE LOGISTICS PICKUP',
    title: 'Reusable HDPE crates added along the return corridor',
    detail: 'Reverse Logistics Marketplace consolidates returnable packaging onto TRK-102 at 18% backhaul discount.',
    utilPct: 86,
    savingsInr: 9920,
    co2Kg: 288,
    trucks: [
      { id: 'TRK-102', x: 245, y: 364, color: '#173F35', label: 'TRK-102 (86%)' },
      { id: 'TRK-309', x: 212, y: 316, color: '#202622', label: 'TRK-309' },
      { id: 'TRK-205', x: 145, y: 278, color: '#D77B55', label: 'TRK-205' },
    ],
  },
  {
    step: 5,
    tag: '05 · INDIVIDUAL PACKAGE QR VERIFICATION',
    title: 'EM-PKG-0042 scanned with privacy-safe QR identity',
    detail: 'Digital chain-of-custody logs timestamp, hub location, and handler for every individual package.',
    utilPct: 86,
    savingsInr: 9920,
    co2Kg: 288,
    trucks: [
      { id: 'TRK-102', x: 248, y: 348, color: '#173F35', label: 'TRK-102 ✓ QR' },
      { id: 'TRK-108', x: 266, y: 397, color: '#5A635D', label: 'TRK-108 → MAA' },
      { id: 'TRK-309', x: 205, y: 316, color: '#202622', label: 'TRK-309' },
    ],
  },
  {
    step: 6,
    tag: '06 · WRONG-VEHICLE DETECTION',
    title: 'ALERT: EM-PKG-0042 blocked from loading onto TRK-108 (Chennai)',
    detail: 'CargoLoop rejects loading confirmation, logs Security Incident, and redirects package to TRK-102.',
    utilPct: 86,
    savingsInr: 9920,
    co2Kg: 288,
    alert: 'MISROUTING BLOCKED: EM-PKG-0042 → TRK-108 REJECTED',
    trucks: [
      { id: 'TRK-102', x: 250, y: 336, color: '#173F35', label: 'TRK-102 (Assigned)' },
      { id: 'TRK-108', x: 278, y: 396, color: '#B91C1C', label: 'TRK-108 ✕ BLOCKED' },
      { id: 'TRK-309', x: 205, y: 316, color: '#202622', label: 'TRK-309' },
    ],
  },
  {
    step: 7,
    tag: '07 · VEHICLE BREAKDOWN (DIGITAL TWIN)',
    title: 'TRK-309 reports breakdown near Solapur on Hyderabad → Pune corridor',
    detail: 'Digital Twin identifies affected packages and scans nearby fleet for compatible spare capacity.',
    utilPct: 86,
    savingsInr: 9920,
    co2Kg: 288,
    alert: 'BREAKDOWN DETECTED: TRK-309 AT SOLAPUR',
    trucks: [
      { id: 'TRK-102', x: 253, y: 324, color: '#173F35', label: 'TRK-102' },
      { id: 'TRK-309', x: 205, y: 316, color: '#B91C1C', label: 'TRK-309 ⚠ STOPPED' },
      { id: 'TRK-205', x: 175, y: 298, color: '#D77B55', label: 'TRK-205 (Backup)' },
    ],
  },
  {
    step: 8,
    tag: '08 · EMERGENCY LOAD REDISTRIBUTION',
    title: 'TRK-205 dispatched to Solapur; QR-verified transfer preserves custody',
    detail: 'Affected businesses notified automatically; individual package QR scans verify transfer onto TRK-205.',
    utilPct: 88,
    savingsInr: 11200,
    co2Kg: 312,
    trucks: [
      { id: 'TRK-102', x: 256, y: 312, color: '#173F35', label: 'TRK-102' },
      { id: 'TRK-205', x: 198, y: 312, color: '#173F35', label: 'TRK-205 ✓ TRANSFER' },
    ],
  },
  {
    step: 9,
    tag: '09 · OTP-VERIFIED DELIVERY',
    title: 'All pooled & recovered packages delivered with 6-digit OTP sign-off',
    detail: 'Zero lost cargo, zero misrouted packages, complete audit trail closed in SQLite.',
    utilPct: 88,
    savingsInr: 12400,
    co2Kg: 346,
    trucks: [
      { id: 'TRK-102', x: 256, y: 312, color: '#173F35', label: 'HYD ✓ DELIVERED' },
      { id: 'TRK-205', x: 168, y: 294, color: '#173F35', label: 'PNQ ✓ DELIVERED' },
    ],
  },
  {
    step: 10,
    tag: '10 · FINAL IMPACT SUMMARY',
    title: 'No wasted miles. No lost cargo.',
    detail: '88% utilization · ₹12,400 saved · 346 kg CO₂ avoided · 1 misrouting prevented · 1 breakdown recovered.',
    utilPct: 88,
    savingsInr: 12400,
    co2Kg: 346,
    trucks: [
      { id: 'TRK-102', x: 256, y: 312, color: '#173F35', label: 'TRK-102' },
      { id: 'TRK-205', x: 168, y: 294, color: '#173F35', label: 'TRK-205' },
      { id: 'TRK-108', x: 292, y: 396, color: '#202622', label: 'TRK-108' },
    ],
  },
];

export default function AnimatedIndiaMap() {
  const [beatIdx, setBeatIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!playing) return;
    const ms = Math.round(2800 / speed);
    const t = setInterval(() => {
      setBeatIdx((prev) => (prev + 1) % STORY_BEATS.length);
    }, ms);
    return () => clearInterval(t);
  }, [playing, speed]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const beat = STORY_BEATS[beatIdx];

  return (
    <div ref={containerRef} className="cl-surface overflow-hidden bg-white">
      {/* Presentation Control Bar */}
      <div className="px-5 py-3 border-b border-[#E3E1D8] bg-[#FAFAF7] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono font-semibold text-[#173F35]">INDIA CORRIDOR STORYBOARD</span>
          <span className="text-[#5A635D] flex items-center gap-1">
            <Info className="w-3.5 h-3.5" /> Simulated vehicle movement
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="cl-btn-primary px-3 py-1.5 text-xs inline-flex items-center gap-1"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => { setBeatIdx(0); setPlaying(true); }}
            className="cl-btn-secondary px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
            title="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <div className="inline-flex rounded-[6px] border border-[#E3E1D8] bg-white p-0.5 text-[11px] font-mono">
            {([0.5, 1, 2] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-2 py-1 rounded-[4px] ${speed === s ? 'bg-[#173F35] text-white' : 'text-[#5A635D]'}`}
              >
                {s}×
              </button>
            ))}
          </div>
          <button
            onClick={toggleFullscreen}
            className="cl-btn-secondary px-2.5 py-1.5 text-xs"
            title="Toggle full-screen presentation"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* SVG India Map */}
        <div className="lg:col-span-7 bg-[#F7F6F0] p-4 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E3E1D8]">
          <svg viewBox="60 40 360 430" className="w-full max-w-md h-auto" role="img" aria-label="Animated India Logistics Map">
            {/* Stylized geographically accurate India outline */}
            <path
              d="M 190 56 L 232 68 L 258 95 L 245 128 L 285 152 L 336 168 L 368 158 L 392 178 L 378 212 L 340 218 L 325 256 L 348 278 L 315 316 L 298 362 L 294 404 L 268 446 L 236 456 L 216 420 L 188 372 L 154 318 L 138 272 L 116 248 L 128 214 L 110 194 L 146 166 L 172 132 L 166 94 Z"
              fill="#FFFFFF"
              stroke="#D5D2C7"
              strokeWidth="2"
            />

            {/* Corridors */}
            <g stroke="#B7C9A8" strokeWidth="2.5" strokeDasharray="5 4" fill="none">
              <line x1="238" y1="398" x2="256" y2="312" />
              <line x1="238" y1="398" x2="292" y2="396" />
              <line x1="256" y1="312" x2="168" y2="294" />
              <line x1="168" y1="294" x2="145" y2="278" />
            </g>

            {/* City Nodes */}
            {CITIES_SVG.map((c) => (
              <g key={c.code}>
                <circle cx={c.x} cy={c.y} r="4" fill="#173F35" />
                <text
                  x={c.x + 7}
                  y={c.y + 3}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#202622"
                  fontWeight="600"
                >
                  {c.name}
                </text>
              </g>
            ))}

            {/* Animated Miniature SVG Trucks */}
            {beat.trucks.map((t) => (
              <g
                key={t.id}
                style={{
                  transform: `translate(${t.x}px, ${t.y}px)`,
                  transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect x="-10" y="-7" width="20" height="12" rx="3" fill={t.color} stroke="#FFFFFF" strokeWidth="1.5" />
                <rect x="6" y="-4" width="6" height="9" rx="1.5" fill={t.color} />
                <rect x="-26" y="-23" width="66" height="13" rx="3" fill="#202622" opacity="0.9" />
                <text
                  x="7"
                  y="-14"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#F7F6F0"
                >
                  {t.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Live Narrative & Metrics Panel */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#173F35]">
              {beat.tag}
            </div>
            <h2 className="font-display text-xl font-bold text-[#202622] leading-snug">
              {beat.title}
            </h2>
            <p className="text-xs text-[#5A635D] leading-relaxed">{beat.detail}</p>

            {beat.alert && (
              <div className="p-3 rounded-[8px] bg-[#FEF2F2] border border-red-200 font-mono text-[11px] font-semibold text-[#B91C1C]">
                {beat.alert}
              </div>
            )}
          </div>

          {/* Live Story Metrics */}
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-[8px] bg-[#F7F6F0] border border-[#E3E1D8]">
              <div className="text-[10px] text-[#5A635D]">Utilization</div>
              <div className="font-mono text-base font-semibold text-[#173F35] mt-0.5">{beat.utilPct}%</div>
            </div>
            <div className="p-3 rounded-[8px] bg-[#F7F6F0] border border-[#E3E1D8]">
              <div className="text-[10px] text-[#5A635D]">Savings</div>
              <div className="font-mono text-base font-semibold text-[#202622] mt-0.5">₹{beat.savingsInr.toLocaleString()}</div>
            </div>
            <div className="p-3 rounded-[8px] bg-[#F7F6F0] border border-[#E3E1D8]">
              <div className="text-[10px] text-[#5A635D]">CO₂ Avoided</div>
              <div className="font-mono text-base font-semibold text-[#173F35] mt-0.5">{beat.co2Kg} kg</div>
            </div>
          </div>

          {/* 10-Beat Scrubber */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-[10px] text-[#5A635D]">
              <span>STEP {beat.step} OF {STORY_BEATS.length}</span>
              <span>CLICK ANY STEP TO JUMP</span>
            </div>
            <div className="grid grid-cols-10 gap-1">
              {STORY_BEATS.map((b, idx) => (
                <button
                  key={b.step}
                  onClick={() => { setBeatIdx(idx); setPlaying(false); }}
                  className={`h-2 rounded-[2px] transition ${
                    idx <= beatIdx ? 'bg-[#173F35]' : 'bg-[#E3E1D8] hover:bg-[#B7C9A8]'
                  }`}
                  title={b.title}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
