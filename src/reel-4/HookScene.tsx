import {AbsoluteFill, Easing, interpolate, random} from 'remotion';
import {C} from '../theme';
import {DustMotes, H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from './common';

// 47-ta dumrano holde-ticket + tader niche theke bera hoye asha folded chirkut-er kon
type Tk = {x: number; y: number; rot: number; w: number; h: number; col: string; cr: number; stripe: boolean};

const TICKET_COLS = ['#f2d488', '#eccb76', '#f6dd9c', '#e8c268', '#f0d07e'];
const TICKETS: Tk[] = Array.from({length: 47}, (_, i) => {
  const r = (k: string) => random(`p4-ticket-${i}-${k}`);
  return {
    x: 185 + r('x') * 690,
    y: 775 + r('y') * 480,
    rot: (r('r') - 0.5) * 150,
    w: 112 + r('w') * 28,
    h: 52 + r('h') * 12,
    col: TICKET_COLS[i % TICKET_COLS.length],
    cr: r('c'),
    stripe: i % 3 !== 0,
  };
});
// je 3-ta ticket chirkut-er kon-er upore pore ache (niche theke bera peyechhe bujhate)
const TOP_TICKETS: Tk[] = [
  {x: 678, y: 1112, rot: -24, w: 120, h: 58, col: '#f2d488', cr: 0.35, stripe: true},
  {x: 812, y: 1218, rot: 16, w: 122, h: 56, col: '#eccb76', cr: 0.7, stripe: false},
  {x: 628, y: 1230, rot: 40, w: 116, h: 56, col: '#f6dd9c', cr: 0.5, stripe: true},
];

const Ticket = ({k}: {k: Tk}) => (
  <g transform={`translate(${k.x} ${k.y}) rotate(${k.rot})`}>
    <rect x={-k.w / 2 + 6} y={-k.h / 2 + 9} width={k.w} height={k.h} rx={7} fill="#000" opacity={0.34} />
    <g transform={`skewX(${(k.cr - 0.5) * 20})`}>
      <rect x={-k.w / 2} y={-k.h / 2} width={k.w} height={k.h} rx={7} fill={k.col} stroke="#4a2c12" strokeWidth={4} />
      {k.stripe && <rect x={k.w / 2 - 28} y={-k.h / 2 + 3} width={20} height={k.h - 6} fill="#bf3a2c" opacity={0.88} />}
      <path
        d={`M${-k.w / 2 + 12} ${-k.h / 2 + 13} h${k.w * 0.42} M${-k.w / 2 + 10} ${-k.h / 2 + 27} h${k.w * 0.28}`}
        stroke="#5c3d1c" strokeWidth={5} strokeLinecap="round" opacity={0.7}
      />
      <path
        d={`M${-k.w * 0.2} ${-k.h / 2 + 2} L${k.w * 0.08} ${k.h / 2 - 4} M${k.w * 0.22} ${-k.h / 2 + 6} L${-k.w * 0.05} ${k.h / 2 - 8}`}
        stroke="#8a6a2c" strokeWidth={3} opacity={0.45} fill="none"
      />
      <path
        d={`M${-k.w * 0.3} ${-k.h * 0.2} L${k.w * 0.3} ${-k.h * 0.3} L${k.w * 0.34} ${k.h * 0.1} L${-k.w * 0.26} ${k.h * 0.25} Z`}
        fill="#fff6cf" opacity={0.22}
      />
    </g>
  </g>
);

export const HookScene = ({t}: {t: number}) => {
  // Drawer khulche: stick-slip "creak" jitter + shesh-e ektu overshoot settle
  const open = ramp(t, 0.14, 1.06, 0, 1, Easing.out(Easing.back(1.15)));
  const openClamped = Math.min(1, open);
  const stick = Math.sin(t * 44) * Math.sin(openClamped * Math.PI) * 9;
  const slideY = -(1 - open) * 760 + stick;
  // creak-er somoy camera-e halka kompon
  const camJit = Math.sin(t * 36) * Math.sin(openClamped * Math.PI) * 0.32;

  // Slow push-in + chirkut-er corner-er dike halka drift
  const zoom = ramp(t, 0.25, 5.9, 1.0, 1.2, inOut);
  const fx = interpolate(zoom, [1, 1.2], [540, 612]);
  const fy = interpolate(zoom, [1, 1.2], [880, 968]);

  // "আর তার নিচে একটা ভাঁজ করা চিরকুট" (2.81-5.21): corner highlight + hat dhuke grip kore tule ane
  const handIn = ramp(t, 3.85, 4.42, 0, 1, outCubic);
  const grip = ramp(t, 4.5, 5.05, 0, 1, inOut);
  const lift = ramp(t, 4.62, 5.75, 0, 1, Easing.in(Easing.quad));
  const liftY = lift * 240;
  const tremor = handIn * (1 - 0.55 * grip) * Math.sin(t * 38) * 1.8;
  const cornerGlow = ramp(t, 2.78, 3.15) * (1 - ramp(t, 5.15, 5.7));
  // "৪৭টা বাজের টিকিট" (0.72-2.16): ticket-gulor upor diye golden sweep
  const sweep = ramp(t, 0.78, 2.2, 0, 1, Easing.inOut(Easing.quad));
  const sweepX = 140 + 820 * sweep;
  const ticketsGlow = ramp(t, 0.72, 0.95) * (1 - ramp(t, 2.2, 2.7));

  const out = 1 - ramp(t, 5.1, 5.98, 0, 1, inOut);

  return (
    <AbsoluteFill style={{backgroundColor: '#070504', opacity: out, filter: `blur(${(1 - out) * 9}px)`}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="hkTable" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d110b" />
            <stop offset="1" stopColor="#120a07" />
          </linearGradient>
          <linearGradient id="hkSlab" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#432618" />
            <stop offset="0.7" stopColor="#2a160e" />
            <stop offset="1" stopColor="#180d08" />
          </linearGradient>
          <linearGradient id="hkTray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8d5a34" />
            <stop offset="1" stopColor="#5d3720" />
          </linearGradient>
          <linearGradient id="hkLip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b07746" />
            <stop offset="1" stopColor="#74472a" />
          </linearGradient>
          <radialGradient id="hkBedShade" cx="0.5" cy="0.42" r="0.7">
            <stop offset="0" stopColor="#ffca6e" stopOpacity={0.28} />
            <stop offset="0.55" stopColor="#2a170f" stopOpacity={0.1} />
            <stop offset="1" stopColor="#0a0503" stopOpacity={0.72} />
          </radialGradient>
          <radialGradient id="hkLamp" cx="0.5" cy="0.36" r="0.62">
            <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
            <stop offset="0.45" stopColor="#ffb347" stopOpacity={0.18} />
            <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="hkVig" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.72} />
          </radialGradient>
          <radialGradient id="hkBulbGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff6d4" stopOpacity={0.85} />
            <stop offset="0.32" stopColor="#ffd98a" stopOpacity={0.5} />
            <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="hkRay" x1="0.8" y1="0" x2="0.2" y2="1">
            <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
            <stop offset="0.6" stopColor="#ffbf5e" stopOpacity={0.14} />
            <stop offset="1" stopColor="#ffbf5e" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="hkSweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffe08a" stopOpacity={0} />
            <stop offset="0.5" stopColor="#fff3c8" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffe08a" stopOpacity={0} />
          </linearGradient>
          <clipPath id="hkClip">
            <rect x={0} y={608} width={W} height={H - 608} />
          </clipPath>
        </defs>

        <rect width={W} height={H} fill="url(#hkTable)" />

        <g transform={`translate(540 880) rotate(${camJit}) scale(${zoom}) translate(${-fx} ${-fy})`}>
          {/* ---- Drawer (cabinet-er niche theke slide kore berocche) ---- */}
          <g clipPath="url(#hkClip)">
            <g transform={`translate(0 ${slideY})`}>
              {/* tray + lip shadow */}
              <rect x={78} y={664} width={940} height={780} rx={34} fill="#000" opacity={0.45} />
              <rect x={70} y={650} width={940} height={768} rx={32} fill="url(#hkTray)" stroke={C.line} strokeWidth={12} />
              {/* wood grain on tray border */}
              <path d="M90 668 H990 M90 1398 H990" stroke="#c08a55" strokeWidth={4} opacity={0.35} />
              {/* bed */}
              <rect x={130} y={710} width={820} height={626} rx={16} fill="#2a170f" stroke={C.line} strokeWidth={8} />
              <rect x={130} y={710} width={820} height={626} rx={16} fill="url(#hkBedShade)" />
              {/* 47 tickets */}
              {TICKETS.map((k, i) => <Ticket key={i} k={k} />)}
              {/* ticket sweep glow — "৪৭টা বাজের টিকিট" */}
              {ticketsGlow > 0.01 && (
                <g opacity={ticketsGlow} style={{mixBlendMode: 'screen'}}>
                  <rect x={sweepX - 70} y={740} width={140} height={560} fill="url(#hkSweep)" opacity={0.5} />
                </g>
              )}
              {/* folded chirkut-er corner — hat tule ane */}
              <g transform={`translate(806 ${1112 - liftY}) rotate(${-13 - lift * 7})`}>
                <rect x={-112} y={-88} width={224} height={176} rx={6} fill="#000" opacity={0.38} transform="translate(8 10)" />
                <rect x={-112} y={-88} width={224} height={176} rx={6} fill="#f6ead0" stroke={C.line} strokeWidth={7} />
                {/* folded flap (upor-er kon) */}
                <path d="M-112 -88 L24 -88 L-112 48 Z" fill="#dcc79a" stroke={C.line} strokeWidth={6} strokeLinejoin="round" />
                <path d="M-112 -88 L-8 -88 L-112 16 Z" fill="#cbb282" opacity={0.55} />
                {/* fold-er dাগ */}
                <path d="M-112 -88 L112 -88 M-112 88 L112 88" stroke="#c9ae7c" strokeWidth={4} opacity={0.7} />
                <path d="M-112 -14 H112" stroke="#c9ae7c" strokeWidth={4} opacity={0.5} />
                {/* hat-er lekhar do line + choto lal dot */}
                <path d="M-64 40 h96 M-64 66 h62 M-38 92 h54" stroke={P4.ink} strokeWidth={7} strokeLinecap="round" opacity={0.6} />
                <circle cx={88} cy={56} r={9} fill={P4.inkRed} opacity={0.7} />
              </g>
              {/* corner theke dhulokona uthche */}
              {Array.from({length: 10}, (_, i) => {
                const r = (k: string) => random(`hk-puff-${i}-${k}`);
                const p = ramp(t, 2.85 + r('d') * 0.9, 4.1 + r('d') * 0.8, 0, 1);
                if (p <= 0.001 || p >= 0.999) return null;
                const px = 690 + r('x') * 190 + Math.sin(t * 2 + i) * 14 - p * 26;
                const py = 1130 + r('y') * 70 - p * (90 + r('u') * 110);
                return <circle key={i} cx={px} cy={py} r={3 + r('r') * 4} fill="#ffe6b0" opacity={Math.sin(p * Math.PI) * 0.6} />;
              })}
              {cornerGlow > 0.01 && (
                <g opacity={cornerGlow} transform={`translate(0 ${-liftY})`}>
                  <ellipse cx={806} cy={1112} rx={170} ry={140} fill="#ffd166" opacity={0.16} />
                  <ellipse cx={806} cy={1112} rx={126} ry={104} fill="none" stroke="#ffe08a" strokeWidth={5} opacity={0.55} strokeDasharray="18 16" />
                  <Sparkle x={916} y={1016} r={26 + 6 * Math.sin(t * 9)} />
                  <Sparkle x={692} y={1020} r={15} o={0.85} rot={20} />
                  <Sparkle x={930} y={1180} r={13} o={0.8} />
                </g>
              )}
              {/* tader upore 3-ta ticket */}
              {TOP_TICKETS.map((k, i) => <Ticket key={`top-${i}`} k={k} />)}
              {/* drawer front lip + handle */}
              <rect x={40} y={1380} width={1000} height={100} rx={30} fill="url(#hkLip)" stroke={C.line} strokeWidth={12} />
              <path d="M70 1396 H1010" stroke="#e0a873" strokeWidth={4} opacity={0.45} />
              <ellipse cx={540} cy={1432} rx={128} ry={22} fill={C.line} opacity={0.55} />
              <rect x={440} y={1416} width={200} height={32} rx={16} fill={C.amber} stroke={C.line} strokeWidth={8} />
            </g>
          </g>

          {/* ---- Cabinet top slab (drawer-er upor, dhakna) ---- */}
          <rect x={-260} y={-320} width={1600} height={926} fill="url(#hkSlab)" />
          {/* cabinet-er kath-er panel + grain */}
          <rect x={64} y={96} width={952} height={410} rx={26} fill="none" stroke="#5b3621" strokeWidth={7} opacity={0.55} />
          <rect x={82} y={114} width={916} height={374} rx={18} fill="none" stroke="#1a0d08" strokeWidth={4} opacity={0.45} />
          <path d="M96 190 Q300 168 540 184 T986 176 M96 300 Q360 282 620 298 T986 290 M96 420 Q320 404 580 420 T986 408" stroke="#1a0d08" strokeWidth={5} fill="none" opacity={0.32} />
          <path d="M-260 250 H60 M1020 250 H1340 M-260 430 H60 M1020 430 H1340" stroke="#1a0d08" strokeWidth={5} opacity={0.45} />
          <path d="M-260 560 Q540 520 1340 570" stroke="#5b3621" strokeWidth={7} fill="none" opacity={0.45} />
          <rect x={-260} y={600} width={1600} height={22} fill="#6a4028" opacity={0.6} />
          <path d="M-260 622 H1340" stroke="#0d0705" strokeWidth={10} opacity={0.55} />
          <rect x={-260} y={606} width={1600} height={90} fill="url(#hkShadow)" />
          <defs>
            <linearGradient id="hkShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#000" stopOpacity={0.6} />
              <stop offset="1" stopColor="#000" stopOpacity={0} />
            </linearGradient>
          </defs>
          {/* lamp-er alo slab-er upor halka porche */}
          <ellipse cx={540} cy={210} rx={360} ry={240} fill="#ffbf5e" opacity={0.12} />

          {/* ---- Rafi-r kaanpa hat: ticket-er niche theke chirkut-er kon chhuyche ---- */}
          {handIn > 0.001 && (
            <HandArt
              x={816}
              y={1104 - liftY + (1 - handIn) * 660}
              rot={-26 - lift * 7}
              s={0.62}
              grip={grip}
              tremor={tremor}
            />
          )}
        </g>

        {/* ---- Hanging tungsten lamp (top-right) + light cone ---- */}
        <path d="M902 146 H1066 L880 1260 H120 Z" fill="url(#hkRay)" opacity={0.5 * openClamped} style={{mixBlendMode: 'screen'}} />
        <g>
          <path d="M984 -8 V 84" stroke="#1a0f0a" strokeWidth={11} />
          <circle cx={984} cy={86} r={16} fill="#c98a3c" stroke={C.line} strokeWidth={8} />
          <path d="M898 128 Q984 54 1070 128 L1058 156 H910 Z" fill="#4a2b1b" stroke={C.line} strokeWidth={11} strokeLinejoin="round" />
          <path d="M916 128 Q984 76 1052 128" fill="none" stroke="#a9714a" strokeWidth={6} opacity={0.55} />
          <ellipse cx={984} cy={158} rx={44} ry={16} fill="#ffe9b0" opacity={0.85} />
          <circle cx={984} cy={166} r={24} fill="#fff4cf" />
          <circle cx={984} cy={166} r={44} fill="url(#hkBulbGlow)" opacity={0.9} />
        </g>

        {/* ---- Lamp light + dust + vignette (viewport level) ---- */}
        <rect width={W} height={H} fill="url(#hkLamp)" style={{mixBlendMode: 'screen'}} />
        <DustMotes t={t} n={26} x={70} y={330} w={940} h={1000} o={0.5} seed="hk-dust" up={14} />
        <rect width={W} height={H} fill="url(#hkVig)" />
        {/* shuru-te puro kalo theke fade in */}
        <rect width={W} height={H} fill="#000" opacity={1 - ramp(t, 0.02, 0.5)} />
      </svg>
    </AbsoluteFill>
  );
};
