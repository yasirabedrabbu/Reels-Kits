import {AbsoluteFill, Easing} from 'remotion';
import {C} from '../theme';
import {DustMotes, H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {RafiFace, SirFace} from './Faces';
import {ColdDust, FONT6, L6, OfficeBackdrop, OfficeChairBack, TicketFrontCard, Vignette6} from './Scenery6';
import {lipAt} from './lips';

// ============================================================
// SHOT 13-17 (23.00 - 33.25s)
//   23.00-24.35 : low-angle Rafi bows "ধন্যবাদ"
//   24.35-29.10 : ticket slips out of pocket, slow-motion fall to desk,
//                 music CUT at 26.74 -> zoom on ticket in silence
//   29.10-30.75 : sir's trembling hand lifts the ticket (macro)
//   30.75-33.25 : sir's face, dolly zoom, desaturate, heartbeat + ring
// ============================================================

const OfficeFloorLow = ({t}: {t: number}) => {
  const bow = ramp(t, 23.7, 24.16, 0, 1, outCubic);
  const push = 1 + 0.04 * ramp(t, 23.0, 24.35);
  return (
    <g>
      <defs>
        <linearGradient id="lf6-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1726" />
          <stop offset="0.35" stopColor="#243c57" />
          <stop offset="0.72" stopColor="#35526f" />
          <stop offset="1" stopColor="#16273c" />
        </linearGradient>
        <linearGradient id="lf6-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5c3a" />
          <stop offset="0.5" stopColor="#5a3a24" />
          <stop offset="1" stopColor="#24140c" />
        </linearGradient>
        <radialGradient id="lf6-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#eaf4ff" stopOpacity={0.85} />
          <stop offset="0.5" stopColor="#bfe0ff" stopOpacity={0.25} />
          <stop offset="1" stopColor="#bfe0ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#lf6-wall)" />
      <g transform={`translate(540 1100) scale(${push}) translate(-540 -1100)`}>
        {/* low-angle ceiling lights converging */}
        <g opacity={0.85}>
          {[[210, 250, 150], [860, 210, 170]].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r * 1.8} fill="url(#lf6-lamp)" opacity={0.55} />
              <ellipse cx={x} cy={y} rx={r * 0.6} ry={r * 0.2} fill="#f4fbff" opacity={0.85} />
            </g>
          ))}
        </g>
        {/* perspective wall lines going up to vanishing point */}
        <path d="M-120 1920 L420 340 M1200 1920 L660 340" stroke="#0c1828" strokeWidth={8} opacity={0.5} />
        <path d="M-200 700 Q540 470 1280 700" fill="none" stroke="#4a6f92" strokeWidth={6} opacity={0.4} />
        <path d="M-200 1280 H1280" stroke="#0e1c2e" strokeWidth={10} opacity={0.5} />

        {/* Rafi standing behind desk, low angle */}
        <g transform={`translate(540 760) rotate(${bow * 10} 0 520)`}>
          {/* legs */}
          <path d="M-90 480 L-100 880" stroke={C.line} strokeWidth={132} strokeLinecap="round" />
          <path d="M-90 480 L-100 880" stroke="#2f3846" strokeWidth={110} strokeLinecap="round" />
          <path d="M90 480 L100 880" stroke={C.line} strokeWidth={132} strokeLinecap="round" />
          <path d="M90 480 L100 880" stroke="#2f3846" strokeWidth={110} strokeLinecap="round" />
          {/* bow: upper body pivots forward (down) */}
          <g transform={`translate(0 ${bow * 70}) scale(1 ${1 - bow * 0.16})`}>
            {/* torso shirt (blue shirt, chest forward) */}
            <path d="M-236 560 Q-250 260 -120 180 L120 180 Q250 260 236 560 Q0 600 -236 560 Z" fill="#7ea6c9" {...L6} strokeWidth={16} />
            <path d="M-120 180 L0 320 L120 180" fill="#9fc0dd" {...L6} strokeWidth={13} />
            <path d="M-220 420 Q-120 470 -20 430" fill="none" stroke="#5c85a8" strokeWidth={10} opacity={0.5} />
            {/* pocket on shirt (ticket slips from here later) */}
            <path d="M90 400 H190 V470 Q140 500 90 470 Z" fill="#6f97ba" {...L6} strokeWidth={10} />
            {/* arms hanging, faint clasped hands in front */}
            <path d="M-230 260 Q-300 430 -190 560" fill="none" stroke={C.line} strokeWidth={84} strokeLinecap="round" />
            <path d="M-230 260 Q-300 430 -190 560" fill="none" stroke="#7ea6c9" strokeWidth={64} strokeLinecap="round" />
            <path d="M230 260 Q300 430 190 560" fill="none" stroke={C.line} strokeWidth={84} strokeLinecap="round" />
            <path d="M230 260 Q300 430 190 560" fill="none" stroke="#7ea6c9" strokeWidth={64} strokeLinecap="round" />
            {/* bowed head */}
            <g transform={`translate(0 ${-120 + bow * 110}) scale(${0.52})`}>
              <RafiFace
                t={t} viseme={bow > 0.5 ? 'rest' : lipAt(t, 'rafi').viseme} open={bow > 0.5 ? 0 : lipAt(t, 'rafi').open}
                lookY={bow * 0.8} mood={bow > 0.4 ? 'neutral' : 'smile'} sweat={0.3} blinks={bow > 0.3 ? 0.12 : 1} seed={1}
              />
            </g>
          </g>
        </g>
      </g>
      {/* desk foreground bottom */}
      <path d="M-100 1520 L1180 1520 L1300 2100 L-220 2100 Z" fill="url(#lf6-desk)" {...L6} strokeWidth={14} />
      <path d="M-40 1610 Q320 1580 620 1612 T1120 1602" fill="none" stroke="#3a2417" strokeWidth={8} opacity={0.4} />
      <ColdDust t={t} id="lf6-dust" n={18} o={0.55} />
      <Vignette6 id="lf6" strength={0.82} cy={0.42} inner={0.36} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.2} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

// ---------------- Ticket falls in slow motion, lands on desk ----------------
const TicketFall = ({t}: {t: number}) => {
  const p = ramp(t, 24.32, 26.6, 0, 1, Easing.out(Easing.cubic));
  const landed = t >= 26.6;
  const x = 236 + 336 * p + Math.sin(p * 8.4) * 46 * (1 - p * 0.55);
  const y = 420 + 632 * p;
  const rot = -34 + 52 * p + Math.sin(p * 11.2) * 12 * (1 - p * 0.6);
  const zoom = 1 + 0.03 * ramp(t, 24.3, 25.6) + 0.42 * ramp(t, 26.85, 29.1, 0, 1, inOut);
  const bloom = ramp(t, 26.4, 26.95) * (0.55 + 0.25 * Math.sin(t * 2.6));
  const shadow = ramp(t, 25.6, 26.6, 0, 1);
  const fadeIn = ramp(t, 24.25, 24.45);
  const ticketScale = 0.27 + 0.02 * p;
  const tx = 560, ty = 1024;
  return (
    <g>
      <defs>
        <linearGradient id="tf6-desk" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#3a271b" />
          <stop offset="0.45" stopColor="#4a3120" />
          <stop offset="1" stopColor="#1c110b" />
        </linearGradient>
        <radialGradient id="tf6-pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.42} />
          <stop offset="0.5" stopColor="#d99a4a" stopOpacity={0.16} />
          <stop offset="1" stopColor="#d99a4a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="tf6-bloom" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3c2" stopOpacity={0.95} />
          <stop offset="0.35" stopColor="#ffcf5a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffb83c" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="tf6-pocket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb4d4" />
          <stop offset="1" stopColor="#5f88ac" />
        </linearGradient>
        <filter id="tf6-blur"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <g transform={`translate(${tx} ${ty}) scale(${zoom}) translate(${-tx} ${-ty})`}>
        <rect x={-600} y={-600} width={W + 1200} height={H + 1200} fill="url(#tf6-desk)" />
        {/* wood grain */}
        {Array.from({length: 9}, (_, i) => (
          <path key={i} d={`M-200 ${180 + i * 190} Q300 ${140 + i * 190} 700 ${190 + i * 190} T1400 ${160 + i * 190}`} fill="none" stroke="#2a1a10" strokeWidth={6 + (i % 3) * 3} opacity={0.42} />
        ))}
        {/* warm light pool on desk */}
        <ellipse cx={560} cy={1000} rx={640} ry={520} fill="url(#tf6-pool)" opacity={0.9} />
        {/* top-left pocket fabric from which the ticket slips */}
        <g transform="translate(-60 -80)">
          <path d="M-120 -120 H520 L460 330 Q360 420 200 360 L-120 240 Z" fill="url(#tf6-pocket)" {...L6} strokeWidth={16} />
          <path d="M140 250 H440 V420 Q290 490 140 420 Z" fill="#6f97ba" {...L6} strokeWidth={14} />
          <path d="M150 250 Q290 296 430 250" fill="none" stroke="#3f6788" strokeWidth={10} opacity={0.7} />
          <path d="M60 40 Q220 90 420 30" fill="none" stroke="#b9d4ec" strokeWidth={10} opacity={0.5} />
        </g>
        {/* soft cast shadow under ticket */}
        {shadow > 0.01 && (
          <ellipse cx={x + 34} cy={y + 40 + (1 - shadow) * 60} rx={170 * shadow} ry={70 * shadow} fill="#000" opacity={0.4 * shadow} style={{filter: 'blur(10px)'}} />
        )}
        {/* motion ghost */}
        {fadeIn > 0.01 && p > 0.02 && t < 26.5 && (
          <g opacity={0.16} transform={`translate(${x - 34} ${y - 46}) rotate(${rot - 9}) scale(0.27) translate(-480 -260)`}>
            <TicketFrontCard id="tf6ghost" t={t} />
          </g>
        )}
        {/* the falling ticket */}
        {fadeIn > 0.01 && (
          <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${ticketScale}) translate(-480 -260)`}>
            <TicketFrontCard id="tf6ticket" t={t} glow={0.35 + 0.25 * Math.sin(t * 5)} />
          </g>
        )}
        {/* golden bloom at landing */}
        {bloom > 0.01 && (
          <g style={{mixBlendMode: 'screen'}}>
            <circle cx={tx} cy={ty} r={430} fill="url(#tf6-bloom)" opacity={bloom} />
            <Sparkle x={tx - 170} y={ty - 120} r={26} o={bloom} rot={14} />
            <Sparkle x={tx + 190} y={ty - 40} r={20} o={bloom} rot={-8} />
            <Sparkle x={tx + 40} y={ty + 130} r={16} o={bloom} rot={20} />
          </g>
        )}
        <DustMotes t={t} n={30} x={40} y={250} w={1000} h={1200} o={0.7} seed="tf6" up={12} />
      </g>
      {/* slow-motion blur vignette + cold grade on top of warm desk */}
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.16 + 0.12 * ramp(t, 26.9, 29.1)} style={{mixBlendMode: 'soft-light'}} />
      <Vignette6 id="tf6" strength={0.8 + 0.14 * ramp(t, 26.8, 29.1)} cy={0.5} inner={0.42 - 0.1 * ramp(t, 26.8, 29.1)} />
      {/* landed faint flash */}
      {landed && <rect width={W} height={H} fill="#fff3d0" opacity={0.35 * (1 - ramp(t, 26.6, 26.86))} />}
    </g>
  );
};

// ---------------- Sir's trembling hand lifts the ticket ----------------
const HandLift = ({t}: {t: number}) => {
  const liftT = ramp(t, 29.14, 30.55, 0, 1, inOut);
  const lift = liftT;
  const tremor = Math.sin(t * 17) * 2.6 + Math.sin(t * 37) * 1.2;
  const shakeX = Math.sin(t * 13.4) * 1.6;
  const shakeY = Math.cos(t * 15.1) * 1.4;
  const fade = ramp(t, 29.05, 29.3) * (1 - ramp(t, 30.72, 30.9));
  const ring = ramp(t, 29.6, 30.4) * 0.55;
  return (
    <AbsoluteFill style={{backgroundColor: '#0c1624'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="hl6-bg" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#1c3149" />
            <stop offset="0.55" stopColor="#101f33" />
            <stop offset="1" stopColor="#060d17" />
          </linearGradient>
          <radialGradient id="hl6-spot" cx="0.5" cy="0.48" r="0.55">
            <stop offset="0" stopColor="#cfe4ff" stopOpacity={0.35} />
            <stop offset="0.55" stopColor="#8fb6dc" stopOpacity={0.12} />
            <stop offset="1" stopColor="#8fb6dc" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="hl6-gold" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.55} />
            <stop offset="0.6" stopColor="#ffc95a" stopOpacity={0.16} />
            <stop offset="1" stopColor="#ffc95a" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="hl6-desk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a3a24" />
            <stop offset="1" stopColor="#1c110b" />
          </linearGradient>
          <radialGradient id="hl6-ring" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.55" stopColor="#cfe6ff" stopOpacity={0} />
            <stop offset="0.8" stopColor="#cfe6ff" stopOpacity={0.28} />
            <stop offset="1" stopColor="#cfe6ff" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g opacity={fade}>
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#hl6-bg)" />
          {/* blurred window light behind */}
          <g opacity={0.45} style={{filter: 'blur(22px)'}}>
            <rect x={640} y={120} width={360} height={560} fill="#9cc4ee" />
            <rect x={40} y={300} width={190} height={420} fill="#2c4563" />
            <circle cx={960} cy={300} r={120} fill="#ffdf9a" opacity={0.5} />
          </g>
          <circle cx={540} cy={930} r={640} fill="url(#hl6-spot)" />
          <circle cx={520} cy={950} r={420} fill="url(#hl6-gold)" opacity={0.5 + 0.2 * Math.sin(t * 3)} />
          <g transform={`translate(${shakeX} ${shakeY})`}>
            {/* desk edge foreground bottom */}
            <path d="M-200 1620 L1280 1560 L1280 2100 L-200 2100 Z" fill="url(#hl6-desk)" {...L6} strokeWidth={14} />
            <path d="M-100 1720 Q400 1680 900 1722 T1300 1704" fill="none" stroke="#2a1a10" strokeWidth={10} opacity={0.5} />
            {/* lifting ticket + hand */}
            <g transform={`translate(0 ${36 - 76 * lift}) rotate(${-7 + 5 * lift} 540 960)`}>
              {/* ticket */}
              <g transform="translate(520 956) rotate(-4) scale(0.4) translate(-480 -260)">
                <TicketFrontCard id="hl6ticket" t={t} glow={0.55 + 0.25 * Math.sin(t * 5)} />
              </g>
              {/* hand pinching from right */}
              <HandArt
                x={712 - 14 * lift} y={946 - 30} rot={-82}
                s={0.56} grip={0.68} tremor={tremor} col="#b98a62"
              />
              {/* thumb from left edge pinching */}
              <g transform={`translate(${352 + tremor * 0.5} ${988}) rotate(${-96 + tremor * 1.2})`}>
                <ellipse cx={30} cy={18} rx={62} ry={34} fill="#b98a62" {...L6} strokeWidth={11} />
                <ellipse cx={6} cy={4} rx={20} ry={12} fill="#e6c6a6" opacity={0.55} />
              </g>
            </g>
            {/* ring outline on ticket */}
            <circle cx={520} cy={930} r={470} fill="url(#hl6-ring)" opacity={ring} />
          </g>
          <ColdDust t={t} id="hl6-dust" n={14} o={0.5} />
          <Vignette6 id="hl6" strength={0.9} cy={0.48} inner={0.34} />
          <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.22} style={{mixBlendMode: 'soft-light'}} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------- Sir's face: dolly zoom, desaturate, trembling ----------------
const SirShock = ({t}: {t: number}) => {
  const prog = ramp(t, 30.75, 33.25, 0, 1);
  const bgIn = 1.34 - 0.24 * prog;      // dolly zoom: bg zooms out while face pushes in
  const faceS = 1.9 + 0.42 * prog;
  const shake = Math.sin(t * 21) * 1.8 + Math.sin(t * 43) * 0.9;
  const tremor = Math.sin(t * 17) * 2.6 + Math.sin(t * 31) * 1.2;
  const lip = lipAt(t, 'sir');
  const sat = 0.72 - 0.34 * prog;
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1320', filter: `saturate(${sat}) contrast(${1.06 + 0.06 * prog}) brightness(${1 - 0.08 * prog})`}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(540 960) scale(${bgIn}) translate(-540 -960)`}>
          <OfficeBackdrop t={t} id="of6s" />
        </g>
        <g transform={`translate(${540 + shake} ${930 + shake * 0.5}) scale(${faceS})`}>
          <SirFace
            t={t} viseme={lip.viseme} open={lip.open}
            lookX={0.05} lookY={0.55} mood={prog > 0.5 ? 'trembling' : 'blank'}
            browY={-10} browTilt={-8} eyeWide={0.35 + 0.35 * prog} wet={0.35 + 0.35 * prog}
            glasses={1} glint={0.4} sweat={0.6 + 0.25 * prog} tremor={tremor} seed={3}
          />
          {/* cold rim light */}
          <path d="M-212 -110 Q-224 -308 0 -320 Q224 -308 212 -110" fill="none" stroke="#cfe6ff" strokeWidth={12} opacity={0.3} />
        </g>
        {/* ticket + trembling hand foreground bottom */}
        <g transform={`translate(${shake * 1.4} ${640 - 40 * prog})`}>
          <g transform="translate(540 1310) rotate(-5) scale(0.32) translate(-480 -260)">
            <TicketFrontCard id="hl6ticket2" t={t} glow={0.45} />
          </g>
          <HandArt x={712} y={1280} rot={-74} s={0.6} grip={0.7} tremor={tremor * 1.15} col="#b98a62" />
        </g>
        {/* heartbeat dark pulse at edges */}
        <rect width={W} height={H} fill="url(#ss6-pulse)" opacity={0.55} />
        <defs>
          <radialGradient id="ss6-pulse" cx="0.5" cy="0.46" r="0.72">
            <stop offset="0.46" stopColor="#000" stopOpacity={0} />
            <stop offset="0.82" stopColor="#02070f" stopOpacity={0.55} />
            <stop offset="1" stopColor="#000" stopOpacity={0.96} />
          </radialGradient>
        </defs>
        <Vignette6 id="ss6" strength={0.9} cy={0.44} inner={0.32} />
      </svg>
    </AbsoluteFill>
  );
};

export const SuspenseScene = ({t}: {t: number}) => {
  if (t < 24.28) {
    return (
      <AbsoluteFill style={{backgroundColor: '#0a1320'}}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
          <OfficeFloorLow t={t} />
          {t < 23.25 && <rect width={W} height={H} fill="#ffe9c0" opacity={0.45 * (1 - ramp(t, 23.0, 23.25))} />}
        </svg>
      </AbsoluteFill>
    );
  }
  if (t < 29.05) {
    return (
      <AbsoluteFill style={{backgroundColor: '#1c110b', filter: `saturate(${1 - 0.3 * ramp(t, 27.0, 29.1)})`}}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
          <TicketFall t={t} />
          {t < 24.55 && <rect width={W} height={H} fill="#ffe9c0" opacity={0.5 * (1 - ramp(t, 24.3, 24.55))} />}
        </svg>
      </AbsoluteFill>
    );
  }
  if (t < 30.8) return <HandLift t={t} />;
  return <SirShock t={t} />;
};
