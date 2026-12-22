import {C, Look} from './theme';

export type Act = 'idle' | 'walk' | 'run' | 'sit' | 'eat' | 'read' | 'draw' | 'phone' | 'fold' | 'work' | 'talk' | 'point' | 'think' | 'slump' | 'hide' | 'offer' | 'pedal' | 'wipe' | 'cheer' | 'sitTalk' | 'chest' | 'pickup' | 'wipeFace' | 'resolve' | 'aanchal';
export type Mood = 'neutral' | 'happy' | 'sad' | 'tired' | 'surprised';
export type Viseme = 'rest' | 'A' | 'E' | 'O' | 'M' | 'half';

type P = {look: Look; t: number; seed: number; act: Act; mood: Mood; viseme: Viseme; open: number; face?: 1 | -1; lookX?: number; noShadow?: boolean};
type V = [number, number];

const line = {stroke: C.line, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// 2-bone IK: shoulder theke hat porjonto konui ber kore
const elbow = (a: V, b: V, l1: number, l2: number, bend: number): V => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - 0.1);
  const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ang = Math.atan2(dy, dx) + k * bend;
  return [a[0] + Math.cos(ang) * l1, a[1] + Math.sin(ang) * l1];
};

const Limb = ({pts, w, fill}: {pts: V[]; w: number; fill: string}) => {
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={C.line} strokeWidth={w + 11} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </g>
  );
};

// [baam hat, dan hat]
const hands = (act: Act, t: number): [V, V] => {
  const s = Math.sin;
  switch (act) {
    case 'walk': return [[-130 + s(t * 6) * 40, -270], [130 + s(t * 6) * 40, -270]];
    case 'run': return [[-135 + s(t * 11) * 75, -380 - s(t * 11) * 50], [135 + s(t * 11) * 75, -380 + s(t * 11) * 50]];
    case 'eat': { const k = (s(t * 2.6) + 1) / 2; return [[-95, -300], [80 - k * 55, -310 - k * 240]]; }
    case 'read': return [[-80, -390 + s(t * 1.2) * 6], [80, -390 + s(t * 1.2) * 6 - (s(t * 0.9) > 0.93 ? 40 : 0)]];
    case 'draw': return [[-95, -300], [30 + s(t * 7) * 34, -305 + s(t * 11) * 10]];
    case 'phone': return [[-60, -380], [55, -400 + s(t * 5) * 7]];
    case 'fold': return [[-30 + s(t * 6) * 9, -385], [30 - s(t * 6) * 9, -385 + s(t * 6) * 8]];
    case 'work': return [[-85 + s(t * 4) * 45, -320], [105 + s(t * 4 + 2) * 45, -330 + s(t * 8) * 18]];
    case 'talk': return [[-135, -280 + s(t * 2) * 8], [165 + s(t * 3.1) * 30, -400 + s(t * 4.3) * 35]];
    case 'sitTalk': return [[-90, -270], [140 + s(t * 3.1) * 28, -360 + s(t * 4.3) * 30]];
    case 'point': return [[-135, -280], [250 + s(t * 3) * 10, -500]];
    case 'think': return [[-40, -360], [45, -545 + s(t * 2) * 5]];
    case 'slump': return [[-70, -230], [70, -230]];
    case 'hide': return [[-45, -330], [25, -300]];
    case 'offer': return [[-130, -280], [190, -380 + s(t * 2) * 6]];
    case 'pedal': return [[-130, -370], [130, -370]];
    case 'wipe': return [[-35 + s(t * 7) * 12, -405], [35, -405]];
    case 'cheer': return [[-170, -640 + s(t * 7) * 18], [170, -640 - s(t * 7) * 18]];
    // Part 4: buke ticket chepe dhora
    case 'chest': return [[-24 + s(t * 2) * 3, -452 + s(t * 2) * 4], [36 + s(t * 2 + 1) * 3, -470 + s(t * 2 + 1) * 4]];
    // table theke ticket tola (baam hat niche-name)
    case 'pickup': return [[-245 + s(t * 4) * 8, -318 + s(t * 5) * 8], [130, -262 + s(t * 1.7 + 1) * 5]];
    // chokh muchche
    case 'wipeFace': return [[-125, -270 + s(t * 1.7) * 4], [46 + s(t * 7) * 44, -596 + s(t * 14) * 10]];
    // shobol hoye daray
    case 'resolve': return [[-138 + s(t * 1.7) * 4, -256], [138 + s(t * 1.7 + 1) * 4, -256]];
    // aanchal diye chheler matha muchche (daan hat samne)
    case 'aanchal': return [[-70, -440], [185 + s(t * 7) * 26, -395 + s(t * 7) * 14]];
    default: return [[-130, -262 + s(t * 1.7) * 5], [130, -262 + s(t * 1.7 + 1) * 5]];
  }
};

const Mouth = ({v, open, mood}: {v: Viseme; open: number; mood: Mood}) => {
  const o = Math.max(0.35, open);
  if (v === 'A') return (<g><ellipse cx={0} cy={94} rx={30} ry={10 + o * 24} fill={C.mouth} {...line} /><ellipse cx={0} cy={100 + o * 12} rx={17} ry={4 + o * 7} fill={C.tongue} /></g>);
  if (v === 'E') return (<g><path d={`M-42 86 Q0 82 42 86 Q26 ${104 + o * 20} 0 ${106 + o * 20} Q-26 ${104 + o * 20} -42 86 Z`} fill={C.mouth} {...line} /><rect x={-25} y={87} width={50} height={9} rx={4} fill={C.white} /></g>);
  if (v === 'O') return <ellipse cx={0} cy={95} rx={14 + o * 6} ry={14 + o * 12} fill={C.mouth} {...line} />;
  if (v === 'M') return <path d="M-30 93 Q0 96 30 93" fill="none" {...line} strokeWidth={10} />;
  if (v === 'half') return <ellipse cx={0} cy={93} rx={27} ry={6 + o * 9} fill={C.mouth} {...line} />;
  const c = mood === 'happy' ? 24 : mood === 'sad' ? -17 : mood === 'tired' ? -6 : 4;
  if (mood === 'surprised') return <ellipse cx={0} cy={96} rx={15} ry={20} fill={C.mouth} {...line} />;
  return <path d={`M-34 ${92 - c / 3} Q0 ${92 + c} 34 ${92 - c / 3}`} fill="none" {...line} />;
};

// Origin = duto payer majhkhane (mati). Uchchota ~870.
export const Character = ({look, t, seed, act, mood, viseme, open, face = 1, lookX = 0, noShadow = false}: P) => {
  const sitting = ['sit', 'sitTalk', 'eat', 'draw', 'slump', 'pedal'].includes(act);
  const moving = act === 'walk' || act === 'run';
  const speed = act === 'run' ? 11 : 6;
  const bob = moving ? -Math.abs(Math.sin(t * speed)) * (act === 'run' ? 30 : 14) : Math.sin(t * 2.2 + seed) * 4;
  const drop = sitting ? 95 : 0;
  const lean = act === 'run' ? 9 : act === 'slump' ? 5 : act === 'draw' ? 3 : act === 'resolve' ? -2 : 0;
  const blink = (t + seed * 0.71) % 3.6 < 0.13 ? 0.1 : mood === 'tired' ? 0.65 : 1;
  const down = ['read', 'draw', 'phone', 'fold', 'wipe', 'eat', 'slump', 'hide'].includes(act);
  const tilt = Math.sin(t * 1.3 + seed) * 2 + (down ? 4 : 0) + (viseme !== 'rest' ? Math.sin(t * 5) * 1.6 : 0) + (act === 'slump' ? 9 : 0);
  const brow = mood === 'sad' ? 15 : mood === 'tired' ? 8 : mood === 'happy' ? -5 : mood === 'surprised' ? -8 : 0;
  const browY = mood === 'surprised' ? -68 : -53;
  const [hl, hr] = hands(act, t + seed);
  const f = !!look.female;
  const long = look.outfit === 'saree' || look.outfit === 'home' || look.outfit === 'panjabi';

  const arm = (side: -1 | 1, hand: V) => {
    const sh: V = [side * 84, -505];
    const e = elbow(sh, hand, 125, 125, -side);
    const mid: V = [(sh[0] + e[0]) / 2, (sh[1] + e[1]) / 2];
    const full = look.outfit === 'shirt' || look.outfit === 'panjabi';
    return (
      <g>
        <Limb pts={[sh, e, hand]} w={34} fill={look.skin} />
        <Limb pts={full ? [sh, e, [(e[0] + hand[0] * 3) / 4, (e[1] + hand[1] * 3) / 4]] : look.outfit === 'vest' || look.outfit === 'home' ? [sh, [sh[0] + side * 4, sh[1] + 14]] : [sh, mid]} w={42} fill={f ? look.accent : look.top} />
        <circle cx={hand[0]} cy={hand[1]} r={25} fill={look.skin} {...line} />
        <path d={`M${hand[0] - side * 12} ${hand[1] - 18} q ${-side * 22} 6 ${-side * 10} 24`} fill="none" {...line} strokeWidth={9} />
        {f && [0, 1, 2].map((i) => <ellipse key={i} cx={hand[0] - (hand[0] - e[0]) * (0.2 + i * 0.07)} cy={hand[1] - (hand[1] - e[1]) * (0.2 + i * 0.07)} rx={21} ry={8} fill="none" stroke={i === 1 ? C.amber : C.red} strokeWidth={5} />)}
      </g>
    );
  };

  const leg = (k: -1 | 1) => {
    const hip: V = [k * 42, -250 + drop];
    const sw = moving ? Math.sin(t * speed + (k > 0 ? Math.PI : 0)) : act === 'pedal' ? Math.sin(t * 5 + (k > 0 ? Math.PI : 0)) * 0.6 : 0;
    const foot: V = [k * 52 + sw * (act === 'run' ? 120 : 72), -18 - Math.max(0, Math.cos(t * speed + (k > 0 ? Math.PI : 0))) * (moving ? 55 : 0)];
    const knee: V = sitting ? [k * 125, -170] : moving || act === 'pedal' ? elbow(hip, foot, 122, 122, -1) : [(hip[0] + foot[0]) / 2, (hip[1] + foot[1]) / 2];
    return (
      <g key={k}>
        <Limb pts={[hip, knee, foot]} w={50} fill={f ? look.bottom : look.bottom} />
        <ellipse cx={foot[0] + k * 8} cy={foot[1] + 8} rx={42} ry={19} fill={look.outfit === 'shirt' ? C.metal : C.wood} {...line} />
        {look.outfit === 'shirt' && <path d={`M${foot[0] - 28} ${foot[1] + 14} h60`} stroke={C.white} strokeWidth={7} />}
      </g>
    );
  };

  return (
    <g transform={`scale(${face} 1)`}>
      {!noShadow && <ellipse cx={0} cy={6} rx={165} ry={24} fill={C.line} opacity={0.22} />}
      {leg(-1)}{leg(1)}
      <g transform={`translate(0 ${bob + drop}) rotate(${lean} 0 -250)`}>
        {long && (
          <path d={look.outfit === 'panjabi' ? 'M-96 -300 L-118 -130 L118 -130 L96 -300 Z' : sitting ? 'M-100 -285 Q-205 -250 -185 -150 Q0 -110 185 -150 Q205 -250 100 -285 Z' : 'M-96 -290 L-128 -55 Q0 -30 128 -55 L96 -290 Z'} fill={look.outfit === 'panjabi' ? look.top : look.bottom} {...line} />
        )}
        {look.outfit === 'home' && [-60, 0, 60].map((x) => <path key={x} d={`M${x} -270 L${x * 1.3} ${sitting ? -150 : -62}`} stroke={look.accent} strokeWidth={5} opacity={0.8} />)}
        {look.outfit === 'saree' && !sitting && <g><path d="M-124 -80 Q0 -55 124 -80" fill="none" stroke={look.accent} strokeWidth={20} />{[-40, -12, 16].map((x) => <path key={x} d={`M${x} -270 L${x - 14} -64`} fill="none" stroke={look.accent} strokeWidth={5} />)}</g>}
        {arm(-1, hl)}
        <path d="M-94 -520 Q0 -560 94 -520 L100 -258 Q0 -236 -100 -258 Z" fill={f ? look.accent : look.top} {...line} />
        {look.outfit === 'saree' && (
          <g>
            <path d="M-98 -268 L-100 -420 L52 -540 L96 -516 L104 -440 L72 -256 Q0 -240 -98 -268 Z" fill={look.top} {...line} />
            <path d="M-100 -420 L52 -540" fill="none" stroke={look.accent} strokeWidth={17} />
            <path d="M-92 -405 L60 -526" fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="6 14" />
          </g>
        )}
        {look.outfit === 'shirt' && <g><path d="M0 -520 V-250" stroke={C.line} strokeWidth={4} /><path d="M-48 -535 L0 -500 L48 -535" fill="none" {...line} />{[-455, -400, -345, -290].map((y) => <circle key={y} cx={12} cy={y} r={6} fill={C.white} />)}</g>}
        {look.outfit === 'panjabi' && <g><path d="M0 -535 V-400" stroke={look.accent} strokeWidth={22} />{[-510, -470, -430].map((y) => <circle key={y} cx={0} cy={y} r={6} fill={C.white} />)}</g>}
        {look.outfit === 'apron' && <g><path d="M-62 -440 H62 L84 -180 H-84 Z" fill={look.accent} {...line} /><path d="M-62 -440 L-36 -535 M62 -440 L36 -535" {...line} /><rect x={-40} y={-330} width={80} height={60} rx={8} fill="none" {...line} /><rect x={6} y={-362} width={14} height={50} rx={5} fill={C.red} {...line} strokeWidth={4} /></g>}
        {look.outfit === 'vest' && <path d="M-80 -530 Q-40 -470 10 -300 L-14 -255 L-66 -270 Q-20 -380 -96 -505 Z" fill={look.accent} {...line} />}
        {look.bag && <g><path d="M-70 -530 L105 -300" fill="none" stroke={look.accent} strokeWidth={22} /><rect x={68} y={-325} width={106} height={128} rx={22} fill={look.accent} {...line} /><path d="M68 -285 H174" stroke={C.metal} strokeWidth={6} /></g>}
        {act === 'chest' && <g transform="rotate(-7 0 -472)"><rect x={-58} y={-518} width={116} height={68} rx={7} fill={C.ticket} {...line} strokeWidth={4} /><path d="M-48 -483 H48" stroke={C.red} strokeWidth={8} /><path d="M-22 -501 h16 M12 -501 h16" stroke={C.blue} strokeWidth={4} /></g>}
        {arm(1, hr)}
        <rect x={-29} y={-578} width={58} height={62} fill={look.skin} {...line} />
        <g transform={`translate(0 -690) rotate(${tilt})`}>
          {f && <g><circle cx={105} cy={65} r={66} fill={look.hair} {...line} /><path d="M-140 -10 Q-158 -172 0 -170 Q158 -172 140 -10 L132 85 Q0 130 -132 85 Z" fill={look.hair} {...line} /></g>}
          {[-1, 1].map((k) => <g key={k}><ellipse cx={k * 119} cy={14} rx={22} ry={30} fill={look.skin} {...line} />{f && <circle cx={k * 124} cy={50} r={9} fill={C.amber} {...line} strokeWidth={3} />}</g>)}
          <path d="M-118 -35 Q-120 -138 0 -140 Q120 -138 118 -35 Q114 100 40 134 Q0 150 -40 134 Q-114 100 -118 -35 Z" fill={look.skin} {...line} />
          <path d={f ? 'M-120 -10 Q-132 -155 0 -157 Q132 -155 120 -10 Q96 -98 4 -122 Q-82 -102 -120 -10 Z' : 'M-122 -28 Q-140 -170 0 -166 Q112 -190 128 -92 Q138 -60 120 -24 Q106 -98 62 -98 Q-6 -66 -58 -100 Q-104 -92 -122 -28 Z'} fill={look.hair} {...line} />
          {f && <path d="M0 -122 L0 -156" stroke={C.homeWall} strokeWidth={4} />}
          {look.greyHair && <path d="M-96 -66 Q-70 -122 -18 -134 M40 -130 Q84 -110 100 -62" fill="none" stroke={C.steel} strokeWidth={6} strokeLinecap="round" />}
          {[-1, 1].map((k) => (
            <g key={k}>
              <path d="M-28 0 Q0 -9 28 0" fill="none" transform={`translate(${k * 52} ${browY}) rotate(${k * brow})`} {...line} strokeWidth={10} />
              <g transform={`translate(${k * 52} -8) scale(1 ${blink * (mood === 'surprised' ? 1.18 : 1)})`}>
                <ellipse rx={27} ry={21} fill={C.white} {...line} strokeWidth={5} />
                <circle cx={lookX * 9 + Math.sin(t * 0.7 + seed) * 3} cy={down ? 8 : 1} r={12} fill={C.line} />
                <circle cx={lookX * 9 + 4} cy={down ? 4 : -4} r={4} fill={C.white} />
              </g>
              {look.tired && <path d={`M${k * 52 - 22} 22 q22 12 44 0`} fill="none" stroke={C.line} strokeWidth={4} opacity={0.35} />}
              <ellipse cx={k * 76} cy={46} rx={20} ry={11} fill={C.red} opacity={f || mood === 'happy' ? 0.16 : 0} />
            </g>
          ))}
          {look.glasses && <g fill="none" stroke={C.metalDark} strokeWidth={6}><rect x={-90} y={-36} width={76} height={55} rx={22} /><rect x={14} y={-36} width={76} height={55} rx={22} /><path d="M-14 -14 Q0 -24 14 -14 M-90 -14 L-116 -2 M90 -14 L116 -2" /></g>}
          {f && <circle cx={0} cy={-86} r={8} fill={C.red} />}
          <path d="M-3 8 Q-14 46 8 48" fill="none" {...line} />
          {f && <circle cx={-16} cy={40} r={5} fill={C.amber} />}
          {look.beard && <path d="M-96 60 Q-84 170 0 178 Q84 170 96 60 Q50 80 34 74 Q0 62 -34 74 Q-50 80 -96 60 Z" fill={look.beard} {...line} />}
          <Mouth v={viseme} open={open} mood={mood} />
          {(look.mustache || look.beard) && <path d="M-44 78 Q-20 56 0 70 Q20 56 44 78 Q20 74 0 80 Q-20 74 -44 78 Z" fill={look.beard ?? look.hair} {...line} strokeWidth={4} />}
        </g>
        {(act === 'read' || act === 'draw') && <g transform={`translate(0 ${act === 'draw' ? -278 : -382})`}><path d="M-100 -32 Q-50 -48 0 -28 Q50 -48 100 -32 V34 Q50 20 0 40 Q-50 20 -100 34 Z" fill={C.paper} {...line} /><path d="M0 -28 V40 M-80 -14 h56 M-80 6 h56 M24 -14 h56 M24 6 h40" stroke={C.metal} strokeWidth={5} /></g>}
        {act === 'draw' && <path d={`M${hr[0]} ${hr[1]} l34 -62`} stroke={C.red} strokeWidth={11} strokeLinecap="round" />}
        {act === 'phone' && <rect x={-32} y={-445} width={66} height={108} rx={12} fill={C.metalDark} {...line} />}
        {(act === 'fold' || act === 'offer') && <rect x={act === 'offer' ? hr[0] - 10 : -42} y={act === 'offer' ? hr[1] - 38 : -415} width={84} height={46} rx={4} fill={C.ticket} {...line} strokeWidth={4} />}
        {act === 'pickup' && <rect x={hl[0] - 44} y={hl[1] - 26} width={88} height={52} rx={4} fill={C.ticket} {...line} strokeWidth={4} transform={`rotate(-12 ${hl[0]} ${hl[1]})`} />}
        {act === 'wipeFace' && <path d={`M${hr[0] - 30} ${hr[1] + 14} q30 24 62 -4 l-6 26 q-26 16 -50 -4 Z`} fill={C.paper} {...line} strokeWidth={4} />}
        {act === 'wipe' && <g fill="none" stroke={C.metalDark} strokeWidth={7}><circle cx={-24} cy={-405} r={24} /><circle cx={30} cy={-405} r={24} /></g>}
        {act === 'eat' && <ellipse cx={-40} cy={-292} rx={72} ry={24} fill={C.steel} {...line} />}
        {act === 'work' && <rect x={-120} y={-336} width={240} height={30} rx={4} fill={C.paper} {...line} />}
      </g>
    </g>
  );
};
