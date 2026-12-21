import {AbsoluteFill, Easing, random} from 'remotion';
import {Character} from '../Character';
import {cast, C} from '../theme';
import {H, inOut, outBack, outCubic, P4, ramp, W} from '../reel-4/common';
import {BusFront5, DawnSky, FogBank, p5font as FONT, p5line as L} from './Scenery5';
import {PopWords, redWhite} from './TextFx';

// ============================================================
// HOOK (0.0 - 6.35s)
//   Shot 1  0.00-2.55 : vor-er kuyashay bus stand wide, dure theke bus headlight jole ashe (push-in)
//   Shot 2  2.55-4.45 : bus-er dora-e bhir-er close-up, Rafi buke ticket chepe dhuke
//   Shot 3  4.45-6.35 : conductor hat diye dorja bondho korche, Rafi baire -> freeze + desaturate
// ============================================================

// ---- Shot 1: wide bus stand at dawn ----
const WideStand = ({t}: {t: number}) => {
  const push = ramp(t, 0, 2.6, 0, 1, inOut);
  const zoom = 1 + 0.12 * push;
  const busP = ramp(t, 0.12, 2.6, 0, 1, Easing.out(Easing.quad));
  const busX = 752 - 34 * busP + Math.sin(t * 23) * 2 * busP;
  const busY = 1244 + 78 * busP;
  const busS = 0.24 + 0.72 * busP;
  const lights = ramp(t, 0.25, 0.9);
  const flare = 0.55 + 0.45 * Math.sin(t * 9) * 0.3 + 0.25 * lights;
  const fx = busX - 124 * busS;
  const fy = busY - 104 * busS;
  const fx2 = busX + 124 * busS;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <defs>
        <linearGradient id="hk5Road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4357" />
          <stop offset="0.5" stopColor="#2b3346" />
          <stop offset="1" stopColor="#1a2030" />
        </linearGradient>
        <linearGradient id="hk5Shed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d8fa6" />
          <stop offset="1" stopColor="#3d4c62" />
        </linearGradient>
        <radialGradient id="hk5Flare" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
          <stop offset="0.3" stopColor="#ffe08a" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="hk5LampGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity={0.85} />
          <stop offset="0.4" stopColor="#ffc76a" stopOpacity={0.3} />
          <stop offset="1" stopColor="#ffc76a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="hk5Vig" cx="0.5" cy="0.45" r="0.72">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#040812" stopOpacity={0.62} />
        </radialGradient>
      </defs>

      <g transform={`translate(${W / 2} ${920}) scale(${zoom}) translate(${-W / 2} ${-920})`}>
        <DawnSky id="hk5" t={t} warm={0} sunX={770} sunY={1060} sunR={130} />

        {/* far town silhouette */}
        {Array.from({length: 14}, (_, i) => {
          const r = (k: string) => random(`hk5-far-${i}-${k}`);
          const bw = 70 + r('w') * 90;
          const bh = 60 + r('h') * 150;
          const bx = i * 84 - 40;
          return (
            <g key={i}>
              <rect x={bx} y={1230 - bh} width={bw} height={bh + 60} fill="#2a3d5e" opacity={0.72} />
              {r('win') < 0.7 && <rect x={bx + bw * 0.3} y={1230 - bh + 20} width={14} height={16} fill="#ffd98a" opacity={0.55} />}
            </g>
          );
        })}

        {/* ground / road / footpath */}
        <rect x={-100} y={1260} width={W + 200} height={10} fill="#1e2a42" />
        <rect x={-100} y={1270} width={W + 200} height={120} fill="#4c576b" />
        <rect x={-100} y={1390} width={W + 200} height={640} fill="url(#hk5Road)" />
        <path d="M-100 1390 H1180" stroke="#8a96aa" strokeWidth={6} opacity={0.5} />
        {/* road perspective lane + dashes */}
        <path d="M540 1390 L470 1920 M540 1390 L610 1920" stroke="#c9d2e0" strokeWidth={7} opacity={0.22} />
        <path d="M120 1510 H960" stroke="#e8eef7" strokeWidth={12} strokeDasharray="90 70" opacity={0.38} />

        {/* ---- bus stop shed (right) ---- */}
        <g>
          <rect x={742} y={884} width={14} height={316} fill="#263447" {...L} strokeWidth={7} />
          <rect x={1014} y={884} width={14} height={316} fill="#263447" {...L} strokeWidth={7} />
          <path d="M716 900 L786 846 L1012 846 L1066 900 Z" fill="url(#hk5Shed)" {...L} strokeWidth={10} />
          <path d="M750 888 L802 852 L1010 852 L1046 888 Z" fill="#a9b9cc" opacity={0.25} />
          {/* bench */}
          <rect x={790} y={1112} width={200} height={18} rx={8} fill="#6b4a30" {...L} strokeWidth={7} />
          <rect x={790} y={1076} width={200} height={16} rx={8} fill="#7d583a" {...L} strokeWidth={7} />
          <path d="M812 1130 V1200 M968 1130 V1200" stroke="#2a1b12" strokeWidth={12} strokeLinecap="round" />
          {/* back wall tin */}
          <rect x={766} y={966} width={250} height={150} fill="#35465c" opacity={0.55} />
          <path d="M766 1006 H1016 M766 1046 H1016 M766 1086 H1016" stroke="#243247" strokeWidth={6} opacity={0.7} />
        </g>

        {/* ---- bus stop sign pole (left) ---- */}
        <g>
          <rect x={436} y={1020} width={14} height={330} fill="#263447" {...L} strokeWidth={7} />
          <rect x={356} y={962} width={176} height={86} rx={14} fill="#2f7a52" {...L} strokeWidth={9} />
          <text x={444} y={1019} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff3d0">
            বাস স্ট্যান্ড
          </text>
          <circle cx={443} cy={928} r={36} fill="#ffd166" {...L} strokeWidth={8} />
          {/* bus icon on round sign */}
          <rect x={421} y={912} width={44} height={26} rx={6} fill="#2e1d16" />
          <rect x={427} y={917} width={12} height={9} rx={2} fill="#ffd166" />
          <rect x={444} y={917} width={12} height={9} rx={2} fill="#ffd166" />
          <circle cx={430} cy={940} r={5} fill="#2e1d16" />
          <circle cx={456} cy={940} r={5} fill="#2e1d16" />
        </g>

        {/* ---- lamp post + pool of light ---- */}
        <g>
          <circle cx={330} cy={846} r={170} fill="url(#hk5LampGlow)" opacity={0.8} />
          <rect x={322} y={832} width={12} height={500} fill="#1d293d" {...L} strokeWidth={6} />
          <path d="M328 838 Q350 800 392 812" fill="none" stroke="#1d293d" strokeWidth={12} strokeLinecap="round" />
          <ellipse cx={398} cy={814} rx={22} ry={10} fill="#ffe9b0" {...L} strokeWidth={5} />
        </g>

        {/* ---- trees (left) ---- */}
        {[[70, 1180, 1.05], [140, 1220, 0.8], [1040, 1210, 0.9]].map(([tx, ty, ts], i) => (
          <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}>
            <rect x={-14} y={-90} width={28} height={110} fill="#1d2a3c" />
            <ellipse cx={0} cy={-150} rx={96} ry={78} fill="#22344a" />
            <ellipse cx={-60} cy={-112} rx={62} ry={48} fill="#263b52" />
            <ellipse cx={58} cy={-116} rx={58} ry={46} fill="#1f3146" />
          </g>
        ))}

        {/* fog behind the bus */}
        <FogBank t={t} y={1130} h={130} o={0.6} seed="hk5-fogB" n={6} speed={16} />

        {/* ---- approaching bus ---- */}
        <BusFront5 x={busX} y={busY} s={busS} t={t} lights={lights} />
        {/* headlight lens flare (screen-ish, local around bus) */}
        <g opacity={0.85 * lights} style={{mixBlendMode: 'screen'}}>
          <circle cx={fx} cy={fy} r={150 * busS} fill="url(#hk5Flare)" />
          <circle cx={fx2} cy={fy} r={150 * busS} fill="url(#hk5Flare)" />
          {/* anamorphic streak */}
          <rect x={fx - 420 * busS - 60 * flare} y={fy - 9} width={900 * busS + 120 * flare} height={18} rx={9} fill="#ffe9b0" opacity={0.5} />
          <path d={`M${fx - 230 * busS} ${fy} H${fx + 230 * busS} M${fx} ${fy - 170 * busS} V${fy + 170 * busS}`} stroke="#fff6da" strokeWidth={5} opacity={0.7} />
          {/* small ghost flares along the axis */}
          <circle cx={fx + 300 * busS} cy={fy + 70 * busS} r={26 * busS} fill="#9fd0ff" opacity={0.4} />
          <circle cx={fx + 420 * busS} cy={fy + 110 * busS} r={14 * busS} fill="#ffc7a0" opacity={0.35} />
          <circle cx={fx2 - 280 * busS} cy={fy - 60 * busS} r={18 * busS} fill="#ffe9b0" opacity={0.35} />
        </g>

        {/* fog in front (floor level) */}
        <FogBank t={t} y={1360} h={170} o={0.55} seed="hk5-fogF" n={7} speed={30} />
        <rect x={-200} y={1500} width={W + 400} height={520} fill="#dfe9f5" opacity={0.1} style={{filter: 'blur(30px)'}} />
      </g>

      {/* cinematic vignette + cold grade */}
      <rect width={W} height={H} fill="#0d2244" opacity={0.14} style={{mixBlendMode: 'soft-light'}} />
      <rect width={W} height={H} fill="url(#hk5Vig)" />
      <rect width={W} height={H} fill="#000" opacity={1 - ramp(t, 0.02, 0.5)} />
    </svg>
  );
};

// ---- Shot 2: crowd pushing at the bus door (close-up, handheld) ----
const CrowdBack = ({x, y, s = 1, col, hair = '#1b1210', sway = 0, dupatta}: {
  x: number; y: number; s?: number; col: string; hair?: string; sway?: number; dupatta?: string;
}) => (
  <g transform={`translate(${x + sway} ${y}) scale(${s})`}>
    <path d="M-132 260 Q-140 60 -64 22 Q0 -8 64 22 Q140 60 132 260 Z" fill={col} {...L} strokeWidth={9} />
    {dupatta && <path d="M-104 70 Q0 118 104 70 L116 150 Q0 200 -116 150 Z" fill={dupatta} opacity={0.9} {...L} strokeWidth={6} />}
    <circle cx={0} cy={-58} r={82} fill="#a9744e" {...L} strokeWidth={9} />
    <path d="M-84 -62 Q-90 -156 0 -156 Q90 -156 84 -62 Q56 -110 0 -104 Q-56 -110 -84 -62 Z" fill={hair} {...L} strokeWidth={8} />
    {hair === '#1b1210' && <circle cx={8} cy={-164} r={30} fill={hair} {...L} strokeWidth={7} />}
  </g>
);

const CrowdDoor = ({t}: {t: number}) => {
  const shx = Math.sin(t * 13.1) * 7 + Math.sin(t * 33.7) * 3;
  const shy = Math.cos(t * 11.3) * 6 + Math.sin(t * 27.1) * 2;
  const jostle = (i: number) => Math.sin(t * (8.3 + i) + i * 1.9) * 7;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <defs>
        <linearGradient id="hk5BusBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d24a38" />
          <stop offset="1" stopColor="#8f2822" />
        </linearGradient>
        <linearGradient id="hk5DoorGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe7b0" />
          <stop offset="0.55" stopColor="#f2b25e" />
          <stop offset="1" stopColor="#a8642e" />
        </linearGradient>
        <radialGradient id="hk5DoorVig" cx="0.5" cy="0.42" r="0.72">
          <stop offset="0.5" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#0b0604" stopOpacity={0.72} />
        </radialGradient>
        <filter id="hk5Dof" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <g transform={`translate(${shx} ${shy})`}>
        {/* blurred background: bus side + glowing doorway */}
        <g filter="url(#hk5Dof)">
          <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="#6e2a20" />
          <rect x={-60} y={300} width={1180} height={1300} fill="url(#hk5BusBody)" />
          <path d="M-60 520 H700" stroke="#f6e7c4" strokeWidth={44} opacity={0.85} />
          <path d="M-60 580 H700" stroke="#2f8f5b" strokeWidth={44} opacity={0.85} />
          {/* open door with warm interior */}
          <rect x={520} y={330} width={640} height={1220} rx={40} fill="url(#hk5DoorGlow)" />
          <rect x={620} y={420} width={300} height={430} rx={22} fill="#7a5a3a" opacity={0.55} />
          <rect x={960} y={420} width={140} height={430} rx={22} fill="#5d4530" opacity={0.55} />
          {/* grab rail */}
          <path d="M640 700 V1280 M860 700 V1280" stroke="#4a3a2c" strokeWidth={26} strokeLinecap="round" />
          <rect x={470} y={300} width={40} height={1260} fill="#b33b2c" />
          {/* step */}
          <rect x={500} y={1290} width={660} height={54} rx={14} fill="#3a2c22" />
        </g>
        {/* warm glow bloom from doorway */}
        <ellipse cx={810} cy={860} rx={520} ry={620} fill="#ffcf7a" opacity={0.28} style={{mixBlendMode: 'screen'}} />

        {/* foreground crowd (back views) */}
        <CrowdBack x={60 + 0} y={1040} s={1.05} col="#8a4a52" hair="#181010" sway={jostle(0)} dupatta="#e0a54a" />
        <CrowdBack x={260} y={1160} s={0.95} col="#3f6a8e" hair="#20140f" sway={jostle(1)} />
        <CrowdBack x={1010} y={1000} s={1.1} col="#5c7a4a" hair="#141010" sway={jostle(2)} />
        <CrowdBack x={900} y={1210} s={0.82} col="#b9775a" hair="#1b1210" sway={jostle(3)}/>
        <CrowdBack x={130} y={1400} s={1.25} col="#44506e" hair="#191110" sway={jostle(4)} />
        <CrowdBack x={960} y={1470} s={1.2} col="#7a3c34" hair="#141010" sway={jostle(5)} />

        {/* Rafi pushing through, ticket pressed on chest */}
        <g transform={`translate(${548 + Math.sin(t * 7.5) * 6} ${1668 + Math.abs(Math.sin(t * 7.5)) * -6}) rotate(${-3 + Math.sin(t * 7.5) * 1.4})`}>
          <Character look={cast.rafi} t={t} seed={7} act="chest" mood="tired" viseme="rest" open={0} face={1} lookX={0.5} />
          {/* extra pushing arm (left, reaching toward the door) */}
          <g transform={`rotate(${Math.sin(t * 9) * 5} 84 -505)`}>
            <path d="M84 -505 Q190 -560 266 -488" fill="none" stroke={C.line} strokeWidth={46} strokeLinecap="round" />
            <path d="M84 -505 Q190 -560 266 -488" fill="none" stroke="#7ea6c9" strokeWidth={32} strokeLinecap="round" />
            <circle cx={276} cy={-480} r={27} fill={cast.rafi.skin} {...L} strokeWidth={6} />
          </g>
          {/* sweat drops */}
          <ellipse cx={-108} cy={-760} rx={7} ry={11} fill="#dff1ff" opacity={0.85} />
          <ellipse cx={-142} cy={-736} rx={5} ry={8} fill="#dff1ff" opacity={0.7} />
          {/* effort lines */}
          <path d="M-190 -690 l-34 -14 M-186 -650 l-40 4" stroke="#fff6e4" strokeWidth={7} strokeLinecap="round" opacity={0.65} />
        </g>

        {/* extra foreground shoulders framing bottom corners */}
        <path d="M-40 1700 Q80 1560 250 1640 L230 1980 H-40 Z" fill="#2c3448" {...L} strokeWidth={10} />
        <path d="M1120 1680 Q980 1580 840 1660 L860 1980 H1120 Z" fill="#3c2c2c" {...L} strokeWidth={10} />
      </g>

      <rect width={W} height={H} fill="url(#hk5DoorVig)" />
    </svg>
  );
};

// ---- Shot 3: conductor shuts the door, freeze on Rafi ----
const DoorClose = ({t}: {t: number}) => {
  // freeze at 5.5s
  const tf = Math.min(t, 5.5);
  const fr = ramp(t, 5.5, 5.95);
  const zoom = 1 + 0.16 * ramp(t, 5.5, 6.35, 0, 1, outCubic);
  const focus = {x: 700, y: 860};
  const close = ramp(tf, 4.5, 5.38, 0, 1, inOut);
  const reach = ramp(tf, 4.5, 4.86, 0, 1, outCubic);
  const impact = Math.exp(-Math.max(0, t - 5.4) * 9) * (t > 5.4 ? 1 : 0);
  const shx = Math.sin(t * 41) * 5 * impact + Math.sin(t * 29) * 2.2 * (1 - fr) + Math.sin(t * 13) * 5 * fr;
  const shy = Math.cos(t * 37) * 4 * impact + Math.cos(t * 17) * 3 * fr;
  const rafiMood = tf < 5.15 ? 'surprised' : 'sad';

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <defs>
        <linearGradient id="hk5dWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35507a" />
          <stop offset="1" stopColor="#1a2a44" />
        </linearGradient>
        <linearGradient id="hk5dInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2a6" />
          <stop offset="0.6" stopColor="#e6a655" />
          <stop offset="1" stopColor="#9c5c2c" />
        </linearGradient>
        <linearGradient id="hk5dPanel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2553f" />
          <stop offset="1" stopColor="#a83028" />
        </linearGradient>
        <linearGradient id="hk5dGlass" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#2b445f" />
          <stop offset="0.6" stopColor="#466a8e" />
          <stop offset="1" stopColor="#22344c" />
        </linearGradient>
        <radialGradient id="hk5dVig" cx="0.5" cy="0.45" r="0.72">
          <stop offset="0.45" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.62 + 0.25 * fr} />
        </radialGradient>
      </defs>

      <g style={{filter: `grayscale(${0.78 * fr}) saturate(${1 - 0.35 * fr}) contrast(${1 + 0.08 * fr})`}}>
        <g transform={`translate(${shx} ${shy}) translate(${focus.x} ${focus.y}) scale(${zoom}) translate(${-focus.x} ${-focus.y})`}>
          {/* background: dawn sky + far stand, right side */}
          <rect width={W} height={H} fill="url(#hk5dWall)" />
          <FogBank t={t} y={520} h={160} o={0.45} seed="hk5d-fog" n={5} speed={14} />
          <rect x={0} y={1220} width={W} height={700} fill="#2b3346" />
          <path d="M0 1220 H1080" stroke="#77839a" strokeWidth={8} opacity={0.5} />

          {/* ---- bus side close-up (left 0..640) ---- */}
          <rect x={-40} y={250} width={700} height={1330} fill="url(#hk5dPanel)" {...L} strokeWidth={12} />
          <rect x={-40} y={330} width={700} height={46} fill="#f6e7c4" {...L} strokeWidth={8} />
          <rect x={-40} y={376} width={700} height={44} fill="#2f8f5b" {...L} strokeWidth={8} />
          {/* window left of door */}
          <rect x={20} y={480} width={150} height={300} rx={22} fill="url(#hk5dGlass)" {...L} strokeWidth={9} />
          <path d="M40 494 l60 0 l-40 82 l-30 0 Z" fill="#dff0ff" opacity={0.25} />
          {/* roof line */}
          <rect x={-40} y={210} width={720} height={60} rx={16} fill="#f4e4c2" {...L} strokeWidth={10} />

          {/* door frame + opening */}
          <rect x={230} y={440} width={330} height={1040} rx={26} fill="#2a1712" {...L} strokeWidth={12} />
          {/* warm interior */}
          <rect x={250} y={460} width={290} height={1000} rx={12} fill="url(#hk5dInterior)" />
          {/* interior hints: seats + rail + steps */}
          <rect x={270} y={520} width={120} height={300} rx={22} fill="#6d4a2c" opacity={0.6} />
          <rect x={400} y={520} width={120} height={300} rx={22} fill="#7d5734" opacity={0.55} />
          <path d="M320 480 V1220 M470 480 V1220" stroke="#4a3a2c" strokeWidth={16} strokeLinecap="round" />
          <rect x={250} y={1300} width={290} height={44} fill="#3a2a20" />
          <rect x={250} y={1380} width={290} height={70} fill="#2c211a" />
          <text x={300} y={770} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#7a4a20" opacity={0.7} transform="rotate(-90 300 770)">
            সিট নাই
          </text>

          {/* sliding door leaf: close=0 -> open (x 520..820), close=1 -> covers opening (x 232..532) */}
          <g transform={`translate(${-288 * close} 0)`}>
            <rect x={522} y={452} width={300} height={1020} rx={18} fill="url(#hk5dPanel)" {...L} strokeWidth={12} />
            <rect x={552} y={500} width={240} height={420} rx={20} fill="url(#hk5dGlass)" {...L} strokeWidth={9} />
            <path d="M572 516 l80 0 l-52 108 l-40 0 Z" fill="#dff0ff" opacity={0.24} />
            <rect x={560} y={960} width={224} height={36} fill="#f6e7c4" {...L} strokeWidth={7} />
            <rect x={560} y={996} width={224} height={34} fill="#2f8f5b" {...L} strokeWidth={7} />
            {/* handle */}
            <rect x={540} y={1060} width={22} height={150} rx={11} fill="#f1e6cf" {...L} strokeWidth={7} />
            <rect x={552} y={1350} width={240} height={90} rx={14} fill="#8f2822" {...L} strokeWidth={9} />
          </g>

          {/* conductor's arm pulling the door shut */}
          <g opacity={reach}>
            <path d={`M${120 + 60 * close} ${700 - 30 * (1 - close)} Q${250} ${640 - 40 * close} ${(560 - 288 * close) + 10} ${1136 + 60 * reach}`} fill="none" stroke={C.line} strokeWidth={68} strokeLinecap="round" />
            <path d={`M${120 + 60 * close} ${700 - 30 * (1 - close)} Q${250} ${640 - 40 * close} ${(560 - 288 * close) + 10} ${1136 + 60 * reach}`} fill="none" stroke="#f2efe6" strokeWidth={52} strokeLinecap="round" />
            {/* hand gripping handle */}
            <g transform={`translate(${(560 - 288 * close) + 8} ${1100 + 60 * reach}) rotate(${-8 + 16 * close})`}>
              <rect x={-38} y={-34} width={76} height={30} rx={15} fill="#c99468" {...L} strokeWidth={8} />
              <rect x={-38} y={-6} width={82} height={30} rx={15} fill="#c99468" {...L} strokeWidth={8} />
              <rect x={-36} y={22} width={74} height={30} rx={15} fill="#c99468" {...L} strokeWidth={8} />
              <rect x={-46} y={-36} width={34} height={92} rx={16} fill="#c99468" {...L} strokeWidth={8} />
            </g>
          </g>

          {/* speed lines when the door slams */}
          {impact > 0.02 && (
            <g opacity={impact} stroke="#fff3cf" strokeWidth={8} strokeLinecap="round">
              <path d={`M${232 - 30} 500 l-60 -20 M${232 - 30} 900 l-70 0 M${232 - 30} 1300 l-60 24`} />
            </g>
          )}

          {/* ---- Rafi outside the door ---- */}
          <g transform={`translate(742 ${1656}) scale(1.16)`}>
            <Character look={cast.rafi} t={tf} seed={5} act="chest" mood={rafiMood} viseme="rest" open={0} face={-1} lookX={1} />
          </g>
          {/* frozen shock marks */}
          {fr > 0.05 && (
            <g opacity={fr}>
              <path d="M596 574 l-26 -34 M636 552 l-8 -42 M676 560 l16 -38" stroke="#fff8ec" strokeWidth={9} strokeLinecap="round" />
            </g>
          )}
          {/* small dust motes in the cold light */}
          {Array.from({length: 12}, (_, i) => {
            const r = (k: string) => random(`hk5d-d${i}-${k}`);
            const px = 620 + r('x') * 380 + Math.sin(t * 0.7 + i) * 14;
            const py = 340 + ((r('y') * 700 + t * 22) % 700);
            return <circle key={i} cx={px} cy={py} r={2 + r('r') * 3} fill="#ffe9b0" opacity={0.3 + 0.3 * Math.sin(t * 1.4 + i)} />;
          })}
        </g>
      </g>

      {/* cold blue freeze tint + vignette */}
      <rect width={W} height={H} fill="#16305c" opacity={0.2 * fr} style={{mixBlendMode: 'soft-light'}} />
      <rect width={W} height={H} fill="#0a1424" opacity={0.18 * fr} />
      <rect width={W} height={H} fill="url(#hk5dVig)" />
    </svg>
  );
};

export const HookScene = ({t}: {t: number}) => {
  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      {t < 2.55 && <WideStand t={t} />}
      {t >= 2.55 && t < 4.45 && <CrowdDoor t={t} />}
      {t >= 4.45 && <DoorClose t={t} />}

      {/* ---- big texts (screen space) ---- */}
      {/* "ভোর ৫:৪০..." - shada pop-in (1.21-2.30) */}
      <PopWords t={t} words={[['ভোর', 1.2], ['৫:৪০...', 1.48]]} size={122} color="#fff8ec" stroke="#14233e" strokeW={12} top={300} end={2.52} glow="rgba(180,215,255,0.6)" />
      {/* "প্রথম বাস এসে গেছে..." (2.72-3.72) */}
      <PopWords t={t} words={[['প্রথম', 2.7], ['বাস', 3.04], ['এসে', 3.21], ['গেছে...', 3.38]]} size={98} color={P4.goldBright} stroke={P4.line} strokeW={14} top={276} end={4.42} shake={5} />
      {/* "কিন্তু রাফির জায়গা হলো না!" (4.10-5.52) - lal-shada, shake */}
      {/* text-er pichone halka kalo gradient, jate lal text bus-er lal panel-er upor bhalo bhabe uthe */}
      {t >= 4.04 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 560, background: 'linear-gradient(180deg, rgba(3,6,12,0.82) 0%, rgba(3,6,12,0.46) 52%, rgba(3,6,12,0) 100%)', opacity: ramp(t, 4.04, 4.28)}} />
      )}
      <PopWords
        t={t} words={[['কিন্তু', 4.08], ['রাফির', 4.42], ['জায়গা', 4.73], ['হলো', 5.05], ['না!', 5.2]]}
        size={86} color={redWhite.color} stroke={redWhite.stroke} strokeW={13} top={296} end={6.2} gap={10} shake={9} glow={redWhite.glow}
      />
    </AbsoluteFill>
  );
};

export {outBack};
