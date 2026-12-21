import React from 'react';
import {Easing, interpolate, random} from 'remotion';
import {C} from '../theme';

// Part 4 viewport: 1080x1920 (9:16 reel). Shob scene ei coordinate-e aka.
export const W = 1080;
export const H = 1920;
export const DUR = 36.683;
export const FPS = 60;

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ramp = (t: number, a: number, b: number, from = 0, to = 1, easing: (n: number) => number = (x) => x) =>
  b <= a ? (t >= b ? to : from) : interpolate(t, [a, b], [from, to], {...clamp, easing});

export const inOut = Easing.inOut(Easing.cubic);
export const outCubic = Easing.out(Easing.cubic);
export const inCubic = Easing.in(Easing.cubic);
export const outBack = Easing.out(Easing.back(1.8));

export const P4 = {
  gold: '#ffd166',
  goldBright: '#ffe08a',
  goldDeep: '#f0a020',
  amber: C.amber,
  ink: '#23397a',
  inkRed: '#a8352b',
  inkGold: '#c97600',
  paper: '#f4e4bd',
  paperDark: '#d8bf8a',
  paperLight: '#fbf1d6',
  line: C.line,
  skin: '#b97c55',
  tableDark: '#1b100b',
  table: '#2c1a12',
  night: '#0d1830',
  cream: '#fff6e4',
};

// HUD text (HTML) style: boro Bangla font + kalo outline + glow
export const hudText = (size: number, color = P4.gold, outline = 14): React.CSSProperties => ({
  fontFamily: "'Hind Siliguri', sans-serif",
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.25,
  color,
  WebkitTextStroke: `${outline}px ${P4.line}`,
  paintOrder: 'stroke fill',
  textShadow: '0 10px 0 rgba(0,0,0,0.35), 0 0 36px rgba(255,190,70,0.45)',
  whiteSpace: 'nowrap',
});

// ---- Bristir rekha (part 4-er nijer, fade control shoho) ----
export const RainStreaks = ({t, x = 0, y = 0, w = W, h = H, n = 60, o = 1, col = '#e6f1ff', speed = 1, seed = 'r4'}: {
  t: number; x?: number; y?: number; w?: number; h?: number; n?: number; o?: number; col?: string; speed?: number; seed?: string;
}) => {
  if (o <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y})`} stroke={col} strokeLinecap="round">
      {[0, 1, 2].map((layer) =>
        Array.from({length: Math.round(n / 3)}, (_, i) => {
          const len = 30 + layer * 26;
          const yy = ((random(`${seed}-y${layer}-${i}`) * (h + 140) + t * (1000 + layer * 420) * speed) % (h + 140)) - 70;
          const xx = random(`${seed}-x${layer}-${i}`) * w + yy * -0.2;
          return (
            <path
              key={`${layer}-${i}`}
              d={`M${xx} ${yy} l${-len * 0.22} ${len}`}
              strokeWidth={2 + layer * 1.4}
              opacity={(0.2 + layer * 0.12) * o}
            />
          );
        }),
      )}
    </g>
  );
};

// ---- Janalar kache brishtir phonta (foreground glass overlay) ----
export const GlassDrops = ({t, o = 1, n = 12, top = 150, bot = 1330, seed = 'gd'}: {
  t: number; o?: number; n?: number; top?: number; bot?: number; seed?: string;
}) => {
  if (o <= 0.01) return null;
  return (
    <g style={{filter: 'blur(1.1px)'}} opacity={o}>
      {Array.from({length: n}, (_, i) => {
        const r = 12 + random(`${seed}-r${i}`) * 26;
        const x0 = 50 + random(`${seed}-x${i}`) * 980;
        const range = bot - top;
        const y = top + ((random(`${seed}-y${i}`) * range + t * (22 + r * 1.6) * (i % 3 === 0 ? 1 : 0.35)) % range);
        const wob = Math.sin(t * 0.9 + i * 2.1) * 6;
        return (
          <g key={i} transform={`translate(${x0 + wob} ${y})`}>
            <path d={`M${-r * 0.18} ${-r * 4.6} V${-r * 1.2}`} stroke="#eaf4ff" strokeWidth={r * 0.16} opacity={0.14} strokeLinecap="round" />
            <ellipse rx={r} ry={r * 1.22} fill="#cfe4ff" opacity={0.12} />
            <ellipse rx={r} ry={r * 1.22} fill="none" stroke="#f2f8ff" strokeWidth={Math.max(1.5, r * 0.1)} opacity={0.42} />
            <ellipse cx={-r * 0.32} cy={-r * 0.38} rx={r * 0.24} ry={r * 0.34} fill="#ffffff" opacity={0.55} />
            <ellipse cx={r * 0.28} cy={r * 0.5} rx={r * 0.3} ry={r * 0.16} fill="#ffffff" opacity={0.2} />
          </g>
        );
      })}
    </g>
  );
};

export const Sparkle = ({x, y, r, col = P4.gold, o = 1, rot = 0}: {x: number; y: number; r: number; col?: string; o?: number; rot?: number}) => {
  if (o <= 0.01) return null;
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${rot})`}
      d={`M0 ${-r} Q ${r * 0.16} ${-r * 0.16} ${r} 0 Q ${r * 0.16} ${r * 0.16} 0 ${r} Q ${-r * 0.16} ${r * 0.16} ${-r} 0 Q ${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`}
      fill={col}
      opacity={o}
    />
  );
};

// Vor-berano dhulokona (warm light-e jhalke)
export const DustMotes = ({t, n = 24, x = 60, y = 200, w = 960, h = 1100, o = 0.55, seed = 'dust', up = 18}: {
  t: number; n?: number; x?: number; y?: number; w?: number; h?: number; o?: number; seed?: string; up?: number;
}) => (
  <g fill="#ffe6b0">
    {Array.from({length: n}, (_, i) => {
      const r = 2 + random(`${seed}-r${i}`) * 4;
      const px = x + random(`${seed}-x${i}`) * w + Math.sin(t * 0.6 + i) * 18;
      const py = y + ((random(`${seed}-y${i}`) * h - t * up * (0.6 + random(`${seed}-s${i}`))) % h + h) % h;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + random(`${seed}-t${i}`)) + i * 1.7));
      return <circle key={i} cx={px} cy={py} r={r} opacity={o * tw} />;
    })}
  </g>
);

// ---- Rafi-r hat: fingertip origin (0,0), angul upore, kohni nicher dike ----
export const HandArt = ({x, y, rot = 0, s = 1, grip = 0, tremor = 0, col = P4.skin, shadow = true}: {
  x: number; y: number; rot?: number; s?: number; grip?: number; tremor?: number; col?: string; shadow?: boolean;
}) => (
  <g transform={`translate(${x + tremor * 0.6} ${y + Math.abs(tremor) * 0.3}) rotate(${rot + tremor * 0.5}) scale(${s})`}>
    {shadow && <path d="M40 180 L100 900" stroke="#000" strokeWidth={150} strokeLinecap="round" opacity={0.22} transform="translate(26 10)" />}
    <path d="M20 160 L80 900" stroke={P4.line} strokeWidth={156} strokeLinecap="round" />
    <path d="M20 160 L80 900" stroke={col} strokeWidth={138} strokeLinecap="round" />
    <path d="M-52 52 Q-98 104 -66 160 Q-30 208 40 192 Q98 172 96 104 Q92 50 46 32 Q-4 16 -52 52 Z" fill={col} stroke={P4.line} strokeWidth={9} strokeLinejoin="round" />
    {/* index (pointing) */}
    <g transform={`rotate(${-grip * 18} 24 96)`}>
      <path d="M10 98 Q-12 46 -14 2 Q-14 -24 8 -26 Q30 -24 34 4 Q40 48 56 92 Z" fill={col} stroke={P4.line} strokeWidth={9} strokeLinejoin="round" />
    </g>
    {/* middle */}
    <g transform={`rotate(${-grip * 30} 62 112)`}>
      <path d="M44 108 Q46 56 56 34 Q70 18 86 30 Q96 42 84 66 Q76 92 82 122 Z" fill={col} stroke={P4.line} strokeWidth={9} strokeLinejoin="round" />
    </g>
    {/* ring + little (folded) */}
    <path d="M80 134 Q104 106 116 122 Q120 140 98 154 Z" fill={col} stroke={P4.line} strokeWidth={9} strokeLinejoin="round" />
    {/* thumb */}
    <g transform={`rotate(${grip * 30} -62 86)`}>
      <path d="M-64 94 Q-108 74 -132 42 Q-142 22 -122 12 Q-102 8 -88 28 Q-68 54 -34 66 Z" fill={col} stroke={P4.line} strokeWidth={9} strokeLinejoin="round" />
    </g>
    {/* knuckle lines */}
    <path d="M22 112 Q40 122 60 114 M-30 96 Q-20 112 -2 120" fill="none" stroke={P4.line} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
  </g>
);

// Choto ticket icon (outro button/brand-e use)
export const MiniBusIcon = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-58} y={-34} width={116} height={62} rx={14} fill={C.amber} stroke={P4.line} strokeWidth={8} />
    <rect x={-44} y={-22} width={30} height={24} rx={5} fill="#fff3d0" stroke={P4.line} strokeWidth={5} />
    <rect x={-6} y={-22} width={30} height={24} rx={5} fill="#fff3d0" stroke={P4.line} strokeWidth={5} />
    <circle cx={-30} cy={32} r={12} fill={P4.line} />
    <circle cx={30} cy={32} r={12} fill={P4.line} />
    <circle cx={-30} cy={32} r={4} fill={C.amber} />
    <circle cx={30} cy={32} r={4} fill={C.amber} />
  </g>
);

// ---- Jhonabi poka logo (glowing firefly) ----
export const FireflyLogo = ({t, s = 1}: {t: number; s?: number}) => {
  const pulse = 0.82 + 0.18 * Math.sin(t * 5.2);
  const flap = Math.sin(t * 26) * 26;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient id="ffGlow">
          <stop offset="0" stopColor="#fbffc4" stopOpacity={0.95} />
          <stop offset="0.35" stopColor="#ffe45c" stopOpacity={0.65} />
          <stop offset="1" stopColor="#ffd23c" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="ffBody" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#fffbd0" />
          <stop offset="0.5" stopColor="#ffe45c" />
          <stop offset="1" stopColor="#e9a21a" />
        </radialGradient>
      </defs>
      <circle cx={0} cy={18} r={92 * pulse} fill="url(#ffGlow)" />
      {[[-62, -34, 0.8], [70, -54, 0.6], [56, 64, 0.5], [-70, 58, 0.45], [8, -76, 0.55]].map(([x, y, k], i) => (
        <circle key={i} cx={x} cy={y} r={5 * k * 2} fill="#fff3a0" opacity={0.35 + 0.55 * Math.abs(Math.sin(t * 3 + i * 1.9))} />
      ))}
      {/* wings */}
      <g transform={`rotate(${-18 - flap * 0.5} -6 -22)`}>
        <ellipse cx={-34} cy={-36} rx={34} ry={17} fill="#dff6ff" opacity={0.55} transform="rotate(-32 -34 -36)" />
      </g>
      <g transform={`rotate(${18 + flap * 0.5} 6 -22)`}>
        <ellipse cx={34} cy={-36} rx={34} ry={17} fill="#dff6ff" opacity={0.45} transform="rotate(32 34 -36)" />
      </g>
      {/* body */}
      <ellipse cx={0} cy={-18} rx={11} ry={16} fill="#3a2c1c" />
      <ellipse cx={0} cy={20} rx={23} ry={30} fill="url(#ffBody)" stroke="#7a5216" strokeWidth={4} />
      <path d="M0 -34 Q-10 -52 -20 -56 M0 -34 Q10 -52 20 -56" fill="none" stroke="#3a2c1c" strokeWidth={5} strokeLinecap="round" />
      <circle cx={-20} cy={-58} r={4} fill="#ffe45c" />
      <circle cx={20} cy={-58} r={4} fill="#ffe45c" />
      <path d="M-12 10 Q0 22 12 10" fill="none" stroke="#fffbd0" strokeWidth={4} opacity={0.8} />
    </g>
  );
};
