import {C} from './theme';
import {Glow} from './Scenery';

// Close-up insert. Canvas: 1000x1000, majhkhan (500,500).
export type Insert = 'ticketFold' | 'ticketBlank' | 'flip' | 'drawer' | 'notes' | 'tiffin' | 'clock' | 'calendar' | 'goals' | 'phone' | 'books' | 'logo' | 'hands' | 'busLight' | 'pocket' | 'trunk' | 'pages' | 'prints' | 'wallet' | 'timer' | 'days90';

const l = {stroke: C.line, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const T = ({x, y, s, children, col = C.text}: {x: number; y: number; s: number; children: string; col?: string}) => (
  <text x={x} y={y} fontSize={s} fontWeight={700} fill={col} textAnchor="middle" fontFamily="Hind Siliguri">{children}</text>
);
const Ticket = ({lines, front}: {lines?: string[]; front?: boolean}) => (
  <g>
    <path d="M90 270 H910 V440 Q865 500 910 560 V730 H90 V560 Q135 500 90 440 Z" fill={C.ticket} {...l} />
    {front ? <g><T x={500} y={385} s={72}>ঢাকা পরিবহন</T><T x={500} y={490} s={52}>শেষ বাস, রাত ১০:৪০</T><T x={500} y={620} s={90} col={C.red}>৳ ২৫</T><path d="M170 665 H830" stroke={C.line} strokeWidth={4} strokeDasharray="14 14" /></g>
      : (lines ?? []).map((s, i) => <T key={i} x={500} y={390 + i * 105} s={58} col={C.blue}>{s}</T>)}
  </g>
);
const Hand = ({x, y, flip, col}: {x: number; y: number; flip?: boolean; col: string}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-400 60 L-110 -10" stroke={col} strokeWidth={130} strokeLinecap="round" />
    <path d="M-130 -70 Q0 -90 80 -40 Q150 -20 130 14 Q150 50 100 62 Q110 95 40 96 Q-80 100 -140 50 Z" fill={col} {...l} />
    <path d="M20 -10 H130 M20 30 H110" fill="none" {...l} strokeWidth={4} />
  </g>
);

export const InsertArt = ({kind, p, t}: {kind: Insert; p: number; t: number}) => {
  const k = clamp01(p);
  switch (kind) {
    case 'ticketFold': return <g transform={`rotate(${Math.sin(t * 3) * 4} 500 500)`}><g transform={`translate(500 500) scale(${1 - Math.abs(Math.sin(t * 2.4)) * 0.24} 1) translate(-500 -500)`}><Ticket front /></g><Hand x={110} y={720} col="#b97c55" /><Hand x={890} y={720} col="#b97c55" flip /></g>;
    case 'ticketBlank': return <g transform="rotate(-6 500 500)"><Ticket front /></g>;
    case 'flip': {
      const f = clamp01((k - 0.12) * 4);
      return <g transform={`translate(500 500) scale(${Math.max(0.02, Math.abs(Math.cos(f * Math.PI)))} 1) translate(-500 -500)`}>{f < 0.5 ? <Ticket front /> : <Ticket lines={['আজ ১০ মিনিট পড়েছে।', 'কাল ১২ মিনিট হলে ভালো,', 'না পারলে আবার ১০।']} />}</g>;
    }
    case 'drawer': return (
      <g><rect x={40} y={250} width={920} height={560} rx={24} fill={C.wood} {...l} /><rect x={90} y={300} width={820} height={460} fill={C.homeDark} {...l} />
        {Array.from({length: 18}, (_, i) => { const x = 115 + (i % 6) * 130, y = 330 + Math.floor(i / 6) * 140, a = ((i * 37) % 11) - 5; return <g key={i} transform={`rotate(${a} ${x + 55} ${y + 55})`} opacity={k * 22 > i ? 1 : 0}>{[18, 9, 0].map((d) => <rect key={d} x={x + d} y={y + d} width={105} height={90} fill={C.ticket} {...l} strokeWidth={3} />)}<path d={`M${x + 52} ${y - 4} V${y + 100}`} stroke={C.red} strokeWidth={10} /></g>; })}
        <rect x={400} y={790} width={200} height={34} rx={16} fill={C.amber} {...l} /></g>
    );
    case 'notes': {
      const notes = [['১২ মার্চ', 'আজ পড়েনি।', 'ক্লান্ত ছিল, কাল আবার।'], ['১৩ মার্চ', 'আজ আঁকছিল,', 'মুখে হাসি ছিল।']];
      return <g>{notes.map((n, i) => <g key={i} transform={`translate(500 ${300 + i * 400}) rotate(${i ? 4 : -4}) scale(${clamp01(k * 3 - i * 1.3)})`}><rect x={-400} y={-165} width={800} height={330} rx={14} fill={C.ticket} {...l} /><T x={0} y={-80} s={48} col={C.red}>{n[0]}</T><T x={0} y={15} s={64} col={C.blue}>{n[1]}</T><T x={0} y={105} s={64} col={C.blue}>{n[2]}</T></g>)}</g>;
    }
    case 'tiffin': return (
      <g><ellipse cx={500} cy={790} rx={470} ry={110} fill={C.woodLight} {...l} />
        {[[260, C.rice], [500, C.dal], [740, C.potato]].map(([x, col], i) => <g key={i}><path d={`M${Number(x) - 115} 540 V700 Q${x} 760 ${Number(x) + 115} 700 V540`} fill={C.steel} {...l} /><ellipse cx={Number(x)} cy={540} rx={115} ry={48} fill={String(col)} {...l} />{[-30, 20].map((d) => <path key={d} d={`M${Number(x) + d} 470 q${Math.sin(t * 3 + d + i) * 30} -50 0 -100 q${-Math.sin(t * 3 + d) * 30} -50 0 -90`} fill="none" stroke={C.white} strokeWidth={10} opacity={0.5} />)}</g>)}
        <rect x={360} y={805} width={260} height={110} fill={C.ticket} {...l} transform="rotate(-8 490 860)" /><T x={490} y={875} s={38}>বাসের টিকিট</T></g>
    );
    case 'clock': return <g><circle cx={500} cy={500} r={360} fill={C.paper} {...l} strokeWidth={30} />{['১২', '৩', '৬', '৯'].map((s, i) => <T key={s} x={500 + [0, 270, 0, -270][i]} y={525 + [-270, 0, 270, 0][i]} s={80}>{s}</T>)}<path d="M500 500 L680 396" stroke={C.line} strokeWidth={26} strokeLinecap="round" transform={`rotate(${k * 20} 500 500)`} /><path d="M500 500 V220" stroke={C.red} strokeWidth={12} strokeLinecap="round" transform={`rotate(${t * 90} 500 500)`} /><T x={500} y={660} s={56}>রাত ২টা</T></g>;
    case 'calendar': return (
      <g><rect x={90} y={150} width={820} height={720} rx={26} fill={C.paper} {...l} /><rect x={90} y={150} width={820} height={130} rx={26} fill={C.red} {...l} /><T x={500} y={240} s={70} col={C.white}>প্রতিদিন ২০ মিনিট</T>
        {Array.from({length: 28}, (_, i) => { const x = 130 + (i % 7) * 108, y = 320 + Math.floor(i / 7) * 130, gap = i === 5 || i === 13 || i === 20; return <g key={i}><rect x={x} y={y} width={92} height={108} rx={10} fill={C.white} {...l} strokeWidth={3} />{!gap && k * 34 > i && <path d={`M${x + 20} ${y + 56} l22 26 l34 -52`} fill="none" stroke={C.red} strokeWidth={13} strokeLinecap="round" />}</g>; })}</g>
    );
    case 'goals': return <g><Ticket lines={['আজ: একটা লোগো আঁকা', 'কাল: রঙের নিয়ম পড়া']} /><g transform={`translate(${200 + k * 560} ${600 + Math.sin(t * 18) * 8})`}><path d="M0 0 L120 -240" stroke={C.red} strokeWidth={44} strokeLinecap="round" /><path d="M0 0 l16 -36 l20 12 Z" fill={C.line} /></g></g>;
    case 'phone': return <g><Glow x={500} y={500} rad={520} col={C.neonTeal} /><rect x={280} y={90} width={440} height={820} rx={60} fill={C.metalDark} {...l} /><rect x={305} y={140} width={390} height={720} rx={20} fill={C.dayBottom} />{[0, 1, 2, 3, 4].map((i) => { const y = ((i * 250 - t * 230) % 1000 + 1000) % 1000; return y > 140 && y < 700 ? <g key={i}><rect x={330} y={y} width={340} height={140} rx={16} fill={[C.neonPink, C.amber, C.neonTeal][i % 3]} /><rect x={330} y={y + 155} width={220} height={20} fill={C.metal} /></g> : null; })}<Hand x={250} y={800} col="#b97c55" /></g>;
    case 'books': return (
      <g>{[[260, -5], [740, 5]].map(([x, a], i) => <g key={i} transform={`translate(${x} 520) rotate(${a})`}><rect x={-220} y={-290} width={440} height={580} rx={18} fill={C.paper} {...l} />{i === 0 ? <g><circle cx={0} cy={-60} r={120} fill="none" stroke={C.blue} strokeWidth={16} strokeDasharray={754} strokeDashoffset={754 * (1 - Math.min(1, k * 2))} /><path d="M-60 -30 L0 -130 L60 -30 Z" fill={C.amber} {...l} /><T x={0} y={170} s={50}>রাফির লোগো</T></g> : <g>{['২ + ৩ = ৫', '৭ × ৮ = ৫৬', 'ক² − ৪ = ০', 'ক = ২'].map((s, j) => <g key={s} opacity={k * 6 > j ? 1 : 0}><T x={0} y={-160 + j * 100} s={58} col={C.blue}>{s}</T></g>)}<T x={0} y={250} s={46}>মায়ের খাতা</T></g>}</g>)}</g>
    );
    case 'logo': return <g><rect x={130} y={170} width={740} height={660} rx={24} fill={C.white} {...l} /><g transform={`translate(500 440) scale(${0.6 + k * 0.4})`}><circle r={170} fill={C.green} {...l} /><path d="M-90 60 Q0 -150 90 60 Q0 10 -90 60 Z" fill={C.amber} {...l} /></g><T x={500} y={730} s={80}>নতুন দোকান</T></g>;
    case 'hands': return <g><Glow x={500} y={500} rad={480} col={C.amber} /><g transform={`translate(${-80 + k * 80} 0)`}><Hand x={430} y={560} col="#b97c55" /></g><Hand x={580} y={500} col="#c28a62" flip /><g fill="none">{[760, 790, 820].map((x) => <ellipse key={x} cx={x} cy={518} rx={18} ry={72} stroke={C.red} strokeWidth={10} />)}</g><path d="M500 470 l20 12 M540 455 l16 20 M565 520 l22 6" stroke={C.line} strokeWidth={4} /></g>;
    case 'busLight': return <g>{[0, 1].map((i) => { const s = 1 - k * 0.75, x = 500 + (i ? 170 : -170) * s; return <g key={i}><Glow x={x} y={500} rad={220 * s} col={C.red} o={1} /><circle cx={x} cy={500} r={48 * s} fill={C.red} stroke={C.white} strokeWidth={5} /><path d={`M${x} 540 V900`} stroke={C.red} strokeWidth={30 * s} opacity={0.35} strokeLinecap="round" /></g>; })}</g>;
    case 'pocket': return <g><rect x={150} y={80} width={700} height={880} rx={60} fill="#7ea6c9" {...l} /><g transform={`translate(0 ${k * 250}) translate(250 20) scale(0.5)`}><Ticket front /></g><path d="M300 520 H700 V800 Q500 880 300 800 Z" fill="#7ea6c9" {...l} /><path d="M330 555 H670" stroke={C.white} strokeWidth={6} strokeDasharray="18 14" /></g>;
    case 'trunk': return <g><rect x={150} y={470} width={700} height={360} rx={20} fill={C.metal} {...l} /><path d={`M150 470 L180 ${470 - 220 * (1 - k)} H820 L850 470 Z`} fill={C.metalDark} {...l} />{[0, 1, 2].map((i) => <g key={i}><rect x={250 + i * 18} y={560 + i * 70} width={460} height={62} fill={[C.red, C.green, C.blue][i]} {...l} /><path d={`M${290 + i * 18} ${590 + i * 70} h380`} stroke={C.paper} strokeWidth={8} /></g>)}<T x={500} y={930} s={70}>পরে পড়ব...</T></g>;
    case 'pages': return <g><rect x={100} y={220} width={800} height={560} rx={16} fill={C.paper} {...l} /><path d="M500 220 V780" {...l} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M150 ${300 + i * 75} h300 M550 ${300 + i * 75} h${200 + (i % 3) * 40}`} stroke={C.metal} strokeWidth={14} />)}<path d={`M500 220 Q${900 - ((t * 0.9) % 1) * 800} 160 ${900 - ((t * 0.9) % 1) * 800} 260 V740 Q${700 - ((t * 0.9) % 1) * 400} 700 500 780 Z`} fill={C.ticket} {...l} /></g>;
    case 'prints': {
      // "বিয়ের কার্ড ছাপে, দোকানের পোস্টার ছাপে, ছাত্রদের নোট ছাপে": ek ek kore pop
      const on = (i: number) => clamp01((k - [0.02, 0.34, 0.7][i]) * 8);
      const pop = (i: number) => on(i) * (1 + 0.12 * Math.sin(on(i) * Math.PI));
      return (
        <g>
          <g transform={`translate(180 480) rotate(-6) scale(${pop(0)})`} opacity={on(0)}>
            <rect x={-150} y={-210} width={300} height={420} rx={14} fill={C.paper} {...l} />
            <rect x={-122} y={-182} width={244} height={364} rx={8} fill="none" stroke={C.red} strokeWidth={6} />
            <path d="M0 -20 C-70 -90 -110 -10 0 60 C110 -10 70 -90 0 -20 Z" fill={C.red} {...l} />
            <T x={0} y={-100} s={44} col={C.red}>শুভ বিবাহ</T>
            <path d="M-80 120 h160 M-60 152 h120" stroke={C.metal} strokeWidth={8} />
          </g>
          <g transform={`translate(500 470) rotate(3) scale(${pop(1)})`} opacity={on(1)}>
            <rect x={-150} y={-210} width={300} height={420} rx={14} fill={C.white} {...l} />
            <circle cx={0} cy={-60} r={90} fill={C.blue} {...l} />
            <T x={0} y={-42} s={56} col={C.white}>সেল</T>
            <T x={0} y={100} s={44}>বিশাল ছাড়!</T>
            <path d="M-90 150 h180" stroke={C.red} strokeWidth={10} />
          </g>
          <g transform={`translate(820 480) rotate(7) scale(${pop(2)})`} opacity={on(2)}>
            {[26, 13, 0].map((d) => <rect key={d} x={-150 + d} y={-210 + d} width={300} height={420} rx={10} fill={C.ticket} {...l} strokeWidth={4} />)}
            <T x={13} y={-120} s={52} col={C.blue}>নোট</T>
            {[-60, -10, 40, 90, 140].map((y) => <path key={y} d={`M-110 ${y} h250`} stroke={C.metal} strokeWidth={8} />)}
          </g>
          <g opacity={on(0)}><T x={180} y={800} s={50}>বিয়ের কার্ড</T></g>
          <g opacity={on(1)}><T x={500} y={800} s={50}>পোস্টার</T></g>
          <g opacity={on(2)}><T x={820} y={800} s={50}>নোট</T></g>
        </g>
      );
    }
    case 'wallet': {
      // "পকেটের টাকা কমে যায়": ek ek kore note ure jay
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const f = clamp01((k - 0.12 - i * 0.14) * 4);
            const dir = i % 2 ? 1 : -1;
            return (
              <g key={i} transform={`translate(${290 + i * 105 + f * dir * 260} ${400 - f * 300}) rotate(${(i - 2) * 6 + f * dir * 50})`} opacity={1 - f}>
                <rect x={-120} y={-65} width={240} height={130} rx={10} fill={C.green} {...l} />
                <circle r={36} fill={C.paper} {...l} strokeWidth={4} />
                <T x={0} y={14} s={44}>৳</T>
              </g>
            );
          })}
          <path d="M120 470 H880 Q930 470 930 520 V820 Q930 870 880 870 H120 Q70 870 70 820 V520 Q70 470 120 470 Z" fill={C.woodLight} {...l} />
          <path d="M70 560 H930" stroke={C.line} strokeWidth={6} />
          <rect x={760} y={640} width={190} height={120} rx={26} fill={C.wood} {...l} />
          <circle cx={830} cy={700} r={20} fill={C.amber} {...l} />
        </g>
      );
    }
    case 'timer': {
      // "নিজের জন্য ২০ মিনিট রাখবে"
      const circ = 2 * Math.PI * 270;
      return (
        <g>
          <rect x={440} y={90} width={120} height={70} rx={14} fill={C.metalDark} {...l} />
          <circle cx={500} cy={540} r={340} fill={C.paper} {...l} strokeWidth={26} />
          <circle cx={500} cy={540} r={270} fill="none" stroke={C.ticket} strokeWidth={34} />
          <circle cx={500} cy={540} r={270} fill="none" stroke={C.red} strokeWidth={34} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - k)} transform="rotate(-90 500 540)" />
          <T x={500} y={580} s={190} col={C.red}>২০</T>
          <T x={500} y={690} s={80}>মিনিট</T>
        </g>
      );
    }
    case 'days90': {
      // "৯০ দিনের ছোট ছোট প্রতিশ্রুতি"
      const n = Math.floor(clamp01(k * 1.25) * 90);
      return (
        <g>
          <rect x={60} y={80} width={880} height={850} rx={26} fill={C.paper} {...l} />
          <T x={500} y={190} s={96} col={C.red}>৯০ দিন</T>
          {Array.from({length: 90}, (_, i) => {
            const x = 110 + (i % 10) * 78, y = 250 + Math.floor(i / 10) * 74;
            return (
              <g key={i}>
                <rect x={x} y={y} width={62} height={58} rx={8} fill={i < n ? C.amber : C.white} {...l} strokeWidth={3} />
                {i < n && <path d={`M${x + 14} ${y + 30} l12 14 l22 -28`} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" />}
              </g>
            );
          })}
        </g>
      );
    }
  }
};