import {random} from 'remotion';
import {C} from './theme';

// World 1920x1920. Majhkhan (x 420..1500) reel-e dekha jay; y 520..1640 long video-te.
export type Bg = 'street' | 'gate' | 'busStop' | 'press' | 'pressNight' | 'room' | 'bed' | 'school' | 'studio' | 'dawn' | 'sky' | 'rickshaw';

const l = {stroke: C.line, strokeWidth: 5, strokeLinejoin: 'round' as const};
const r = (k: string) => random(k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const Sky = ({id, a, b}: {id: string; a: string; b: string}) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stopColor={a} /><stop offset="0.8" stopColor={b} /></linearGradient></defs><rect x={-200} y={-200} width={2320} height={2320} fill={`url(#${id})`} /></g>
);
export const Glow = ({x, y, rad, col, o = 0.5}: {x: number; y: number; rad: number; col: string; o?: number}) => (
  <g>{[1, 0.72, 0.48, 0.27].map((k, i) => <circle key={i} cx={x} cy={y} r={rad * k} fill={col} opacity={o * 0.22} />)}</g>
);

const Skyline = ({t, night}: {t: number; night: boolean}) => (
  <g>
    {Array.from({length: 11}, (_, i) => {
      const x = i * 190 - 80, h = 420 + r('h' + i) * 380;
      return (
        <g key={i}>
          <rect x={x} y={1330 - h} width={176} height={h} fill={night ? (i % 2 ? C.wet : C.nightTop) : i % 2 ? C.brick : C.homeWall} {...l} />
          <rect x={x + 40} y={1330 - h - 46} width={60} height={46} fill={C.metalDark} {...l} />
          {Array.from({length: 12}, (_, j) => <rect key={j} x={x + 22 + (j % 3) * 50} y={1360 - h + Math.floor(j / 3) * 84} width={30} height={44} fill={r(`w${i}-${j}`) > 0.55 ? C.amber : C.metalDark} opacity={night ? 0.85 : 0.55} />)}
        </g>
      );
    })}
    <path d="M-100 760 Q480 860 960 770 T2020 800 M-100 810 Q600 930 1200 830 T2020 850" fill="none" stroke={C.line} strokeWidth={5} />
    {[[500, 'চা স্টল', C.neonTeal], [1130, 'ফার্মেসি', C.neonPink]].map(([x, s, col], i) => (
      <g key={i} opacity={night ? 0.85 + Math.sin(t * 9 + i * 4) * 0.15 : 1}>
        <rect x={Number(x)} y={900} width={250} height={92} rx={10} fill={C.nightTop} stroke={String(col)} strokeWidth={8} />
        <text x={Number(x) + 125} y={965} fontFamily="Hind Siliguri" fontWeight={700} fontSize={52} fill={String(col)} textAnchor="middle">{s}</text>
      </g>
    ))}
  </g>
);

const Ground = ({t, night}: {t: number; night: boolean}) => (
  <g>
    <rect x={-200} y={1330} width={2320} height={800} fill={night ? C.road : C.pave} />
    <rect x={-200} y={1330} width={2320} height={46} fill={C.pave} {...l} />
    {night && [[560, C.neonTeal], [1230, C.neonPink], [900, C.amber], [1600, C.amber]].map(([x, col], i) => (
      <g key={i} opacity={0.35}>{[0, 1, 2, 3, 4, 5].map((j) => <ellipse key={j} cx={Number(x) + Math.sin(t * 3 + j) * 16} cy={1420 + j * 62} rx={90 - j * 9} ry={10} fill={String(col)} />)}</g>
    ))}
  </g>
);

const Rickshaw = ({x, y, t, s = 1}: {x: number; y: number; t: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-150, 150].map((wx) => (
      <g key={wx} transform={`translate(${wx} -90)`}>
        <circle r={90} fill="none" stroke={C.line} strokeWidth={18} />
        <g transform={`rotate(${t * 260})`}>{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d="M-86 0 H86" transform={`rotate(${a})`} stroke={C.steel} strokeWidth={4} />)}</g>
        <circle r={14} fill={C.amber} {...l} />
      </g>
    ))}
    <path d="M-150 -90 L-60 -200 H70 L150 -90 M-60 -200 L-20 -90 H-150" fill="none" stroke={C.green} strokeWidth={18} />
    <path d="M-240 -200 H-60 V-250 H-240 Z" fill={C.red} {...l} />
    <path d="M-250 -240 Q-270 -460 -90 -450 L-70 -420 Q-190 -410 -200 -250 Z" fill={C.blue} {...l} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-235 + i * 40} cy={-225} r={11} fill={C.amber} />)}
  </g>
);

export const Bus = ({x, y, s = 1}: {x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-360} width={600} height={320} rx={34} fill={C.red} {...l} />
    <rect x={-300} y={-150} width={600} height={46} fill={C.green} {...l} />
    {[-262, -140, -18, 104].map((wx) => <rect key={wx} x={wx} y={-320} width={104} height={120} rx={12} fill={C.amber} opacity={0.9} {...l} />)}
    <rect x={226} y={-320} width={56} height={240} fill={C.metalDark} {...l} />
    {[-190, 190].map((wx) => <circle key={wx} cx={wx} cy={-35} r={52} fill={C.line} stroke={C.steel} strokeWidth={12} />)}
    <Glow x={-300} y={-120} rad={90} col={C.red} o={1} /><circle cx={-292} cy={-120} r={18} fill={C.red} stroke={C.white} strokeWidth={4} />
    <text x={-30} y={-111} fontFamily="Hind Siliguri" fontWeight={700} fontSize={36} fill={C.white} textAnchor="middle">ঢাকা পরিবহন</text>
  </g>
);

const Press = ({t, night}: {t: number; night: boolean}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1560} fill={night ? C.pressDark : C.pressWall} />
    {[430, 1230].map((x) => <g key={x}><rect x={x} y={640} width={260} height={250} fill={night ? C.nightTop : C.dayTop} {...l} strokeWidth={12} /><path d={`M${x + 130} 640 V890 M${x} 765 H${x + 260}`} stroke={C.line} strokeWidth={8} /></g>)}
    {[760, 960, 1100].map((x, i) => <g key={x} transform={`rotate(${Math.sin(t + i) * 1.2} ${x + 60} 660)`}><rect x={x} y={660} width={120} height={170} fill={[C.paper, C.ticket, C.dayBottom][i]} {...l} /><circle cx={x + 60} cy={720} r={30} fill={[C.red, C.green, C.blue][i]} /><path d={`M${x + 20} 775 h80 M${x + 20} 800 h60`} stroke={C.metalDark} strokeWidth={8} /></g>)}
    {[300, 960, 1620].map((x) => <g key={x}><rect x={x - 180} y={560} width={360} height={28} rx={12} fill={C.white} opacity={night && x === 960 ? 0.75 + Math.sin(t * 31) * 0.1 : 0.95} {...l} /><path d={`M${x - 170} 590 L${x - 320} 1100 H${x + 320} L${x + 170} 590 Z`} fill={C.white} opacity={0.07} /></g>)}
    <rect x={-200} y={1330} width={2320} height={800} fill={C.pressFloor} />
    <g transform="translate(330 1340)">
      <rect x={-250} y={-300} width={460} height={300} rx={20} fill={C.metal} {...l} />
      {[-150, 20].map((x, i) => <g key={x} transform={`translate(${x} -330) rotate(${night ? 0 : t * (i ? -220 : 220)})`}><circle r={78} fill={C.metalDark} {...l} /><path d="M-70 0 H70 M0 -70 V70" stroke={C.steel} strokeWidth={9} /></g>)}
      <rect x={-210} y={-190 + (night ? 0 : Math.sin(t * 9) * 5)} width={380} height={40} fill={C.paper} {...l} />
      <circle cx={150} cy={-80} r={18} fill={night ? C.metalDark : C.green} {...l} />
    </g>
    <g transform="translate(1600 1340)">{Array.from({length: 9}, (_, i) => <rect key={i} x={-130 + (r('s' + i) - 0.5) * 30} y={-40 - i * 40} width={260} height={38} fill={i % 3 ? C.paper : C.ticket} {...l} />)}</g>
  </g>
);

const Home = ({t, bed}: {t: number; bed: boolean}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1560} fill={C.homeWall} />
    <g>
      <rect x={1130} y={620} width={300} height={370} fill={C.nightTop} {...l} strokeWidth={14} />
      {Array.from({length: 26}, (_, i) => { const y = ((r('y' + i) * 360 + t * (260 + i * 6)) % 340) + 625; return <path key={i} d={`M${1145 + r('x' + i) * 270} ${y} l-5 24`} stroke={C.dayBottom} strokeWidth={3} opacity={0.6} />; })}
      {[1190, 1250, 1310, 1370].map((x) => <path key={x} d={`M${x} 620 V990`} stroke={C.line} strokeWidth={8} />)}
      <path d="M1105 600 Q1180 780 1110 1020 L1100 600 Z M1455 600 Q1380 780 1450 1020 L1460 600 Z" fill={C.brick} {...l} />
    </g>
    <g transform="translate(560 640)"><rect width={190} height={230} fill={C.paper} {...l} /><rect width={190} height={54} fill={C.red} {...l} />{Array.from({length: 20}, (_, i) => <rect key={i} x={18 + (i % 5) * 33} y={72 + Math.floor(i / 5) * 36} width={22} height={22} fill={C.steel} />)}</g>
    {/* Ghori wardrobe-er upore, jate character-er mathar pichone na lukay */}
    <g transform="translate(320 600)"><circle r={62} fill={C.paper} {...l} strokeWidth={10} /><path d="M0 0 V-42" stroke={C.line} strokeWidth={7} transform={`rotate(${t * 6})`} /><path d="M0 0 H26" stroke={C.line} strokeWidth={10} /></g>
    <rect x={200} y={760} width={240} height={580} fill={C.wood} {...l} /><path d="M320 760 V1340" {...l} />{[295, 345].map((x) => <circle key={x} cx={x} cy={1050} r={11} fill={C.amber} {...l} />)}
    <rect x={-200} y={1330} width={2320} height={800} fill={C.floor} />
    {bed && <g><rect x={470} y={1170} width={1030} height={180} rx={26} fill={C.woodLight} {...l} /><rect x={490} y={1120} width={990} height={90} rx={30} fill={C.dayBottom} {...l} />{[560, 700, 840, 980, 1120, 1260].map((x) => <path key={x} d={`M${x} 1125 l60 80`} stroke={C.brick} strokeWidth={7} opacity={0.5} />)}<rect x={1300} y={1060} width={170} height={90} rx={40} fill={C.paper} {...l} /></g>}
  </g>
);

// Press-er shutter: shot shuru hole khola, 2.4s-e dhire dhire nome jay ("প্রেসের শাটার নামার শব্দ")
const Gate = ({local}: {local: number}) => {
  const down = clamp01(local / 2.4);
  return (
    <g>
      <rect x={560} y={820} width={800} height={520} fill={C.brick} {...l} />
      <rect x={620} y={870} width={680} height={90} fill={C.paper} {...l} />
      <text x={960} y={934} fontSize={52} fontWeight={700} textAnchor="middle" fill={C.text} fontFamily="Hind Siliguri">নিউ বাংলা প্রিন্টিং প্রেস</text>
      <rect x={700} y={990} width={520} height={350} fill={C.metalDark} {...l} />
      <rect x={706} y={996} width={508} height={338} fill={C.amber} opacity={0.38 * (1 - down)} />
      {Array.from({length: 11}, (_, i) => {
        const h = clamp01((down * 340 - i * 30) / 26) * 26;
        return h > 0.5 ? <rect key={i} x={700} y={990 + i * 30} width={520} height={h} fill={C.metal} {...l} strokeWidth={3} /> : null;
      })}
      {down < 1 && <rect x={700} y={990 + down * 330} width={520} height={14} fill={C.steel} {...l} strokeWidth={3} />}
    </g>
  );
};

// Raastar dokan: "দোকানের শাটার একে একে নামে" (5s theke ek ek kore)
const Shops = ({t}: {t: number}) => (
  <g>
    {[330, 700, 1070, 1440].map((x, k) => {
      const down = clamp01((t - (5.0 + k * 0.85)) / 1.3);
      return (
        <g key={k}>
          <rect x={x} y={1090} width={300} height={240} fill={C.nightTop} {...l} />
          <rect x={x + 6} y={1096} width={288} height={228} fill={C.amber} opacity={0.5 * (1 - down)} />
          <path d={`M${x - 14} 1090 H${x + 314} L${x + 290} 1040 H${x + 10} Z`} fill={[C.red, C.green, C.blue, C.neonPink][k]} {...l} />
          {Array.from({length: 8}, (_, i) => {
            const h = clamp01((down * 236 - i * 29) / 28) * 28;
            return h > 0.5 ? <rect key={i} x={x} y={1092 + i * 29} width={300} height={h} fill={C.metal} {...l} strokeWidth={3} /> : null;
          })}
        </g>
      );
    })}
  </g>
);

const Studio = ({t}: {t: number}) => (
  <g>
    <rect x={560} y={640} width={800} height={110} rx={18} fill={C.white} {...l} />
    <text x={960} y={720} fontSize={66} fontWeight={700} fill={C.blue} textAnchor="middle" fontFamily="Hind Siliguri">রাফি ডিজাইন স্টুডিও</text>
    {[[430, C.red], [680, C.amber], [1050, C.green], [1300, C.blue]].map(([x, col], i) => (
      <g key={i}>
        <rect x={Number(x)} y={800} width={190} height={250} fill={C.white} {...l} />
        <circle cx={Number(x) + 95} cy={885 + Math.sin(t * 2 + i) * 8} r={50} fill={String(col)} {...l} />
        <path d={`M${Number(x) + 30} 975 h130 M${Number(x) + 30} 1006 h90`} stroke={C.metalDark} strokeWidth={8} />
      </g>
    ))}
  </g>
);

// Board dan dike, meyeta (x 560) oinko dhakbe na
const School = () => (
  <g>
    <rect x={800} y={640} width={780} height={360} fill={C.green} {...l} strokeWidth={16} />
    <text x={1190} y={780} fontSize={62} fill={C.white} textAnchor="middle" fontFamily="Hind Siliguri">(ক + খ)² = ক² + ২কখ + খ²</text>
    <text x={1190} y={910} fontSize={50} fill={C.white} textAnchor="middle" fontFamily="Hind Siliguri">নবম শ্রেণি, গণিত</text>
  </g>
);

export const Background = ({kind, t, local = 0}: {kind: Bg; t: number; local?: number}) => {
  if (kind === 'press') return <Press t={t} night={false} />;
  if (kind === 'pressNight') return <Press t={t} night />;
  if (kind === 'room') return <Home t={t} bed={false} />;
  if (kind === 'bed') return <Home t={t} bed />;
  if (kind === 'studio' || kind === 'school') {
    const school = kind === 'school';
    return (
      <g>
        <rect x={-200} y={-200} width={2320} height={2320} fill={school ? C.ticket : C.dayBottom} />
        {school ? <School /> : <Studio t={t} />}
        <rect x={-200} y={1330} width={2320} height={800} fill={C.woodLight} />
      </g>
    );
  }
  const night = kind !== 'dawn' && kind !== 'sky';
  return (
    <g>
      <Sky id={night ? 'night' : 'dawn'} a={night ? C.nightTop : C.dawnTop} b={night ? C.nightBottom : C.dawnBottom} />
      {!night && <g><Glow x={1260} y={720} rad={330} col={C.paper} o={0.9} /><circle cx={1260} cy={720 - Math.min(60, t % 60)} r={105} fill={C.paper} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${((t * 70 + i * 260) % 2100) - 80} ${640 + i * 34 + Math.sin(t * 4 + i) * 10} q18 -18 34 0 q16 -18 34 0`} fill="none" stroke={C.line} strokeWidth={6} />)}</g>}
      {kind !== 'sky' && <Skyline t={t} night={night} />}
      {kind === 'sky' ? <path d="M-200 1330 Q500 1240 960 1320 T2120 1290 V2120 H-200 Z" fill={C.homeDark} /> : <Ground t={t} night={night} />}
      {kind === 'gate' && <Gate local={local} />}
      {(kind === 'busStop' || kind === 'dawn') && <g><path d="M520 860 H1180 L1150 800 H550 Z" fill={C.green} {...l} />{[560, 1140].map((x) => <rect key={x} x={x} y={860} width={22} height={480} fill={C.metal} {...l} />)}<rect x={620} y={880} width={300} height={74} fill={C.paper} {...l} /><text x={770} y={932} fontSize={42} fontWeight={700} textAnchor="middle" fill={C.text} fontFamily="Hind Siliguri">বাস স্টপ</text><rect x={620} y={1210} width={470} height={30} fill={C.woodLight} {...l} /></g>}
      {kind === 'street' && <Shops t={t} />}
      {(kind === 'street' || kind === 'gate') && <g><Rickshaw x={((t * 110) % 2500) - 300} y={1420} t={t} s={0.75} /><Rickshaw x={2100 - ((t * 75 + 900) % 2500)} y={1390} t={t} s={0.55} /></g>}
      {kind === 'rickshaw' && <g>{[0, 1, 2, 3, 4].map((i) => { const x = 2100 - ((t * 420 + i * 460) % 2300); return <g key={i}><rect x={x} y={820} width={18} height={520} fill={C.metalDark} {...l} /><Glow x={x + 9} y={830} rad={110} col={C.amber} o={0.9} /><circle cx={x + 9} cy={830} r={20} fill={C.amber} /></g>; })}</g>}
    </g>
  );
};

export {Rickshaw};

export const Rain = ({t, w, h}: {t: number; w: number; h: number}) => (
  <g stroke={C.dayBottom} strokeLinecap="round">
    {[0, 1, 2].map((layer) => Array.from({length: 55}, (_, i) => {
      const len = 26 + layer * 22, y = ((r(`ry${layer}-${i}`) * h + t * (900 + layer * 450)) % (h + 100)) - 60;
      return <path key={`${layer}-${i}`} d={`M${r(`rx${layer}-${i}`) * w} ${y} l${-len * 0.22} ${len}`} strokeWidth={1.5 + layer} opacity={0.16 + layer * 0.1} />;
    }))}
  </g>
);