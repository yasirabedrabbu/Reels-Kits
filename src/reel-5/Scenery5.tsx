import {random} from 'remotion';
import {C} from '../theme';
import {H, P4, W} from '../reel-4/common';

const L = {stroke: C.line, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const FONT = "'Hind Siliguri', sans-serif";

// ---- Drifting fog layer (volumetric kuyasha) ----
export const FogBank = ({t, y, h, o = 1, col = '#e3edf8', seed = 'fog', n = 7, speed = 22}: {
  t: number; y: number; h: number; o?: number; col?: string; seed?: string; n?: number; speed?: number;
}) => {
  if (o <= 0.01) return null;
  return (
    <g opacity={o} style={{filter: 'blur(18px)'}}>
      {Array.from({length: n}, (_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const w = 300 + r('w') * 440;
        const xx = ((r('x') * (W + 800) + t * speed * (0.5 + r('s'))) % (W + 1000)) - 500;
        const yy = y + r('y') * h;
        return <ellipse key={i} cx={xx} cy={yy} rx={w} ry={46 + r('h') * 74} fill={col} opacity={0.3 + r('o') * 0.4} />;
      })}
    </g>
  );
};

// ---- Bhor-er akash: cold blue -> horizon e sonali (warm = 1 hole puro gold) ----
export const DawnSky = ({id, t, warm = 0, sunY = 1090, sunX = 760, sunR = 170}: {
  id: string; t: number; warm?: number; sunY?: number; sunX?: number; sunR?: number;
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0f2248" />
        <stop offset="0.34" stopColor="#35578a" />
        <stop offset="0.62" stopColor="#b4715e" />
        <stop offset="0.82" stopColor="#f3ac66" />
        <stop offset="1" stopColor="#ffe0a6" />
      </linearGradient>
      <linearGradient id={`${id}-warm`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e27a3e" />
        <stop offset="0.45" stopColor="#f8b45c" />
        <stop offset="0.8" stopColor="#ffe09a" />
        <stop offset="1" stopColor="#fff3cf" />
      </linearGradient>
      <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fffbe8" stopOpacity={0.95} />
        <stop offset="0.35" stopColor="#ffe08a" stopOpacity={0.62} />
        <stop offset="1" stopColor="#ffcf6a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-sky)`} />
    <rect width={W} height={H} fill={`url(#${id}-warm)`} opacity={warm} />
    <circle cx={sunX} cy={sunY} r={sunR * 3.0} fill={`url(#${id}-sun)`} opacity={0.55 + 0.45 * warm} />
    <circle cx={sunX} cy={sunY} r={sunR} fill="#fff4d2" opacity={0.9} />
    {/* maddho rastro-r god rays */}
    {warm > 0.05 &&
      Array.from({length: 9}, (_, i) => {
        const a = -Math.PI * 0.92 + (i / 8) * Math.PI * 0.84 + Math.sin(t * 0.25 + i) * 0.03;
        const len = 1500;
        const sp = 0.055;
        return (
          <path
            key={i}
            d={`M${sunX} ${sunY} L${sunX + Math.cos(a) * len} ${sunY + Math.sin(a) * len} L${sunX + Math.cos(a + sp) * len} ${sunY + Math.sin(a + sp) * len} Z`}
            fill="#fff0bf"
            opacity={0.13 * warm * (0.6 + 0.4 * Math.sin(t * 0.8 + i * 1.7))}
            style={{mixBlendMode: 'screen'}}
          />
        );
      })}
  </g>
);

// ---- Bus front (hook-er dike asha bus, headlight jole) ----
export const BusFront5 = ({x, y, s, t, lights = 1}: {x: number; y: number; s: number; t: number; lights?: number}) => {
  const bob = Math.sin(t * 17) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <defs>
        <linearGradient id="bf5Body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2553f" />
          <stop offset="0.65" stopColor="#c13a2e" />
          <stop offset="1" stopColor="#9d2a24" />
        </linearGradient>
        <linearGradient id="bf5Glass" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#22354f" />
          <stop offset="0.5" stopColor="#3f5f82" />
          <stop offset="1" stopColor="#1a2a40" />
        </linearGradient>
        <radialGradient id="bf5Lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
          <stop offset="0.4" stopColor="#ffe08a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="bf5Beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffe08a" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* headlight beams streaming forward */}
      <g opacity={lights} style={{mixBlendMode: 'screen'}}>
        <path d="M-124 -146 L-280 240 L-20 240 Z" fill="url(#bf5Beam)" opacity={0.5} />
        <path d="M124 -146 L20 240 L280 240 Z" fill="url(#bf5Beam)" opacity={0.5} />
      </g>
      {/* shadow */}
      <ellipse cx={0} cy={18} rx={230} ry={32} fill="#000" opacity={0.35} />
      {/* roof + destination board */}
      <path d="M-196 -430 Q0 -470 196 -430 L186 -396 H-186 Z" fill="#f4e4c2" {...L} strokeWidth={10} />
      <rect x={-170} y={-462} width={340} height={70} rx={12} fill="#2f1c12" {...L} strokeWidth={10} />
      <rect x={-158} y={-452} width={316} height={50} rx={7} fill="#ffd166" {...L} strokeWidth={6} />
      <text x={0} y={-414} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill="#7a2418">
        প্রথম বাস
      </text>
      {/* body */}
      <rect x={-204} y={-400} width={408} height={384} rx={48} fill="url(#bf5Body)" {...L} strokeWidth={12} />
      {/* windshield */}
      <rect x={-170} y={-378} width={340} height={160} rx={24} fill="url(#bf5Glass)" {...L} strokeWidth={10} />
      <path d="M-150 -362 L-80 -362 L-150 -236 L-166 -236 Z" fill="#dff0ff" opacity={0.2} />
      <path d="M-20 -362 L40 -362 L-46 -228 L-104 -228 Z" fill="#dff0ff" opacity={0.13} />
      {/* wipers */}
      <path d="M-100 -228 L-30 -330 M100 -228 L30 -330" stroke="#1c1410" strokeWidth={8} strokeLinecap="round" />
      {/* driver hint */}
      <circle cx={92} cy={-294} r={24} fill="#2a1b14" opacity={0.55} />
      <path d="M56 -232 Q92 -280 128 -232 Z" fill="#2a1b14" opacity={0.55} />
      {/* stripes */}
      <rect x={-204} y={-206} width={408} height={30} fill="#f6e7c4" {...L} strokeWidth={8} />
      <rect x={-204} y={-176} width={408} height={30} fill="#2f8f5b" {...L} strokeWidth={8} />
      {/* headlights */}
      {[-124, 124].map((hx) => (
        <g key={hx}>
          <circle cx={hx} cy={-104} r={96} fill="url(#bf5Lamp)" opacity={lights} />
          <circle cx={hx} cy={-104} r={36} fill="#fff7dc" {...L} strokeWidth={9} />
          <circle cx={hx} cy={-104} r={18} fill="#ffd166" stroke="#e8a21a" strokeWidth={5} />
        </g>
      ))}
      {/* bumper */}
      <rect x={-216} y={-44} width={432} height={50} rx={18} fill="#3c4a44" {...L} strokeWidth={10} />
      <rect x={-64} y={-36} width={128} height={30} rx={6} fill="#f8f1de" {...L} strokeWidth={5} />
      <text x={0} y={-13} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#2e1d16">
        ঢাকা মেট্রো ব ১১-০৫
      </text>
      {/* wheels */}
      {[-130, 130].map((wx) => (
        <g key={wx}>
          <rect x={wx - 40} y={-10} width={80} height={64} rx={20} fill="#1c1512" {...L} strokeWidth={9} />
          <rect x={wx - 22} y={12} width={44} height={28} rx={8} fill="#5b4a40" />
        </g>
      ))}
    </g>
  );
};

// ---- Bus side view (bam dike jacche; door khola, conductor jhulche) ----
export const BusSide5 = ({x, y, s = 1, t, conductor = 0, tilt = 0}: {
  x: number; y: number; s?: number; t: number; conductor?: number; tilt?: number;
}) => {
  const bob = Math.sin(t * 16) * 2.5;
  const cSwing = Math.sin(t * 5.2) * 10;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${tilt}) scale(${s})`}>
      <defs>
        <linearGradient id="bs5Body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2553f" />
          <stop offset="0.6" stopColor="#c43c2f" />
          <stop offset="1" stopColor="#9b2a24" />
        </linearGradient>
        <linearGradient id="bs5Door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2a6" />
          <stop offset="1" stopColor="#c98a44" />
        </linearGradient>
      </defs>
      {/* road shadow */}
      <ellipse cx={0} cy={8} rx={360} ry={30} fill="#000" opacity={0.32} />
      {/* body */}
      <rect x={-340} y={-410} width={680} height={370} rx={40} fill="url(#bs5Body)" {...L} strokeWidth={12} />
      {/* roof cap */}
      <path d="M-330 -408 Q0 -446 330 -408 L322 -378 H-322 Z" fill="#f4e4c2" {...L} strokeWidth={10} />
      {/* destination board side */}
      <rect x={-130} y={-404} width={260} height={44} rx={8} fill="#ffd166" {...L} strokeWidth={6} />
      <text x={0} y={-371} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#7a2418">
        প্রথম বাস
      </text>
      {/* cream + green stripe */}
      <rect x={-340} y={-112} width={680} height={30} fill="#f6e7c4" {...L} strokeWidth={8} />
      <rect x={-340} y={-82} width={680} height={30} fill="#2f8f5b" {...L} strokeWidth={8} />
      {/* windows (back side) */}
      {[[36, -370], [146, -370], [256, -370]].map(([wx, wy], i) => (
        <g key={i}>
          <rect x={wx} y={wy} width={92} height={128} rx={16} fill="#3b5b80" {...L} strokeWidth={8} />
          <path d={`M${wx + 10} ${wy + 8} l44 0 l-30 56 l-24 0 Z`} fill="#dff0ff" opacity={0.28} />
          {/* passenger silhouettes */}
          <circle cx={wx + 46} cy={wy + 74} r={22} fill="#22344c" opacity={0.7} />
          <path d={`M${wx + 12} ${wy + 124} Q${wx + 46} ${wy + 88} ${wx + 80} ${wy + 124} Z`} fill="#22344c" opacity={0.7} />
        </g>
      ))}
      {/* open door (front left) */}
      <rect x={-318} y={-394} width={10} height={16} fill="none" />
      <rect x={-316} y={-372} width={122} height={270} rx={12} fill="url(#bs5Door)" {...L} strokeWidth={9} />
      <rect x={-304} y={-360} width={98} height={110} rx={8} fill="#3b5b80" opacity={0.55} {...L} strokeWidth={5} />
      {/* folded door leaf (open, right edge) */}
      <rect x={-184} y={-372} width={22} height={270} rx={6} fill="#b53228" {...L} strokeWidth={7} />
      {/* conductor hanging at the door */}
      {conductor > 0.01 && (
        <g transform={`translate(-256 ${-104}) rotate(${cSwing * 0.35})`} opacity={conductor}>
          {/* legs */}
          <path d="M-6 0 L-10 84 M18 0 L22 80" stroke="#2f3646" strokeWidth={26} strokeLinecap="round" />
          <ellipse cx={-12} cy={88} rx={20} ry={10} fill="#1c1512" />
          <ellipse cx={22} cy={84} rx={20} ry={10} fill="#1c1512" />
          {/* torso: white shirt */}
          <rect x={-24} y={-96} width={58} height={102} rx={20} fill="#f2efe6" {...L} strokeWidth={7} />
          {/* arm up gripping rail */}
          <path d="M14 -84 Q52 -120 48 -176" fill="none" stroke={C.line} strokeWidth={24} strokeLinecap="round" />
          <path d="M14 -84 Q52 -120 48 -176" fill="none" stroke="#f2efe6" strokeWidth={14} strokeLinecap="round" />
          <circle cx={48} cy={-182} r={13} fill="#c99468" {...L} strokeWidth={5} />
          {/* other arm waving out */}
          <g transform={`rotate(${Math.sin(t * 9) * 16} 6 -66)`}>
            <path d="M6 -66 Q-44 -70 -70 -112" fill="none" stroke={C.line} strokeWidth={22} strokeLinecap="round" />
            <path d="M6 -66 Q-44 -70 -70 -112" fill="none" stroke="#c99468" strokeWidth={13} strokeLinecap="round" />
          </g>
          {/* head */}
          <circle cx={4} cy={-126} r={28} fill="#b98458" {...L} strokeWidth={7} />
          <path d="M-24 -134 Q-24 -162 4 -162 Q34 -162 32 -132 Q14 -150 -24 -134 Z" fill="#1a100c" {...L} strokeWidth={5} />
          {/* shouting mouth */}
          <ellipse cx={-8} cy={-114} rx={9} ry={6 + 7 * Math.abs(Math.sin(t * 11))} fill={C.mouth} {...L} strokeWidth={3} />
          {/* cap */}
          <path d="M-26 -148 Q4 -172 34 -148 L30 -142 H-22 Z" fill="#2f5f9c" {...L} strokeWidth={5} />
        </g>
      )}
      {/* front detail: headlight + windshield sliver */}
      <path d="M-340 -300 Q-318 -300 -318 -268 V-212 Q-340 -212 -340 -230 Z" fill="#3b5b80" {...L} strokeWidth={6} />
      <circle cx={-330} cy={-150} r={14} fill="#fff3cf" {...L} strokeWidth={5} />
      {/* rear taillight */}
      <rect x={322} y={-150} width={16} height={40} rx={6} fill="#ff5a4a" {...L} strokeWidth={5} />
      {/* wheels */}
      {[[-210, 0], [190, 0]].map(([wx], i) => (
        <g key={i}>
          <circle cx={wx} cy={-18} r={54} fill="#1c1512" {...L} strokeWidth={10} />
          <circle cx={wx} cy={-18} r={24} fill="#6b5a50" {...L} strokeWidth={6} />
          <path d={`M${wx} -36 V0 M${wx - 18} -18 H${wx + 18}`} stroke="#1c1512" strokeWidth={6} />
        </g>
      ))}
      <rect x={-340} y={-56} width={680} height={26} rx={10} fill="#3c4a44" {...L} strokeWidth={7} />
    </g>
  );
};

// ---- Press building (durer background / doura-r destination) ----
export const PressBuilding = ({x, y, s = 1, lit = 0}: {x: number; y: number; s?: number; lit?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="pb5Wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9fb0bd" />
        <stop offset="1" stopColor="#5d6f80" />
      </linearGradient>
    </defs>
    {/* main block */}
    <rect x={-170} y={-540} width={340} height={540} rx={10} fill="url(#pb5Wall)" {...L} strokeWidth={10} />
    {/* side wing */}
    <rect x={-250} y={-390} width={90} height={390} rx={8} fill="#7b8d9c" {...L} strokeWidth={9} />
    {/* chimney */}
    <rect x={96} y={-660} width={44} height={130} rx={8} fill="#8a3d33" {...L} strokeWidth={9} />
    <ellipse cx={118} cy={-680} rx={46} ry={22} fill="#dfe7ef" opacity={0.5 + 0.3 * Math.sin(lit * 3)} />
    {/* roof */}
    <rect x={-186} y={-560} width={372} height={28} rx={8} fill="#4d5a68" {...L} strokeWidth={8} />
    {/* signboard */}
    <rect x={-150} y={-552} width={300} height={74} rx={10} fill="#2f7a52" {...L} strokeWidth={9} />
    <text x={0} y={-496} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={58} fill="#fff3d0">
      দৈনিক প্রেস
    </text>
    {/* windows grid */}
    {Array.from({length: 4}, (_, r) =>
      Array.from({length: 4}, (_, c) => {
        const wx = -140 + c * 74;
        const wy = -446 + r * 88;
        const on = random(`pb5-${r}-${c}`) < 0.3 + 0.35 * lit;
        return <rect key={`${r}-${c}`} x={wx} y={wy} width={56} height={62} rx={6} fill={on ? '#ffd98a' : '#33495e'} {...L} strokeWidth={6} />;
      }),
    )}
    {/* entrance */}
    <rect x={-52} y={-110} width={104} height={110} rx={12} fill="#ffcf7a" opacity={0.9} {...L} strokeWidth={8} />
    <path d="M0 -110 V0" stroke={C.line} strokeWidth={6} />
    {/* banner */}
    <rect x={-150} y={-150} width={300} height={44} rx={8} fill="#d8382e" {...L} strokeWidth={6} />
    <text x={0} y={-117} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff6e4">
      কর্মী নিয়োগ চলছে
    </text>
  </g>
);

// ---- Pichon theke doura-r manush (back view, speed-r jonno) ----
export const BackRunner = ({x, y, s = 1, t, seed = 0, shirt = '#7ea6c9', bottom = '#2f3646', bag = true, lean = 8}: {
  x: number; y: number; s?: number; t: number; seed?: number; shirt?: string; bottom?: string; bag?: boolean; lean?: number;
}) => {
  const sp = 13;
  const bob = -Math.abs(Math.sin(t * sp + seed)) * 16;
  const sw = Math.sin(t * sp + seed);
  const sw2 = Math.sin(t * sp + seed + Math.PI);
  return (
    <g transform={`translate(${x} ${y + bob * s}) scale(${s}) rotate(${lean})`}>
      <ellipse cx={0} cy={8} rx={96} ry={16} fill="#000" opacity={0.25} />
      {/* legs */}
      <g transform={`rotate(${sw * 26} -18 -200)`}>
        <path d="M-18 -200 L-18 -30" stroke={C.line} strokeWidth={52} strokeLinecap="round" />
        <path d="M-18 -200 L-18 -30" stroke={bottom} strokeWidth={40} strokeLinecap="round" />
        <ellipse cx={-10} cy={-16} rx={34} ry={14} fill={C.metal} {...L} strokeWidth={5} />
      </g>
      <g transform={`rotate(${sw2 * 26} 18 -200)`}>
        <path d="M18 -200 L18 -30" stroke={C.line} strokeWidth={52} strokeLinecap="round" />
        <path d="M18 -200 L18 -30" stroke={bottom} strokeWidth={40} strokeLinecap="round" />
        <ellipse cx={26} cy={-16} rx={34} ry={14} fill={C.metal} {...L} strokeWidth={5} />
      </g>
      {/* torso (back) */}
      <path d="M-62 -392 Q0 -420 62 -392 L70 -186 Q0 -166 -70 -186 Z" fill={shirt} {...L} strokeWidth={9} />
      {bag && (
        <g>
          <path d="M-48 -396 L40 -190" stroke={C.line} strokeWidth={28} strokeLinecap="round" />
          <path d="M-48 -396 L40 -190" stroke="#d9c27a" strokeWidth={17} strokeLinecap="round" />
          <rect x={-66} y={-292} width={88} height={96} rx={20} fill="#bd9b55" {...L} strokeWidth={8} />
        </g>
      )}
      {/* arms pumping */}
      <g transform={`rotate(${sw2 * 48} -66 -370)`}>
        <path d="M-66 -370 L-92 -262 L-84 -204" fill="none" stroke={C.line} strokeWidth={42} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-66 -370 L-92 -262 L-84 -204" fill="none" stroke={shirt} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={-84} cy={-196} r={19} fill="#b97c55" {...L} strokeWidth={6} />
      </g>
      <g transform={`rotate(${sw * 48} 66 -370)`}>
        <path d="M66 -370 L92 -262 L84 -204" fill="none" stroke={C.line} strokeWidth={42} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M66 -370 L92 -262 L84 -204" fill="none" stroke={shirt} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={84} cy={-196} r={19} fill="#b97c55" {...L} strokeWidth={6} />
      </g>
      {/* head (back of head - chul) */}
      <rect x={-22} y={-430} width={44} height={44} fill="#b97c55" {...L} strokeWidth={7} />
      <circle cx={0} cy={-468} r={58} fill="#b97c55" {...L} strokeWidth={9} />
      <path d="M-60 -458 Q-62 -540 0 -538 Q62 -540 60 -458 Q40 -486 0 -482 Q-40 -486 -60 -458 Z" fill="#1a100c" {...L} strokeWidth={8} />
      {/* ear hint */}
      <circle cx={-58} cy={-462} r={11} fill="#b97c55" {...L} strokeWidth={5} />
      <circle cx={58} cy={-462} r={11} fill="#b97c55" {...L} strokeWidth={5} />
    </g>
  );
};

// ---- Chhoto target icon (🎯 er bodole SVG - emoji font CI-te na thakte pare) ----
export const TargetIcon = ({s = 1, col = '#ff5a4a'}: {s?: number; col?: string}) => (
  <g transform={`scale(${s})`}>
    <circle r={34} fill="#fff6e4" {...L} strokeWidth={7} />
    <circle r={23} fill={col} {...L} strokeWidth={5} />
    <circle r={12} fill="#fff6e4" />
    <circle r={5} fill={col} />
    <path d="M4 -4 L34 -34" stroke={C.line} strokeWidth={9} strokeLinecap="round" />
    <path d="M30 -38 L44 -44 L38 -30 Z" fill="#ffd166" {...L} strokeWidth={5} />
  </g>
);

export const p5line = L;
export const p5font = FONT;
export const p5gold = P4.gold;
