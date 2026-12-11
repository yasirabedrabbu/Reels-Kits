import {Character, Viseme} from './Character';
import {Glow} from './Scenery';
import {C, cast} from './theme';

const l = {stroke: C.line, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const limb = (d: string, col: string, w: number) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={C.line} strokeWidth={w + 10} />
    <path d={d} stroke={col} strokeWidth={w} />
  </g>
);

const Wheel = ({x, y, r, t}: {x: number; y: number; r: number; t: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="none" stroke={C.line} strokeWidth={20} />
    <circle r={r - 14} fill="none" stroke={C.steel} strokeWidth={6} />
    <g transform={`rotate(${t * 300})`}>
      {[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d={`M${-r + 14} 0 H${r - 14}`} transform={`rotate(${a})`} stroke={C.steel} strokeWidth={4} />)}
    </g>
    <circle r={18} fill={C.amber} {...l} />
  </g>
);

// Side view rickshaw: pichone jatri, samne chalok pedal korche
export const RickshawRide = ({t, open}: {t: number; open: number}) => {
  const a = t * 6;
  const hip = [995, 1170];
  const leg = (phase: number, col: string) => {
    const foot = [1060 + Math.cos(a + phase) * 55, 1345 + Math.sin(a + phase) * 55];
    const dx = foot[0] - hip[0], dy = foot[1] - hip[1];
    const d = Math.min(Math.hypot(dx, dy), 249);
    const ang = Math.atan2(dy, dx) - Math.acos(d / 250);
    const knee = [hip[0] + Math.cos(ang) * 125, hip[1] + Math.sin(ang) * 125];
    return (
      <g>
        {limb(`M${hip[0]} ${hip[1]} L${knee[0]} ${knee[1]} L${foot[0]} ${foot[1]}`, col, 40)}
        <ellipse cx={foot[0] + 14} cy={foot[1] + 6} rx={32} ry={14} fill={C.wood} {...l} />
      </g>
    );
  };
  return (
    <g transform={`translate(0 ${Math.sin(t * 9) * 5})`}>
      <ellipse cx={940} cy={1475} rx={520} ry={26} fill={C.line} opacity={0.35} />
      <path d="M545 1215 Q520 760 770 775 L800 830 Q640 850 630 1215 Z" fill={C.blue} {...l} />
      <path d="M560 1080 Q590 900 720 810 M565 960 Q620 860 760 800" fill="none" stroke={C.amber} strokeWidth={8} />
      <g transform="translate(715 1335) scale(0.72)">
        <Character look={cast.rafi} t={t} seed={4} act="sit" mood="tired" viseme="rest" open={0} />
      </g>
      <path d="M575 1205 H855 L835 1320 H595 Z" fill={C.red} {...l} />
      <path d="M600 1235 H830" stroke={C.amber} strokeWidth={10} strokeDasharray="22 16" />
      <circle cx={715} cy={1278} r={30} fill={C.green} {...l} />
      {leg(Math.PI, C.homeDark)}
      <path d="M715 1345 L1060 1345 L990 1190 L1200 1175 L1300 1345 M1060 1345 L1200 1175 L1215 1120 M855 1260 L990 1190" fill="none" stroke={C.green} strokeWidth={18} strokeLinejoin="round" />
      <path d="M960 1180 h70" stroke={C.line} strokeWidth={24} strokeLinecap="round" />
      <Wheel x={715} y={1345} r={120} t={t} />
      <Wheel x={1300} y={1345} r={120} t={t} />
      <circle cx={1060} cy={1345} r={30} fill={C.metal} {...l} />
      {leg(0, cast.puller.bottom)}
      {limb('M995 1170 L1075 1010', cast.puller.top, 82)}
      <path d="M1050 1010 L1020 1120" stroke={C.red} strokeWidth={22} strokeLinecap="round" />
      {limb('M1072 1030 L1130 1110 L1212 1122', cast.puller.skin, 30)}
      <g transform="translate(1105 925)">
        <circle r={68} fill={cast.puller.skin} {...l} />
        <path d="M-68 -8 Q-62 -80 4 -76 Q66 -74 66 -18 Q20 -46 -68 -8 Z" fill={cast.puller.hair} {...l} />
        <path d="M-40 24 Q0 104 50 22 Q10 44 -40 24 Z" fill={cast.puller.beard} {...l} />
        {[-6, 36].map((x) => <circle key={x} cx={x} cy={-8} r={8} fill={C.line} />)}
        <ellipse cx={16} cy={36} rx={16} ry={4 + open * 16} fill={C.mouth} {...l} strokeWidth={4} />
      </g>
    </g>
  );
};

// Background-er rickshaw-te chalok
export const Drivers = ({t}: {t: number}) => (
  <g>
    {[[((t * 110) % 2500) - 300, 1420, 0.75], [2100 - ((t * 75 + 900) % 2500), 1390, 0.55]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        {limb(`M40 -235 L${95 + Math.sin(t * 6 + i) * 25} -170 L${60 + Math.cos(t * 6 + i) * 40} -95`, C.homeDark, 28)}
        {limb('M40 -240 L100 -370', cast.puller.top, 60)}
        {limb('M95 -350 L150 -290', cast.puller.skin, 22)}
        <circle cx={112} cy={-428} r={46} fill={cast.puller.skin} {...l} />
        <path d="M66 -435 Q75 -490 125 -482 Q165 -465 156 -430 Q115 -460 66 -435 Z" fill={C.line} />
      </g>
    ))}
  </g>
);

// Table lamp, choto side table shoho
export const StandLamp = ({x, on}: {x: number; on: boolean}) => (
  <g>
    {on && <Glow x={x} y={1040} rad={330} col={C.amber} o={0.8} />}
    <rect x={x - 90} y={1200} width={180} height={30} rx={8} fill={C.woodLight} {...l} />
    {[-70, 50].map((d) => <rect key={d} x={x + d} y={1230} width={20} height={200} fill={C.wood} {...l} />)}
    <ellipse cx={x} cy={1195} rx={46} ry={14} fill={C.metalDark} {...l} />
    <path d={`M${x} 1190 V1070`} stroke={C.line} strokeWidth={18} />
    <path d={`M${x - 80} 1085 L${x - 45} 980 H${x + 45} L${x + 80} 1085 Z`} fill={on ? C.amber : C.green} {...l} />
    {on && <ellipse cx={x} cy={1090} rx={70} ry={12} fill={C.paper} />}
  </g>
);

// Bichanay shuye thaka
export const Sleeper = ({t, phone}: {t: number; phone: boolean}) => (
  <g>
    <ellipse cx={1340} cy={1110} rx={140} ry={60} fill={C.paper} {...l} />
    <g transform="translate(760 1085) rotate(90) scale(0.9)">
      <Character look={cast.rafiHome} t={t} seed={8} act={phone ? 'phone' : 'idle'} mood={phone ? 'tired' : 'sad'} viseme="rest" open={0} />
    </g>
    <path d="M560 1010 Q760 950 1010 990 L1040 1200 Q790 1240 560 1200 Z" fill={C.brick} {...l} />
    <path d="M640 1000 L670 1205 M780 975 L810 1215 M920 975 L950 1210" stroke={C.amber} strokeWidth={8} opacity={0.6} />
    {phone && <Glow x={1190} y={1070} rad={200} col={C.neonTeal} o={0.9} />}
  </g>
);

export const Poster = () => (
  <g>
    <path d="M1300 1330 L1360 900 M1520 1330 L1450 900" stroke={C.wood} strokeWidth={20} />
    <rect x={1310} y={870} width={200} height={270} fill={C.paper} {...l} />
    <circle cx={1410} cy={950} r={44} fill={C.blue} {...l} />
    <path d="M1335 1030 h150 M1335 1065 h110 M1335 1100 h135" stroke={C.metalDark} strokeWidth={10} />
    <path d="M1345 1015 q70 -30 130 10 q-20 45 -130 15" fill="none" stroke={C.red} strokeWidth={8} />
  </g>
);

export const Marker = ({x, y, rot}: {x: number; y: number; rot: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-10} y={-70} width={24} height={90} rx={8} fill={C.red} {...l} strokeWidth={4} />
    <rect x={-10} y={-82} width={24} height={24} rx={6} fill={C.line} />
  </g>
);

// Cha-er dokane boshe pora
export const TeaStall = ({t}: {t: number}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1560} fill={C.dawnBottom} />
    <rect x={-200} y={1330} width={2320} height={800} fill={C.pave} />
    <rect x={600} y={760} width={720} height={580} fill={C.woodLight} {...l} />
    <path d="M540 760 L640 630 H1280 L1380 760 Z" fill={C.green} {...l} />
    <rect x={760} y={660} width={400} height={80} rx={12} fill={C.paper} {...l} />
    <text x={960} y={718} fontSize={52} fontWeight={700} textAnchor="middle" fill={C.text} fontFamily="Hind Siliguri">চায়ের দোকান</text>
    {[660, 760, 860].map((x) => <rect key={x} x={x} y={850} width={70} height={100} rx={14} fill={C.dal} {...l} />)}
    <path d="M1100 950 q0 -110 90 -110 q90 0 90 110 Z M1270 900 l60 -40" fill={C.steel} {...l} />
    {[1160, 1200].map((x) => <path key={x} d={`M${x} 825 q${Math.sin(t * 3 + x) * 30} -40 0 -80`} fill="none" stroke={C.white} strokeWidth={10} opacity={0.7} />)}
    <rect x={720} y={1250} width={480} height={36} rx={8} fill={C.wood} {...l} />
    <g transform="translate(900 1350) scale(0.75)">
      <Character look={cast.imran} t={t} seed={5} act="read" mood="happy" viseme="rest" open={0} />
    </g>
    <path d="M1110 1250 l-10 -70 h70 l-10 70 Z" fill={C.paper} {...l} />
  </g>
);

export const BookIntoBag = ({p}: {p: number}) => {
  const k = Math.min(1, Math.max(0, p));
  return (
    <g>
      <g transform={`translate(${960 + k * 160} ${1060 - Math.sin(k * Math.PI) * 120 + k * 100}) rotate(${k * 20})`}>
        <rect x={-55} y={-70} width={110} height={140} rx={8} fill={C.blue} {...l} />
        <path d="M-30 -35 h60 M-30 -8 h45" stroke={C.paper} strokeWidth={9} />
      </g>
      <path d="M1030 1140 H1220 L1205 1280 H1045 Z" fill={cast.rafi.accent} {...l} />
      <path d="M1075 1140 q50 -90 100 0" fill="none" stroke={cast.rafi.accent} strokeWidth={18} />
    </g>
  );
};

export const Doorway = ({x}: {x: number}) => (
  <g>
    <rect x={x - 170} y={640} width={340} height={700} fill={C.wood} {...l} />
    <rect x={x - 140} y={670} width={280} height={670} fill={C.nightTop} {...l} />
    <path d={`M${x - 140} 670 L${x - 70} 720 V1310 L${x - 140} 1340 Z`} fill={C.woodLight} {...l} />
    <Glow x={x + 40} y={860} rad={170} col={C.amber} o={0.7} />
  </g>
);

export const Conductor = ({t, viseme}: {t: number; viseme: Viseme}) => (
  <g transform="translate(1060 1475) scale(0.88)">
    <Character look={cast.client} t={t} seed={2} act="offer" mood="neutral" viseme={viseme} open={0} face={-1} />
    <rect x={-60} y={-300} width={120} height={80} rx={14} fill={C.wood} {...l} />
  </g>
);