import {AbsoluteFill, Easing, random} from 'remotion';
import {Character} from '../Character';
import {cast, C} from '../theme';
import {DustMotes, H, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../part4/common';
import {BackRunner, DawnSky, FogBank, PressBuilding, p5font as FONT, p5line as L} from './Scenery5';
import {PopWords} from './TextFx';
import {audioLevel, lipAt} from './lips';

// ============================================================
// SCENE 2: IMRAN-ER KHOBOR + DOURA (27.35 - 42.2s)
//   N1 27.35-31.4 : pichon theke Imran doure eshe kandhe hat ("রাফি! দাঁড়া!")
//   N2 31.4-36.0  : over-the-shoulder, Imran uttejito ("প্রেসে খালি পোস্ট আছে!" / "আজই ইন্টারভিউ!")
//   N3 36.0-38.55 : Rafi-r chokh extreme close-up ("আজই?" -> drirhota)
//   N4 38.55-39.55: low-angle - shudhu pa o dhulo
//   N5 39.55-40.85: pichon theke follow - samne press bhabon, speed ramp, radial blur, sun flare
//   N6 40.85-42.2 : doura-r Rafi-r tight mukkh, gham, sonali peak ("মা, দোয়া করো!")
// ============================================================

// ---- street backdrop for N1 / N2 ----
const StreetBg = ({t, id, warm = 0.72, sunX = 820, sunY = 900, blur = 0}: {t: number; id: string; warm?: number; sunX?: number; sunY?: number; blur?: number}) => (
  <g filter={blur > 0 ? `url(#${id}-blur)` : undefined}>
    <defs>
      <filter id={`${id}-blur`} x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation={blur} />
      </filter>
      <linearGradient id={`${id}-road`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7a6a68" />
        <stop offset="0.4" stopColor="#4d4a5c" />
        <stop offset="1" stopColor="#2c2a3c" />
      </linearGradient>
    </defs>
    {/* backing rect: whip-pan/camera shake e kono dike kalo faka na dekha jay */}
    <rect x={-800} y={-400} width={W + 1600} height={H + 800} fill={`url(#${id}-sky)`} />
    <DawnSky id={id} t={t} warm={warm} sunX={sunX} sunY={sunY} sunR={150} />
    {/* far town */}
    {Array.from({length: 14}, (_, i) => {
      const r = (k: string) => random(`${id}-far-${i}-${k}`);
      const bh = 70 + r('h') * 150;
      const bw = 70 + r('w') * 84;
      const bx = i * 86 - 50;
      return (
        <g key={i}>
          <rect x={bx} y={1280 - bh} width={bw} height={bh + 60} fill="#4a4a6a" opacity={0.6} />
          <rect x={bx + bw * 0.3} y={1280 - bh + 20} width={14} height={16} fill="#ffe2a0" opacity={r('l') < 0.3 ? 0.55 : 0} />
        </g>
      );
    })}
    {/* tree line */}
    {[[50, 1360, 0.95], [180, 1400, 0.7], [1020, 1370, 0.9], [940, 1410, 0.66]].map(([tx, ty, ts], i) => (
      <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}>
        <rect x={-16} y={-110} width={32} height={130} fill="#2c2a36" />
        <ellipse cx={0} cy={-180} rx={112} ry={96} fill="#3a4058" />
        <ellipse cx={-64} cy={-136} rx={70} ry={56} fill="#454c68" />
        <path d="M34 -262 Q110 -214 94 -140" fill="none" stroke="#ffd98a" strokeWidth={10} opacity={0.55} strokeLinecap="round" />
      </g>
    ))}
    {/* footpath + road */}
    <rect x={-100} y={1330} width={W + 200} height={70} fill="#75666a" />
    <rect x={-100} y={1400} width={W + 200} height={620} fill={`url(#${id}-road)`} />
    <path d="M-100 1400 H1180" stroke="#ffe2b0" strokeWidth={7} opacity={0.5} />
    <path d="M-100 1600 H1180" stroke="#fff1d6" strokeWidth={16} strokeDasharray="110 96" opacity={0.36} />
    {/* lamp post */}
    <g transform="translate(860 0)">
      <rect x={-8} y={900} width={16} height={500} fill="#2a2f40" />
      <path d="M0 906 Q26 862 74 876" fill="none" stroke="#2a2f40" strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={78} cy={878} rx={24} ry={10} fill="#ffe6a8" opacity={0.85} />
    </g>
    <FogBank t={t} y={1180} h={180} o={0.34} seed={`${id}-fog`} n={6} speed={26} />
  </g>
);

// ---- N1: Imran runs in from behind and grabs Rafi's shoulder ----
const ImranEntry = ({t}: {t: number}) => {
  const whip = ramp(t, 27.35, 27.66, 0, 1, outCubic);
  const runP = ramp(t, 27.5, 28.82, 0, 1, Easing.out(Easing.quad));
  const ix = -150 + 470 * runP;
  const iy = 1682;
  const is = 1.06;
  const iAct = t < 28.86 ? 'run' : 'talk';
  const lip = lipAt(t, 'imran');
  const talk = audioLevel(t);
  // Rafi
  const walkT = Math.min(t, 28.86);
  const rAct = t < 28.9 ? 'walk' : 'resolve';
  const rFace: 1 | -1 = t < 28.95 ? 1 : -1;
  const shx = Math.sin(t * 12.3) * 3.4 + Math.sin(t * 29.1) * 1.6 + (t > 28.8 ? Math.sin(t * 19) * 3.2 * Math.min(1, talk * 2.2) : 0);
  const shy = Math.cos(t * 10.7) * 3 + Math.sin(t * 23.7) * 1.4;
  const reach = ramp(t, 28.15, 28.85, 0, 1, outCubic);
  const handX = ix + 60 + 190 * reach;
  const handY = iy - 505 * is - 20 * reach - Math.abs(Math.sin(t * 12)) * 8;
  const shX = 612;
  const shY = 1662 - 505 * 1.1;

  return (
    <AbsoluteFill style={{opacity: ramp(t, 27.3, 27.42), filter: `blur(${(1 - whip) * 10}px)`}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="ie5Vig" cx="0.5" cy="0.45" r="0.74">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        {/* whip-pan = dike kalo na dekhiye halka zoom-in + shake (translate na) */}
        <g transform={`translate(${shx} ${shy}) translate(540 900) scale(${1 + 0.09 * (1 - whip)}) translate(-540 -900)`}>
          <StreetBg t={t} id="ie5" warm={0.7} sunX={840} sunY={880} />
          {/* Rafi aage hatche */}
          <ellipse cx={shX} cy={shY + 505 * 1.1 + 8} rx={180} ry={26} fill="#000" opacity={0.3} />
          <g transform={`translate(${shX} ${shY + 505 * 1.1 + Math.abs(Math.sin(walkT * 6)) * -7}) rotate(${t < 28.9 ? -2 + Math.sin(walkT * 6) * 1.2 : 0}) scale(1.1)`}>
            <Character look={cast.rafi} t={walkT} seed={3} act={rAct} mood={t < 28.9 ? 'tired' : 'neutral'} viseme="rest" open={0} face={rFace} lookX={t < 28.9 ? 0.7 : 0} />
          </g>
          {/* Imran pichon theke doure eshe dhukche */}
          <ellipse cx={ix} cy={iy + 6} rx={160} ry={22} fill="#000" opacity={0.28 * runP} />
          <g transform={`translate(${ix} ${iy + (t < 28.86 ? Math.abs(Math.sin(t * 11)) * -26 : Math.abs(Math.sin(t * 4)) * -4)})`}>
            <Character look={cast.imranFriend} t={t} seed={9} act={iAct} mood="happy" viseme={lip.viseme} open={lip.open} face={1} lookX={0.7} />
          </g>
          {/* Imran-r haat Rafi-r kandy-e */}
          {reach > 0.01 && (
            <g>
              <path d={`M${ix + 62} ${iy - 500} Q${(ix + handX) / 2 + 10} ${Math.min(handY, iy - 500) - 54} ${handX} ${handY}`} fill="none" stroke={C.line} strokeWidth={46} strokeLinecap="round" />
              <path d={`M${ix + 62} ${iy - 500} Q${(ix + handX) / 2 + 10} ${Math.min(handY, iy - 500) - 54} ${(ix + handX) / 2 + 22} ${(iy - 500 + handY) / 2 - 22}`} fill="none" stroke={cast.imranFriend.top} strokeWidth={32} strokeLinecap="round" />
              <path d={`M${(ix + handX) / 2 + 22} ${(iy - 500 + handY) / 2 - 22} L${handX} ${handY}`} fill="none" stroke={C.line} strokeWidth={34} strokeLinecap="round" />
              <path d={`M${(ix + handX) / 2 + 22} ${(iy - 500 + handY) / 2 - 22} L${handX} ${handY}`} fill="none" stroke={cast.imranFriend.skin} strokeWidth={22} strokeLinecap="round" />
              <circle cx={handX} cy={handY} r={27} fill={cast.imranFriend.skin} {...L} strokeWidth={6} />
            </g>
          )}
          {/* panting lines near Imran */}
          {t > 28.7 && t < 31.3 && (
            <g opacity={Math.min(1, talk * 1.6) * 0.8}>
              <path d={`M${ix + 118} ${iy - 560} q20 -16 40 0 M${ix + 132} ${iy - 520} q16 -12 32 0`} fill="none" stroke="#fff3d0" strokeWidth={7} strokeLinecap="round" />
            </g>
          )}
          {/* whip-pan streaks */}
          {whip < 0.98 && (
            <g opacity={1 - whip} stroke="#eaf2ff" strokeLinecap="round">
              {Array.from({length: 9}, (_, i) => {
                const y = 240 + i * 160 + (1 - whip) * 60;
                return <path key={i} d={`M${-100 + (1 - whip) * 600} ${y} h${420 + i * 40}`} strokeWidth={12 - (i % 3) * 3} opacity={0.35} />;
              })}
            </g>
          )}
        </g>
        <rect width={W} height={H} fill="url(#ie5Vig)" />
      </svg>
      {/* call text: রাফি! দাঁড়া! */}
      <PopWords
        t={t} words={[['রাফি!', 28.98], ['দাঁড়া,', 29.78], ['দাঁড়া!', 30.38]]}
        size={118} color={P4.goldBright} stroke={P4.line} strokeW={15} top={276} end={31.28} shake={3} glow="rgba(255,170,60,0.75)"
      />
    </AbsoluteFill>
  );
};

// ---- N2: over-the-shoulder - Imran talks excitedly ----
const ImranTalk = ({t}: {t: number}) => {
  const lip = lipAt(t, 'imran');
  const lvl = audioLevel(t);
  const shx = Math.sin(t * 8.7) * 3 + Math.sin(t * 21.3) * 1.4;
  const shy = Math.cos(t * 7.9) * 2.5;
  const bounce = Math.abs(Math.sin(t * 7)) * 10 * Math.min(1, lvl * 2);
  const shake = t > 34.2 && t < 35.2 ? Math.sin(t * 40) * 4 : 0;
  return (
    <AbsoluteFill style={{opacity: ramp(t, 31.4, 31.56)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="it5Flare" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fffbe6" stopOpacity={0.9} />
            <stop offset="0.4" stopColor="#ffe08a" stopOpacity={0.5} />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="it5Vig" cx="0.5" cy="0.45" r="0.76">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.5} />
          </radialGradient>
        </defs>
        <g transform={`translate(${shx + shake} ${shy})`}>
          <StreetBg t={t} id="it5" warm={0.86} sunX={250} sunY={860} blur={3.2} />
          {/* sun flare */}
          <circle cx={860} cy={660} r={330} fill="url(#it5Flare)" style={{mixBlendMode: 'screen'}} />
          <rect x={520} y={654} width={680} height={12} rx={6} fill="#fff3cf" opacity={0.4} style={{mixBlendMode: 'screen'}} />

          {/* Imran (center-right, talking excitedly) */}
          <ellipse cx={664} cy={1690} rx={210} ry={28} fill="#000" opacity={0.3} />
          <g transform={`translate(${664 + Math.sin(t * 5.5) * 8} ${1676 - bounce}) rotate(${Math.sin(t * 5.5) * 2}) scale(1.24)`}>
            <Character look={cast.imranFriend} t={t} seed={11} act="talk" mood="happy" viseme={lip.viseme} open={lip.open} face={-1} lookX={0.8} />
          </g>
          {/* sweat sparkle / excitement marks */}
          <g opacity={0.8}>
            <Sparkle x={486} y={880} r={22 + 6 * Math.sin(t * 9)} />
            <Sparkle x={880} y={930} r={16 + 5 * Math.sin(t * 8 + 1)} o={0.8} rot={20} />
          </g>

          {/* Rafi-r kandha/peeth foreground (over-the-shoulder) - blurred */}
          <g style={{filter: 'blur(2.4px)'}}>
            <path d="M-120 1960 L-120 1400 Q20 1130 250 1150 Q440 1170 470 1400 L470 1960 Z" fill="#5e82a6" {...L} strokeWidth={14} />
            <path d="M60 1260 Q210 1420 400 1300" fill="none" stroke="#d9c27a" strokeWidth={44} opacity={0.9} />
            <circle cx={236} cy={1030} r={158} fill="#b97c55" {...L} strokeWidth={14} />
            <path d="M74 1030 Q64 860 236 858 Q408 860 398 1030 Q330 930 236 944 Q140 930 74 1030 Z" fill="#1a100c" {...L} strokeWidth={12} />
          </g>

          <DustMotes t={t} n={18} x={440} y={340} w={600} h={900} o={0.5} seed="it5-dust" up={18} />
        </g>
        <rect width={W} height={H} fill="url(#it5Vig)" />
      </svg>

      {/* "প্রেসে একটা খালি পোস্ট আছে!" (32.43-33.85) - boro bounce */}
      <PopWords
        t={t} words={[['প্রেসে', 32.41], ['একটা', 32.74], ['খালি', 33.04], ['পোস্ট', 33.2], ['আছে!', 33.52]]}
        size={88} color="#fff8ec" stroke={P4.line} strokeW={14} top={250} end={34.18} gap={14} shake={2} glow="rgba(255,205,110,0.6)"
      />
      {/* "আজই ইন্টারভিউ!" (34.22-35.12) - aro boro, sonali, bounce */}
      <PopWords
        t={t} words={[['আজই', 34.2], ['ইন্টারভিউ!', 34.56]]}
        size={118} color={P4.goldBright} stroke={P4.line} strokeW={16} top={262} end={35.95} gap={20} shake={5} glow="rgba(255,180,50,0.85)"
      />
    </AbsoluteFill>
  );
};

// ---- N3: extreme close-up on Rafi's eyes (slow-motion) ----
const EyesClose = ({t}: {t: number}) => {
  const zoom = 1 + 0.075 * ramp(t, 36.0, 36.95, 0, 1, Easing.out(Easing.quad));
  const widen = t < 37.15 ? 'surprised' : 'neutral';
  const glint = ramp(t, 36.45, 36.95, 0, 1, outCubic);
  const firm = ramp(t, 36.6, 36.95, 0, 1);
  const tremble = Math.sin(t * 34) * 2.2 * (1 - firm);
  return (
    <AbsoluteFill style={{opacity: ramp(t, 36.0, 36.14)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="ec5Glint" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
            <stop offset="0.4" stopColor="#ffd166" stopOpacity={0.7} />
            <stop offset="1" stopColor="#ffb938" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ec5Vig" cx="0.5" cy="0.5" r="0.72">
            <stop offset="0.42" stopColor="#000" stopOpacity={0} />
            <stop offset="0.8" stopColor="#000" stopOpacity={0.5} />
            <stop offset="1" stopColor="#000" stopOpacity={0.86} />
          </radialGradient>
          <linearGradient id="ec5Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b76a4a" />
            <stop offset="0.55" stopColor="#f2b26a" />
            <stop offset="1" stopColor="#ffe0a6" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ec5Bg)" />
        <g transform={`translate(${W / 2 + tremble} ${820}) scale(${zoom}) translate(${-W / 2} ${-820})`}>
          {/* huge face: eye region in the middle */}
          <g transform="translate(540 4350) scale(5.2)">
            <Character look={cast.rafi} t={t} seed={5} act="idle" mood={widen} viseme="rest" open={0} face={1} lookX={0.25} />
            {/* golden reflection in both eyes */}
            <g opacity={glint}>
              {[-52, 52].map((ex) => (
                <g key={ex}>
                  <circle cx={ex + 4} cy={-700} r={20} fill="url(#ec5Glint)" />
                  <circle cx={ex + 10} cy={-704} r={4.6} fill="#fffbe6" />
                  <path d={`M${ex - 6} -692 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3 l6 -3 Z`} fill="#fff8e0" opacity={0.9} />
                </g>
              ))}
            </g>
          </g>
          {/* soft warm glow on the face at resolve */}
          <ellipse cx={540} cy={760} rx={560} ry={420} fill="#ffe2a8" opacity={0.16 + 0.14 * firm} style={{mixBlendMode: 'screen'}} />
          {/* eye-line highlight sparkles */}
          {firm > 0.1 && (
            <g opacity={firm}>
              <Sparkle x={210} y={520} r={20 + 5 * Math.sin(t * 8)} o={0.85} />
              <Sparkle x={880} y={560} r={15 + 4 * Math.sin(t * 7 + 1)} o={0.8} rot={20} />
            </g>
          )}
        </g>
        <rect width={W} height={H} fill="url(#ec5Vig)" />
      </svg>
      {/* "আজই?" choto kampa (36.22-36.8) */}
      <PopWords t={t} words={[['আজই?', 36.2]]} size={96} color="#fff8ec" stroke="#16304f" strokeW={12} top={286} end={37.05} shake={8} glow="rgba(160,205,255,0.6)" />
      {/* "তাহলে দৌড়াতে হবে!" (37.27-38.43) */}
      <PopWords
        t={t} words={[['তাহলে', 37.25], ['দৌড়াতে', 37.64], ['হবে!', 38.02]]}
        size={104} color={P4.goldBright} stroke={P4.line} strokeW={15} top={270} end={38.54} shake={2} glow="rgba(255,180,50,0.8)"
      />
    </AbsoluteFill>
  );
};

// ---- N4: low-angle legs + dust ----
const LegsDust = ({t}: {t: number}) => {
  const lt = ramp(t, 36.95, 38.05, 0, 1);
  const drift = 80 * lt + Math.sin(t * 26) * 3;
  const puffs = (seed: string, x0: number) =>
    Array.from({length: 6}, (_, i) => {
      const ph = ((t - 36.95) * 1.9 + i * 0.17 + (seed === 'a' ? 0 : 0.42)) % 1;
      const px = x0 - 60 - ph * 240;
      const py = 1850 - ph * 150;
      const r = 24 + ph * 84;
      return <circle key={i} cx={px} cy={py} r={r} fill="#f2d9a8" opacity={(1 - ph) * 0.5} style={{filter: 'blur(8px)'}} />;
    });
  return (
    <AbsoluteFill style={{opacity: ramp(t, 36.92, 37.04)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="ld5Ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a88a72" />
            <stop offset="0.3" stopColor="#6a5c6a" />
            <stop offset="1" stopColor="#3a3344" />
          </linearGradient>
          <radialGradient id="ld5Flare" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
            <stop offset="0.4" stopColor="#ffe08a" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ld5Vig" cx="0.5" cy="0.45" r="0.74">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        {/* golden sky + sun (camera nicher dike, tai horizon niche) */}
        <DawnSky id="ld5" t={t} warm={1} sunX={840} sunY={400} sunR={165} />
        <circle cx={840} cy={400} r={420} fill="url(#ld5Flare)" style={{mixBlendMode: 'screen'}} />

        {/* horizon-er skyline / trees / pole / birds */}
        <g opacity={0.85}>
          {Array.from({length: 9}, (_, i) => {
            const r = (k: string) => random(`ld5-bld${i}-${k}`);
            const bw = 80 + r('w') * 110;
            const bh = 90 + r('h') * 190;
            const bx = i * 132 - 50 + r('x') * 30;
            return (
              <g key={i}>
                <rect x={bx} y={1150 - bh} width={bw} height={bh} fill={i % 2 ? '#6a5566' : '#5c4c60'} />
                {Array.from({length: 4}, (_, j) => (
                  <rect key={j} x={bx + 14 + (j % 2) * (bw * 0.45)} y={1150 - bh + 18 + Math.floor(j / 2) * 34} width={bw * 0.2} height={16} fill="#ffe2a8" opacity={0.35} />
                ))}
              </g>
            );
          })}
          {[70, 320, 1010].map((x, i) => (
            <g key={x} transform={`translate(${x} 1150)`}>
              <rect x={-9} y={-190} width={18} height={200} fill="#4a3d4a" />
              <ellipse cx={0} cy={-210 - i * 12} rx={92} ry={84} fill="#5a4752" />
              <ellipse cx={-52} cy={-165} rx={62} ry={52} fill="#66525c" />
            </g>
          ))}
          {/* electric pole + wire */}
          <rect x={1042} y={820} width={14} height={340} fill="#4a3d44" />
          <rect x={1002} y={850} width={96} height={10} rx={4} fill="#4a3d44" />
          <rect x={1012} y={884} width={76} height={9} rx={4} fill="#4a3d44" />
          <path d="M1002 856 Q560 930 0 880 M1090 858 Q760 900 560 902" fill="none" stroke="#4a3d44" strokeWidth={4} opacity={0.7} />
          {/* flying birds */}
          {[140, 610, 680].map((x, i) => (
            <path key={x} d={`M${x - 22} ${300 + i * 26} q11 -12 22 0 q11 -12 22 0`} fill="none" stroke="#5a4030" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
          ))}
        </g>

        {/* ground / road */}
        <rect x={0} y={1148} width={W} height={772} fill="url(#ld5Ground)" />
        <path d="M0 1148 H1080" stroke="#ffe2a8" strokeWidth={10} opacity={0.65} />
        <path d="M0 1650 H1080" stroke="#2c2836" strokeWidth={10} strokeDasharray="150 110" opacity={0.45} strokeDashoffset={t * 1300} />
        <ellipse cx={540} cy={1890} rx={520} ry={60} fill="#ffcf7a" opacity={0.18} style={{filter: 'blur(18px)'}} />

        {/* donjon low-angle-e samne theke doura (puro body, matha frame-er upore) */}
        <g style={{filter: 'blur(0.6px)'}}>
          {puffs('b', 800 + drift + 120)}
          {puffs('a', 205 + drift + 120)}
          <g transform={`translate(${760 + drift + 20} 1858) scale(1.9)`}>
            <Character look={cast.imranFriend} t={t + 0.08} seed={8} act="run" mood="happy" viseme="rest" open={0} face={1} />
          </g>
          <g transform={`translate(${205 + drift} 1870) scale(1.98)`}>
            <Character look={cast.rafi} t={t} seed={3} act="run" mood="neutral" viseme="rest" open={0} face={1} />
          </g>
        </g>

        {/* speed lines foreground */}
        {Array.from({length: 10}, (_, i) => {
          const yy = 1210 + i * 72;
          const xx = ((i * 211 - t * 1700) % 1400 + 1400) % 1400 - 200;
          return <path key={i} d={`M${xx} ${yy} h${160 + (i % 3) * 90}`} stroke="#fff3d6" strokeWidth={6} strokeLinecap="round" opacity={0.32} />;
        })}
        <rect width={W} height={H} fill="url(#ld5Vig)" />
        <rect width={W} height={H} fill="#ffb347" opacity={0.16} style={{mixBlendMode: 'soft-light'}} />
      </svg>
    </AbsoluteFill>
  );
};

// ---- N5: follow from behind - press building ahead ----
const FollowBehind = ({t}: {t: number}) => {
  const p = ramp(t, 38.03, 38.8, 0, 1, Easing.in(Easing.quad));
  const VX = 560;
  const VY = 900;
  const dash = (t * 1.25) % 1;
  return (
    <AbsoluteFill style={{opacity: ramp(t, 38.02, 38.14)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="fb5Road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9a8072" />
            <stop offset="0.3" stopColor="#655c70" />
            <stop offset="1" stopColor="#33304a" />
          </linearGradient>
          <radialGradient id="fb5Flare" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fffff0" stopOpacity={0.98} />
            <stop offset="0.3" stopColor="#ffe9a0" stopOpacity={0.7} />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="fb5Vig" cx="0.5" cy="0.5" r="0.74">
            <stop offset="0.42" stopColor="#000" stopOpacity={0} />
            <stop offset="0.82" stopColor="#000" stopOpacity={0.42} />
            <stop offset="1" stopColor="#000" stopOpacity={0.74} />
          </radialGradient>
        </defs>
        {/* golden sky */}
        <DawnSky id="fb5" t={t} warm={1} sunX={860} sunY={430} sunR={170} />
        {/* tree walls left/right flanking the road toward the vanishing point */}
        {[0, 1].map((side) => (
          <g key={side} transform={side ? `translate(${W} 0) scale(-1 1)` : undefined}>
            {[0, 1, 2, 3].map((i) => {
              const k = i / 3;
              const x = 60 + k * 380;
              const y = 720 + k * 420;
              const s = 0.45 + k * 1.1;
              return (
                <g key={i} transform={`translate(${x + Math.sin(t * 9 + i) * 4 * k} ${y}) scale(${s})`}>
                  <rect x={-16} y={-120} width={32} height={150} fill="#3a3340" />
                  <ellipse cx={0} cy={-200} rx={120} ry={104} fill="#4a4256" />
                  <ellipse cx={-60} cy={-150} rx={76} ry={60} fill="#564c62" />
                </g>
              );
            })}
          </g>
        ))}
        {/* press building at the vanishing point (grows as we approach) */}
        <ellipse cx={VX} cy={VY - 70} rx={170} ry={130} fill="#ffe9b0" opacity={0.3} style={{filter: 'blur(16px)'}} />
        <PressBuilding x={VX} y={VY + 8} s={0.3 + 0.12 * p} lit={0.9} />
        {/* road trapezoid */}
        <path d={`M${VX - 26} ${VY} L${VX + 26} ${VY} L1320 1920 L-240 1920 Z`} fill="url(#fb5Road)" />
        <path d={`M${VX - 26} ${VY} L-240 1920 M${VX + 26} ${VY} L1320 1920`} stroke="#ffe2b0" strokeWidth={8} opacity={0.55} />
        {/* flowing centre dashes (perspective) */}
        {Array.from({length: 7}, (_, i) => {
          const z = (i / 7 + dash) % 1;
          const y = VY + Math.pow(z, 1.9) * 1020;
          const w = 6 + z * 54;
          const len = 10 + z * 150;
          return <path key={i} d={`M${VX} ${y} V${y + len}`} stroke="#fff3d6" strokeWidth={w} strokeLinecap="round" opacity={0.5} />;
        })}
        {/* side verges */}
        <path d={`M${VX - 26} ${VY} L-240 1920 L-400 1920 L${VX - 60} ${VY} Z`} fill="#3d4258" opacity={0.0} />

        {/* radial speed lines from vanishing point */}
        <g opacity={0.28 + 0.25 * p} stroke="#fff3d6" strokeLinecap="round">
          {Array.from({length: 26}, (_, i) => {
            const a = (i / 26) * Math.PI * 2 + 0.12;
            const r0 = 300 + ((t * 800 + i * 37) % 160);
            const r1 = r0 + 160 + (i % 4) * 60;
            return (
              <line key={i} x1={VX + Math.cos(a) * r0} y1={VY + Math.sin(a) * r0 * 0.9} x2={VX + Math.cos(a) * r1} y2={VY + Math.sin(a) * r1 * 0.9} strokeWidth={7 - (i % 3) * 2} />
            );
          })}
        </g>

        {/* two runners from behind */}
        {(() => {
          const rx = 452 - 20 * p;
          const ix = 652 + 18 * p;
          return (
            <g>
              {Array.from({length: 5}, (_, i) => {
                const ph = ((t - 38.02) * 1.8 + i * 0.2) % 1;
                return (
                  <g key={i}>
                    <circle cx={rx - 10 - ph * 150} cy={1600 + ph * 130} r={24 + ph * 80} fill="#f2d9a8" opacity={(1 - ph) * 0.45} style={{filter: 'blur(6px)'}} />
                    <circle cx={ix + 20 - ph * 140} cy={1540 + ph * 130} r={22 + ph * 72} fill="#f2d9a8" opacity={(1 - ph) * 0.42} style={{filter: 'blur(6px)'}} />
                  </g>
                );
              })}
              <BackRunner x={ix} y={1510} s={0.6 - 0.04 * p} t={t} seed={1.7} shirt={cast.imranFriend.top} bottom={cast.imranFriend.bottom} bag={false} />
              <BackRunner x={rx} y={1584} s={0.68 - 0.04 * p} t={t} seed={0} shirt={cast.rafi.top} bottom={cast.rafi.bottom} bag />
            </g>
          );
        })()}

        {/* sun flare */}
        <circle cx={850} cy={480} r={430} fill="url(#fb5Flare)" style={{mixBlendMode: 'screen'}} />
        <rect x={380} y={470} width={760} height={16} rx={8} fill="#fff8dc" opacity={0.5} style={{mixBlendMode: 'screen'}} />
        <path d="M850 300 V660 M670 480 H1030" stroke="#fff8dc" strokeWidth={7} opacity={0.55} />
        {/* foreground radial blur (CSS blur vignette feel) */}
        <rect width={W} height={H} fill="url(#fb5Vig)" />
        <rect width={W} height={H} fill="#ffbf5e" opacity={0.18} style={{mixBlendMode: 'soft-light'}} />
      </svg>
    </AbsoluteFill>
  );
};

// ---- N6: tight shot of running Rafi (sweat, golden peak) ----
const RunFace = ({t}: {t: number}) => {
  const lip = lipAt(t, 'rafi');
  const shx = Math.sin(t * 14) * 3.5;
  const shy = Math.sin(t * 28) * 3;
  const zoom = 1.02 + 0.06 * ramp(t, 38.85, 42.2, 0, 1);
  return (
    <AbsoluteFill style={{opacity: ramp(t, 38.78, 38.92)}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="rf5Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" />
            <stop offset="0.45" stopColor="#ffb04e" />
            <stop offset="1" stopColor="#e87a3a" />
          </linearGradient>
          <radialGradient id="rf5Halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
            <stop offset="0.4" stopColor="#ffe08a" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="rf5Vig" cx="0.5" cy="0.45" r="0.74">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#5a2400" stopOpacity={0.5} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#rf5Bg)" />
        {/* blurred moving trees / horizon (speed) */}
        <g opacity={0.55} style={{filter: 'blur(5px)'}}>
          {Array.from({length: 6}, (_, i) => {
            const xx = ((i * 260 - t * 1300) % 1560 + 1560) % 1560 - 240;
            return (
              <g key={i} transform={`translate(${xx} ${980 + (i % 2) * 40})`}>
                <rect x={-18} y={-90} width={36} height={160} fill="#8a4a2a" />
                <ellipse cx={0} cy={-160} rx={130} ry={116} fill="#9a5a2e" />
                <ellipse cx={-70} cy={-100} rx={84} ry={70} fill="#a8683a" />
              </g>
            );
          })}
        </g>
        {/* ground band rushing */}
        <rect x={0} y={1250} width={W} height={240} fill="#8a5a3a" opacity={0.85} />
        <path d="M0 1300 H1080" stroke="#ffe2a8" strokeWidth={10} opacity={0.6} />
        {Array.from({length: 10}, (_, i) => {
          const yy = 1310 + (i % 4) * 46;
          const xx = ((random(`rf5-sl${i}`) * 1500 - t * 1900) % 1500 + 1500) % 1500 - 220;
          return <path key={i} d={`M${xx} ${yy} h${150 + random(`rf5-ln${i}`) * 190}`} stroke="#fff3d6" strokeWidth={8} strokeLinecap="round" opacity={0.5} />;
        })}

        <g transform={`translate(${W / 2 + shx} ${600 + shy}) scale(${zoom}) translate(${-W / 2} ${-600})`}>
          {/* golden halo behind Rafi */}
          <circle cx={540} cy={420} r={560} fill="url(#rf5Halo)" opacity={0.85} style={{mixBlendMode: 'screen'}} />
          <g transform="translate(536 1790) scale(1.86)">
            <Character look={cast.rafi} t={t} seed={5} act="run" mood="neutral" viseme={lip.viseme} open={lip.open} face={1} lookX={0.35} />
          </g>
          {/* sweat flying off the face */}
          {Array.from({length: 7}, (_, i) => {
            const ph = (t * 2.1 + i * 0.31) % 1;
            const sx = 700 + i * 6 - ph * (160 + i * 20);
            const sy = 400 + i * 34 - Math.sin(ph * Math.PI) * 120 + ph * ph * 260;
            return <ellipse key={i} cx={sx} cy={sy} rx={7} ry={12} fill="#eaf6ff" opacity={(1 - ph) * 0.9} transform={`rotate(${-30 - ph * 40} ${sx} ${sy})`} />;
          })}
          {/* sweat beads on the temple/cheek */}
          <ellipse cx={420} cy={430} rx={9} ry={17} fill="#eaf6ff" opacity={0.85} />
          <path d="M420 430 q-8 22 0 30 q9 -10 0 -30" fill="#d6ecff" opacity={0.8} />
          <ellipse cx={712} cy={520} rx={7} ry={13} fill="#eaf6ff" opacity={0.75} />
          {/* motion streaks past the head */}
          {Array.from({length: 8}, (_, i) => (
            <path key={i} d={`M${((i * 190 - t * 1700) % 1400 + 1400) % 1400 - 160} ${330 + i * 62} h${110 + (i % 3) * 70}`} stroke="#fff8e0" strokeWidth={8} strokeLinecap="round" opacity={0.42} />
          ))}
          {/* rim-light on hair/shoulder */}
          <path d="M760 260 Q900 420 850 640" fill="none" stroke="#fff3cf" strokeWidth={12} opacity={0.45} strokeLinecap="round" />
        </g>
        {/* golden peak overlay */}
        <rect width={W} height={H} fill="#ffd166" opacity={0.22} style={{mixBlendMode: 'soft-light'}} />
        <rect width={W} height={H} fill="url(#rf5Vig)" />
      </svg>
    </AbsoluteFill>
  );
};

export const NewsScene = ({t, showText = true}: {t: number; showText?: boolean}) => {
  if (t < 27.3 || t > 42.22) return null;
  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      {t < 31.42 && <ImranEntry t={t} />}
      {t >= 31.4 && t < 36.02 && <ImranTalk t={t} />}
      {t >= 36.0 && t < 36.97 && <EyesClose t={t} />}
      {t >= 36.92 && t < 38.06 && <LegsDust t={t} />}
      {t >= 38.02 && t < 38.8 && <FollowBehind t={t} />}
      {t >= 38.78 && <RunFace t={t} />}

      {/* "মা, দোয়া করো!" - doura-r puro shot jure sonali boro text (38.8-41.55) */}
      {showText && (
        <PopWords
          t={t} words={[['মা,', 38.78], ['দোয়া', 39.56], ['করো!', 40.8]]}
          size={122} color={P4.goldBright} stroke={P4.line} strokeW={17} top={252} end={42.12} gap={24} shake={4}
          glow="rgba(255,170,40,0.95)"
        />
      )}
    </AbsoluteFill>
  );
};

export {outBack, inOut};
