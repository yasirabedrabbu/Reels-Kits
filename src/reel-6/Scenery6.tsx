import React from 'react';
import {random} from 'remotion';
import {C} from '../theme';
import {DustMotes, HandArt, H, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {NameplateArt} from './Faces';

export const FONT6 = "'Hind Siliguri', sans-serif";
export const HAND6 = "'Atma', 'Hind Siliguri', cursive";
export const L6 = {stroke: C.line, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ============================================================
// Shared art for Reel 6 — "ইন্টারভিউ"
// Cold office blue -> pale heavy -> warm amber (ma) -> cold deep vignette
// ============================================================

export const Vignette6 = ({id, strength = 0.8, cy = 0.46, inner = 0.42}: {id: string; strength?: number; cy?: number; inner?: number}) => (
  <g>
    <defs>
      <radialGradient id={`${id}-vig`} cx="0.5" cy={cy} r="0.74">
        <stop offset={inner} stopColor="#000" stopOpacity={0} />
        <stop offset="0.78" stopColor="#000" stopOpacity={strength * 0.55} />
        <stop offset="1" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id}-vig)`} />
  </g>
);

// cold dust particles (generic)
export const ColdDust = ({t, id, n = 18, o = 0.5, col = '#dbeaff', x0 = 0, y0 = 0, w = W, h = H}: {
  t: number; id: string; n?: number; o?: number; col?: string; x0?: number; y0?: number; w?: number; h?: number;
}) => (
  <g fill={col}>
    {Array.from({length: n}, (_, i) => {
      const r = (k: string) => random(`${id}-${i}-${k}`);
      const px = x0 + r('x') * w + Math.sin(t * 0.5 + i) * 18;
      const py = y0 + ((r('y') * h + t * 16 * (0.5 + r('s'))) % h);
      return <circle key={i} cx={px} cy={py} r={2 + r('r') * 3.2} opacity={o * (0.45 + 0.55 * Math.abs(Math.sin(t * (0.8 + r('t')) + i * 1.7)))} />;
    })}
  </g>
);

// generic city/morning backdrop for office window (drawn inside window clip)
export const WindowView = ({t, id, warm = 0}: {t: number; id: string; warm?: number}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-wv`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0f2242" />
        <stop offset="0.5" stopColor="#3f6190" />
        <stop offset="0.82" stopColor="#c98a6a" />
        <stop offset="1" stopColor="#ffd9a0" />
      </linearGradient>
      <linearGradient id={`${id}-wvw`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f08a4a" />
        <stop offset="0.55" stopColor="#ffc070" />
        <stop offset="1" stopColor="#fff0c8" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={420} height={560} fill={`url(#${id}-wv)`} />
    <rect x={0} y={0} width={420} height={560} fill={`url(#${id}-wvw)`} opacity={warm} />
    {/* sun glow */}
    <circle cx={300} cy={430} r={150} fill="#ffe6a8" opacity={0.4 + 0.3 * warm} style={{filter: 'blur(14px)'}} />
    <circle cx={300} cy={430} r={54} fill="#fff4d2" opacity={0.9} />
    {/* far buildings */}
    {Array.from({length: 9}, (_, i) => {
      const r = (k: string) => random(`${id}-wb-${i}-${k}`);
      const bh = 60 + r('h') * 130;
      const bw = 34 + r('w') * 40;
      return (
        <g key={i}>
          <rect x={i * 48 - 10} y={560 - bh - 40} width={bw} height={bh + 60} fill="#1c2c44" opacity={0.72} />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={i * 48 + 2 + k * 12} y={560 - bh - 20 + k * 22} width={7} height={9} fill="#ffd98a" opacity={r(`l${k}`) < 0.4 ? 0.6 : 0} />
          ))}
        </g>
      );
    })}
    {/* bird */}
    <path d={`M${120 + (t * 22) % 240} ${150 + Math.sin(t * 1.4) * 12} q10 -8 18 0 q8 -8 18 0`} fill="none" stroke="#dbe9f8" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
  </g>
);

// ---------------- OFFICE BACKDROP (world coords 1080x1920) ----------------
export const OfficeBackdrop = ({t, id, warm = 0, headlight = 0}: {t: number; id: string; warm?: number; headlight?: number}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a3f5a" />
        <stop offset="0.5" stopColor="#1e3048" />
        <stop offset="1" stopColor="#132133" />
      </linearGradient>
      <linearGradient id={`${id}-shaft`} x1="0.7" y1="0" x2="0.2" y2="1">
        <stop offset="0" stopColor="#d6e9ff" stopOpacity={0.34} />
        <stop offset="0.5" stopColor="#bcd8f5" stopOpacity={0.14} />
        <stop offset="1" stopColor="#bcd8f5" stopOpacity={0} />
      </linearGradient>
      <linearGradient id={`${id}-warm`} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffb85c" stopOpacity={0.55} />
        <stop offset="1" stopColor="#ffb85c" stopOpacity={0} />
      </linearGradient>
      <clipPath id={`${id}-winclip`}><rect x={648} y={196} width={344} height={492} rx={8} /></clipPath>
    </defs>
    {/* wall */}
    <rect x={-400} y={-300} width={W + 800} height={H + 600} fill={`url(#${id}-wall)`} />
    {/* wainscot */}
    <rect x={-400} y={1150} width={W + 800} height={280} fill="#162538" />
    <rect x={-400} y={1140} width={W + 800} height={16} fill="#2f4663" />
    {[60, 400, 740].map((x) => <path key={x} d={`M${x} 1156 V1430`} stroke="#0f1b2b" strokeWidth={6} opacity={0.6} />)}
    {/* wall panel lines */}
    <path d="M60 0 V1140 M560 0 V1140" stroke="#0e1a2a" strokeWidth={5} opacity={0.35} />

    {/* window */}
    <rect x={632} y={180} width={376} height={524} rx={10} fill="#12202f" {...L6} strokeWidth={12} />
    <g clipPath={`url(#${id}-winclip)`}>
      <g transform={`translate(648 196)`}>
        <WindowView t={t} id={`${id}-wv`} warm={warm} />
      </g>
      {/* blinds */}
      {Array.from({length: 9}, (_, i) => (
        <g key={i}>
          <rect x={648} y={210 + i * 54} width={344} height={22} fill="#22364d" opacity={0.92} />
          <rect x={648} y={232 + i * 54} width={344} height={6} fill="#0e1a28" opacity={0.7} />
          <rect x={648} y={212 + i * 54} width={344} height={4} fill="#5b7fa3" opacity={0.4} />
        </g>
      ))}
      {/* glass shine */}
      <path d="M700 196 L790 196 L680 688 L648 688 Z" fill="#dff0ff" opacity={0.08} />
      <g opacity={warm}>
        <rect x={648} y={196} width={344} height={492} fill="#ffb060" opacity={0.18} />
      </g>
    </g>
    {/* window mullion */}
    <path d="M820 196 V688 M648 440 H992" stroke="#12202f" strokeWidth={10} />
    <rect x={620} y={700} width={400} height={22} rx={6} fill="#16273a" {...L6} strokeWidth={9} />
    {/* window sill objects: small plant pot */}
    <rect x={920} y={640} width={54} height={62} rx={8} fill="#7a4a2b" {...L6} strokeWidth={8} />
    {[-1, 0, 1].map((k) => (
      <path key={k} d={`M947 640 Q${947 + k * 30} ${590 - Math.abs(k) * 14} ${947 + k * 44} ${604 - Math.abs(k) * 16}`} fill="none" stroke="#3f7d5a" strokeWidth={12} strokeLinecap="round" />
    ))}

    {/* light shafts from window */}
    <g style={{mixBlendMode: 'screen'}}>
      <path d="M648 230 L820 230 L360 1400 L-140 1400 Z" fill={`url(#${id}-shaft)`} />
      <path d="M850 240 L990 250 L760 1400 L470 1400 Z" fill={`url(#${id}-shaft)`} opacity={0.75} />
    </g>

    {/* framed certificate on left wall */}
    <g transform="translate(70 290) rotate(-1.5)">
      <rect x={0} y={0} width={268} height={186} rx={6} fill="#3c2a1c" {...L6} strokeWidth={11} />
      <rect x={16} y={16} width={236} height={154} rx={3} fill="#cfd4cf" />
      <rect x={26} y={26} width={216} height={134} fill="none" stroke="#8a8f86" strokeWidth={3} />
      <text x={134} y={86} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={34} fill="#2a3a4a">দৈনিক প্রেস</text>
      <text x={134} y={122} textAnchor="middle" fontFamily={FONT6} fontWeight={600} fontSize={21} fill="#4a5a6a">নিয়োগ বিজ্ঞপ্তি</text>
      <circle cx={206} cy={136} r={20} fill="none" stroke="#a8352b" strokeWidth={5} opacity={0.75} />
    </g>

    {/* wall clock (small, 10:05) */}
    <g transform="translate(180 170)">
      <circle r={72} fill="#182a40" {...L6} strokeWidth={11} />
      <circle r={56} fill="#d5e2ee" stroke="#0e1a28" strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <path key={i} d="M0 -48 V-41" stroke="#1e3048" strokeWidth={i % 3 === 0 ? 7 : 4} transform={`rotate(${i * 30})`} strokeLinecap="round" />
      ))}
      <path d="M0 0 L-22 -18" stroke="#16273c" strokeWidth={11} strokeLinecap="round" />
      <path d="M0 0 L34 -20" stroke="#16273c" strokeWidth={8} strokeLinecap="round" />
      <circle r={7} fill="#c53a2e" />
    </g>

    {/* filing cabinet (right, behind desk) */}
    <g transform="translate(884 930)">
      <rect x={0} y={0} width={176} height={430} rx={10} fill="#2b3e54" {...L6} strokeWidth={11} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={12} y={14 + i * 136} width={152} height={120} rx={6} fill="#33495f" {...L6} strokeWidth={7} />
          <rect x={62} y={64 + i * 136} width={52} height={14} rx={7} fill="#a9b8c6" {...L6} strokeWidth={5} />
        </g>
      ))}
      {/* file stack on top */}
      <rect x={26} y={-44} width={120} height={34} rx={4} fill="#d8c08a" {...L6} strokeWidth={7} />
      <rect x={40} y={-72} width={100} height={30} rx={4} fill="#c76a4a" {...L6} strokeWidth={7} />
    </g>

    {headlight > 0.01 && (
      <rect x={-400} y={-300} width={W + 800} height={H + 800} fill={`url(#${id}-warm)`} opacity={headlight} style={{mixBlendMode: 'screen'}} />
    )}
  </g>
);

export const OfficeChairBack = ({x = 540, y = 1040, s = 1}: {x?: number; y?: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* headrest + backrest visible behind Sir */}
    <rect x={-180} y={-60} width={360} height={420} rx={62} fill="#1f2b3c" {...L6} strokeWidth={13} />
    <rect x={-130} y={0} width={260} height={320} rx={44} fill="#2a3a50" {...L6} strokeWidth={9} />
    <rect x={-200} y={-90} width={400} height={80} rx={40} fill="#263448" {...L6} strokeWidth={12} />
  </g>
);

// Office desk (foreground, drawn AFTER seated character)
export const OfficeDesk = ({t, id, nameplateGlow = 0, nameplateScale = 0.34, nameplateX = 796, nameplateY = 1400}: {
  t: number; id: string; nameplateGlow?: number; nameplateScale?: number; nameplateX?: number; nameplateY?: number;
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-dtop`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7a5236" />
        <stop offset="1" stopColor="#5a3a24" />
      </linearGradient>
      <linearGradient id={`${id}-dfront`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a2417" />
        <stop offset="1" stopColor="#1c100a" />
      </linearGradient>
    </defs>
    {/* desk top surface */}
    <path d="M40 1345 L1040 1345 L1120 1500 L-40 1500 Z" fill={`url(#${id}-dtop)`} {...L6} strokeWidth={12} />
    {/* wood grain */}
    <path d="M80 1390 Q300 1372 520 1392 T1000 1386 M40 1440 Q360 1420 640 1444 T1060 1436" fill="none" stroke="#3a2417" strokeWidth={5} opacity={0.35} />
    {/* top front edge */}
    <rect x={-60} y={1490} width={1200} height={34} rx={8} fill="#8a5c3a" {...L6} strokeWidth={12} />
    {/* front panel */}
    <rect x={-60} y={1520} width={1200} height={460} fill={`url(#${id}-dfront)`} />
    <rect x={40} y={1570} width={1000} height={300} rx={16} fill="none" stroke="#5a3a24" strokeWidth={8} opacity={0.65} />
    {/* desk objects */}
    {/* file folder stack (left) */}
    <g transform="translate(96 1356)">
      <rect x={0} y={26} width={250} height={32} rx={5} fill="#c9b07c" {...L6} strokeWidth={8} />
      <rect x={12} y={0} width={230} height={32} rx={5} fill="#e2c68c" {...L6} strokeWidth={8} />
      <rect x={28} y={-16} width={90} height={20} rx={4} fill="#d8382e" {...L6} strokeWidth={6} />
    </g>
    {/* stamp + ink pad (center-left) */}
    <g transform="translate(430 1378)">
      <rect x={-58} y={0} width={116} height={20} rx={6} fill="#233247" {...L6} strokeWidth={7} />
      <rect x={-24} y={-38} width={48} height={40} rx={8} fill="#6b4a2c" {...L6} strokeWidth={7} />
      <ellipse cx={0} cy={-46} rx={26} ry={12} fill="#7c5634" {...L6} strokeWidth={6} />
    </g>
    {/* loose paper */}
    <g transform="translate(560 1362) rotate(4)">
      <rect x={-70} y={0} width={150} height={30} rx={3} fill="#e9e4d6" {...L6} strokeWidth={6} />
    </g>
    {/* pen stand */}
    <g transform="translate(662 1345)">
      <rect x={-26} y={-20} width={52} height={56} rx={8} fill="#35516e" {...L6} strokeWidth={7} />
      <path d="M-10 -20 L-18 -68 M6 -20 L14 -74" stroke="#d8382e" strokeWidth={9} strokeLinecap="round" />
    </g>
    {/* nameplate: মাহবুব */}
    <NameplateArt x={nameplateX} y={nameplateY} s={nameplateScale} rot={-3} t={t} glow={nameplateGlow} id={`${id}-np`} />
  </g>
);

// ---------------- WALL CLOCK CLOSE-UP (Shot 1) ----------------
export const ClockHero = ({t, id = 'ck6'}: {t: number; id?: string}) => {
  const cx = 540;
  const cy = 770;
  // ticks every second (second hand snaps)
  const tickIdx = Math.floor(t);
  const tickFrac = t - tickIdx;
  const tickPulse = Math.exp(-tickFrac * 7);
  const secAngle = ((48 + tickIdx) % 60) * 6 + (tickFrac < 0.12 ? -8 * Math.exp(-tickFrac * 30) : 0);
  const minAngle = 330; // 55 min
  const hourAngle = (9 + 55 / 60) * 30; // 9:55
  const zoom = 1.0 + 0.05 * ramp(t, 0, 2.6) + 0.012 * tickPulse;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22364f" />
          <stop offset="1" stopColor="#0c1726" />
        </linearGradient>
        <radialGradient id={`${id}-face`} cx="0.44" cy="0.4" r="0.75">
          <stop offset="0" stopColor="#eef4fa" />
          <stop offset="0.7" stopColor="#cfdcea" />
          <stop offset="1" stopColor="#a9bdd2" />
        </radialGradient>
        <radialGradient id={`${id}-rimlight`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.6" stopColor="#9fc6ee" stopOpacity={0} />
          <stop offset="0.86" stopColor="#9fc6ee" stopOpacity={0.32} />
          <stop offset="1" stopColor="#9fc6ee" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id}-wall)`} />
      {/* wall panel lines */}
      <path d="M0 240 H1080 M0 1180 H1080 M120 0 V1920 M960 0 V1920" stroke="#0b1522" strokeWidth={6} opacity={0.4} />
      <rect x={-400} y={1180} width={W + 800} height={900} fill="#0d1826" opacity={0.6} />
      <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
        {/* rim glow */}
        <circle cx={cx} cy={cy} r={520} fill={`url(#${id}-rimlight)`} />
        {/* mounting shadow */}
        <circle cx={cx + 16} cy={cy + 26} r={462} fill="#04090f" opacity={0.55} />
        {/* outer rim */}
        <circle cx={cx} cy={cy} r={452} fill="#1a2b40" {...L6} strokeWidth={22} />
        <circle cx={cx} cy={cy} r={414} fill="#0d1928" {...L6} strokeWidth={14} />
        <circle cx={cx} cy={cy} r={388} fill={`url(#${id}-face)`} {...L6} strokeWidth={12} />
        {/* subtle inner shade */}
        <path d={`M${cx - 360} ${cy - 110} A 380 380 0 0 1 ${cx + 180} ${cy - 336}`} fill="none" stroke="#ffffff" strokeWidth={26} opacity={0.35} strokeLinecap="round" />
        <path d={`M${cx + 320} ${cy + 210} A 380 380 0 0 1 ${cx - 60} ${cy + 372}`} fill="none" stroke="#7f9ab5" strokeWidth={22} opacity={0.35} strokeLinecap="round" />
        {/* ticks */}
        {Array.from({length: 60}, (_, i) => {
          const major = i % 5 === 0;
          return (
            <path
              key={i}
              d={major ? 'M0 -352 V-320' : 'M0 -352 V-338'}
              stroke={major ? '#1b2c40' : '#44586e'}
              strokeWidth={major ? 16 : 6}
              strokeLinecap="round"
              transform={`translate(${cx} ${cy}) rotate(${i * 6})`}
            />
          );
        })}
        {/* numerals 12,3,6,9 */}
        {[['১২', 0], ['৩', 90], ['৬', 180], ['৯', 270]].map(([txt, ang]) => {
          const a = ((Number(ang) - 90) * Math.PI) / 180;
          return (
            <text key={String(txt)} x={cx + Math.cos(a) * 268} y={cy + Math.sin(a) * 268 + 30} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={92} fill="#1a2b40">
              {txt}
            </text>
          );
        })}
        {/* 55 minute ticks: small red marker at 55 */}
        <circle cx={cx + Math.cos(((330 - 90) * Math.PI) / 180) * 352} cy={cy + Math.sin(((330 - 90) * Math.PI) / 180) * 352} r={12} fill="#d8382e" />
        {/* hands */}
        <g transform={`translate(${cx} ${cy}) rotate(${hourAngle})`}>
          <path d="M-16 30 L-10 -200 Q0 -224 10 -200 L16 30 Z" fill="#15283d" {...L6} strokeWidth={10} />
        </g>
        <g transform={`translate(${cx} ${cy}) rotate(${minAngle + (tickPulse * 0.6)})`}>
          <path d="M-12 42 L-8 -300 Q0 -322 8 -300 L12 42 Z" fill="#1b3049" {...L6} strokeWidth={10} />
        </g>
        <g transform={`translate(${cx} ${cy}) rotate(${secAngle})`}>
          <path d="M0 78 V-350" stroke="#d8382e" strokeWidth={9} strokeLinecap="round" />
          <circle cx={0} cy={-300} r={14} fill="none" stroke="#d8382e" strokeWidth={8} />
        </g>
        <circle cx={cx} cy={cy} r={34} fill="#c9a558" {...L6} strokeWidth={10} />
        <circle cx={cx} cy={cy} r={12} fill="#1a2b40" />
        {/* tick pulse ring */}
        <circle cx={cx} cy={cy} r={400 + tickFrac * 130} fill="none" stroke="#bfe0ff" strokeWidth={10 * (1 - tickFrac)} opacity={(1 - tickFrac) * 0.4} />
      </g>
      <ColdDust t={t} id={`${id}-dust`} n={16} o={0.5} />
      <Vignette6 id={id} strength={0.9} cy={0.42} inner={0.3} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.22} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- CORRIDOR (Shot 2) ----------------
export const CorridorArt = ({t, id = 'co6'}: {t: number; id?: string}) => {
  // door opens 2.72-3.25, candidate walks to camera 3.1-5.85, door closes 5.85-6.25
  const doorOpen = ramp(t, 2.72, 3.2, 0, 1, outCubic) * (1 - ramp(t, 5.8, 6.25, 0, 1, inOut));
  const walk = ramp(t, 3.05, 5.9, 0, 1, (x) => x * x * 0.6 + x * 0.4);
  const figScale = 0.24 + 1.18 * Math.pow(walk, 1.6);
  const figX = 545 + 190 * Math.pow(walk, 1.4);
  const figY = 965 + 1150 * Math.pow(walk, 1.5);
  const figVis = t > 3.0 && t < 5.95 ? 1 : 0;
  const push = 1 + 0.13 * ramp(t, 2.6, 7.25);
  const bob = Math.abs(Math.sin(t * 6.4)) * 12 * figScale;
  const step = Math.sin(t * 6.4);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-lwall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c2f47" />
          <stop offset="0.7" stopColor="#3a5675" />
          <stop offset="1" stopColor="#2b4562" />
        </linearGradient>
        <linearGradient id={`${id}-rwall`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#1c2f47" />
          <stop offset="0.7" stopColor="#3a5675" />
          <stop offset="1" stopColor="#2b4562" />
        </linearGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22344d" />
          <stop offset="0.5" stopColor="#14233a" />
          <stop offset="1" stopColor="#0a1322" />
        </linearGradient>
        <linearGradient id={`${id}-ceil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1524" />
          <stop offset="1" stopColor="#16263c" />
        </linearGradient>
        <linearGradient id={`${id}-doorlight`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eaf4ff" stopOpacity={0.85} />
          <stop offset="1" stopColor="#eaf4ff" stopOpacity={0.12} />
        </linearGradient>
        <radialGradient id={`${id}-doorOpenLight`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dff0ff" stopOpacity={0.65} />
          <stop offset="1" stopColor="#dff0ff" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-fog`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dce9f7" stopOpacity={0} />
          <stop offset="0.5" stopColor="#dce9f7" stopOpacity={0.35} />
          <stop offset="1" stopColor="#dce9f7" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1320" />
      <g transform={`translate(540 720) scale(${push}) translate(-540 -720)`}>
        {/* ceiling */}
        <path d="M-300 -200 L1380 -200 L650 520 L430 520 Z" fill={`url(#${id}-ceil)`} />
        {/* left & right walls */}
        <path d="M-300 -200 L430 520 L430 960 L-300 2120 Z" fill={`url(#${id}-lwall)`} />
        <path d="M1380 -200 L650 520 L650 960 L1380 2120 Z" fill={`url(#${id}-rwall)`} />
        {/* wall panel perspective lines */}
        {[0.25, 0.5, 0.75].map((k) => (
          <g key={k} stroke="#0c1626" strokeWidth={6} opacity={0.45}>
            <path d={`M${-300 + 730 * (1 - k)} ${-200 + 720 * (1 - k)} V${2120 - 1160 * (1 - k)}`} />
            <path d={`M${1380 - 730 * (1 - k)} ${-200 + 720 * (1 - k)} V${2120 - 1160 * (1 - k)}`} />
          </g>
        ))}
        {/* floor */}
        <path d="M-300 2120 L430 960 L650 960 L1380 2120 Z" fill={`url(#${id}-floor)`} />
        {/* floor tile lines */}
        {[0.12, 0.26, 0.43, 0.62, 0.82].map((k) => (
          <path key={k} d={`M${430 - 730 * k} ${960 + 1160 * k} H${650 + 730 * k}`} stroke="#2c4664" strokeWidth={5} opacity={0.4} />
        ))}
        <path d="M540 960 L540 2120" stroke="#2c4664" strokeWidth={6} opacity={0.35} />
        {/* ceiling lights */}
        {[[0.1, 0.5], [0.34, 0.62], [0.56, 0.72]].map(([k, w], i) => (
          <g key={i} opacity={0.75}>
            <path d={`M${540 - 300 * (1 - k) * w * 1.4} ${100 + 420 * (1 - k)} H${540 + 300 * (1 - k) * w * 1.4} L${540 + 260 * (1 - k) * w * 1.4} ${140 + 420 * (1 - k)} H${540 - 260 * (1 - k) * w * 1.4} Z`} fill="#d7e9fb" opacity={0.6} />
            <ellipse cx={540} cy={120 + 420 * (1 - k)} rx={360 * (1 - k) * w} ry={40 * (1 - k) + 10} fill="#bfe0ff" opacity={0.3} style={{filter: 'blur(8px)'}} />
          </g>
        ))}

        {/* far wall + door */}
        <rect x={430} y={520} width={220} height={440} fill="#31495f" />
        <rect x={452} y={556} width={176} height={404} rx={6} fill="#22364b" {...L6} strokeWidth={10} />
        {/* open doorway glow */}
        {doorOpen > 0.01 && (
          <g opacity={Math.min(1, doorOpen * 1.4)}>
            <circle cx={540} cy={760} r={230} fill={`url(#${id}-doorOpenLight)`} />
            <rect x={460} y={564} width={160} height={396} fill="#eaf4ff" opacity={0.75} />
            <path d="M460 960 L620 960 L820 1420 L300 1420 Z" fill={`url(#${id}-doorlight)`} opacity={0.55} style={{mixBlendMode: 'screen'}} />
          </g>
        )}
        {/* door leaf (swings in) */}
        <g transform={`translate(460 564) skewY(${-doorOpen * 26}) scale(${1 - doorOpen * 0.82} 1)`}>
          <rect x={0} y={0} width={160} height={396} fill="#42596c" {...L6} strokeWidth={9} />
          <rect x={18} y={20} width={124} height={150} rx={4} fill="#4d687c" {...L6} strokeWidth={5} />
          <rect x={18} y={190} width={124} height={184} rx={4} fill="#486276" {...L6} strokeWidth={5} />
          <circle cx={132} cy={228} r={12} fill="#c9d3dc" {...L6} strokeWidth={5} />
          <rect x={24} y={112} width={72} height={26} rx={4} fill="#cfd9e0" {...L6} strokeWidth={4} />
          <text x={60} y={132} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={18} fill="#1f2c38">রুম ৪</text>
        </g>
        {/* INTERVIEW sign above door */}
        <rect x={438} y={470} width={204} height={56} rx={8} fill="#101c29" {...L6} strokeWidth={8} />
        <rect x={448} y={479} width={184} height={38} rx={4} fill="#d6e2ec" />
        <text x={540} y={508} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={24} letterSpacing={3} fill="#1d2c3c">INTERVIEW</text>
        {/* sign spotlight cone */}
        <path d="M540 380 L440 468 H640 Z" fill="#dff0ff" opacity={0.18} style={{mixBlendMode: 'screen'}} />

        {/* last candidate walking out towards camera */}
        {figVis > 0.01 && (
          <g transform={`translate(${figX} ${figY - bob}) scale(${figScale})`}>
            <ellipse cx={0} cy={10} rx={170} ry={26} fill="#000" opacity={0.3} />
            {/* legs (front view walking) */}
            <g transform={`rotate(${step * 16} -40 -250)`}>
              <path d="M-40 -250 L-46 -20" stroke={C.line} strokeWidth={58} strokeLinecap="round" />
              <path d="M-40 -250 L-46 -20" stroke="#2f3846" strokeWidth={44} strokeLinecap="round" />
              <ellipse cx={-46} cy={-14} rx={40} ry={18} fill="#1c1512" {...L6} strokeWidth={7} />
            </g>
            <g transform={`rotate(${-step * 16} 40 -250)`}>
              <path d="M40 -250 L46 -20" stroke={C.line} strokeWidth={58} strokeLinecap="round" />
              <path d="M40 -250 L46 -20" stroke="#2f3846" strokeWidth={44} strokeLinecap="round" />
              <ellipse cx={46} cy={-14} rx={40} ry={18} fill="#1c1512" {...L6} strokeWidth={7} />
            </g>
            {/* torso: light shirt, shoulders slumped (rejected candidate) */}
            <path d="M-92 -520 Q0 -556 92 -520 L104 -250 Q0 -226 -104 -250 Z" fill="#d9d6cc" {...L6} strokeWidth={12} />
            <path d="M-34 -540 L0 -496 L34 -540" fill="none" {...L6} strokeWidth={9} />
            <path d="M0 -520 V-250" stroke={C.line} strokeWidth={6} opacity={0.6} />
            {/* arms */}
            <g transform={`rotate(${-step * 20} -92 -490)`}>
              <path d="M-92 -490 Q-140 -390 -118 -300" fill="none" stroke={C.line} strokeWidth={46} strokeLinecap="round" />
              <path d="M-92 -490 Q-140 -390 -118 -300" fill="none" stroke="#d9d6cc" strokeWidth={32} strokeLinecap="round" />
              <circle cx={-116} cy={-288} r={24} fill="#b98a66" {...L6} strokeWidth={8} />
            </g>
            <g transform={`rotate(${step * 20} 92 -490)`}>
              <path d="M92 -490 Q140 -392 100 -330" fill="none" stroke={C.line} strokeWidth={46} strokeLinecap="round" />
              <path d="M92 -490 Q140 -392 100 -330" fill="none" stroke="#d9d6cc" strokeWidth={32} strokeLinecap="round" />
              <circle cx={100} cy={-320} r={24} fill="#b98a66" {...L6} strokeWidth={8} />
            </g>
            {/* papers clutched at chest */}
            <g transform="translate(-10 -360) rotate(-8)">
              <rect x={-84} y={-104} width={160} height={196} rx={6} fill="#eef0ea" {...L6} strokeWidth={8} />
              <rect x={-66} y={-70} width={150} height={190} rx={6} fill="#f8f4e6" {...L6} strokeWidth={8} transform="rotate(9)" />
              <path d="M-46 -40 H70 M-46 -8 H56 M-46 24 H70" stroke="#9aa6b2" strokeWidth={8} strokeLinecap="round" transform="rotate(9)" />
            </g>
            {/* head: looking down, tired */}
            <rect x={-28} y={-584} width={56} height={54} fill="#b98a66" {...L6} strokeWidth={9} />
            <circle cx={0} cy={-668} r={78} fill="#b98a66" {...L6} strokeWidth={12} />
            <path d="M-78 -670 Q-88 -770 0 -768 Q88 -770 78 -670 Q46 -718 0 -710 Q-46 -718 -78 -670 Z" fill="#1a100c" {...L6} strokeWidth={11} />
            {/* downcast eyes + mouth */}
            <path d={`M-40 -668 q14 12 28 0 M12 -668 q14 12 28 0`} fill="none" {...L6} strokeWidth={8} />
            <path d={`M-20 -622 Q0 ${-612 - Math.sin(t * 6) * 6} 20 -622`} fill="none" {...L6} strokeWidth={8} />
          </g>
        )}

        {/* corridor fog near door + light under door */}
        <rect x={430} y={720} width={220} height={260} fill={`url(#${id}-fog)`} opacity={0.55} />
        {doorOpen < 0.6 && <rect x={456} y={952} width={168} height={10} fill="#eaf4ff" opacity={0.75 * (1 - doorOpen)} />}
      </g>
      <ColdDust t={t} id={`${id}-dust`} n={22} o={0.6} />
      <Vignette6 id={id} strength={0.88} cy={0.42} inner={0.3} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1c38" opacity={0.2} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- TICKET ART ----------------
// TicketBackCard: local box 960 x 1360 (origin top-left). Handwriting reveals with mother's voice.
type HW = {w: string; s: number; hi?: boolean};
const HW_LINES: {y: number; size: number; x: number; words: HW[]}[] = [
  {y: 452, size: 90, x: 140, words: [{w: 'বাবা,', s: 44.24}]},
  {y: 548, size: 60, x: 140, words: [{w: 'এই', s: 45.18}, {w: 'টিকিটের', s: 45.39}, {w: 'কথা', s: 45.78}, {w: 'কাউকে', s: 46.16}, {w: 'বলিস', s: 46.51}, {w: 'না।', s: 46.76}]},
  {y: 642, size: 60, x: 140, words: [{w: 'যেদিন', s: 47.5}, {w: 'কেউ', s: 47.89}, {w: 'নিজে', s: 48.18}, {w: 'থেকে', s: 48.51}, {w: 'এর', s: 48.8}, {w: 'কথা', s: 49.02}]},
  {y: 736, size: 60, x: 140, words: [{w: 'জিজ্ঞেস', s: 49.32}, {w: 'করবে,', s: 49.74}, {w: 'শুধু', s: 50.44}, {w: 'সেদিন', s: 50.87}]},
  {y: 830, size: 60, x: 140, words: [{w: 'দোষকের', s: 51.58}, {w: 'নিচের', s: 52.07}]},
  {y: 948, size: 76, x: 150, words: [{w: '৪৮', s: 52.66, hi: true}, {w: 'নম্বর', s: 53.0, hi: true}, {w: 'টিকিটটা', s: 53.38}, {w: 'খুলিস।', s: 53.96}]},
];

export const TicketBackCard = ({t, id, simple = false}: {t: number; id: string; simple?: boolean}) => {
  const sig = ramp(t, 45.7, 46.3, 0, 1, outCubic);
  const ul = ramp(t, 46.15, 46.75, 0, 1, outCubic);
  const ulGlow = 0.65 + 0.35 * Math.sin(t * 7);
  const hiGlow = ramp(t, 52.66, 52.95, 0, 1);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fbecd0" />
          <stop offset="0.5" stopColor="#f3ddb2" />
          <stop offset="1" stopColor="#e6c893" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8e6" stopOpacity={0.75} />
          <stop offset="1" stopColor="#fff8e6" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`${id}-stain`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#b98a4a" stopOpacity={0.3} />
          <stop offset="0.7" stopColor="#b98a4a" stopOpacity={0.12} />
          <stop offset="1" stopColor="#b98a4a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-warm`} cx="0.75" cy="0.15" r="0.75">
          <stop offset="0" stopColor="#ffe3a0" stopOpacity={0.55} />
          <stop offset="0.5" stopColor="#ffd27a" stopOpacity={0.18} />
          <stop offset="1" stopColor="#ffd27a" stopOpacity={0} />
        </radialGradient>
        <filter id={`${id}-ulglow`} x="-30%" y="-200%" width="160%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      {/* paper */}
      <rect x={0} y={0} width={960} height={1360} rx={26} fill={`url(#${id}-paper)`} stroke="#6b4a2a" strokeWidth={8} />
      <rect x={26} y={26} width={908} height={1308} rx={14} fill="none" stroke="#b08d55" strokeWidth={4} opacity={0.65} />
      <rect x={40} y={40} width={880} height={1280} rx={8} fill="none" stroke="#c9a468" strokeWidth={2.5} opacity={0.5} />
      {/* warm light wash */}
      <rect x={0} y={0} width={960} height={1360} rx={26} fill={`url(#${id}-warm)`} />
      {/* tea stains & age spots */}
      <circle cx={824} cy={236} r={72} fill={`url(#${id}-stain)`} />
      <circle cx={824} cy={236} r={52} fill="none" stroke="#b98a4a" strokeWidth={9} opacity={0.25} />
      <ellipse cx={180} cy={1210} rx={130} ry={44} fill={`url(#${id}-stain)`} opacity={0.8} />
      <circle cx={706} cy={1180} r={22} fill="#b98a4a" opacity={0.12} />
      {/* fold creases */}
      <path d="M480 6 V1354" stroke="#b08d55" strokeWidth={5} opacity={0.42} />
      <path d="M484 6 V1354" stroke="#fff8e4" strokeWidth={4} opacity={0.55} />
      <path d="M6 690 H954" stroke="#b08d55" strokeWidth={5} opacity={0.42} />
      <path d="M6 695 H954" stroke="#fff8e4" strokeWidth={4} opacity={0.55} />
      {/* worn corners */}
      <path d="M0 0 L64 0 Q20 20 0 64 Z" fill="#d9bd8a" opacity={0.8} />
      <path d="M960 1360 L896 1360 Q940 1340 960 1296 Z" fill="#caa970" opacity={0.85} />
      {/* perforation notches left/right */}
      <circle cx={0} cy={690} r={30} fill="#b99a66" opacity={0.55} />
      <circle cx={0} cy={690} r={20} fill="#7c5a2e" />
      <rect x={-70} y={672} width={90} height={36} rx={8} fill="#0e1725" />
      <circle cx={960} cy={690} r={30} fill="#b99a66" opacity={0.55} />
      <circle cx={960} cy={690} r={20} fill="#7c5a2e" />
      <rect x={940} y={672} width={90} height={36} rx={8} fill="#0e1725" />
      {/* printed serial top-left */}
      <text x={140} y={210} fontFamily={FONT6} fontWeight={700} fontSize={44} fill="#a8352b" opacity={0.85}>টিকিট নং</text>
      <text x={290} y={230} fontFamily={FONT6} fontWeight={700} fontSize={112} fill="#a8352b">৪৮</text>
      {/* printed header right */}
      <text x={856} y={176} textAnchor="end" fontFamily={FONT6} fontWeight={700} fontSize={52} fill="#5a3a22">দৈনিক প্রেস</text>
      <text x={856} y={222} textAnchor="end" fontFamily={FONT6} fontWeight={600} fontSize={30} fill="#7a5a3a">বাস টিকিট • ফেরতযোগ্য নয়</text>
      <path d="M120 286 H840" stroke="#8a6a3a" strokeWidth={4} strokeDasharray="14 12" opacity={0.55} />

      {/* mother's handwriting — word by word */}
      {!simple && HW_LINES.map((ln, li) => (
        <text key={li} x={ln.x} y={ln.y} fontFamily={HAND6} fontWeight={ln.size > 70 ? 700 : 600} fontSize={ln.size} fill={P4.ink}>
          {ln.words.map((w, wi) => {
            const p = ramp(t, w.s, w.s + 0.26, 0, 1, outCubic);
            const hiP = w.hi ? hiGlow : 0;
            const fill = hiP > 0 ? (hiP > 0.5 ? '#b3401f' : P4.ink) : w.s >= 52.6 ? '#8a2a1e' : P4.ink;
            return (
              <tspan
                key={wi}
                dx={wi > 0 ? ln.size * 0.2 : 0}
                dy={(1 - p) * 12}
                opacity={Math.max(0.02, p)}
                fill={fill}
                stroke={hiP > 0 ? '#fff3d0' : 'none'}
                strokeWidth={hiP > 0 ? 9 * hiP : 0}
                paintOrder="stroke"
                fontWeight={w.hi && hiP > 0.5 ? 700 : ln.size > 70 ? 700 : 600}
              >
                {w.w}
              </tspan>
            );
          })}
        </text>
      ))}
      {simple && (
        <g fontFamily={HAND6} fontWeight={600} fontSize={60} fill={P4.ink}>
          <text x={140} y={452} fontSize={86} fontWeight={700}>বাবা,</text>
          <text x={140} y={548}>এই টিকিটের কথা কাউকে বলিস না।</text>
          <text x={140} y={642}>যেদিন কেউ নিজে থেকে এর কথা</text>
          <text x={140} y={736}>জিজ্ঞেস করবে, শুধু সেদিন</text>
          <text x={140} y={830}>দোষকের নিচের <tspan fill="#b3401f" fontWeight={700}>৪৮ নম্বর</tspan></text>
          <text x={150} y={948} fontSize={76} fontWeight={700}>টিকিটটা খুলিস।</text>
        </g>
      )}

      {/* signature — "মাহবুব" (choto kore ekdom niche) */}
      <g opacity={Math.max(0.02, sig)} transform={`translate(0 ${(1 - sig) * 16})`}>
        <text x={900} y={1150} textAnchor="end" fontFamily={HAND6} fontWeight={700} fontSize={82} fill="#a8352b" transform="rotate(-3 900 1150)">
          — মাহবুব
        </text>
        {/* golden underline glow draw-on */}
        <g opacity={Math.max(0.02, ul)}>
          <path d="M672 1178 Q770 1194 902 1172" fill="none" stroke="#ffcf4a" strokeWidth={16} strokeLinecap="round" opacity={0.75 * ulGlow} filter={`url(#${id}-ulglow)`} />
          <path d="M672 1178 Q770 1194 902 1172" fill="none" stroke="#ffe9a8" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${ul} 1`} />
        </g>
      </g>
      {/* soft edge highlight */}
      <rect x={0} y={0} width={960} height={26} rx={13} fill={`url(#${id}-edge)`} />
    </g>
  );
};

// TicketFrontCard: local box 960 x 520 (front side with glowing 48)
export const TicketFrontCard = ({id, t = 0, glow = 0}: {id: string; t?: number; glow?: number}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#fdf0d2" />
        <stop offset="0.55" stopColor="#f5dfae" />
        <stop offset="1" stopColor="#e9c98f" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffe9a0" stopOpacity={0.9} />
        <stop offset="0.5" stopColor="#ffb938" stopOpacity={0.35} />
        <stop offset="1" stopColor="#ffb938" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={960} height={520} rx={26} fill={`url(#${id}-front)`} stroke="#6b4a2a" strokeWidth={9} />
    <rect x={22} y={22} width={916} height={476} rx={14} fill="none" stroke="#a8352b" strokeWidth={6} opacity={0.85} />
    <rect x={34} y={34} width={892} height={452} rx={8} fill="none" stroke="#a8352b" strokeWidth={3} opacity={0.6} />
    {/* stub divider */}
    <path d="M330 16 V504" stroke="#7a5a3a" strokeWidth={5} strokeDasharray="16 13" opacity={0.7} />
    <circle cx={330} cy={0} r={22} fill="#0b0f16" />
    <circle cx={330} cy={520} r={22} fill="#0b0f16" />
    {/* stub: 48 */}
    <text x={165} y={108} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={36} fill="#7a3a22">টিকিট নং</text>
    <text x={165} y={330} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={210} fill="#a8352b">৪৮</text>
    <text x={165} y={430} textAnchor="middle" fontFamily={FONT6} fontWeight={600} fontSize={30} fill="#7a5a3a">একমুখী ভ্রমণ</text>
    {/* main part */}
    <text x={630} y={122} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={70} fill="#3a2412">দৈনিক প্রেস</text>
    <text x={630} y={180} textAnchor="middle" fontFamily={FONT6} fontWeight={600} fontSize={36} fill="#7a3a22" letterSpacing={2}>বাস টিকিট</text>
    <path d="M380 210 H880" stroke="#8a6a3a" strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />
    <text x={400} y={290} fontFamily={FONT6} fontWeight={700} fontSize={56} fill="#3a2412">টাঙ্গাইল</text>
    <path d="M610 272 H700" stroke="#a8352b" strokeWidth={10} strokeLinecap="round" strokeDasharray="4 18" />
    <path d="M696 254 L724 272 L696 290 Z" fill="#a8352b" />
    <text x={750} y={290} fontFamily={FONT6} fontWeight={700} fontSize={56} fill="#3a2412">ঢাকা</text>
    <text x={400} y={366} fontFamily={FONT6} fontWeight={600} fontSize={34} fill="#6b4a2a">ভাড়া: ১২০ টাকা</text>
    <text x={640} y={366} fontFamily={FONT6} fontWeight={600} fontSize={34} fill="#6b4a2a">সময়: সকাল ১০:০০</text>
    <text x={400} y={440} fontFamily={FONT6} fontWeight={600} fontSize={38} fill="#3a2412">যাত্রী: রাফি</text>
    {/* stamp */}
    <g transform="translate(830 430) rotate(-14)" opacity={0.8}>
      <circle r={62} fill="none" stroke="#a8352b" strokeWidth={6} />
      <circle r={46} fill="none" stroke="#a8352b" strokeWidth={3} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={24} fill="#a8352b">দৈনিক</text>
      <text x={0} y={22} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={24} fill="#a8352b">প্রেস</text>
    </g>
    {/* pulsing glow around 48 */}
    {glow > 0.01 && (
      <g opacity={glow} style={{mixBlendMode: 'screen'}}>
        <circle cx={165} cy={262} r={210 + 26 * Math.sin(t * 6)} fill={`url(#${id}-glow)`} />
      </g>
    )}
  </g>
);

// Small ticket helper (positioned via transform); face front/back
export const TicketSmall = ({x, y, rot = 0, s = 1, face = 'front', t = 0, id, glow = 0, flip = 1}: {
  x: number; y: number; rot?: number; s?: number; face?: 'front' | 'back'; t?: number; id: string; glow?: number; flip?: number;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})`}>
    {face === 'front' ? (
      <TicketFrontCard id={id} t={t} glow={glow} />
    ) : (
      <g transform="scale(0.3846)">
        <TicketBackCard t={t} id={id} simple />
      </g>
    )}
  </g>
);

// ---------------- BENCH BACKDROP (Shot 12) ----------------
export const BenchBackdrop = ({t, id, warm = 0.7}: {t: number; id: string; warm?: number}) => {
  const sunY = 900 - 40 * warm;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17325e" />
          <stop offset="0.34" stopColor="#3f6490" />
          <stop offset="0.58" stopColor="#b47a6e" />
          <stop offset="0.76" stopColor="#e9a366" />
          <stop offset="0.9" stopColor="#ffd79c" />
          <stop offset="1" stopColor="#ffe9c2" />
        </linearGradient>
        <linearGradient id={`${id}-skyw`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e07a3e" />
          <stop offset="0.45" stopColor="#f8b45c" />
          <stop offset="0.8" stopColor="#ffe09a" />
          <stop offset="1" stopColor="#fff3cf" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity={0.98} />
          <stop offset="0.3" stopColor="#ffe08a" stopOpacity={0.7} />
          <stop offset="1" stopColor="#ffcf6a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a6458" />
          <stop offset="0.5" stopColor="#4a3a34" />
          <stop offset="1" stopColor="#221916" />
        </linearGradient>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a96f42" />
          <stop offset="0.5" stopColor="#7a4a2b" />
          <stop offset="1" stopColor="#4e2e1a" />
        </linearGradient>
      </defs>
      {/* sky */}
      <rect x={-300} y={-200} width={W + 600} height={1500} fill={`url(#${id}-sky)`} />
      <rect x={-300} y={-200} width={W + 600} height={1500} fill={`url(#${id}-skyw)`} opacity={0.25 + 0.6 * warm} />
      {/* sun + rays */}
      <circle cx={820} cy={sunY} r={520} fill={`url(#${id}-sun)`} opacity={0.5 + 0.4 * warm} />
      <circle cx={820} cy={sunY} r={128} fill="#fff6dc" opacity={0.95} />
      {Array.from({length: 9}, (_, i) => {
        const a = -Math.PI * 0.95 + (i / 8) * Math.PI * 0.9 + Math.sin(t * 0.25 + i) * 0.03;
        const len = 1700;
        const sp = 0.05;
        return (
          <path key={i} d={`M820 ${sunY} L${820 + Math.cos(a) * len} ${sunY + Math.sin(a) * len} L${820 + Math.cos(a + sp) * len} ${sunY + Math.sin(a + sp) * len} Z`} fill="#fff0bf" opacity={0.12 * (0.4 + 0.6 * warm) * (0.6 + 0.4 * Math.sin(t * 0.8 + i * 1.7))} style={{mixBlendMode: 'screen'}} />
        );
      })}
      {/* far town / trees */}
      {Array.from({length: 12}, (_, i) => {
        const r = (k: string) => random(`${id}-far-${i}-${k}`);
        const bh = 50 + r('h') * 150;
        const bw = 66 + r('w') * 90;
        const bx = i * 98 - 80;
        return (
          <g key={i}>
            <rect x={bx} y={1010 - bh} width={bw} height={bh + 80} fill="#31455f" opacity={0.62} />
            <rect x={bx + bw * 0.3} y={1010 - bh + 22} width={13} height={15} fill="#ffe2a0" opacity={r('l') < 0.32 ? 0.6 : 0} />
          </g>
        );
      })}
      {[[60, 1080, 1.05], [210, 1100, 0.78], [1010, 1090, 0.95], [900, 1110, 0.7], [420, 1112, 0.6]].map(([tx, ty, ts], i) => (
        <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}>
          <rect x={-16} y={-130} width={32} height={150} fill="#1f2f3c" />
          <ellipse cx={0} cy={-200} rx={118} ry={100} fill="#243a4a" />
          <ellipse cx={-66} cy={-152} rx={74} ry={58} fill="#2c4654" />
          <path d="M34 -282 Q110 -232 96 -152" fill="none" stroke="#ffd98a" strokeWidth={11} opacity={0.55 * warm + 0.2} strokeLinecap="round" />
        </g>
      ))}
      {/* road strip */}
      <rect x={-200} y={1050} width={W + 400} height={70} fill="#3d4658" />
      <path d="M-200 1086 H1280" stroke="#ffe2b0" strokeWidth={8} strokeDasharray="90 80" opacity={0.4} />
      {/* blurred car passing far away */}
      <g opacity={0.7} transform={`translate(${((t * 160) % 1600) - 200} 1040)`}>
        <rect x={0} y={0} width={150} height={34} rx={12} fill="#2b3444" />
        <rect x={24} y={-20} width={86} height={28} rx={10} fill="#34405a" />
        <circle cx={34} cy={36} r={14} fill="#14181f" />
        <circle cx={114} cy={36} r={14} fill="#14181f" />
      </g>
      {/* parapet / low wall */}
      <rect x={-200} y={1118} width={W + 400} height={70} fill="#5b4034" />
      <rect x={-200} y={1108} width={W + 400} height={22} rx={8} fill="#a06a44" />
      <path d="M-200 1108 H1280" stroke="#ffd9a0" strokeWidth={5} opacity={0.55} />
      {/* veranda floor */}
      <rect x={-300} y={1186} width={W + 600} height={900} fill={`url(#${id}-floor)`} />
      <path d="M-300 1186 H1380" stroke="#c99566" strokeWidth={8} opacity={0.5} />
      {[0.2, 0.45, 0.72].map((k) => (
        <path key={k} d={`M${-300 + 100 * k} ${1190 + 190 * k} H${1380 - 100 * k}`} stroke="#1c1310" strokeWidth={5} opacity={0.35} />
      ))}
      <path d="M300 1186 L80 2000 M780 1186 L1000 2000" stroke="#1c1310" strokeWidth={5} opacity={0.3} />
    </g>
  );
};

export const BenchWood = ({id, foreground = true}: {id: string; foreground?: boolean}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-bench`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c98650" />
        <stop offset="0.45" stopColor="#94592f" />
        <stop offset="1" stopColor="#5a341c" />
      </linearGradient>
      <linearGradient id={`${id}-benchwarm`} x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#ffe2a8" stopOpacity={0.6} />
        <stop offset="0.4" stopColor="#ffca7a" stopOpacity={0.14} />
        <stop offset="1" stopColor="#ffca7a" stopOpacity={0} />
      </linearGradient>
    </defs>
    {!foreground && (
      <g>
        {/* backrest posts + slats */}
        {[190, 890].map((x) => (
          <g key={x}>
            <rect x={x} y={1090} width={34} height={300} rx={10} fill="#5a341c" {...L6} strokeWidth={11} />
            <circle cx={x + 17} cy={1086} r={24} fill="#7a4a2b" {...L6} strokeWidth={10} />
          </g>
        ))}
        {[1130, 1196, 1262].map((y) => (
          <g key={y}>
            <rect x={150} y={y} width={780} height={46} rx={14} fill={`url(#${id}-bench)`} {...L6} strokeWidth={11} />
            <rect x={150} y={y} width={780} height={46} rx={14} fill={`url(#${id}-benchwarm)`} />
            <path d={`M186 ${y + 14} H880`} stroke="#e0a06c" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
          </g>
        ))}
      </g>
    )}
    {foreground && (
      <g>
        {/* seat */}
        <rect x={130} y={1330} width={830} height={62} rx={16} fill={`url(#${id}-bench)`} {...L6} strokeWidth={12} />
        <rect x={130} y={1330} width={830} height={62} rx={16} fill={`url(#${id}-benchwarm)`} />
        <path d="M170 1348 H920" stroke="#e8b07a" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
        {/* seat front apron */}
        <rect x={160} y={1390} width={770} height={34} rx={8} fill="#4e2c18" {...L6} strokeWidth={11} />
        {/* legs */}
        {[210, 850].map((x) => (
          <g key={x}>
            <rect x={x} y={1420} width={40} height={250} rx={10} fill="#4a2a16" {...L6} strokeWidth={12} />
            <rect x={x + 58} y={1420} width={26} height={210} rx={8} fill="#3a2010" {...L6} strokeWidth={10} />
          </g>
        ))}
        <path d="M230 1600 Q530 1640 840 1604" fill="none" stroke="#3a2010" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
      </g>
    )}
  </g>
);

// ---------------- SEPIA FLASHBACK INSERT (Shot 14a) ----------------
export const PillowFlashback = ({t}: {t: number}) => (
  <g>
    <defs>
      <linearGradient id="pf6-bed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5a3e2a" />
        <stop offset="1" stopColor="#2a1c12" />
      </linearGradient>
      <radialGradient id="pf6-pillow" cx="0.4" cy="0.35" r="0.8">
        <stop offset="0" stopColor="#f4e3c2" />
        <stop offset="0.6" stopColor="#d9bd92" />
        <stop offset="1" stopColor="#a8875c" />
      </radialGradient>
      <radialGradient id="pf6-light" cx="0.8" cy="0.1" r="0.8">
        <stop offset="0" stopColor="#ffe7b0" stopOpacity={0.6} />
        <stop offset="0.5" stopColor="#ffd28a" stopOpacity={0.16} />
        <stop offset="1" stopColor="#ffd28a" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="pf6-vig" cx="0.5" cy="0.48" r="0.7">
        <stop offset="0.45" stopColor="#1a0f08" stopOpacity={0} />
        <stop offset="0.82" stopColor="#1a0f08" stopOpacity={0.6} />
        <stop offset="1" stopColor="#0a0503" stopOpacity={0.95} />
      </radialGradient>
    </defs>
    <g filter="url(#pf6-soft)">
      <defs>
        <filter id="pf6-soft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      {/* old room floor + charpai/bed */}
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#3a271b" />
      <path d="M-100 1080 L1180 980 L1180 2100 L-100 2100 Z" fill="url(#pf6-bed)" />
      {/* woven bed surface pattern */}
      {Array.from({length: 7}, (_, i) => (
        <path key={i} d={`M-100 ${1140 + i * 120} L1180 ${1050 + i * 120}`} stroke="#6b4c34" strokeWidth={7} opacity={0.5} />
      ))}
      <path d="M0 1020 L1080 930" stroke="#8a6544" strokeWidth={26} opacity={0.7} />
      {/* wooden bedpost */}
      <rect x={70} y={560} width={54} height={640} rx={10} fill="#4a3222" {...L6} strokeWidth={12} />
      <circle cx={97} cy={556} r={36} fill="#5c3f2a" {...L6} strokeWidth={12} />
      {/* pillow */}
      <g transform="translate(540 980) rotate(-4)">
        <path d="M-380 40 Q-430 -120 -330 -230 Q-120 -300 150 -270 Q390 -250 380 -60 Q400 90 300 170 Q60 230 -220 200 Q-360 190 -380 40 Z" fill="url(#pf6-pillow)" {...L6} strokeWidth={14} />
        {/* pillow seam + lace edge */}
        <path d="M-350 40 Q-394 -110 -308 -206 Q-110 -272 140 -246 Q360 -230 352 -58 Q370 78 280 146 Q60 200 -208 176 Q-336 166 -350 40 Z" fill="none" stroke="#a8875c" strokeWidth={7} strokeDasharray="18 12" opacity={0.7} />
        <path d="M-240 40 Q-120 -20 60 20 Q180 44 260 -6" fill="none" stroke="#b99a70" strokeWidth={8} opacity={0.55} strokeLinecap="round" />
        <path d="M-180 110 Q-40 60 120 96" fill="none" stroke="#b99a70" strokeWidth={7} opacity={0.45} strokeLinecap="round" />
        {/* folded ticket corner peeking out from under pillow (bottom right) */}
        <g transform="translate(250 170) rotate(18)">
          <path d="M0 0 L190 8 L196 104 L6 98 Z" fill="#ecd3a4" {...L6} strokeWidth={11} />
          <path d="M0 0 L70 6 L60 96 L6 98 Z" fill="#f6e4bf" {...L6} strokeWidth={9} />
          <text x={118} y={70} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={54} fill="#a8352b" transform="rotate(3 118 70)">৪৮</text>
          <path d="M76 20 L86 94" stroke="#b08d55" strokeWidth={4} opacity={0.6} />
        </g>
        {/* hand resting on pillow edge, faint */}
        <g opacity={0.92}>
          <HandArt x={-250} y={-40} rot={64} s={0.62} grip={0.2} col="#c89468" shadow={false} />
          <path d="M-360 300 Q-300 250 -240 240 L-160 420 Q-280 470 -380 440 Z" fill="#8a5a44" {...L6} strokeWidth={11} />
        </g>
      </g>
    </g>
    {/* warm light + heavy sepia vignette */}
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="url(#pf6-light)" style={{mixBlendMode: 'screen'}} />
    <DustMotes t={t} n={26} x={60} y={300} w={960} h={1100} o={0.6} seed="pf6" up={12} />
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="url(#pf6-vig)" />
  </g>
);

export const reexportMisc = {Sparkle, outBack, DustMotes, inOut, outCubic};
