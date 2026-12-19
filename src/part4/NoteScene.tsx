import {AbsoluteFill, Easing, interpolate, interpolateColors} from 'remotion';
import {Bus} from '../Scenery';
import {DustMotes, H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from './common';

// Folder note: local paper [110..890] x [70..930], majhkhane (500,500)
const FOLD_TOP = 70 + 860 / 3;      // 356.67
const FOLD_BOT = 70 + (860 / 3) * 2; // 643.33

type NW = {t: string; s: number; hi?: number};
type NL = {y: number; size: number; x: number; words: NW[]};

// Mayer chirkut-er lekha (audio-r word timing onujayi fute uthe)
const LINES: NL[] = [
  {y: 208, size: 86, x: 168, words: [{t: 'বাবা,', s: 8.44}]},
  {y: 322, size: 58, x: 160, words: [
    {t: 'তুই', s: 9.64}, {t: 'যেদিন', s: 9.83}, {t: 'প্রথম', s: 10.22, hi: 10.22}, {t: 'বেতন', s: 10.61, hi: 10.61}, {t: 'পাবি,', s: 11.0},
  ]},
  {y: 432, size: 64, x: 160, words: [{t: 'এই', s: 12.76}, {t: 'টিকিটগুলো', s: 12.98}, {t: 'দিয়ে', s: 13.86}]},
  {y: 530, size: 58, x: 160, words: [
    {t: 'আমাকে', s: 14.56}, {t: 'পুরো', s: 15.03, hi: 15.03}, {t: 'শহর', s: 15.34, hi: 15.34}, {t: 'ঘোরাস।', s: 15.65, hi: 15.65},
  ]},
  {y: 672, size: 64, x: 152, words: [{t: 'আমি', s: 21.52}, {t: 'গুনে', s: 21.68, hi: 21.68}, {t: 'রেখেছি,', s: 21.84, hi: 21.84}]},
  {y: 780, size: 46, x: 150, words: [
    {t: 'কত', s: 21.98}, {t: 'দিন', s: 22.1}, {t: 'তুই', s: 22.18}, {t: 'বৃষ্টিতে', s: 22.26, hi: 22.26}, {t: 'ভিজে', s: 22.38, hi: 22.38}, {t: 'বাড়ি', s: 22.54}, {t: 'ফিরেছিস।', s: 22.68},
  ]},
];

const FONT = "'Atma', 'Hind Siliguri', cursive";

const Paper = ({t, ghost}: {t: number; ghost: number}) => {
  const sig = ramp(t, 22.55, 22.98, 0, 1, outCubic);
  return (
    <g>
      <rect x={110} y={70} width={780} height={860} rx={10} fill="url(#npPaper)" stroke="#6b4a2a" strokeWidth={5} />
      <rect x={124} y={84} width={752} height={832} rx={6} fill="none" stroke="#d6bc88" strokeWidth={3} opacity={0.65} />
      {/* purono dag / cha-r daag */}
      <circle cx={806} cy={166} r={58} fill="none" stroke="#c9a468" strokeWidth={11} opacity={0.32} />
      <circle cx={806} cy={166} r={44} fill="#e2c891" opacity={0.3} />
      <ellipse cx={250} cy={888} rx={120} ry={26} fill="#d9bf8a" opacity={0.25} />
      <path d="M700 905 q20 -18 42 0 q20 -14 38 6" fill="none" stroke="#c9a468" strokeWidth={5} opacity={0.3} />
      {/* ভাঁজের দাগ */}
      <path d={`M500 70 V930`} stroke="#b08d55" strokeWidth={6} opacity={0.5} />
      <path d={`M505 71 V929`} stroke="#fff8e4" strokeWidth={4} opacity={0.7} />
      <path d={`M110 ${FOLD_TOP} H890 M110 ${FOLD_BOT} H890`} stroke="#b08d55" strokeWidth={6} opacity={0.5} />
      <path d={`M110 ${FOLD_TOP + 5} H890 M110 ${FOLD_BOT + 5} H890`} stroke="#fff8e4" strokeWidth={4} opacity={0.7} />

      {/* হাতের লেখা — এক এক শব্দ করে ফুটে ওঠে */}
      {LINES.map((line, li) => (
        <text key={li} x={line.x} y={line.y} fontFamily={FONT} fontWeight={600} fontSize={line.size} fill={P4.ink}>
          {line.words.map((w, wi) => {
            const p = ramp(t, w.s, w.s + 0.2, 0, 1, outCubic);
            const hiP = w.hi !== undefined ? ramp(t, w.hi, w.hi + 0.4, 0, 1, outCubic) : 0;
            const fill = hiP > 0 ? interpolateColors(hiP, [0, 1], [P4.ink, P4.inkGold]) : P4.ink;
            return (
              <tspan
                key={wi}
                dx={wi > 0 ? (line.size < 50 ? 9 : 14) : 0}
                dy={(1 - p) * 9}
                opacity={Math.max(p, ghost)}
                fill={fill}
                stroke={hiP > 0 ? P4.paperLight : 'none'}
                strokeWidth={hiP > 0 ? 7 : 0}
                paintOrder="stroke"
                fontWeight={hiP > 0.6 ? 700 : 600}
              >
                {w.t}
              </tspan>
            );
          })}
        </text>
      ))}

      {/* সই — মা */}
      <text
        x={842}
        y={908}
        textAnchor="end"
        fontFamily={FONT}
        fontStyle="italic"
        fontWeight={700}
        fontSize={66}
        fill={P4.inkRed}
        opacity={sig}
        transform={`rotate(-4 842 908) translate(0 ${(1 - sig) * 12})`}
      >
        — মা
      </text>
    </g>
  );
};

// "এই টিকিটগুলো দিয়ে আমাকে পুরো শহর ঘোরাস" — not-er niche golden chhobi-patti:
// age ticket-gulo, tarpor ticket theke shohor + bus
const SKY: [number, number, number, number, number[]][] = [
  [90, 1246, 76, 92, [0, 1]], [174, 1246, 58, 64, [1]], [240, 1246, 92, 118, [0, 2]],
  [340, 1246, 64, 80, [1]], [780, 1246, 86, 108, [0, 1]], [874, 1246, 62, 74, [1]], [944, 1246, 46, 56, [0]],
];

const CityPanel = ({t}: {t: number}) => {
  const inP = ramp(t, 12.55, 12.98, 0, 1, outBack) * (1 - ramp(t, 16.05, 16.5, 0, 1, inOut));
  if (inP <= 0.001 || t > 17) return null;
  const ticketsOut = 1 - ramp(t, 14.3, 14.62, 0, 1, inOut);
  const cityIn = ramp(t, 14.45, 14.8, 0, 1, outCubic);
  const drive = ramp(t, 14.56, 16.2, 0, 1);
  const busX = 150 + 740 * drive;
  const tk = [
    {x: 240, y: 1128, rot: -16, at: 12.78, w: 136, h: 64, col: '#f2d488', red: true},
    {x: 468, y: 1090, rot: 8, at: 13.04, w: 136, h: 64, col: '#eccb76', red: false},
    {x: 696, y: 1114, rot: -6, at: 13.3, w: 136, h: 64, col: '#f6dd9c', red: true},
    {x: 868, y: 1152, rot: 22, at: 13.56, w: 122, h: 58, col: '#f0d07e', red: false},
  ];
  const pop = 0.9 + 0.1 * Math.min(1.15, inP);
  return (
    <g opacity={Math.min(1, inP)} transform={`translate(540 1106) scale(${pop}) translate(-540 -1150)`}>
      <defs>
        <clipPath id="cpClip"><rect x={72} y={1006} width={936} height={288} rx={22} /></clipPath>
      </defs>
      <rect x={64} y={1000} width={952} height={300} rx={28} fill="#1a100b" opacity={0.92} stroke={P4.goldDeep} strokeWidth={6} />
      <rect x={76} y={1012} width={928} height={276} rx={20} fill="none" stroke="#6b4a2a" strokeWidth={3} opacity={0.7} />
      <g clipPath="url(#cpClip)">
        {/* ---- shohor + bus ---- */}
        {cityIn > 0.01 && (
          <g opacity={cityIn}>
            <ellipse cx={540} cy={1270} rx={520} ry={120} fill="#ffb938" opacity={0.16} />
            {SKY.map(([x, y, w, h, wins], i) => (
              <g key={i}>
                <rect x={x} y={y - h} width={w} height={h} fill="#33231a" stroke="#c98a3c" strokeWidth={4} />
                {wins.map((k) => (
                  <rect key={k} x={x + 14 + k * 22} y={y - h + 16} width={12} height={14} fill="#ffd166" opacity={0.85} />
                ))}
                {[1, 2].map((r) => (
                  <rect key={r} x={x + 14} y={y - h + 40 + r * 18} width={w - 28} height={5} rx={2} fill="#c98a3c" opacity={0.35} />
                ))}
              </g>
            ))}
            {/* school clock tower */}
            <rect x={514} y={1150} width={52} height={96} fill="#3b281c" stroke="#ffd166" strokeWidth={4} />
            <path d="M506 1150 L540 1120 L574 1150 Z" fill="#3b281c" stroke="#ffd166" strokeWidth={4} strokeLinejoin="round" />
            <circle cx={540} cy={1182} r={15} fill="#1a100b" stroke="#ffd166" strokeWidth={4} />
            <path d="M540 1174 V1183 H548" stroke="#ffd166" strokeWidth={4} fill="none" strokeLinecap="round" />
            {/* bus stop */}
            <g transform="translate(400 1246)">
              <path d="M-4 0 V-70" stroke="#c98a3c" strokeWidth={6} />
              <rect x={-30} y={-92} width={52} height={26} rx={5} fill="#ffd166" stroke={P4.line} strokeWidth={4} />
            </g>
            {/* road */}
            <rect x={64} y={1238} width={952} height={40} fill="#2a1d15" />
            <path d="M64 1258 H1016" stroke="#ffd166" strokeWidth={4} strokeDasharray="26 22" opacity={0.6} strokeDashoffset={-t * 180} />
            <path d="M90 1228 Q320 1180 540 1222 T990 1216" fill="none" stroke="#ffe08a" strokeWidth={4} strokeDasharray="4 14" opacity={0.55} />
            {/* bus chhutche */}
            <g transform={`translate(0 ${Math.sin(t * 16) * 2})`}>
              <ellipse cx={busX - 72} cy={1220} rx={84} ry={20} fill="#ffe08a" opacity={0.35} />
              <Bus x={busX} y={1222} s={0.21} />
            </g>
            {/* bus-er pichone ure asha ticket */}
            {[0, 1, 2].map((i) => {
              const tx = busX - 120 - i * 54;
              if (tx < 86) return null;
              return (
                <g key={i} transform={`translate(${tx} ${1206 - i * 8 + Math.sin(t * 5 + i) * 5}) rotate(${-18 + i * 14})`}>
                  <rect x={-24} y={-14} width={48} height={28} rx={4} fill="#f2d488" stroke={P4.line} strokeWidth={3} />
                  <rect x={10} y={-14} width={11} height={28} fill="#d8382e" opacity={0.85} />
                  <path d="M-16 -4 h22 M-16 4 h14" stroke="#5c3d1c" strokeWidth={3} strokeLinecap="round" />
                </g>
              );
            })}
          </g>
        )}
        {/* ---- ticket-gulo---- */}
        {ticketsOut > 0.01 && (
          <g opacity={ticketsOut}>
            <ellipse cx={540} cy={1160} rx={420} ry={110} fill="#ffb938" opacity={0.12} />
            {tk.map((k, i) => {
              const p = ramp(t, k.at, k.at + 0.24, 0, 1, outBack);
              const slide = ramp(t, 12.6 + i * 0.07, 12.95 + i * 0.07, 0, 1, outCubic);
              const tx = k.x - (1 - slide) * 320 + Math.sin(t * 2 + i) * 6;
              const ty = k.y + Math.sin(t * 3 + i * 1.7) * 7;
              return (
                <g key={i} transform={`translate(${tx} ${ty}) rotate(${k.rot}) scale(${0.3 + 0.7 * p})`} opacity={ramp(t, k.at, k.at + 0.12)}>
                  <rect x={-k.w / 2 + 6} y={-k.h / 2 + 8} width={k.w} height={k.h} rx={7} fill="#000" opacity={0.35} />
                  <rect x={-k.w / 2} y={-k.h / 2} width={k.w} height={k.h} rx={7} fill={k.col} stroke="#4a2c12" strokeWidth={5} />
                  {k.red && <rect x={k.w / 2 - 30} y={-k.h / 2 + 4} width={22} height={k.h - 8} fill="#bf3a2c" opacity={0.9} />}
                  <path d={`M${-k.w / 2 + 14} ${-k.h / 2 + 16} h${k.w * 0.42} M${-k.w / 2 + 12} ${-k.h / 2 + 32} h${k.w * 0.28}`} stroke="#5c3d1c" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
                  <circle cx={-k.w / 2 + 28} cy={k.h / 2 - 16} r={6} fill="#bf3a2c" opacity={0.7} />
                </g>
              );
            })}
            <Sparkle x={300} y={1060} r={18 + 4 * Math.sin(t * 8)} o={0.9 * ticketsOut} />
            <Sparkle x={760} y={1056} r={14 + 4 * Math.sin(t * 7 + 1)} o={0.8 * ticketsOut} rot={20} />
          </g>
        )}
      </g>
    </g>
  );
};

export const NoteScene = ({t}: {t: number}) => {
  if (t < 5.25 || t > 24.1 || (t > 17.4 && t < 21.3)) return null;

  // --- unfold progress ---
  const p1 = ramp(t, 6.15, 6.78, 0, 1, inOut); // daan half khulche
  const p2 = ramp(t, 6.88, 7.42, 0, 1, inOut); // upor-er flap uthche
  const p3 = ramp(t, 7.5, 8.02, 0, 1, inOut);  // upor-daan flap
  const s1 = Math.max(0.001, p1), s2 = Math.max(0.001, p2), s3 = Math.max(0.001, p3);

  // current bounding box center (bbox center-e camera lock thake)
  const cx = 305 + 195 * p1;
  const cy = 786.67 - 286.67 * p2;

  // --- camera ---
  const lift = ramp(t, 5.25, 6.15, 0, 1, outCubic);
  const zoomIn = ramp(t, 8.3, 16.7, 0, 1, Easing.inOut(Easing.sin));
  const zoomIn2 = ramp(t, 21.4, 24.1, 0, 1, Easing.inOut(Easing.sin));
  // "এই টিকিটগুলো দিয়ে ... পুরো শহর ঘোরাস" somoy not-ta ektu upore soriye nicher pattite chhobi dekhay
  const illusIn = ramp(t, 12.55, 13.0, 0, 1, inOut) * (1 - ramp(t, 16.1, 16.55, 0, 1, inOut));
  const S = (0.56 + 0.44 * lift + 0.02 * ramp(t, 6.15, 8.25) + 0.14 * zoomIn + 0.025 * zoomIn2) * (1 - 0.19 * illusIn);
  const camY = (1 - lift) * 125 - 85 * zoomIn - 10 * zoomIn2 - 235 * illusIn;
  const rot = -10 * (1 - lift) - 1.2 + 1.4 * ramp(t, 6.2, 8.3);
  // "মায়ের হাতের লেখা।" — tokhon-i hat-er lekha halka fute uthe, pore kotha-r sathe gorge hoy
  const ghost = ramp(t, 6.35, 7.25, 0, 1, outCubic) * (1 - 0.55 * ramp(t, 8.25, 8.55, 0, 1, inOut));

  // --- opacity: dhukche, flashback-e hariye jacche, abar firche ---
  const sceneIn = ramp(t, 5.25, 5.95, 0, 1, outCubic);
  const gone = Math.min(ramp(t, 16.78, 17.3, 0, 1, inOut), 1 - ramp(t, 21.35, 21.95, 0, 1, inOut));
  const op = sceneIn * (1 - gone) * (1 - ramp(t, 23.72, 24.05, 0, 1, inOut));

  // --- hat (paper dhore khulche) ---
  const handOp = ramp(t, 5.25, 5.6) * (1 - ramp(t, 8.25, 8.8, 0, 1, inOut));
  const leftX = 152, rightX = 500 + 390 * p1 - 44;
  const trem = Math.sin(t * 36) * 1.5;

  // --- highlight sparkles ---
  const spark = (start: number) => ramp(t, start, start + 0.15) * (1 - ramp(t, start + 0.55, start + 1.0));
  const sp1 = spark(10.25), sp2 = spark(15.08), sp3 = spark(21.7), sp4 = spark(22.28);

  return (
    <AbsoluteFill style={{opacity: op}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="npTable" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a1810" />
            <stop offset="0.55" stopColor="#1f120c" />
            <stop offset="1" stopColor="#140b07" />
          </linearGradient>
          <linearGradient id="npPaper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbf0d6" />
            <stop offset="0.5" stopColor="#f2e2bd" />
            <stop offset="1" stopColor="#e7d2a4" />
          </linearGradient>
          <radialGradient id="npLamp" cx="0.5" cy="0.36" r="0.6">
            <stop offset="0" stopColor="#ffd182" stopOpacity={0.38} />
            <stop offset="0.55" stopColor="#ffb347" stopOpacity={0.12} />
            <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="npVig" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.5" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.72} />
          </radialGradient>

          <clipPath id="npC0"><rect x={110} y={FOLD_BOT} width={390} height={286.67} /></clipPath>
          <clipPath id="npC1"><rect x={500} y={FOLD_BOT} width={390 * s1} height={286.67} /></clipPath>
          <clipPath id="npC2"><rect x={110} y={FOLD_BOT - 573.33 * s2} width={390} height={573.33 * s2} /></clipPath>
          <clipPath id="npC3"><rect x={500} y={70} width={390 * s3} height={573.33} /></clipPath>
        </defs>

        {/* table top */}
        <rect width={W} height={H} fill="url(#npTable)" />
        <path d="M0 505 H1080 M0 1085 H1080 M0 1560 H1080" stroke="#0d0705" strokeWidth={6} opacity={0.55} />
        <path d="M0 520 H1080 M0 1100 H1080" stroke="#3a2116" strokeWidth={3} opacity={0.5} />
        <rect width={W} height={H} fill="url(#npLamp)" style={{mixBlendMode: 'screen'}} />

        {/* paper + camera */}
        <g transform={`translate(540 ${840 + camY}) rotate(${rot}) scale(${S}) translate(${-cx} ${-cy})`}>
          <g style={{filter: 'drop-shadow(14px 18px 12px rgba(0,0,0,0.5))'}}>
            {/* BL panel — shobshomoy dekha jay */}
            <g clipPath="url(#npC0)">
              <Paper t={t} ghost={ghost} />
            </g>
            {/* BR — daan half kholche */}
            <g clipPath="url(#npC1)">
              <g transform={`translate(500 0) scale(${s1} 1) translate(-500 0)`}>
                <Paper t={t} ghost={ghost} />
              </g>
              <rect x={500} y={FOLD_BOT} width={390 * s1} height={286.67} fill="#1a0f08" opacity={(1 - s1) * 0.5} />
            </g>
            {/* TL — upor-er flap uthche */}
            <g clipPath="url(#npC2)">
              <g transform={`translate(0 ${FOLD_BOT}) scale(1 ${s2}) translate(0 ${-FOLD_BOT})`}>
                <Paper t={t} ghost={ghost} />
              </g>
              <rect x={110} y={FOLD_BOT - 573.33 * s2} width={390} height={573.33 * s2} fill="#1a0f08" opacity={(1 - s2) * 0.45} />
            </g>
            {/* TR — sesh flap */}
            <g clipPath="url(#npC3)">
              <g transform={`translate(500 0) scale(${s3} 1) translate(-500 0)`}>
                <Paper t={t} ghost={ghost} />
              </g>
              <rect x={500} y={70} width={390 * s3} height={573.33} fill="#1a0f08" opacity={(1 - s3) * 0.45} />
            </g>
          </g>

          {/* highlight sparkles */}
          {sp1 > 0.01 && (
            <g opacity={sp1}>
              <Sparkle x={636} y={306} r={24 + 6 * Math.sin(t * 10)} />
              <Sparkle x={664} y={282} r={13} rot={18} />
              <Sparkle x={560} y={278} r={11} o={0.8} />
            </g>
          )}
          {sp2 > 0.01 && (
            <g opacity={sp2}>
              <Sparkle x={656} y={512} r={24 + 6 * Math.sin(t * 10)} />
              <Sparkle x={684} y={490} r={12} rot={22} />
              <Sparkle x={592} y={506} r={11} o={0.8} />
            </g>
          )}
          {sp3 > 0.01 && (
            <g opacity={sp3}>
              <Sparkle x={584} y={644} r={22 + 5 * Math.sin(t * 10)} />
              <Sparkle x={612} y={618} r={11} rot={15} />
            </g>
          )}
          {sp4 > 0.01 && (
            <g opacity={sp4}>
              <Sparkle x={652} y={748} r={20 + 5 * Math.sin(t * 10)} />
              <Sparkle x={680} y={722} r={10} />
            </g>
          )}

          {/* Rafi-r dui hat: paper dhore khulche */}
          {handOp > 0.01 && (
            <g opacity={handOp}>
              <HandArt x={leftX} y={922} rot={-16} s={0.6} tremor={trem} />
              <HandArt x={rightX} y={922} rot={18} s={0.6} tremor={-trem} grip={0.25 + 0.2 * Math.sin(t * 5)} />
            </g>
          )}
        </g>

        {/* ticket -> shohor-er chhobi-patti */}
        <CityPanel t={t} />

        <DustMotes t={t} n={18} x={80} y={260} w={920} h={1000} o={0.4} seed="note-dust" up={10} />
        <rect width={W} height={H} fill="url(#npVig)" />
        {/* bortoman-e ferar por ektu thanda nilche chowa */}
        <rect width={W} height={H} fill="#1c3a6b" opacity={0.3 * ramp(t, 21.5, 22.4)} style={{mixBlendMode: 'soft-light'}} />
      </svg>
    </AbsoluteFill>
  );
};
