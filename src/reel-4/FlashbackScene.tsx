import {AbsoluteFill, Easing, interpolate, random} from 'remotion';
import {Character} from '../Character';
import {C, cast} from '../theme';
import {GlassDrops, H, inOut, outCubic, P4, RainStreaks, ramp, Sparkle, W} from './common';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const l = {stroke: C.line, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- Shot A: brishtir bhalobashar flashback — dorjay Ma aanchal diye matha muchchen ----
const ShotDoorway = ({t}: {t: number}) => {
  const lt = t - 16.72;
  const arrive = 17.78;
  const walkP = ramp(t, 16.72, arrive, 0, 1, Easing.out(Easing.quad));
  const childX = 250 + 335 * walkP;
  const walking = t < arrive - 0.03;
  const wiped = t > 17.86;
  const clothP = ramp(t, 17.55, 17.95) * (1 - ramp(t, 18.42, 18.66));
  const wph = (t - 17.7) * 9.5;
  const wipe = Math.sin(wph) * 22 * clothP;
  const headY = 1215 - 862 * 0.52 + 46; // chheler mathar upor
  const clothBob = Math.sin(wph * 0.5) * 6;
  const drops = Math.sin((t - 14) * 0.25) / 6; // eave theke jol

  return (
    <g>
      <defs>
        <linearGradient id="fbWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b08a64" />
          <stop offset="0.65" stopColor="#96714f" />
          <stop offset="1" stopColor="#7b5a3f" />
        </linearGradient>
        <linearGradient id="fbFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a6350" />
          <stop offset="1" stopColor="#46362a" />
        </linearGradient>
        <radialGradient id="fbDoorLight" cx="0.5" cy="0.62" r="0.72">
          <stop offset="0" stopColor="#ffe9b8" />
          <stop offset="0.45" stopColor="#f6b662" />
          <stop offset="1" stopColor="#c8793c" />
        </radialGradient>
        <radialGradient id="fbDoorGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd98e" stopOpacity={0.65} />
          <stop offset="0.6" stopColor="#ffb85c" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ffb85c" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* wall */}
      <rect width={W} height={H} fill="url(#fbWall)" />
      <path d="M0 470 Q320 455 600 470 M0 760 Q260 745 560 770 M0 1030 Q240 1015 590 1035" stroke="#8a6748" strokeWidth={6} fill="none" opacity={0.5} />
      <rect x={60} y={560} width={150} height={74} rx={10} fill="#a07a56" opacity={0.55} transform="rotate(-3 135 597)" />
      <rect x={70} y={572} width={60} height={22} fill="#8a6546" opacity={0.5} />
      <rect x={360} y={880} width={120} height={50} rx={8} fill="#a07a56" opacity={0.45} transform="rotate(2 420 905)" />

      {/* tin-er chala + eave */}
      <path d="M0 150 L1080 110 L1080 262 L0 300 Z" fill="#3f2d21" {...l} strokeWidth={12} />
      {Array.from({length: 14}, (_, i) => (
        <path key={i} d={`M${20 + i * 82} ${262 - i * 3} L${60 + i * 82} ${152 - i * 3}`} stroke="#5d4433" strokeWidth={7} opacity={0.8} />
      ))}
      <path d="M0 300 L1080 262" stroke="#7a5c46" strokeWidth={12} />
      {/* chala theke jol porche */}
      {[120, 310, 470, 1040].map((x, i) => (
        <path key={i} d={`M${x} ${284 - x * 0.03 + ((t * 260 + i * 190) % 200)} l-4 26`} stroke="#eaf4ff" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      ))}

      {/* door frame + warm light */}
      <rect x={604} y={346} width={336} height={870} rx={8} fill="#5c3b25" {...l} strokeWidth={14} />
      <rect x={638} y={382} width={268} height={802} fill="url(#fbDoorLight)" {...l} />
      {/* open door leaf */}
      <path d="M912 380 L982 430 L982 1168 L912 1186 Z" fill="#6d472c" {...l} />
      <path d="M930 520 h34 M930 760 h34" stroke="#4a2d1b" strokeWidth={7} />
      {/* alo-r halo */}
      <ellipse cx={772} cy={780} rx={520} ry={620} fill="url(#fbDoorGlow)" />

      {/* deyal-e kete rakha gonya-dag: "আমি গুনে রেখেছি" (17.0-18.14) */}
      {(() => {
        const marks = [17.04, 17.22, 17.4, 17.58, 17.76];
        const fade = ramp(t, 17.0, 17.2) * (1 - ramp(t, 18.3, 18.62));
        return (
          <g opacity={fade}>
            {marks.map((mt, i) => {
              const p = ramp(t, mt, mt + 0.1, 0, 1, outCubic);
              const x = 176 + i * 38;
              return (
                <g key={i} opacity={p}>
                  <path d={`M${x} 792 L${x + 8} 700`} stroke="#4a3222" strokeWidth={12} strokeLinecap="round" />
                  <path d={`M${x - 2} 790 L${x + 6} 702`} stroke="#ffe2a8" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
                  {p < 1 && <circle cx={x + 7} cy={700} r={10 * (1 - p)} fill="#ffe08a" opacity={0.6} />}
                </g>
              );
            })}
            {/* panch-tar upor tirchha dag */}
            {(() => {
              const p = ramp(t, 17.9, 18.04, 0, 1, outCubic);
              return p > 0.01 ? (
                <g>
                  <path d="M166 776 L364 718" stroke="#4a3222" strokeWidth={13} strokeLinecap="round" strokeDasharray="220" strokeDashoffset={220 * (1 - p)} />
                  <Sparkle x={364} y={716} r={16 * p} o={0.9 * (1 - ramp(t, 18.14, 18.5))} />
                </g>
              ) : null;
            })()}
          </g>
        );
      })()}

      {/* floor / veranda */}
      <rect x={0} y={1212} width={W} height={H - 1212} fill="url(#fbFloor)" />
      <rect x={0} y={1206} width={W} height={20} fill="#93785f" opacity={0.8} />
      <rect x={594} y={1172} width={372} height={46} rx={6} fill="#8f7259" {...l} strokeWidth={8} />
      <path d="M40 1420 Q150 1408 270 1422 M760 1380 Q900 1368 1040 1386" stroke="#3a2c22" strokeWidth={6} fill="none" opacity={0.5} />
      {/* puddles */}
      {[[190, 1336, 150, 28], [900, 1330, 130, 24]].map(([x, y, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#bfd0d6" opacity={0.3} />
          <ellipse cx={x} cy={y} rx={rx * (0.3 + ((t * 1.3 + i * 0.5) % 1) * 0.65)} ry={ry * (0.3 + ((t * 1.3 + i * 0.5) % 1) * 0.65)} fill="none" stroke="#e8f3f8" strokeWidth={4} opacity={0.35 * (1 - ((t * 1.3 + i * 0.5) % 1))} />
        </g>
      ))}

      {/* Ma — dorjay, aanchal hater kache */}
      <g transform={`translate(776 1214) rotate(${2 + 3 * ramp(t, 17.5, 18.0)}) scale(0.66)`}>
        <Character look={cast.salmaYoung} t={t} seed={3} act="offer" mood="happy" viseme="rest" open={0} face={-1} lookX={-1} />
      </g>

      {/* choto Rafi — school dress-e bhije ghore firche */}
      <g transform={`translate(${childX} 1216) scale(0.52)`}>
        <Character look={cast.rafiSchool} t={t} seed={2} act={walking ? 'walk' : 'idle'} mood={t > 18.02 ? 'happy' : 'sad'} viseme="rest" open={0} face={1} lookX={1} />
      </g>

      {/* Ma-r aanchal: chheler matha muchche */}
      {clothP > 0.01 && (
        <g opacity={clothP}>
          {/* haat theke kapor-er jhul */}
          <path d={`M646 952 Q ${610 + wipe * 0.4} 900 ${596 + wipe} 846 Q ${584 + wipe} 800 ${560 + wipe} 830 Q ${568 + wipe} 900 ${630 + wipe * 0.5} 962 Z`} fill="#c98263" stroke={C.line} strokeWidth={8} strokeLinejoin="round" />
          <g transform={`translate(${childX - 12 + wipe} ${headY - 22 + clothBob}) rotate(${-16 + Math.sin(wph) * 7})`}>
            <path d="M-78 -44 Q -4 -88 82 -42 Q 108 -2 74 46 Q 0 74 -70 48 Q -102 2 -78 -44 Z" fill="#c98263" {...l} strokeWidth={10} />
            <path d="M-68 -22 Q 0 -54 72 -24 M-62 22 Q 0 46 64 20" fill="none" stroke="#7c2f24" strokeWidth={11} strokeLinecap="round" />
            <path d="M-42 -2 l10 10 l-10 10 M8 -12 l10 10 l-10 10 M32 14 l8 8 l-8 8" fill="none" stroke={C.amber} strokeWidth={5} />
          </g>
          {/* jol-er phonta chhoriye porche */}
          {[-2, -1, 0, 1, 2].map((i) => {
            const ph = ((t - 17.7) * 2.2 + i * 0.23) % 1;
            return (
              <g key={i} opacity={clothP * (1 - ph)}>
                <circle cx={childX - 70 + i * 28 - ph * 70 + wipe * 0.6} cy={headY - 60 - Math.sin(ph * Math.PI) * 46 + i * 12 + ph * 50} r={5 - ph * 2} fill="#dff0ff" />
              </g>
            );
          })}
        </g>
      )}

      {/* brishti */}
      <RainStreaks t={t} n={75} o={0.95} seed="fb-r1" />
      {/* window glass-e brishtir phonta overlay */}
      <GlassDrops t={t} o={0.55} n={9} top={150} bot={1300} seed="fb-gd1" />
    </g>
  );
};

// ---- Shot B: veja juto, kadapath, chhata-hin choto Rafi ----
const Shoe = ({x, y, s, rot, lift}: {x: number; y: number; s: number; rot: number; lift: number}) => (
  <g transform={`translate(${x} ${y - lift}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={22} rx={132} ry={26} fill="#000" opacity={0.35} />
    {/* pant leg */}
    <path d="M-34 -160 L-42 -30 L40 -30 L34 -160 Z" fill="#2c3a63" {...l} />
    <path d="M-40 -46 H40" stroke="#9fb0d0" strokeWidth={11} />
    {/* sole */}
    <rect x={-120} y={-22} width={240} height={48} rx={23} fill="#e9e6da" {...l} />
    {/* body */}
    <path d="M-114 -18 Q-122 -88 -40 -94 L30 -98 Q100 -94 120 -36 Q122 -12 108 -12 Z" fill="#31456e" {...l} />
    {/* toe cap */}
    <path d="M58 -84 Q114 -74 120 -30 L62 -24 Q50 -52 58 -84 Z" fill="#e9e6da" opacity={0.92} {...l} strokeWidth={6} />
    {/* laces */}
    <path d="M-20 -88 l30 30 M0 -92 l30 30 M20 -94 l28 28" stroke="#f5f1e6" strokeWidth={8} strokeLinecap="round" />
    {/* bhije thaka shine */}
    <path d="M-88 -62 Q-40 -80 4 -74" stroke="#cfe6ff" strokeWidth={8} opacity={0.5} fill="none" strokeLinecap="round" />
    <circle cx={-60} cy={-52} r={5} fill="#eaf4ff" opacity={0.7} />
    <circle cx={92} cy={-48} r={5} fill="#eaf4ff" opacity={0.7} />
  </g>
);

const ShotMud = ({t}: {t: number}) => {
  const lt = t - 18.62;
  // step cycle
  const period = 0.62;
  const ph = (lt % period) / period;
  // left shoe steps during first half, right shoe during second half
  const liftA = Math.max(0, Math.sin(Math.min(1, Math.max(0, ph / 0.5)) * Math.PI)) * (ph < 0.5 ? 1 : 0) * 30;
  const liftB = Math.max(0, Math.sin(Math.min(1, Math.max(0, (ph - 0.5) / 0.5)) * Math.PI)) * (ph >= 0.5 ? 1 : 0) * 30;
  const landA = ph < 0.5 ? 0 : Math.max(0, 1 - (ph - 0.5) * 5);   // splash right after left foot lands
  const landB = ph >= 0.5 ? Math.max(0, 1 - (ph - 0.5) * 5) : Math.max(0, 1 - ph * 5); // right foot landed at end of previous cycle

  // choto Rafi chhata chara hidden, bari-r dike (bam dike) firche
  const childX = 720 - 330 * ramp(t, 18.62, 21.45, 0, 1, Easing.inOut(Easing.quad));
  // "বৃষ্টিতে ভিজে" (19.6-20.64): brishti aro jore
  const heavy = ramp(t, 19.55, 19.85, 0, 1, inOut) * (1 - ramp(t, 20.62, 20.98, 0, 1, inOut));
  // "বাড়ি ফিরেছিস" (20.64-21.68): bari-r alo jole uthe
  const home = ramp(t, 20.5, 20.92, 0, 1, outCubic);

  return (
    <g>
      <defs>
        <linearGradient id="fbMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c2b195" />
          <stop offset="0.45" stopColor="#9c917c" />
          <stop offset="0.72" stopColor="#7d7565" />
          <stop offset="1" stopColor="#4f4436" />
        </linearGradient>
        <linearGradient id="fbMud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6a4a" />
          <stop offset="0.4" stopColor="#6c5138" />
          <stop offset="1" stopColor="#3f2d20" />
        </linearGradient>
        <radialGradient id="fbMudSun" cx="0.78" cy="0.22" r="0.42">
          <stop offset="0" stopColor="#fff0cc" stopOpacity={0.55} />
          <stop offset="1" stopColor="#fff0cc" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="fbMudHome" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.6} />
          <stop offset="0.5" stopColor="#ffc46a" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ffc46a" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* kasa + kuyasha */}
      <rect width={W} height={720} fill="url(#fbMist)" />
      <ellipse cx={840} cy={300} rx={520} ry={330} fill="url(#fbMudSun)" />
      {/* durer kuthi + gaach (kuyashay dhaka) */}
      {[[900, 540, 180]].map(([x, y, w], i) => (
        <g key={i} opacity={0.55} fill="#6a5c4c">
          <path d={`M${x - w * 0.62} ${y} L${x} ${y - 100} L${x + w * 0.62} ${y} Z`} />
          <rect x={x - w * 0.46} y={y} width={w * 0.92} height={110} />
        </g>
      ))}
      {/* bam dike nijer bari — "বাড়ি ফিরেছিস" (20.64-21.68) */}
      <g opacity={0.5 + 0.45 * home}>
        <rect x={60} y={606} width={210} height={130} fill="#6d5a48" />
        <path d="M38 612 L165 520 L292 612 Z" fill="#4e6a5a" stroke="#3d5145" strokeWidth={8} strokeLinejoin="round" />
        <path d="M58 616 H272 M88 606 L165 540 L242 606" stroke="#3d5145" strokeWidth={5} fill="none" opacity={0.7} />
        {/* dorja + janala */}
        <rect x={148} y={652} width={44} height={84} rx={4} fill={home > 0.01 ? '#ffd98a' : '#3c2f26'} opacity={0.55 + 0.45 * home} />
        <rect x={86} y={644} width={38} height={34} rx={3} fill={home > 0.01 ? '#ffe2a0' : '#3c2f26'} opacity={0.5 + 0.5 * home} />
        <rect x={210} y={644} width={38} height={34} rx={3} fill={home > 0.01 ? '#ffe2a0' : '#3c2f26'} opacity={0.5 + 0.5 * home} />
        {home > 0.01 && (
          <g opacity={home}>
            <ellipse cx={170} cy={700} rx={230} ry={160} fill="url(#fbMudHome)" />
            <path d="M170 736 Q190 830 240 1010 L420 1020 Q270 860 190 730 Z" fill="#ffd98a" opacity={0.18} />
          </g>
        )}
      </g>
      {/* calendar page-gulo ure jacche — "কত দিন" (18.77-19.39) */}
      {[0, 1, 2].map((i) => {
        const st = 18.78 + i * 0.2;
        const p = ramp(t, st, st + 0.55, 0, 1, outCubic);
        if (p <= 0.001 || p >= 1) return null;
        const px = 360 + i * 150 + p * (120 + i * 30);
        const py = 300 - i * 26 + Math.sin(p * Math.PI) * 70 - p * 60;
        const flip = Math.cos(p * Math.PI * 2);
        return (
          <g key={i} opacity={Math.sin(p * Math.PI) * 0.95} transform={`translate(${px} ${py}) rotate(${(p - 0.5) * 26 + i * 8}) scale(${Math.max(0.12, Math.abs(flip))} 1)`}>
            <rect x={-52} y={-56} width={104} height={118} rx={8} fill="#f4e8cc" stroke="#4a3524" strokeWidth={6} />
            <rect x={-52} y={-56} width={104} height={32} rx={8} fill="#b9432f" stroke="#4a3524" strokeWidth={6} />
            <circle cx={-26} cy={-58} r={6} fill="#3a2a1e" />
            <circle cx={26} cy={-58} r={6} fill="#3a2a1e" />
            <text x={0} y={20} textAnchor="middle" fontFamily="'Hind Siliguri', sans-serif" fontWeight={700} fontSize={40} fill="#4a3524">দিন</text>
            <path d="M-30 40 H30" stroke="#b9432f" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
          </g>
        );
      })}
      {[[300, 590, 62], [420, 560, 48], [760, 560, 56], [1020, 590, 70]].map(([x, y, r], i) => (
        <g key={i} opacity={0.5}>
          <rect x={x - 7} y={y} width={14} height={130} fill="#5b4c3e" />
          <circle cx={x} cy={y - 18} r={r} fill="#6e7358" />
          <circle cx={x - r * 0.5} cy={y + 12} r={r * 0.7} fill="#657054" />
          <circle cx={x + r * 0.5} cy={y + 10} r={r * 0.72} fill="#657054" />
        </g>
      ))}

      {/* khyat-khyat kadapath */}
      <path d="M420 660 L660 660 L1080 1130 L1080 1920 L0 1920 L0 1130 Z" fill="url(#fbMud)" />
      <path d="M420 660 L0 1130 L0 1920 L120 1920 Q260 1220 470 680 Z" fill="#55573f" opacity={0.92} />
      <path d="M660 660 L1080 1130 L1080 1920 L960 1920 Q840 1230 610 680 Z" fill="#4d503a" opacity={0.92} />
      {/* kadayer daag / chakak */}
      <path d="M520 760 Q500 900 340 1120 M640 800 Q700 940 860 1160 M560 860 Q560 980 520 1140" stroke="#3a2a1d" strokeWidth={14} fill="none" opacity={0.4} strokeLinecap="round" />
      <path d="M470 900 Q440 1010 300 1250 M700 960 Q780 1080 900 1240" stroke="#a5876a" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* grass tufts */}
      {[[120, 1180], [80, 1300], [1000, 1170], [960, 1260], [240, 1110], [870, 1090]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q-10 -40 -30 -54 M${x} ${y} q4 -46 2 -66 M${x} ${y} q20 -38 40 -46`} stroke="#6f7a4c" strokeWidth={9} fill="none" strokeLinecap="round" />
      ))}

      {/* kaday pukur + bristir ripple */}
      {[[310, 1130, 200, 36], [770, 1230, 240, 44], [520, 1060, 130, 22]].map(([x, y, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#c7d4d6" opacity={0.42} />
          <ellipse cx={x - rx * 0.2} cy={y - ry * 0.2} rx={rx * 0.5} ry={ry * 0.4} fill="#e9f1f2" opacity={0.3} />
          {[0, 1, 2].map((j) => {
            const rp = ((t * 0.9 + j * 0.33 + i * 0.21) % 1);
            return <ellipse key={j} cx={x + (j - 1) * rx * 0.35} cy={y + (j % 2) * 6} rx={rx * 0.36 * rp + 6} ry={ry * 0.36 * rp + 2} fill="none" stroke="#f2f8f9" strokeWidth={4} opacity={0.5 * (1 - rp)} />;
          })}
        </g>
      ))}

      {/* chhata-hin choto Rafi */}
      <g transform={`translate(${childX} 1048) scale(0.4)`}>
        <Character look={cast.rafiSchool} t={t} seed={2} act="walk" mood="tired" viseme="rest" open={0} face={-1} lookX={-1} />
      </g>
      {/* tar pichone bristir jholok + kuyasha */}
      <rect x={0} y={640} width={W} height={330} fill="url(#fbMistFade)" opacity={0.28} />
      <defs>
        <linearGradient id="fbMistFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfc0a4" stopOpacity={0.9} />
          <stop offset="1" stopColor="#cfc0a4" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* foreground: veja juto kadapath-e pesha porche (caption-er upore) */}
      <ellipse cx={470} cy={1188} rx={330} ry={70} fill="#c7d4d6" opacity={0.3} />
      <ellipse cx={470} cy={1188} rx={250 + landA * 60} ry={50 + landA * 12} fill="none" stroke="#f2f8f9" strokeWidth={6} opacity={0.5 * landA} />
      <Shoe x={352} y={1160} s={0.86} rot={-12} lift={liftA} />
      <Shoe x={600} y={1192} s={0.93} rot={9} lift={liftB} />
      {/* splash droplets */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = landA > landB ? landA : landB;
        const ang = -Math.PI * (0.22 + i * 0.09);
        const d = (1 - a) * 110;
        return <circle key={i} cx={470 + Math.cos(ang) * d * 1.2 + (i - 3) * 10} cy={1168 + Math.sin(ang) * d - (i % 3) * 8} r={7 - (i % 3)} fill="#e3f1f6" opacity={a * 0.9} />;
      })}

      {/* brishti + glass drops ("বৃষ্টিতে ভিজে" somoy aro jore) */}
      <RainStreaks t={t} n={100} o={1} seed="fb-r2" speed={1.15} />
      {heavy > 0.01 && <RainStreaks t={t} n={70} o={0.85 * heavy} seed="fb-r3" speed={1.35} />}
      <GlassDrops t={t} o={0.9} n={14} top={140} bot={1340} seed="fb-gd2" />
    </g>
  );
};

export const FlashbackScene = ({t}: {t: number}) => {
  if (t < 16.68 || t > 22.0) return null;
  const op = ramp(t, 16.72, 17.1, 0, 1, inOut) * (1 - ramp(t, 21.35, 21.95, 0, 1, inOut));
  if (op <= 0.001) return null;
  const shotB = t >= 18.62;
  // cut-er muhurte choto warm flash
  const cutFlash = Math.max(0, 1 - Math.abs(t - 18.62) / 0.16) * 0.5;
  const cutP = ramp(t, 16.9, 17.5, 0, 1, outCubic);
  const soft = 0.8;

  return (
    <AbsoluteFill style={{opacity: op}}>
      <AbsoluteFill style={{filter: `saturate(${0.6 + 0.08 * cutP}) sepia(0.16) contrast(0.93) brightness(1.06) blur(${(1 - ramp(t, 16.72, 17.2)) * 6}px)`, transform: `scale(${1.03 - 0.03 * ramp(t, 16.72, 17.4)})`}}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
          {shotB ? <ShotMud t={t} /> : <ShotDoorway t={t} />}
          {/* dreamy warm haze + bloom */}
          <defs>
            <radialGradient id="fbBloom" cx="0.5" cy="0.44" r="0.62">
              <stop offset="0" stopColor="#fff0d2" stopOpacity={0.34 * soft} />
              <stop offset="0.6" stopColor="#ffe2b0" stopOpacity={0.12 * soft} />
              <stop offset="1" stopColor="#ffe2b0" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="fbVig" cx="0.5" cy="0.45" r="0.78">
              <stop offset="0.5" stopColor="#2a1a10" stopOpacity={0} />
              <stop offset="1" stopColor="#22140c" stopOpacity={0.72} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#fbBloom)" />
          <rect width={W} height={H} fill="url(#fbVig)" />
          {/* soft glow rims: ufe asha memory */}
          <rect width={W} height={H} fill="#ffe7c2" opacity={0.06} />
          {cutFlash > 0.01 && <rect width={W} height={H} fill="#fff1d6" opacity={cutFlash} />}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(40,24,12,0.55) 100%)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
