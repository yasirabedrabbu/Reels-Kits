import {AbsoluteFill, Easing, random} from 'remotion';
import {Character} from '../Character';
import {cast, C} from '../theme';
import {DustMotes, H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../part4/common';
import {BusSide5, DawnSky, FogBank, p5font as FONT, p5line as L} from './Scenery5';
import {PopWords} from './TextFx';
import {lipAt, speakerAt} from './lips';

// ============================================================
// SCENE 1: BUS STAND + HATA (6.35 - 27.35s)
//   A 6.35-9.65  : flashback - raat-er khali stand, lal tail light mile jacche
//   B 9.65-14.45 : bortoman - bus dhulo/dhoa fele chole jacche, conductor dorjaye jhulche
//   C 14.45-19.5 : Rafi-r mukher close-up - nishshash, chokhe drirhota ("আমি হেঁটেই যাবো")
//   D 19.5-23.7  : buker pocket close-up - ma-er ticket, sonali glow, dhulokona
//   E 23.7-27.35 : long tracking - kuyasha chere aka rastay hata, cold -> golden, god rays
// ============================================================

// ---- A: night flashback ----
const FlashbackNight = ({t}: {t: number}) => {
  const p = ramp(t, 6.45, 9.65, 0, 1, Easing.out(Easing.quad));
  const inO = ramp(t, 6.35, 6.9, 0, 1, inOut);
  const outO = 1 - ramp(t, 9.18, 9.62, 0, 1, inOut);
  const busX = 560 - 420 * p;
  const busY = 1388 - 16 * p;
  const busS = 0.5 - 0.3 * p;
  const tailFade = 1 - 0.75 * p;
  const tailX = busX + 322 * busS;
  const tailY = busY - 128 * busS;
  return (
    <AbsoluteFill style={{opacity: inO * outO}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="fbnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#060e20" />
            <stop offset="0.5" stopColor="#122444" />
            <stop offset="0.82" stopColor="#2a3c5c" />
            <stop offset="1" stopColor="#3c4a5e" />
          </linearGradient>
          <linearGradient id="fbnRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2740" />
            <stop offset="1" stopColor="#0b1220" />
          </linearGradient>
          <radialGradient id="fbnTail" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffb0a0" stopOpacity={0.95} />
            <stop offset="0.3" stopColor="#ff4a3a" stopOpacity={0.6} />
            <stop offset="1" stopColor="#ff3a2a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="fbnVig" cx="0.5" cy="0.45" r="0.72">
            <stop offset="0.5" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.72} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#fbnSky)" />
        {/* stars + moon */}
        {Array.from({length: 34}, (_, i) => {
          const r = (k: string) => random(`fbn-${i}-${k}`);
          return <circle key={i} cx={r('x') * W} cy={r('y') * 760} r={1.6 + r('r') * 2.2} fill="#eaf2ff" opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />;
        })}
        <circle cx={860} cy={300} r={62} fill="#e6efff" opacity={0.85} />
        <circle cx={884} cy={284} r={54} fill="#0c1a34" opacity={0.9} />
        {/* far town */}
        {Array.from({length: 13}, (_, i) => {
          const r = (k: string) => random(`fbn-far-${i}-${k}`);
          const bh = 70 + r('h') * 170;
          const bw = 66 + r('w') * 84;
          const bx = i * 90 - 50;
          return (
            <g key={i}>
              <rect x={bx} y={1260 - bh} width={bw} height={bh + 80} fill="#0e1b33" />
              <rect x={bx + bw * 0.3} y={1260 - bh + 24} width={16} height={18} fill="#ffd98a" opacity={r('lit') < 0.3 ? 0.6 : 0.08} />
            </g>
          );
        })}
        {/* road (wet-ish) */}
        <rect x={0} y={1320} width={W} height={600} fill="url(#fbnRoad)" />
        <rect x={0} y={1280} width={W} height={44} fill="#2a3a52" />
        <path d="M0 1470 H1080" stroke="#8899b5" strokeWidth={12} strokeDasharray="90 74" opacity={0.25} />
        {/* red reflection on the road */}
        <ellipse cx={tailX} cy={1540} rx={150 * tailFade} ry={26} fill="#ff4a3a" opacity={0.35 * tailFade} style={{filter: 'blur(8px)'}} />
        <ellipse cx={tailX} cy={1580} rx={90 * tailFade} ry={14} fill="#ff6a5a" opacity={0.22 * tailFade} style={{filter: 'blur(6px)'}} />

        {/* empty bus stop shed (right) - dark */}
        <g>
          <rect x={766} y={900} width={14} height={340} fill="#0c1729" {...L} strokeWidth={6} />
          <rect x={1030} y={900} width={14} height={340} fill="#0c1729" {...L} strokeWidth={6} />
          <path d="M742 918 L810 864 L1036 864 L1086 918 Z" fill="#1d2c45" {...L} strokeWidth={9} />
          <rect x={808} y={1130} width={216} height={18} rx={8} fill="#243350" {...L} strokeWidth={6} />
          <rect x={808} y={1094} width={216} height={16} rx={8} fill="#2b3c5a" {...L} strokeWidth={6} />
          <path d="M830 1148 V1220 M1000 1148 V1220" stroke="#0d1830" strokeWidth={12} strokeLinecap="round" />
        </g>
        {/* sign pole */}
        <g>
          <rect x={180} y={1010} width={14} height={350} fill="#0c1729" {...L} strokeWidth={6} />
          <rect x={104} y={956} width={170} height={82} rx={14} fill="#1f3a3a" {...L} strokeWidth={8} />
          <text x={189} y={1012} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill="#9fb9b4" opacity={0.85}>
            বাস স্ট্যান্ড
          </text>
        </g>
        {/* lone street lamp - cold pool of light on empty bench */}
        <g>
          <ellipse cx={930} cy={1140} rx={190} ry={70} fill="#9fc2ff" opacity={0.12} />
          <path d="M900 1240 Q900 940 960 900 Q1010 880 1020 930" fill="none" stroke="#0a1426" strokeWidth={13} strokeLinecap="round" />
          <ellipse cx={1020} cy={936} rx={24} ry={11} fill="#ffe6a8" opacity={0.85} />
          <ellipse cx={1020} cy={952} rx={60} ry={40} fill="#ffe6a8" opacity={0.2} style={{filter: 'blur(10px)'}} />
        </g>
        {/* trees */}
        {[[60, 1250, 1.1], [140, 1280, 0.8]].map(([tx, ty, ts], i) => (
          <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}>
            <rect x={-14} y={-70} width={28} height={90} fill="#081222" />
            <ellipse cx={0} cy={-140} rx={100} ry={84} fill="#0c1b30" />
            <ellipse cx={-60} cy={-100} rx={64} ry={50} fill="#10223a" />
          </g>
        ))}

        {/* receding bus + red tail lights */}
        <g opacity={0.92}>
          <BusSide5 x={busX} y={busY} s={busS} t={6.4} conductor={0} />
          <circle cx={tailX} cy={tailY} r={120 * tailFade + 20} fill="url(#fbnTail)" opacity={tailFade} style={{mixBlendMode: 'screen'}} />
          <circle cx={tailX} cy={tailY} r={12 + 6 * Math.sin(t * 8)} fill="#ffe0d8" opacity={tailFade} />
        </g>
        <FogBank t={t} y={1210} h={120} o={0.28} col="#9db8dd" seed="fbn-fog" n={5} speed={10} />
        {/* night vignette */}
        <rect width={W} height={H} fill="url(#fbnVig)" />
      </svg>
      {/* sepia-blue flashback tone + soft blurred edges */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,36,74,0.30), rgba(120,80,40,0.26))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 150px 70px rgba(6,10,22,0.85)', filter: 'blur(0px)'}} />
      {/* halka sepia grain frame */}
      <AbsoluteFill style={{border: '34px solid rgba(9,14,26,0.5)', filter: 'blur(10px)'}} />
    </AbsoluteFill>
  );
};

// ---- Present scene backdrop (dawn fog stand) used by B & C ----
const StandBg = ({t, id, warm = 0.12, sunX = 260, sunY = 1090}: {t: number; id: string; warm?: number; sunX?: number; sunY?: number}) => (
  <g>
    <DawnSky id={id} t={t} warm={warm} sunX={sunX} sunY={sunY} sunR={150} />
    {/* far town */}
    {Array.from({length: 14}, (_, i) => {
      const r = (k: string) => random(`${id}-far-${i}-${k}`);
      const bh = 70 + r('h') * 160;
      const bw = 70 + r('w') * 84;
      const bx = i * 86 - 50;
      return (
        <g key={i}>
          <rect x={bx} y={1210 - bh} width={bw} height={bh + 60} fill="#283b5c" opacity={0.72} />
          <rect x={bx + bw * 0.3} y={1210 - bh + 22} width={14} height={16} fill="#ffd98a" opacity={r('lit') < 0.35 ? 0.6 : 0} />
        </g>
      );
    })}
    {/* ground, footpath, road */}
    <rect x={-100} y={1310} width={W + 200} height={120} fill="#465268" />
    <rect x={-100} y={1430} width={W + 200} height={600} fill="#252e42" />
    <rect x={-100} y={1430} width={W + 200} height={20} fill="#5c6a82" />
    <path d="M40 1560 H1040" stroke="#e2e9f4" strokeWidth={12} strokeDasharray="96 76" opacity={0.32} />
    {/* shed at right */}
    <g>
      <rect x={770} y={920} width={14} height={390} fill="#22324a" {...L} strokeWidth={7} />
      <rect x={1040} y={920} width={14} height={390} fill="#22324a" {...L} strokeWidth={7} />
      <path d="M744 940 L812 884 L1042 884 L1094 940 Z" fill="#8296b0" {...L} strokeWidth={10} />
      <rect x={812} y={1150} width={212} height={18} rx={8} fill="#6b4a30" {...L} strokeWidth={7} />
      <rect x={812} y={1112} width={212} height={16} rx={8} fill="#7d583a" {...L} strokeWidth={7} />
      <path d="M834 1168 V1340 M1000 1168 V1340" stroke="#2a1b12" strokeWidth={12} strokeLinecap="round" />
      <rect x={792} y={1000} width={252} height={112} fill="#35465c" opacity={0.5} />
    </g>
    {/* sign pole */}
    <g>
      <rect x={150} y={1000} width={14} height={480} fill="#22324a" {...L} strokeWidth={7} />
      <rect x={66} y={940} width={180} height={86} rx={14} fill="#2f7a52" {...L} strokeWidth={9} />
      <text x={156} y={998} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff3d0">
        বাস স্ট্যান্ড
      </text>
    </g>
    {/* trees at left */}
    {[[64, 1330, 1.0], [150, 1390, 0.72]].map(([tx, ty, ts], i) => (
      <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}>
        <rect x={-14} y={-80} width={28} height={100} fill="#1d2a3c" />
        <ellipse cx={0} cy={-140} rx={98} ry={84} fill="#22344a" />
        <ellipse cx={-56} cy={-104} rx={62} ry={48} fill="#283d55" />
      </g>
    ))}
  </g>
);

// ---- B0: bus stand-e thamano, kintu bhora; manush dorjate dhakka dicche ----
const BusAtStand = ({t}: {t: number}) => {
  const inO = ramp(t, 9.66, 9.78);
  const push = ramp(t, 9.66, 12.0, 0, 1, inOut);
  const zoom = 1 + 0.04 * push;
  const cond = ramp(t, 11.5, 11.9);
  const people = [
    {x: 400, y: 1640, s: 1.5, col: '#8a5a4a', top: '#4a6a8a'},
    {x: 478, y: 1602, s: 1.7, col: '#6a4a3a', top: '#7a5a3a'},
    {x: 552, y: 1650, s: 1.48, col: '#8a6a4a', top: '#3a6a5a'},
    {x: 618, y: 1612, s: 1.62, col: '#7a5a4a', top: '#6a4a6a'},
    {x: 690, y: 1662, s: 1.42, col: '#6a4a3a', top: '#5a5a6a'},
  ];
  return (
    <AbsoluteFill style={{opacity: inO}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="bs5Vig" cx="0.5" cy="0.45" r="0.72">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.5} />
          </radialGradient>
        </defs>
        <g transform={`translate(${W / 2} 900) scale(${zoom}) translate(${-W / 2} -900)`}>
          <rect x={-500} y={-300} width={W + 1000} height={H + 600} fill="url(#bs5-sky)" />
          <StandBg t={t} id="bs5" warm={0.16} sunX={300} sunY={1060} />
          <FogBank t={t} y={1150} h={150} o={0.55} seed="bl5-fogB" n={6} speed={20} />
          <BusSide5 x={742} y={1420} s={0.9} t={t} conductor={cond} tilt={0} />
          {/* crowd pressing at the door: bus bhora, jayga nei */}
          {people.map((p, i) => (
            <g key={i} transform={`translate(${p.x + Math.sin(t * 2.4 + i) * 7} ${p.y + Math.sin(t * 3.2 + i * 1.7) * 6}) scale(${p.s}) rotate(${Math.sin(t * 2 + i) * 3})`}>
              <path d="M-52 130 Q-56 20 0 14 Q56 20 52 130 Z" fill={p.top} stroke="#241a18" strokeWidth={8} />
              <circle cx={0} cy={-30} r={44} fill={p.col} stroke="#241a18" strokeWidth={8} />
              <path d="M-42 -52 Q0 -96 42 -52 Q30 -76 0 -80 Q-30 -76 -42 -52 Z" fill="#241a18" />
              {/* raised hand pushing toward the door */}
              {i % 2 === 0 && <path d={`M30 20 Q64 ${-16 + Math.sin(t * 6 + i) * 10} 58 -56`} fill="none" stroke={p.col} strokeWidth={22} strokeLinecap="round" />}
            </g>
          ))}
          <FogBank t={t} y={1430} h={140} o={0.4} seed="bl5-fogF" n={5} speed={34} />
        </g>
        <rect width={W} height={H} fill="url(#bs5Vig)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---- B: bus leaving with smoke, conductor hanging at the door ----
const BusLeave = ({t}: {t: number}) => {
  const E = Easing.bezier(0.3, 0, 0.45, 1);
  // 12.0-12.9 paryanta bus stand-ei thake (conductor-er chitkar), tarpor beriye jay
  const p = ramp(t, 12.9, 16.5, 0, 1, E);
  const camX = -44 * p;
  const zoom = 1.04 + 0.05 * p;
  const busXAt = (tt: number) => 742 - 430 * ramp(tt, 12.9, 16.5, 0, 1, E);
  const busX = 742 - 430 * p;
  const busY = 1420;
  const busS = 0.9;
  const cond = 1 - ramp(t, 14.28, 14.46);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="bl5Vig" cx="0.5" cy="0.45" r="0.72">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.5} />
          </radialGradient>
        </defs>
        <g transform={`translate(${W / 2} 900) scale(${zoom}) translate(${camX - W / 2} -900)`}>
          <rect x={-500} y={-300} width={W + 1000} height={H + 600} fill="url(#bl5-sky)" />
          <StandBg t={t} id="bl5" warm={0.16} sunX={300} sunY={1060} />
          <FogBank t={t} y={1150} h={150} o={0.55} seed="bl5-fogB" n={6} speed={20} />

          {/* exhaust smoke puffs behind the bus */}
          {Array.from({length: 14}, (_, i) => {
            const ts = 12.3 + i * 0.3;
            const age = t - ts;
            if (age <= 0 || age >= 2.1) return null;
            const r = (k: string) => random(`bl5-sm${i}-${k}`);
            const sx = busXAt(ts) + 340 * busS;
            const px = sx + age * (26 + r('v') * 30) + Math.sin(age * 5 + i) * 16;
            const py = busY - 46 - age * (70 + r('u') * 60) - r('y') * 30;
            const rad = 26 + age * 62 + r('r') * 22;
            const a = Math.pow(1 - age / 2.1, 1.3) * 0.5;
            return (
              <g key={i}>
                <circle cx={px} cy={py} r={rad} fill="#d9d6d0" opacity={a} style={{filter: 'blur(7px)'}} />
                <circle cx={px + rad * 0.5} cy={py - rad * 0.3} r={rad * 0.66} fill="#b9b6b0" opacity={a * 0.8} style={{filter: 'blur(6px)'}} />
              </g>
            );
          })}

          {/* the bus leaves to the left */}
          <BusSide5 x={busX} y={busY} s={busS} t={t} conductor={cond} tilt={p * 1.4} />

          {/* faint warm dust kicked up along the road */}
          {Array.from({length: 8}, (_, i) => {
            const ts = 12.95 + i * 0.42;
            const age = t - ts;
            if (age <= 0 || age >= 1.8) return null;
            const px = busXAt(ts) + 320 * busS + age * 40;
            const py = busY + 6;
            return <ellipse key={i} cx={px} cy={py} rx={40 + age * 70} ry={12 + age * 14} fill="#cfd6e0" opacity={(1 - age / 1.8) * 0.3} style={{filter: 'blur(5px)'}} />;
          })}

          <FogBank t={t} y={1430} h={140} o={0.4} seed="bl5-fogF" n={5} speed={34} />
        </g>
        <rect width={W} height={H} fill="url(#bl5Vig)" />
      </svg>
      {/* call text (conductor-er chitkar, 12.17-14.17) */}
      <PopWords
        t={t} words={[['সিট', 12.15], ['নাই!', 12.6], ['পেছনে', 13.34], ['যান!', 13.75]]}
        size={100} color={P4.goldBright} stroke={P4.line} strokeW={14} top={286} end={14.42} shake={3} glow="rgba(255,170,60,0.7)"
      />
    </AbsoluteFill>
  );
};

// ---- C: Rafi close-up ----
const RafiClose = ({t}: {t: number}) => {
  const zoom = 1 + 0.07 * ramp(t, 14.45, 19.5, 0, 1, inOut);
  const sp = speakerAt(t);
  const lip = lipAt(t, sp);
  const act = t < 16.45 ? 'idle' : 'resolve';
  const mood = t < 16.45 ? 'tired' : 'neutral';
  const lookX = t < 17.3 ? 1 : 0;
  const breath = ramp(t, 15.35, 15.65) * (1 - ramp(t, 16.2, 16.95));
  const busP = ramp(t, 14.45, 18.3, 0, 1, Easing.out(Easing.quad));
  const bx = 640 + 420 * busP;
  const by = 1130 - 26 * busP;
  const bs = 0.24 - 0.08 * busP;
  return (
    <AbsoluteFill style={{opacity: ramp(t, 14.45, 14.6)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="rc5Vig" cx="0.5" cy="0.42" r="0.72">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.55} />
          </radialGradient>
          <radialGradient id="rc5Rim" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe2a8" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffe2a8" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`translate(${W / 2} 560) scale(${zoom}) translate(${-W / 2} ${-560})`}>
          <StandBg t={t} id="rc5" warm={0.18} sunX={220} sunY={1070} />
          {/* bus receding in the background (right) */}
          <g opacity={0.9 * (1 - ramp(t, 17.7, 18.4))}>
            <BusSide5 x={bx} y={by} s={bs} t={t} conductor={0} />
            <circle cx={bx + 300 * bs} cy={by - 120 * bs} r={60 * bs * 1.2} fill="#ff6a4a" opacity={0.45} style={{filter: 'blur(4px)'}} />
          </g>
          <FogBank t={t} y={1120} h={160} o={0.5} seed="rc5-fog" n={6} speed={24} />

          {/* rim light halo behind Rafi */}
          <circle cx={540} cy={400} r={520} fill="url(#rc5Rim)" opacity={0.55} style={{mixBlendMode: 'screen'}} />

          {/* huge Rafi close-up */}
          <g transform={`translate(528 1780) scale(2.0)`}>
            <Character look={cast.rafi} t={t} seed={5} act={act} mood={mood} viseme={lip.viseme} open={lip.open} face={1} lookX={lookX} />
          </g>

          {/* exhale steam from mouth (15.35-16.95) */}
          {breath > 0.01 && (
            <g opacity={breath}>
              {[0, 1, 2, 3, 4].map((i) => {
                const k = ramp(t, 15.35 + i * 0.1, 16.4 + i * 0.12, 0, 1, outCubic);
                const px = 620 + i * 6 + k * (240 + i * 40);
                const py = 640 + k * (40 + i * 6);
                return <circle key={i} cx={px} cy={py} r={8 + k * (22 + i * 6)} fill="#eef4fb" opacity={0.3 * (1 - k * 0.8)} style={{filter: 'blur(8px)'}} />;
              })}
            </g>
          )}
          {/* done/firm glint in the eye at resolve */}
          {t > 16.6 && (
            <g opacity={ramp(t, 16.6, 17.0)}>
              <Sparkle x={624} y={300} r={20 + 5 * Math.sin(t * 8)} col="#fff3cf" o={0.9} />
            </g>
          )}
        </g>
        <rect width={W} height={H} fill="url(#rc5Vig)" />
      </svg>
      {/* "আমি হেঁটেই যাবো।" (18.04-18.99) */}
      <PopWords t={t} words={[['আমি', 18.02], ['হেঁটেই', 18.22], ['যাবো।', 18.6]]} size={108} color={P4.goldBright} stroke={P4.line} strokeW={15} top={1010} end={19.48} glow="rgba(255,190,70,0.75)" />
      {/* choto "ঠিক আছে," upore (17.16-17.7) */}
      <PopWords t={t} words={[['ঠিক', 17.14], ['আছে,', 17.34]]} size={74} color="#fff6e4" stroke={P4.line} strokeW={11} top={300} end={17.95} glow="rgba(180,210,255,0.5)" />
    </AbsoluteFill>
  );
};

// ---- D: chest pocket -> Ma's ticket ----
const TicketClose = ({t}: {t: number}) => {
  const handIn = ramp(t, 19.62, 20.3, 0, 1, outCubic);
  const grip = ramp(t, 20.3, 20.72, 0, 1, inOut);
  const pull = ramp(t, 20.72, 21.55, 0, 1, outCubic);
  const glow = ramp(t, 20.5, 21.4, 0, 1, outCubic);
  const fear = ramp(t, 22.32, 22.62, 0, 1, outCubic) * (1 - ramp(t, 23.2, 23.6));
  const zoom = 1 + 0.06 * ramp(t, 19.5, 23.7, 0, 1, inOut);
  const tx = 606 + (530 - 606) * pull;
  const ty = 930 + (806 - 930) * pull;
  const trot = 13 - 22 * pull + Math.sin(t * 2.2) * 1.2 * pull;
  const tremor = (1 - 0.6 * grip) * Math.sin(t * 36) * 1.6;
  const pulse = 1 + 0.05 * Math.sin(t * 5.5);

  return (
    <AbsoluteFill style={{opacity: ramp(t, 19.5, 19.64)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="tc5Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#20335a" />
            <stop offset="0.45" stopColor="#7a6a86" />
            <stop offset="0.75" stopColor="#f2b26a" />
            <stop offset="1" stopColor="#ffe0a6" />
          </linearGradient>
          <radialGradient id="tc5Bloom" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff6d8" stopOpacity={0.95} />
            <stop offset="0.3" stopColor="#ffd166" stopOpacity={0.62} />
            <stop offset="1" stopColor="#ffb938" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="tc5Ticket" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" stopColor="#fff0c2" />
            <stop offset="0.55" stopColor="#f6d88e" />
            <stop offset="1" stopColor="#e2b45e" />
          </linearGradient>
          <radialGradient id="tc5Vig" cx="0.5" cy="0.45" r="0.72">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tc5Bg)" />
        {/* bokeh */}
        {Array.from({length: 14}, (_, i) => {
          const r = (k: string) => random(`tc5-bk${i}-${k}`);
          const px = r('x') * W + Math.sin(t * 0.4 + i) * 18;
          const py = 120 + r('y') * 1100 + Math.cos(t * 0.3 + i) * 12;
          return <circle key={i} cx={px} cy={py} r={30 + r('r') * 70} fill={i % 3 ? '#ffe2a8' : '#bcd6ff'} opacity={0.1 + r('o') * 0.1} style={{filter: 'blur(6px)'}} />;
        })}

        <g transform={`translate(540 830) scale(${zoom}) translate(-540 -830)`}>
          {/* Rafi torso close-up */}
          <g transform="translate(540 1904) scale(2.35)">
            <Character look={cast.rafi} t={t} seed={5} act="idle" mood="neutral" viseme="rest" open={0} face={1} lookX={0} />
          </g>
          {/* shirt pocket line (chest-er upore) */}
          <path d="M612 960 h96 v52 q0 16 -16 16 h-64 q-16 0 -16 -16 Z" fill="#6c94b8" opacity={0.55} />
          <path d="M612 960 h96 v52 q0 16 -16 16 h-64 q-16 0 -16 -16 Z" fill="none" stroke={C.line} strokeWidth={5} opacity={0.6} />

          {/* golden bloom behind the ticket */}
          <g opacity={glow} style={{mixBlendMode: 'screen'}}>
            <circle cx={tx} cy={ty - 10} r={(360 + 70 * fear) * pulse} fill="url(#tc5Bloom)" />
            {Array.from({length: 10}, (_, i) => {
              const a = (i / 10) * Math.PI * 2 + t * 0.35;
              const l1 = 150 + 70 * fear;
              const l2 = (240 + 120 * fear) * (0.6 + 0.4 * pulse);
              return (
                <path
                  key={i}
                  d={`M${tx} ${ty} L${tx + Math.cos(a - 0.05) * l2} ${ty + Math.sin(a - 0.05) * l2} L${tx + Math.cos(a + 0.05) * l2} ${ty + Math.sin(a + 0.05) * l2} Z`}
                  fill="#ffe6a0" opacity={0.32 + 0.2 * fear}
                />
              );
            })}
            <circle cx={tx} cy={ty} r={120 + 50 * fear} fill="#ffe9b0" opacity={0.35} />
          </g>

          {/* ticket (pocket theke berocche) */}
          <g transform={`translate(${tx} ${ty}) rotate(${trot})`}>
            <rect x={-150} y={-86} width={300} height={172} rx={14} fill="#000" opacity={0.28} transform="translate(8 12)" />
            <rect x={-150} y={-86} width={300} height={172} rx={14} fill="url(#tc5Ticket)" stroke="#4a2c12" strokeWidth={9} />
            {/* red stripe + serial */}
            <rect x={92} y={-80} width={44} height={160} fill="#c4392c" opacity={0.92} />
            <circle cx={114} cy={-34} r={10} fill="#ffe9b0" opacity={0.8} />
            <circle cx={114} cy={34} r={10} fill="#ffe9b0" opacity={0.8} />
            {/* text + handwriting lines */}
            <text x={-52} y={-26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#5a2a12">টিকিট</text>
            <path d="M-118 8 h130 M-118 32 h96 M-118 56 h116" stroke="#7a4a1c" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
            {/* faint ma-er hate lekha style */}
            <path d="M-110 -46 q30 -10 62 0 q30 10 64 -2" fill="none" stroke="#23397a" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
            <Sparkle x={-134} y={-72} r={16 + 4 * Math.sin(t * 9)} o={glow} />
          </g>

          {/* hand reaching into pocket and pulling the ticket out */}
          <HandArt
            x={tx + 132}
            y={ty + 92 + (1 - handIn) * 760}
            rot={-30 - 10 * pull}
            s={1.02}
            grip={0.35 + 0.65 * grip}
            tremor={tremor}
          />

          {/* floating golden dust */}
          <DustMotes t={t} n={30} x={140} y={240} w={800} h={1000} o={0.35 + 0.45 * glow} seed="tc5-dust" up={22} />
          {glow > 0.05 &&
            [[tx - 220, ty - 160, 22], [tx + 190, ty - 190, 18], [tx + 250, ty + 130, 14], [tx - 190, ty + 170, 13]].map(([sx, sy, sr], i) => (
              <Sparkle key={i} x={sx} y={sy} r={sr * (1 + 0.25 * Math.sin(t * 7 + i)) * (0.7 + 0.5 * fear)} o={glow * 0.95} rot={i * 18} />
            ))}
        </g>
        {/* warm bloom + vignette */}
        <rect width={W} height={H} fill="#ffbf5e" opacity={0.12 * glow} style={{mixBlendMode: 'screen'}} />
        <rect width={W} height={H} fill="url(#tc5Vig)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---- E: long tracking shot - walking through fog on the empty road ----
const WalkTrack = ({t}: {t: number}) => {
  const lt = t - 23.7;
  const warm = ramp(t, 23.9, 26.7, 0.04, 1, inOut);
  const zoom = 1.02 + 0.08 * ramp(t, 23.7, 27.35, 0, 1, inOut);
  const sp = speakerAt(t);
  const lip = lipAt(t, sp);
  const fogO = 0.72 * (1 - 0.72 * warm);
  const sunY = 1130 - 80 * warm;
  const step = t * 250;
  // repeats for parallax tree line / posts
  const treeShift = -((t * 150) % 1560);
  const postShift = -((t * 250) % 1300);

  return (
    <AbsoluteFill style={{opacity: ramp(t, 23.7, 23.86)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="wk5Road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6a6a80" />
            <stop offset="0.4" stopColor="#4a4f68" />
            <stop offset="1" stopColor="#2c3046" />
          </linearGradient>
          <linearGradient id="wk5Shaft" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff0bf" stopOpacity={0.5} />
            <stop offset="0.6" stopColor="#ffd98a" stopOpacity={0.14} />
            <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="wk5Vig" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        <g transform={`translate(${W / 2} 900) scale(${zoom}) translate(${-W / 2} -900)`}>
          <DawnSky id="wk5" t={t} warm={warm} sunX={800} sunY={sunY} sunR={160} />

          {/* far hills band */}
          <g transform={`translate(${-((t * 46) % 360)} 0)`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M${k * 360 - 60} 1210 Q${k * 360 + 60} 1090 ${k * 360 + 180} 1150 Q${k * 360 + 280} 1070 ${k * 360 + 420} 1210 Z`} fill="#3f4f76" opacity={0.62} />
            ))}
          </g>
          {/* far town tiny */}
          <g opacity={0.75} transform={`translate(${-((t * 70) % 420)} 0)`}>
            {Array.from({length: 12}, (_, i) => {
              const r = (k: string) => random(`wk5-town-${i}-${k}`);
              const bw = 60 + r('w') * 70;
              const bh = 60 + r('h') * 170;
              const bx = Math.floor(i / 2) * 420 + (i % 2) * 250 + 20;
              return (
                <g key={i}>
                  <rect x={bx} y={1210 - bh} width={bw} height={bh} fill="#33456a" opacity={0.8} />
                  <rect x={bx + bw * 0.3} y={1210 - bh + 18} width={13} height={15} fill="#ffd98a" opacity={r('l') < 0.4 ? 0.6 : 0} />
                </g>
              );
            })}
          </g>

          {/* mid tree line (parallax) */}
          <g transform={`translate(${treeShift} 0)`}>
            {[0, 1].map((rep) =>
              [0, 1, 2, 3, 4, 5].map((i) => {
                const tx = rep * 1560 + i * 268 + 50;
                const ty = 1310;
                const sc = 0.8 + (i % 3) * 0.14;
                return (
                  <g key={`${rep}-${i}`} transform={`translate(${tx} ${ty}) scale(${sc})`}>
                    <rect x={-16} y={-110} width={32} height={130} fill="#2c2a36" />
                    <ellipse cx={0} cy={-180} rx={112} ry={96} fill="#39405a" />
                    <ellipse cx={-66} cy={-136} rx={70} ry={56} fill="#424a66" />
                    <ellipse cx={62} cy={-142} rx={64} ry={52} fill="#333a54" />
                    {/* warm rim on the sun side */}
                    <path d="M30 -264 Q108 -216 92 -140" fill="none" stroke="#ffd98a" strokeWidth={10} opacity={0.6 * warm} strokeLinecap="round" />
                  </g>
                );
              }),
            )}
          </g>

          {/* road + footpath */}
          <rect x={-100} y={1300} width={W + 200} height={60} fill="#6b6474" opacity={0.85} />
          <rect x={-100} y={1360} width={W + 200} height={290} fill="url(#wk5Road)" />
          <path d="M-100 1360 H1180" stroke="#f0d6a8" strokeWidth={6} opacity={0.4} />
          {/* centre dashes flowing left */}
          <path d="M-100 1500 H1180" stroke="#fff1d6" strokeWidth={14} strokeDasharray="96 80" strokeDashoffset={step} opacity={0.45} />
          {/* lamp posts along the road */}
          <g transform={`translate(${postShift} 0)`}>
            {[0, 1, 2].map((rep) =>
              [0, 1].map((i) => {
                const px = rep * 1300 + i * 650 + 120;
                return (
                  <g key={`${rep}-${i}`} transform={`translate(${px} 0)`}>
                    <rect x={-8} y={840} width={16} height={520} fill="#232a3c" />
                    <path d="M0 846 Q26 800 74 814" fill="none" stroke="#232a3c" strokeWidth={13} strokeLinecap="round" />
                    <ellipse cx={78} cy={816} rx={24} ry={10} fill={warm > 0.5 ? '#3a3a48' : '#ffe6a8'} opacity={warm > 0.5 ? 0.9 : 0.85} />
                  </g>
                );
              }),
            )}
          </g>

          {/* foreground verge (fast parallax) */}
          <rect x={-100} y={1620} width={W + 200} height={320} fill="#293246" />
          <g transform={`translate(${-((t * 420) % 520)} 0)`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${i * 520} 1630)`}>
                <ellipse cx={40} cy={40} rx={120} ry={44} fill="#1f2a3c" />
                <ellipse cx={300} cy={70} rx={90} ry={34} fill="#26344a" />
                <path d="M120 44 q14 -38 34 -46 M150 48 q10 -30 26 -44 M260 70 q12 -30 30 -36" fill="none" stroke="#31445c" strokeWidth={7} strokeLinecap="round" />
              </g>
            ))}
          </g>
          {/* road pebbles flowing */}
          <g transform={`translate(${-((t * 520) % 260)} 0)`}>
            {Array.from({length: 10}, (_, i) => {
              const r = (k: string) => random(`wk5-st${i}-${k}`);
              return <ellipse key={i} cx={i * 260 + r('x') * 180 + 40} cy={1400 + r('y') * 180} rx={8 + r('r') * 12} ry={4 + r('r') * 4} fill="#1d2436" opacity={0.5} />;
            })}
          </g>

          {/* fog (gradually thins as the sun rises) */}
          <FogBank t={t} y={1180} h={230} o={fogO} seed="wk5-fogB" n={7} speed={30} />
          <FogBank t={t} y={1360} h={150} o={fogO * 0.7} seed="wk5-fogF" n={5} speed={46} />

          {/* god rays through the trees (warm) */}
          {warm > 0.05 && (
            <g opacity={warm} style={{mixBlendMode: 'screen'}}>
              <polygon points="820,700 1080,700 460,1500 40,1500" fill="url(#wk5Shaft)" opacity={0.55} />
              <polygon points="700,700 860,700 260,1500 -80,1500" fill="url(#wk5Shaft)" opacity={0.4} />
              <polygon points="960,720 1120,720 760,1440 520,1440" fill="url(#wk5Shaft)" opacity={0.35} />
            </g>
          )}

          {/* ---- walking Rafi ---- */}
          <ellipse cx={432} cy={1568} rx={150} ry={22} fill="#000" opacity={0.3} />
          <g transform={`translate(${430 + Math.sin(t * 0.5) * 8} ${1560 + Math.abs(Math.sin(t * 6)) * -8}) rotate(${-2 + Math.sin(t * 6) * 1.2}) scale(0.92)`}>
            <Character look={cast.rafi} t={t} seed={3} act="walk" mood="neutral" viseme={lip.viseme} open={lip.open} face={1} lookX={0.7} />
            {/* ticket held in the back hand? choto sonali spark near chest */}
            <Sparkle x={-10} y={-470} r={15 + 5 * Math.sin(t * 7)} o={0.85} />
          </g>

          {/* warm dust in the light */}
          <DustMotes t={t} n={24} x={40} y={420} w={1000} h={1160} o={0.2 + 0.4 * warm} seed="wk5-dust" up={16} />
        </g>

        {/* grade: cold -> warm */}
        <rect width={W} height={H} fill="#16305c" opacity={0.26 * (1 - warm)} style={{mixBlendMode: 'soft-light'}} />
        <rect width={W} height={H} fill="#ffb347" opacity={0.24 * warm} style={{mixBlendMode: 'soft-light'}} />
        <rect width={W} height={H} fill="url(#wk5Vig)" />
      </svg>
      {/* "মায়ের স্বপ্ন বুকে নিয়ে..." (23.76-25.27) */}
      <PopWords
        t={t} words={[['মায়ের', 23.74], ['স্বপ্ন', 24.13], ['বুকে', 24.51], ['নিয়ে...', 24.88]]}
        size={96} color={P4.goldBright} stroke={P4.line} strokeW={14} top={270} end={25.4} glow="rgba(255,190,70,0.8)"
      />
      {/* "রাফি হাঁটা শুরু করল।" choto (25.61-26.8) */}
      <PopWords
        t={t} words={[['রাফি', 25.58], ['হাঁটা', 25.88], ['শুরু', 26.2], ['করল।', 26.5]]}
        size={82} color={P4.goldBright} stroke={P4.line} strokeW={12} top={280} end={27.05} glow="rgba(255,190,70,0.6)"
      />
    </AbsoluteFill>
  );
};

export const StandScene = ({t}: {t: number}) => {
  if (t < 6.35 || t > 27.36) return null;
  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      {t < 9.66 && <FlashbackNight t={t} />}
      {t >= 9.66 && t < 12.0 && <BusAtStand t={t} />}
      {t >= 11.98 && t < 14.46 && <BusLeave t={t} />}
      {t >= 14.45 && t < 19.52 && <RafiClose t={t} />}
      {t >= 19.5 && t < 23.72 && <TicketClose t={t} />}
      {t >= 23.7 && <WalkTrack t={t} />}
    </AbsoluteFill>
  );
};

export {outBack};
