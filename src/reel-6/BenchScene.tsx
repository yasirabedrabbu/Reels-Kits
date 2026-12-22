import {AbsoluteFill, Easing} from 'remotion';
import {C} from '../theme';
import {DustMotes, H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {RafiFace} from './Faces';
import {
  BenchBackdrop, BenchWood, ColdDust, FONT6, HAND6, L6, PillowFlashback, TicketBackCard, TicketFrontCard, Vignette6,
} from './Scenery6';
import {lipAt} from './lips';

// ============================================================
// SHOT 22-26 (38.85 - 54.65s)  — WARM AMBER
//   38.85-40.35 : bench outside, dawn light, Rafi holds ticket in two hands
//   40.35-44.20 : macro flip of ticket (front -> back)
//   44.20-48.85 : ticket back ECU, mother's handwriting reveals (gold "৪৮ নম্বর",
//                 small "মাহবুব" signature bottom)
//   47.90-48.80 : 0.9s sepia flashback insert (old bed, folded ticket corner)
//   48.60-54.65 : Rafi teary eyes, slow zoom, no cuts
// ============================================================

const BenchWide = ({t}: {t: number}) => {
  const warm = 0.35 + 0.35 * ramp(t, 38.85, 42.5);
  const push = 1 + 0.07 * ramp(t, 38.85, 40.35);
  const lip = lipAt(t, 'none');
  const sway = Math.sin(t * 1.4) * 3;
  return (
    <g>
      <BenchBackdrop t={t} id="bw6" warm={warm} />
      <g transform={`translate(560 1120) scale(${push}) translate(-560 -1120)`}>
        <BenchWood id="bw6" foreground={false} />
        {/* Rafi seated on the bench */}
        <g transform={`translate(${560 + sway} 0)`}>
          {/* shins + shoes below seat (seat drawn over later) */}
          <path d="M-78 1330 Q-86 1470 -120 1596" fill="none" stroke={C.line} strokeWidth={122} strokeLinecap="round" />
          <path d="M-78 1330 Q-86 1470 -120 1596" fill="none" stroke="#33475e" strokeWidth={96} strokeLinecap="round" />
          <path d="M82 1330 Q84 1470 52 1596" fill="none" stroke={C.line} strokeWidth={122} strokeLinecap="round" />
          <path d="M82 1330 Q84 1470 52 1596" fill="none" stroke="#3d5270" strokeWidth={96} strokeLinecap="round" />
          <ellipse cx={-136} cy={1632} rx={86} ry={34} fill="#1c1512" {...L6} strokeWidth={12} />
          <ellipse cx={40} cy={1632} rx={86} ry={34} fill="#1c1512" {...L6} strokeWidth={12} />
          {/* torso (shirt) */}
          <path d="M-196 1100 Q-210 1014 -112 992 L112 992 Q210 1014 196 1100 L176 1362 Q0 1388 -176 1362 Z" fill="#7ea6c9" {...L6} strokeWidth={15} />
          <path d="M-196 1100 Q-210 1014 -112 992 L112 992 Q210 1014 196 1100" fill="none" stroke="#bcd8ef" strokeWidth={7} opacity={0.5} />
          {/* collar + button placket */}
          <path d="M-74 994 L0 1082 L74 994 L46 980 L0 1034 L-46 980 Z" fill="#a9c8e2" {...L6} strokeWidth={11} />
          <path d="M0 1082 V1360" stroke="#5d86aa" strokeWidth={7} opacity={0.55} />
          {/* neck */}
          <rect x={-44} y={944} width={88} height={74} rx={20} fill="#d59a70" {...L6} strokeWidth={13} />
          {/* head */}
          <g transform="translate(0 884) scale(0.62)">
            <RafiFace t={t} viseme={lip.viseme} open={lip.open} lookX={0} lookY={0.75} mood="neutral" sweat={0.2} seed={1} />
          </g>
          {/* arms: shoulders -> elbows -> hands holding the ticket at chest */}
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M${sd * 168} 1078 Q${sd * 232} 1132 ${sd * 196} 1200 Q${sd * 168} 1216 ${sd * 142} 1168`} fill="none" stroke={C.line} strokeWidth={94} strokeLinecap="round" />
              <path d={`M${sd * 168} 1078 Q${sd * 232} 1132 ${sd * 196} 1200 Q${sd * 168} 1216 ${sd * 142} 1168`} fill="none" stroke="#7ea6c9" strokeWidth={72} strokeLinecap="round" />
            </g>
          ))}
          {/* ticket + two hands */}
          <g transform="translate(0 1150)">
            <ellipse cx={0} cy={12} rx={112} ry={70} fill="#000" opacity={0.22} style={{filter: 'blur(8px)'}} />
            <g transform="rotate(-4) scale(0.21) translate(-480 -260)">
              <TicketFrontCard id="bw6t" t={t} glow={0.25} />
            </g>
            <HandArt x={-116} y={-6} rot={70} s={0.33} grip={0.55} col="#b97c55" shadow={false} />
            <HandArt x={116} y={-6} rot={-70} s={0.33} grip={0.55} col="#b97c55" shadow={false} />
          </g>
        </g>
        <BenchWood id="bw6b" foreground />
        {/* warm light leak from top-right */}
        <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#ffb45a" opacity={0.08 + 0.14 * warm} style={{mixBlendMode: 'screen'}} />
        <DustMotes t={t} n={26} x={80} y={360} w={920} h={1200} o={0.55} seed="bw6" up={14} />
        <Vignette6 id="bw6" strength={0.74} cy={0.46} inner={0.4} />
      </g>
    </g>
  );
};

// ---------------- macro flip ticket ----------------
const FlipMacro = ({t}: {t: number}) => {
  const ang = ramp(t, 40.38, 41.22, 0, Math.PI, inOut);
  const front = ang < Math.PI / 2;
  const sx = Math.abs(Math.cos(ang));
  const scale = 0.6 + 0.02 * ramp(t, 40.35, 44.2);
  const tilt = Math.sin(t * 1.6) * 2.4;
  const warm = 0.75;
  return (
    <g>
      <defs>
        <linearGradient id="fm6-bg" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#3a2a22" />
          <stop offset="0.5" stopColor="#241812" />
          <stop offset="1" stopColor="#0d0806" />
        </linearGradient>
        <radialGradient id="fm6-warm" cx="0.82" cy="0.12" r="0.8">
          <stop offset="0" stopColor="#ffe6a8" stopOpacity={0.75} />
          <stop offset="0.45" stopColor="#ffbe62" stopOpacity={0.22} />
          <stop offset="1" stopColor="#ffbe62" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="fm6-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.5} />
          <stop offset="0.6" stopColor="#ffc95a" stopOpacity={0.14} />
          <stop offset="1" stopColor="#ffc95a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#fm6-bg)" />
      {/* blurred sunny veranda behind */}
      <g opacity={0.5} style={{filter: 'blur(24px)'}}>
        <rect x={-100} y={-100} width={1280} height={1100} fill="#e0a25c" opacity={0.55} />
        <circle cx={900} cy={250} r={220} fill="#fff0c0" opacity={0.8} />
        <rect x={0} y={1100} width={1080} height={900} fill="#3a2418" />
      </g>
      <ellipse cx={540} cy={920} rx={640} ry={560} fill="url(#fm6-glow)" opacity={0.85} />
      {/* golden light leak streak */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.55}>
        <path d="M1080 0 L1280 0 L420 1400 L240 1400 Z" fill="url(#fm6-warm)" />
        <path d="M760 0 L860 0 L80 1500 L-40 1500 Z" fill="url(#fm6-warm)" opacity={0.6} />
      </g>
      {/* ticket flip card */}
      <g transform={`translate(540 900) rotate(${tilt}) scale(${scale * Math.max(0.02, sx)} ${scale}) translate(${front ? -480 : -480} ${front ? -260 : -680})`}>
        {front ? <TicketFrontCard id="fm6t" t={t} glow={0.35} /> : <TicketBackCard t={t} id="fm6tb" simple />}
      </g>
      {/* edge shine at flip point */}
      {sx < 0.4 && (
        <rect x={540 - 60 * sx / 0.4 - 10} y={440} width={120 * sx / 0.4 + 20} height={900} fill="#fff3d0" opacity={0.6 * (1 - sx / 0.4)} style={{filter: 'blur(6px)'}} />
      )}
      <DustMotes t={t} n={32} x={40} y={260} w={1000} h={1300} o={0.75} seed="fm6" up={14} />
      <Sparkle x={800} y={520} r={20 + 6 * Math.sin(t * 6)} col="#fff0c0" o={0.7} />
      <Sparkle x={260} y={1160} r={14 + 4 * Math.sin(t * 7 + 1)} col="#fff0c0" o={0.6} />
      <Vignette6 id="fm6" strength={0.74} cy={0.48} inner={0.42} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#ffb45a" opacity={0.08} style={{mixBlendMode: 'screen'}} />
    </g>
  );
};

// ---------------- Ticket back ECU: handwriting reveal ----------------
const TicketECU = ({t}: {t: number}) => {
  const push = 1 + 0.05 * ramp(t, 44.2, 48.85);
  const wob = Math.sin(t * 1.3) * 3;
  const hi = ramp(t, 52.66, 52.95);
  return (
    <g>
      <defs>
        <linearGradient id="te6-bg" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#3d2c22" />
          <stop offset="0.5" stopColor="#261a13" />
          <stop offset="1" stopColor="#0e0907" />
        </linearGradient>
        <radialGradient id="te6-warm" cx="0.82" cy="0.1" r="0.8">
          <stop offset="0" stopColor="#ffe6a8" stopOpacity={0.8} />
          <stop offset="0.45" stopColor="#ffbe62" stopOpacity={0.24} />
          <stop offset="1" stopColor="#ffbe62" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="te6-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.42} />
          <stop offset="0.6" stopColor="#ffc95a" stopOpacity={0.12} />
          <stop offset="1" stopColor="#ffc95a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#te6-bg)" />
      {/* blurred bench background */}
      <g opacity={0.45} style={{filter: 'blur(26px)'}}>
        <rect x={-100} y={-100} width={1280} height={900} fill="#d9975a" opacity={0.6} />
        <circle cx={860} cy={220} r={240} fill="#fff0c0" opacity={0.75} />
        <rect x={0} y={1100} width={1080} height={900} fill="#3a2418" />
      </g>
      <ellipse cx={540} cy={760} rx={620} ry={640} fill="url(#te6-glow)" />
      <g style={{mixBlendMode: 'screen'}} opacity={0.5}>
        <path d="M1080 0 L1280 0 L440 1400 L260 1400 Z" fill="url(#te6-warm)" />
      </g>
      <g transform={`translate(540 ${640 + wob}) rotate(${-2.5 + 0.8 * Math.sin(t * 0.9)}) scale(${0.72 * push}) translate(-480 -680)`}>
        <TicketBackCard t={t} id="te6card" />
        {/* extra golden glow on 48 when narration reaches it */}
        {hi > 0.01 && (
          <g style={{mixBlendMode: 'screen'}} opacity={hi * (0.55 + 0.25 * Math.sin(t * 6))}>
            <ellipse cx={310} cy={920} rx={250} ry={110} fill="#ffd166" opacity={0.3} />
          </g>
        )}
      </g>
      <DustMotes t={t} n={34} x={40} y={160} w={1000} h={1200} o={0.8} seed="te6" up={12} />
      <Sparkle x={840} y={300} r={22 + 6 * Math.sin(t * 6)} col="#fff0c0" o={0.75} />
      <Sparkle x={200} y={1080} r={16 + 5 * Math.sin(t * 7 + 1)} col="#fff0c0" o={0.65} />
      <Vignette6 id="te6" strength={0.76} cy={0.46} inner={0.42} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#ffb45a" opacity={0.08} style={{mixBlendMode: 'screen'}} />
    </g>
  );
};

// ---------------- Rafi teary close-up, slow zoom, no cuts ----------------
const RafiTears = ({t}: {t: number}) => {
  const prog = ramp(t, 48.6, 54.65, 0, 1, Easing.inOut(Easing.quad));
  const zoom = 1 + 0.09 * prog;
  const wet = 0.55 + 0.4 * ramp(t, 48.6, 51.5);
  const bob = Math.sin(t * 1.3) * 2.2;
  const lip = lipAt(t, 'none');
  const rayShift = Math.sin(t * 0.7) * 20;
  return (
    <g>
      <defs>
        <linearGradient id="rt6-bg" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#5a3a26" />
          <stop offset="0.5" stopColor="#3a2418" />
          <stop offset="1" stopColor="#180e0a" />
        </linearGradient>
        <linearGradient id="rt6-ray" x1="0.9" y1="0" x2="0.1" y2="1">
          <stop offset="0" stopColor="#fff0c8" stopOpacity={0.55} />
          <stop offset="0.5" stopColor="#ffd68a" stopOpacity={0.2} />
          <stop offset="1" stopColor="#ffd68a" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="rt6-warm" cx="0.78" cy="0.14" r="0.8">
          <stop offset="0" stopColor="#ffe6a8" stopOpacity={0.65} />
          <stop offset="0.45" stopColor="#ffbe62" stopOpacity={0.2} />
          <stop offset="1" stopColor="#ffbe62" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rt6-bg)" />
      {/* dawn sun blur + bokeh */}
      <g opacity={0.7} style={{filter: 'blur(20px)'}}>
        <circle cx={880} cy={260} r={260} fill="#ffe9b0" opacity={0.7} />
        <rect x={-80} y={1380} width={1300} height={700} fill="#170d09" />
        <rect x={620} y={420} width={420} height={900} fill="#6f4a30" opacity={0.6} />
      </g>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rt6-warm)" opacity={0.8} />
      {/* god rays */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.8}>
        <path d={`M${840 + rayShift} -140 L${1140 + rayShift} -140 L${420 - rayShift} 1920 L${-80 - rayShift} 1920 Z`} fill="url(#rt6-ray)" />
        <path d={`M${1000 + rayShift * 0.6} -140 L${1180 + rayShift * 0.6} -140 L${740 - rayShift * 0.6} 1920 L${500 - rayShift * 0.6} 1920 Z`} fill="url(#rt6-ray)" opacity={0.6} />
      </g>
      <g transform={`translate(540 ${640 + bob}) scale(${2.6 * zoom})`}>
        <RafiFace
          t={t} viseme={lip.viseme} open={lip.open * 0.6}
          lookX={0} lookY={0.15} mood="sad" browTilt={-9} browY={-7}
          eyeWide={0.12} wet={wet} sweat={0.2} seed={1} tremor={Math.sin(t * 3) * 0.4}
        />
      </g>
      {/* warm leak in corner */}
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rt6-warm)" opacity={0.35} style={{mixBlendMode: 'screen'}} />
      <DustMotes t={t} n={28} x={40} y={300} w={1000} h={1200} o={0.65} seed="rt6" up={10} />
      <Sparkle x={870} y={300} r={16 + 5 * Math.sin(t * 5)} col="#fff0c0" o={0.6} />
      <Sparkle x={200} y={360} r={12 + 4 * Math.sin(t * 6 + 1)} col="#fff0c0" o={0.55} />
      <Vignette6 id="rt6" strength={0.82} cy={0.44} inner={0.34} />
    </g>
  );
};

export const BenchScene = ({t}: {t: number}) => {
  return (
    <AbsoluteFill style={{backgroundColor: '#1a100b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {t < 40.35 && (
          <g>
            <BenchWide t={t} />
            {t < 39.12 && <rect width={W} height={H} fill="#ffe9c0" opacity={0.55 * (1 - ramp(t, 38.85, 39.12))} />}
          </g>
        )}
        {t >= 40.35 && t < 44.2 && (
          <g>
            <FlipMacro t={t} />
            {t < 40.6 && <rect width={W} height={H} fill="#ffe9c0" opacity={0.5 * (1 - ramp(t, 40.35, 40.6))} />}
          </g>
        )}
        {t >= 44.2 && (
          <g>
            {t < 48.95 && <TicketECU t={t} />}
            {/* sepia flashback insert */}
            {t >= 47.9 && t < 48.9 && (
              <g opacity={ramp(t, 47.9, 48.1) * (1 - ramp(t, 48.55, 48.82))}>
                <PillowFlashback t={t} />
              </g>
            )}
            {/* cross dissolve to teary eyes */}
            {t >= 48.5 && (
              <g opacity={ramp(t, 48.55, 48.86)}>
                <RafiTears t={t} />
              </g>
            )}
            {t < 44.45 && <rect width={W} height={H} fill="#ffe9c0" opacity={0.55 * (1 - ramp(t, 44.2, 44.45))} />}
            {t >= 48.5 && t < 48.86 && <rect width={W} height={H} fill="#ffe9c0" opacity={0.35 * Math.sin(ramp(t, 48.5, 48.86) * Math.PI)} />}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
