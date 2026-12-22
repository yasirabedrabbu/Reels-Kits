import {AbsoluteFill, Easing} from 'remotion';
import {C} from '../theme';
import {DustMotes, H, HandArt, inOut, outBack, outCubic, P4, ramp, W} from '../reel-4/common';
import {ColdNote} from '../reel-5/TextFx';
import {RafiFace, SirFace} from './Faces';
import {ColdDust, FONT6, L6, OfficeBackdrop, OfficeChairBack, OfficeDesk, Vignette6} from './Scenery6';
import {audioLevel, lipAt, speakerAt} from './lips';

// Boro pop text: per-word colour support
export const BigWords = ({t, words, size = 100, top = 210, end, gap = 18, weight = 700}: {
  t: number; words: [string, number, string?][]; size?: number; top?: number; end: number; gap?: number; weight?: number;
}) => {
  const start = words[0][1] - 0.06;
  if (t < start || t > end) return null;
  const out = 1 - ramp(t, end - 0.22, end, 0, 1, inOut);
  return (
    <div style={{position: 'absolute', left: 24, right: 24, top, display: 'flex', justifyContent: 'center', opacity: out}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', columnGap: gap, fontFamily: FONT6, fontWeight: weight, fontSize: size, lineHeight: 1.3}}>
        {words.filter(([, st]) => t >= st - 0.02).map(([txt, st, col], i) => {
          const p = ramp(t, st - 0.02, st + 0.2, 0, 1, outBack);
          const o = ramp(t, st - 0.02, st + 0.08);
          return (
            <span
              key={`${txt}-${i}`}
              style={{
                display: 'inline-block', opacity: o, color: col ?? '#fff3d6',
                transform: `scale(${0.42 + 0.58 * p}) rotate(${(1 - p) * (i % 2 ? 5 : -5)}deg)`,
                WebkitTextStroke: `14px ${P4.line}`, paintOrder: 'stroke fill',
                textShadow: col ? `0 10px 0 rgba(0,0,0,0.4), 0 0 42px ${col}` : '0 10px 0 rgba(0,0,0,0.4), 0 0 42px rgba(255,210,140,0.5)',
              }}
            >
              {txt}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------------- Shot 3: sir at desk closes the file ----------------
const SirAtDesk = ({t}: {t: number}) => {
  const lip = lipAt(t, 'sir');
  const closeP = ramp(t, 7.48, 7.72, 0, 1, outCubic);
  const push = 1 + 0.03 * ramp(t, 7.25, 8.6);
  return (
    <g>
      <OfficeBackdrop t={t} id="of6a" />
      <g transform={`translate(540 900) scale(${push}) translate(-540 -900)`}>
        <OfficeChairBack x={560} y={1000} s={0.98} />
        <g transform="translate(560 800) scale(0.84)">
          <SirFace t={t} viseme={lip.viseme} open={lip.open} lookX={-0.4} lookY={0.2} mood="strict" browY={2} seed={3} />
        </g>
        {/* desk in front */}
        <OfficeDesk t={t} id="of6a" nameplateGlow={0} />
        {/* file closing: hand + folder on desk */}
        <g transform={`translate(440 1360) rotate(${-7 + 5 * closeP})`}>
          <rect x={-130} y={-22} width={270} height={40} rx={7} fill="#e2c68c" {...L6} strokeWidth={9} />
          <rect x={-118} y={-38} width={246} height={28} rx={6} fill="#f0dca6" {...L6} strokeWidth={8} />
          <rect x={-40} y={-58} width={86} height={22} rx={5} fill="#b8352b" {...L6} strokeWidth={6} />
        </g>
        <HandArt x={610 + 42 * closeP} y={1352 - 30 * closeP} rot={116} s={0.42} grip={0.35 + 0.3 * closeP} col="#b98a62" shadow={false} />
      </g>
      <Vignette6 id="of6a" strength={0.72} cy={0.42} inner={0.4} />
    </g>
  );
};

// ---------------- Shot 4: OTS Rafi panting at the door ----------------
const RafiAtDoor = ({t}: {t: number}) => {
  const pant = 0.5 + 0.5 * Math.sin(t * 8.2);
  const lip = lipAt(t, 'sir');
  const shake = Math.sin(t * 9.4) * 2.2;
  const breathe = pant * 7;
  return (
    <g>
      <defs>
        <linearGradient id="rd6-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#243a54" />
          <stop offset="0.62" stopColor="#16283e" />
          <stop offset="1" stopColor="#0b1626" />
        </linearGradient>
        <linearGradient id="rd6-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3e56" />
          <stop offset="1" stopColor="#0c1624" />
        </linearGradient>
        <linearGradient id="rd6-door" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5b788e" />
          <stop offset="1" stopColor="#3c566a" />
        </linearGradient>
        <radialGradient id="rd6-light" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#eaf4ff" stopOpacity={0.85} />
          <stop offset="0.6" stopColor="#cfe4ff" stopOpacity={0.3} />
          <stop offset="1" stopColor="#cfe4ff" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="rd6-shaft" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#dff0ff" stopOpacity={0.35} />
          <stop offset="1" stopColor="#dff0ff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#rd6-wall)" />
      <rect x={-400} y={1330} width={W + 800} height={900} fill="url(#rd6-floor)" />
      <rect x={-400} y={1316} width={W + 800} height={22} fill="#3a506a" opacity={0.7} />
      {/* lit doorway behind Rafi */}
      <g transform="translate(170 300)">
        <rect x={0} y={0} width={760} height={1050} rx={10} fill="#1a2c42" />
        <rect x={26} y={26} width={708} height={1024} fill="url(#rd6-door)" />
        <rect x={26} y={26} width={708} height={1024} fill="url(#rd6-light)" opacity={0.55} />
        {/* left door leaf swung open */}
        <g transform="translate(26 26) skewY(14) scale(0.34 1)">
          <rect x={0} y={0} width={180} height={1024} fill="#42596c" {...L6} strokeWidth={9} />
          <rect x={22} y={40} width={136} height={340} rx={5} fill="#4d687c" {...L6} strokeWidth={5} />
          <rect x={22} y={430} width={136} height={520} rx={5} fill="#486276" {...L6} strokeWidth={5} />
        </g>
        {/* door sign */}
        <rect x={252} y={-86} width={256} height={62} rx={8} fill="#101c29" {...L6} strokeWidth={8} />
        <text x={380} y={-43} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={29} letterSpacing={3} fill="#d6e2ec">INTERVIEW</text>
      </g>
      {/* light shaft from door across floor */}
      <path d="M200 300 L900 300 L1300 1920 L-200 1920 Z" fill="url(#rd6-shaft)" opacity={0.35} style={{mixBlendMode: 'screen'}} />

      {/* RAFI standing at door, panting, sweat */}
      <g transform={`translate(${560 + shake} ${1090 - breathe * 0.5}) scale(0.92)`}>
        <ellipse cx={0} cy={290} rx={240} ry={44} fill="#000" opacity={0.32} />
        {/* legs */}
        <path d="M-86 120 L-92 300" stroke={C.line} strokeWidth={112} strokeLinecap="round" />
        <path d="M-86 120 L-92 300" stroke="#2f3846" strokeWidth={92} strokeLinecap="round" />
        <path d="M86 120 L96 300" stroke={C.line} strokeWidth={112} strokeLinecap="round" />
        <path d="M86 120 L96 300" stroke="#2f3846" strokeWidth={92} strokeLinecap="round" />
        <ellipse cx={-92} cy={300} rx={72} ry={30} fill="#1c1512" {...L6} strokeWidth={11} />
        <ellipse cx={96} cy={300} rx={72} ry={30} fill="#1c1512" {...L6} strokeWidth={11} />
      </g>
      <g transform={`translate(${560 + shake} ${960 - breathe}) scale(1.0)`}>
        <g transform="translate(0 260) scale(0.98)">
          <RafiFace
            t={t} viseme={lip.viseme === 'rest' ? 'half' : lip.viseme} open={lip.open > 0.05 ? Math.max(lip.open, 0.35 + 0.3 * pant) : 0.2 + 0.32 * pant}
            lookX={0.3} lookY={0.1} mood="determined" browTilt={7} browY={4} sweat={0.85} eyeWide={0.15} seed={1}
          />
        </g>
      </g>
      {/* sir OTS shoulder silhouette bottom-left */}
      <g>
        <path d="M-240 1920 Q-200 1500 120 1400 L260 1600 L340 1920 Z" fill="#0a1422" opacity={0.96} />
        <ellipse cx={70} cy={1420} rx={210} ry={170} fill="#0e1a2a" opacity={0.95} />
        <path d="M-200 1920 Q-150 1540 100 1450" fill="none" stroke="#2f4d6e" strokeWidth={10} opacity={0.55} />
      </g>
      {/* cold dust + vignette */}
      <ColdDust t={t} id="rd6-dust" n={18} o={0.55} />
      <Vignette6 id="rd6" strength={0.72} cy={0.46} inner={0.42} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.2} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- Shot 5/6: Rafi extreme close-up (determined) ----------------
const RafiClose = ({t}: {t: number}) => {
  const lip = lipAt(t, 'rafi');
  const determined = ramp(t, 11.5, 12.1);
  const push = 1 + 0.06 * ramp(t, 9.7, 13.9, 0, 1, Easing.inOut(Easing.quad));
  const bob = Math.sin(t * 2.4) * 2;
  return (
    <g>
      <defs>
        <linearGradient id="rc6-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#1a2f49" />
          <stop offset="0.55" stopColor="#12243a" />
          <stop offset="1" stopColor="#081321" />
        </linearGradient>
        <radialGradient id="rc6-bokeh" cx="0.2" cy="0.24" r="0.4">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.35} />
          <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="rc6-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bcdcff" stopOpacity={0.5} />
          <stop offset="0.5" stopColor="#bcdcff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rc6-bg)" />
      {/* blurred office shapes: window light + desk lamp */}
      <g opacity={0.5} style={{filter: 'blur(16px)'}}>
        <rect x={700} y={120} width={320} height={480} fill="#ffd98a" opacity={0.35} />
        <rect x={60} y={260} width={180} height={420} fill="#2c4a6c" />
        <circle cx={160} cy={220} r={90} fill="url(#rc6-bokeh)" />
      </g>
      <circle cx={210} cy={300} r={380} fill="url(#rc6-bokeh)" opacity={0.5} />
      <g transform={`translate(540 ${900 + bob}) scale(${2.86 * push})`}>
        <RafiFace
          t={t} viseme={lip.viseme} open={lip.open}
          lookX={0.15} lookY={-0.1} mood="determined" browTilt={8 + 6 * determined} browY={6 - 4 * determined}
          eyeWide={0} sweat={0.55 - 0.15 * determined} seed={1}
        />
        {/* rim light overlay on face edge */}
        <path d="M-216 -95 Q-228 -292 0 -302 Q228 -292 216 -95" fill="none" stroke="#cfe6ff" strokeWidth={10} opacity={0.35} />
      </g>
      {/* slight handheld bob gradient overlay */}
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rc6-rim)" opacity={0.35} style={{mixBlendMode: 'screen'}} />
      <Vignette6 id="rc6" strength={0.8} cy={0.44} inner={0.36} />
      <rect x={-400} y={0} width={W + 800} height={H} fill="#10294a" opacity={0.16} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- Shot 7: sir's reaction (brow raise) ----------------
const SirReaction = ({t}: {t: number}) => {
  const raise = ramp(t, 12.95, 13.3, 0, 1, outBack);
  const push = 1 + 0.05 * ramp(t, 12.9, 13.9);
  const lip = lipAt(t, 'sir');
  return (
    <g>
      <OfficeBackdrop t={t} id="of6r" />
      <g transform={`translate(540 880) scale(${push}) translate(-540 -880)`}>
        <OfficeChairBack x={560} y={1060} s={1.02} />
        <g transform="translate(560 720) scale(1.06)">
          <SirFace
            t={t} viseme={lip.viseme} open={lip.open} lookX={0.4} lookY={-0.1} mood="surprised"
            browY={-3 - 18 * raise} eyeWide={0.55 * raise} glasses={1} glint={0.6} seed={3}
          />
        </g>
      </g>
      <Vignette6 id="of6r" strength={0.78} cy={0.4} inner={0.38} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.18} style={{mixBlendMode: 'soft-light'}} />
      <ColdNote t={t} text="..." from={13.1} to={13.86} top={300} size={72} />
    </g>
  );
};

// ============================================================
// SHOT 3-7 (7.25 - 13.90s)
// ============================================================
export const OfficeScene = ({t}: {t: number}) => {
  const mode = t < 8.5 ? 'sir' : t < 9.68 ? 'door' : t < 12.9 ? 'rafi' : 'react';
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1320'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {mode === 'sir' && <SirAtDesk t={t} />}
        {mode === 'door' && <RafiAtDoor t={t} />}
        {mode === 'rafi' && <RafiClose t={t} />}
        {mode === 'react' && <SirReaction t={t} />}
        {/* cuts: small white flash */}
        {mode === 'door' && <rect width={W} height={H} fill="#dcecff" opacity={0.55 * (1 - ramp(t, 8.5, 8.72))} />}
        {mode === 'rafi' && <rect width={W} height={H} fill="#dcecff" opacity={0.45 * (1 - ramp(t, 9.68, 9.9))} />}
        {mode === 'react' && <rect width={W} height={H} fill="#fff6e6" opacity={0.5 * (1 - ramp(t, 12.9, 13.12))} />}
      </svg>
      {/* "শুধু ৫ মিনিট" (last word golden) */}
      <BigWords
        t={t}
        words={[['শুধু', 11.54, '#f4f8ff'], ['৫', 11.82, '#ffe08a'], ['মিনিট', 12.04, '#ffc93c']]}
        size={128}
        top={214}
        end={12.86}
        gap={22}
      />
    </AbsoluteFill>
  );
};
