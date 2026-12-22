import {AbsoluteFill, Easing, random} from 'remotion';
import {C} from '../theme';
import {H, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {PopWords} from '../reel-5/TextFx';
import {NameplateArt, RafiFace} from './Faces';
import {ColdDust, FONT6, HAND6, L6, Vignette6} from './Scenery6';
import {lipAt} from './lips';

// ============================================================
// SHOT 27-30 (54.65 - 62.84s) — COLD DEEP VIGNETTE
//   54.65-58.10 : Rafi tight close-up, eyes widen, cold grade; text
//                 "আজ... একজন জিজ্ঞেস করেছে" / "স্যারের"
//   58.10-59.55 : rack focus to desk nameplate "মাহবুব"
//   59.55-62.84 : split-screen ticket signature + nameplate,
//                 glowing connecting line, 0.2s glitch x2, bass hit
// ============================================================

// ---------------- Rafi tight close-up, eyes widen ----------------
const RafiWiden = ({t}: {t: number}) => {
  const wide = ramp(t, 55.25, 56.35, 0, 1, outCubic);
  const push = 1 + 0.08 * ramp(t, 54.65, 58.1);
  const shake = Math.sin(t * 23) * 1.2;
  const lip = lipAt(t, 'rafi');
  return (
    <g>
      <defs>
        <linearGradient id="rw6-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#0d1c30" />
          <stop offset="0.55" stopColor="#08131f" />
          <stop offset="1" stopColor="#03070d" />
        </linearGradient>
        <radialGradient id="rw6-cold" cx="0.5" cy="0.42" r="0.5">
          <stop offset="0" stopColor="#a9d0f5" stopOpacity={0.32} />
          <stop offset="0.6" stopColor="#6f9fd0" stopOpacity={0.1} />
          <stop offset="1" stopColor="#6f9fd0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rw6-bg)" />
      <circle cx={540} cy={820} r={620} fill="url(#rw6-cold)" />
      <g opacity={0.4} style={{filter: 'blur(20px)'}}>
        <rect x={700} y={100} width={340} height={470} fill="#3a5f88" />
        <rect x={40} y={300} width={200} height={420} fill="#14273c" />
      </g>
      <g transform={`translate(${540 + shake} ${940 + shake * 0.4}) scale(${2.95 * push})`}>
        <RafiFace
          t={t} viseme={lip.viseme} open={lip.open}
          lookX={0} lookY={-0.1} mood="surprised" browY={-8 - 16 * wide} browTilt={-6}
          eyeWide={0.2 + 1.05 * wide} wet={0.35 + 0.25 * wide} sweat={0.2} seed={1}
        />
        {/* cold rim light */}
        <path d="M-216 -95 Q-228 -292 0 -302 Q228 -292 216 -95" fill="none" stroke="#cfe6ff" strokeWidth={12} opacity={0.4} />
      </g>
      <ColdDust t={t} id="rw6-dust" n={16} o={0.45} />
      <Vignette6 id="rw6" strength={0.94} cy={0.44} inner={0.3} />
      <rect x={-400} y={0} width={W + 800} height={H} fill="#0a1e3c" opacity={0.24} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- Nameplate rack focus (ECU on desk) ----------------
const NameplateFocus = ({t}: {t: number}) => {
  const focus = ramp(t, 58.18, 58.72, 0, 1, outCubic);
  const blur = (1 - focus) * 13;
  const push = 1.06 + 0.1 * ramp(t, 58.1, 59.55, 0, 1, inOut);
  const sweep = 0.2 + 0.5 * ramp(t, 58.3, 59.4);
  return (
    <g>
      <defs>
        <linearGradient id="nf6-bg" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#1a2b40" />
          <stop offset="0.5" stopColor="#0e1a2a" />
          <stop offset="1" stopColor="#050a12" />
        </linearGradient>
        <linearGradient id="nf6-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2c22" />
          <stop offset="0.5" stopColor="#241a13" />
          <stop offset="1" stopColor="#0d0806" />
        </linearGradient>
        <radialGradient id="nf6-rim" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#bcdcff" stopOpacity={0.3} />
          <stop offset="0.6" stopColor="#8fb6dc" stopOpacity={0.08} />
          <stop offset="1" stopColor="#8fb6dc" stopOpacity={0} />
        </radialGradient>
        <filter id="nf6-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#nf6-bg)" />
      {/* out of focus bg: window + office */}
      <g opacity={0.5} style={{filter: 'blur(18px)'}}>
        <rect x={740} y={100} width={320} height={520} fill="#9cc4ee" opacity={0.7} />
        <rect x={40} y={200} width={190} height={300} fill="#3a2c1e" />
      </g>
      <g transform={`translate(540 1000) scale(${push}) translate(-540 -1000)`}>
        {/* desk surface */}
        <path d="M-300 1180 L1380 1180 L1500 2200 L-420 2200 Z" fill="url(#nf6-desk)" />
        <path d="M-200 1300 Q360 1260 720 1310 T1400 1290" fill="none" stroke="#1a110c" strokeWidth={10} opacity={0.5} />
        <path d="M-140 1180 H1240" stroke="#6b4f3a" strokeWidth={12} opacity={0.55} />
        {/* soft light pool + rim glow */}
        <ellipse cx={540} cy={970} rx={620} ry={430} fill="url(#nf6-rim)" />
        {/* nameplate, blur racking into focus */}
        <g filter={blur > 0.15 ? 'url(#nf6-blur)' : undefined}>
          <ellipse cx={560} cy={1052} rx={420} ry={40} fill="#000" opacity={0.5} style={{filter: 'blur(10px)'}} />
          <NameplateArt x={540} y={940} s={1.18} rot={-2.5} t={t} glow={0.12 + sweep * 0.18} id="nf6np" />
          {/* cold glass sheen sweep */}
          <g opacity={sweep * 0.7} style={{mixBlendMode: 'screen'}}>
            <path d="M300 860 L390 860 L310 1010 L240 1010 Z" fill="#dff0ff" opacity={0.35} transform={`translate(${-160 + 260 * sweep} 0)`} />
          </g>
        </g>
        {/* small desk edge items blurred foreground */}
        <g opacity={0.5} style={{filter: 'blur(8px)'}}>
          <rect x={-40} y={1360} width={220} height={44} rx={8} fill="#c9b07c" />
          <rect x={40} y={1330} width={180} height={40} rx={8} fill="#e2c68c" />
        </g>
      </g>
      {/* cold grade + heavy vignette */}
      <ColdDust t={t} id="nf6-dust" n={18} o={0.5} />
      <Vignette6 id="nf6" strength={0.94} cy={0.5} inner={0.34} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.22} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- Split-screen: ticket name == nameplate ----------------
const SplitScreen = ({t}: {t: number}) => {
  // glitch windows (0.2s each)
  const gl = (at: number) => (t >= at && t <= at + 0.2 ? 1 - Math.abs(t - (at + 0.1)) / 0.1 : 0);
  const g1 = gl(60.22);
  const g2 = gl(62.26);
  const g = Math.max(g1, g2);
  const dx = g * (Math.sin(t * 280) * 16 + Math.sin(t * 613) * 8);
  const dy = g * Math.sin(t * 190) * 4;
  const lineP = ramp(t, 59.55, 60.15, 0, 1, outCubic);
  const lineGlow = 0.65 + 0.35 * Math.sin(t * 7.5);
  const nameGlow = ramp(t, 61.34, 61.7, 0, 1, outBack);
  const pulse = 0.6 + 0.4 * Math.sin(t * 5.5);
  return (
    <g>
      <defs>
        <linearGradient id="sp6-bg" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#0b1828" />
          <stop offset="0.55" stopColor="#07111c" />
          <stop offset="1" stopColor="#02060b" />
        </linearGradient>
        <linearGradient id="sp6-paper" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#fbecd0" />
          <stop offset="0.55" stopColor="#f0d6a8" />
          <stop offset="1" stopColor="#dcb982" />
        </linearGradient>
        <linearGradient id="sp6-conn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.1} />
          <stop offset="0.5" stopColor="#ffe9a8" stopOpacity={1} />
          <stop offset="1" stopColor="#ffc95a" stopOpacity={0.1} />
        </linearGradient>
        <radialGradient id="sp6-eglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.7} />
          <stop offset="0.5" stopColor="#ffc95a" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ffc95a" stopOpacity={0} />
        </radialGradient>
        <filter id="sp6-glow" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#sp6-bg)" />
      {/* cold radial light */}
      <radialGradient id="sp6-cold" cx="0.5" cy="0.46" r="0.62">
        <stop offset="0" stopColor="#3e6a98" stopOpacity={0.38} />
        <stop offset="0.6" stopColor="#1c3a5c" stopOpacity={0.14} />
        <stop offset="1" stopColor="#000" stopOpacity={0} />
      </radialGradient>
      <rect width={W} height={H} fill="url(#sp6-cold)" />

      <g transform={`translate(${dx} ${dy})`}>
        {/* ===== TOP PANEL: ticket back signature ===== */}
        <g transform={`translate(540 ${390 + (1 - lineP) * -20})`}>
          <rect x={-430} y={-270} width={860} height={540} rx={20} fill="#030810" opacity={0.7} />
          <g transform="rotate(-2.2)">
            <rect x={-430} y={-260} width={860} height={520} rx={16} fill="url(#sp6-paper)" stroke="#6b4a2a" strokeWidth={8} />
            <rect x={-404} y={-234} width={808} height={468} rx={10} fill="none" stroke="#b08d55" strokeWidth={4} opacity={0.65} />
            {/* fold creases */}
            <path d="M-40 -256 V256" stroke="#b08d55" strokeWidth={4} opacity={0.4} />
            <path d="M-36 -256 V256" stroke="#fff8e4" strokeWidth={3} opacity={0.5} />
            <path d="M-426 20 H426" stroke="#b08d55" strokeWidth={4} opacity={0.4} />
            {/* printed serial + header */}
            <text x={-350} y={-178} fontFamily={FONT6} fontWeight={700} fontSize={34} fill="#a8352b" opacity={0.85}>টিকিট নং</text>
            <text x={-200} y={-164} fontFamily={FONT6} fontWeight={700} fontSize={84} fill="#a8352b">৪৮</text>
            <text x={356} y={-180} textAnchor="end" fontFamily={FONT6} fontWeight={700} fontSize={32} fill="#5a3a22">দৈনিক প্রেস • বাস টিকিট</text>
            <path d="M-360 -128 H360" stroke="#8a6a3a" strokeWidth={4} strokeDasharray="12 10" opacity={0.55} />
            {/* the signature "মাহবুব" — big handwritten */}
            <g transform="translate(0 60) rotate(-4)">
              <text x={10} y={20} textAnchor="middle" fontFamily={HAND6} fontWeight={700} fontSize={196} fill="#a8352b" stroke="#fff3d0" strokeWidth={10 * nameGlow} paintOrder="stroke">
                মাহবুব
              </text>
              {/* golden underline with glow */}
              <path d="M-270 66 Q0 96 280 62" fill="none" stroke="#ffcf4a" strokeWidth={22} strokeLinecap="round" opacity={0.85 * lineGlow} filter="url(#sp6-glow)" />
              <path d="M-270 66 Q0 96 280 62" fill="none" stroke="#ffe9a8" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${lineP} 1`} />
            </g>
            {/* tiny label */}
            <text x={-350} y={216} fontFamily={FONT6} fontWeight={600} fontSize={30} fill="#6b4a2a">মায়ের চিরকুট • শেষের নাম</text>
          </g>
        </g>

        {/* ===== CONNECTING GLOWING LINE ===== */}
        <g>
          <line x1={540} y1={664} x2={540} y2={782} stroke="#ffe9a8" strokeWidth={20} strokeLinecap="round" opacity={0.5 * lineP * lineGlow} filter="url(#sp6-glow)" />
          <line x1={540} y1={664} x2={540} y2={664 + 118 * lineP} stroke="#fff3c8" strokeWidth={7} strokeLinecap="round" />
          <circle cx={540} cy={664} r={12} fill="#fff3c8" opacity={lineP} />
          <circle cx={540} cy={664 + 118 * lineP} r={10 + 3 * Math.sin(t * 8)} fill="#ffd166" opacity={lineP} />
          <Sparkle x={540} y={723} r={22 * pulse} col="#fff3c8" o={lineP * 0.9} rot={t * 40} />
        </g>

        {/* ===== BOTTOM PANEL: desk nameplate ===== */}
        <g opacity={ramp(t, 59.55, 59.8)}>
          <rect x={110} y={782} width={860} height={400} rx={20} fill="#030810" opacity={0.72} stroke="#23405f" strokeWidth={5} />
          <ellipse cx={540} cy={1000} rx={470} ry={190} fill="url(#sp6-eglow)" opacity={0.55 * pulse} />
          <NameplateArt x={540} y={992} s={1.16} rot={-2} t={t} glow={0.35 + 0.35 * pulse} id="sp6np" />
          <text x={140} y={1030} fontFamily={FONT6} fontWeight={600} fontSize={32} fill="#8fb5d8" opacity={0.85}>স্যারের নেমপ্লেট</text>
          <text x={140} y={828} fontFamily={FONT6} fontWeight={600} fontSize={30} fill="#8fb5d8" opacity={0.85}>মায়ের চিরকুটের সেই নাম</text>
        </g>
      </g>

      {/* glitch slices + chromatic bars */}
      {g > 0.01 && (
        <g opacity={g}>
          {Array.from({length: 7}, (_, i) => {
            const r = (k: string) => random(`gl6-${i}-${k}-${Math.floor(t * 30)}`);
            const y = r('y') * H;
            const h = 14 + r('h') * 90;
            const x = (r('x') - 0.5) * 120;
            return (
              <g key={i}>
                <rect x={x} y={y} width={W} height={h} fill={i % 2 ? '#4fe3ff' : '#ff4d8d'} opacity={0.22} style={{mixBlendMode: 'screen'}} />
                <rect x={x + 30} y={y + h + 4} width={W} height={5} fill="#eaffff" opacity={0.6} />
              </g>
            );
          })}
          <rect width={W} height={H} fill="#7fe9ff" opacity={0.07} style={{mixBlendMode: 'screen'}} />
        </g>
      )}
      {/* heavy cold vignette */}
      <Vignette6 id="sp6" strength={0.92} cy={0.44} inner={0.34} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.24} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

export const CliffScene = ({t}: {t: number}) => {
  const mode = t < 58.1 ? 'rafi' : t < 59.55 ? 'plate' : 'split';
  return (
    <AbsoluteFill style={{backgroundColor: '#04070c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {mode === 'rafi' && <RafiWiden t={t} />}
        {mode === 'plate' && <NameplateFocus t={t} />}
        {mode === 'split' && <SplitScreen t={t} />}
        {mode === 'rafi' && t < 54.92 && <rect width={W} height={H} fill="#dbeaff" opacity={0.6 * (1 - ramp(t, 54.65, 54.92))} />}
        {mode === 'plate' && <rect width={W} height={H} fill="#bcd8ff" opacity={0.32 * (1 - ramp(t, 58.1, 58.36))} />}
        {mode === 'split' && t < 59.8 && <rect width={W} height={H} fill="#fff3d0" opacity={0.55 * (1 - ramp(t, 59.55, 59.8))} />}
        {/* heartbeat edge pulse at bass hit */}
        {mode === 'split' && (
          <rect width={W} height={H} fill="none" stroke="#9fd0ff" strokeWidth={30} opacity={0.22 * Math.max(0, 1 - Math.abs(t - 59.62) * 5)} />
        )}
      </svg>
      {mode === 'rafi' && (
        <PopWords
          t={t}
          words={[['আজ...', 55.70], ['একজন', 56.36], ['জিজ্ঞেস', 56.71], ['করেছে।', 57.14], ['স্যারের', 57.88]]}
          size={112}
          color="#e6f0ff"
          stroke="#0d233d"
          strokeW={16}
          glow="rgba(150,200,255,0.55)"
          top={190}
          end={58.1}
          gap={18}
        />
      )}
      {mode === 'split' && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', opacity: ramp(t, 61.3, 61.5)}}>
          <div style={{fontFamily: FONT6, fontWeight: 700, fontSize: 42, color: '#ffe9a8', letterSpacing: 4, textShadow: '0 0 22px rgba(255,200,90,0.7)'}}>
            একই নাম!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
