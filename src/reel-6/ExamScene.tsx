import {AbsoluteFill, Easing} from 'remotion';
import {C} from '../theme';
import {inOut, outBack, outCubic, P4, ramp, W, H} from '../reel-4/common';
import {PopWords, redWhite, coldWhite} from '../reel-5/TextFx';
import {SirFace} from './Faces';
import {ColdDust, FONT6, L6, OfficeBackdrop, OfficeChairBack, Vignette6} from './Scenery6';
import {lipAt} from './lips';
import {BigWords} from './OfficeScene';

// ============================================================
// SHOT 8-10 (13.90 - 19.70s)
//   13.90-16.55 : top-down printed question paper, red pen circles 3 mistakes,
//                 countdown ring "২ মিনিট"
//   16.55-18.40 : 3 quick cuts on the 3 circles -> "১ ২ ৩" pop + flash
//   18.40-19.70 : sir's surprised face ("দুই মিনিটের আগেই।")
// ============================================================

// paper-local qy = top of each question block (screen y = qy, paper spans 296..1296)
const QS = [
  {y: 548, q: '১. বাংলা ভাষার আদি নিদর্শন কোনটি?', a: 'ক) চর্যাপদ', b: 'খ) শ্রীকৃষ্ণকীর্তন', c: 'গ) মেঘনাদবধ কাব্য', d: 'ঘ) অনুবাদ সাহিত্য', wrong: 'খ', right: 'ক'},
  {y: 720, q: '২. ১৯৭১ সালের মহান মুক্তিযুদ্ধের সময়কাল?', a: 'ক) ২৬ মার্চ – ১৬ ডিসেম্বর', b: 'খ) ২৬ মার্চ – ১৫ ডিসেম্বর', c: 'গ) ২৫ মার্চ – ১৬ ডিসেম্বর', d: 'ঘ) ২৬ মার্চ – ১৪ ডিসেম্বর', wrong: 'খ', right: 'ক'},
  {y: 892, q: '৩. "সোনার তরী" কাব্যগ্রন্থের রচয়িতা কে?', a: 'ক) কাজী নজরুল ইসলাম', b: 'খ) জীবনানন্দ দাশ', c: 'গ) রবীন্দ্রনাথ ঠাকুর', d: 'ঘ) জসীম উদ্দীন', wrong: 'ক', right: 'গ'},
  {y: 1064, q: '৪. সূর্য থেকে পৃথিবীর গড় দূরত্ব কত?', a: 'ক) ১৫ কোটি কিমি', b: 'খ) ১৪ কোটি কিমি', c: 'গ) ১৩ কোটি কিমি', d: 'ঘ) ১২ কোটি কিমি', wrong: 'খ', right: 'ক'},
];

// red circles around the 3 wrong answers (same coords as Paper text)
const CIRCLES = [
  {cx: 705, cy: 581, rx: 162, ry: 30, at: 14.6, zoomAt: 16.55, num: '১', flat: 16.76, side: -1},
  {cx: 720, cy: 753, rx: 174, ry: 30, at: 15.0, zoomAt: 17.2, num: '২', flat: 17.36, side: -1},
  {cx: 300, cy: 925, rx: 164, ry: 30, at: 15.4, zoomAt: 17.82, num: '৩', flat: 17.96, side: -1},
];

const Paper = ({t, cx, cy, scale}: {t: number; cx: number; cy: number; scale: number}) => {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`}>
      {/* desk surface */}
      <rect x={-900} y={-900} width={W + 1800} height={H + 1800} fill="#20344d" />
      <path d="M-900 240 H1980 M-900 1740 H1980" stroke="#14263c" strokeWidth={8} opacity={0.55} />
      {/* desk light pool */}
      <ellipse cx={540} cy={800} rx={700} ry={820} fill="#bfe0ff" opacity={0.1} style={{mixBlendMode: 'screen'}} />
      {/* answer sheet shadow */}
      <rect x={98} y={310} width={896} height={1000} rx={14} fill="#050b14" opacity={0.5} />
      {/* paper */}
      <g transform="rotate(-1.6 540 800)">
        <rect x={94} y={296} width={896} height={1000} rx={12} fill="#f3eedd" stroke="#7a6a4a" strokeWidth={8} />
        <rect x={116} y={318} width={852} height={956} rx={6} fill="none" stroke="#c9bb96" strokeWidth={3} />
        <text x={540} y={382} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={48} fill="#1f2c3c">দৈনিক প্রেস • নিয়োগ পরীক্ষা</text>
        <text x={540} y={426} textAnchor="middle" fontFamily={FONT6} fontWeight={600} fontSize={27} fill="#5a5a52">পদের নাম: সহকারী সম্পাদক (লিখিত) • সময়: ২ মিনিট</text>
        <path d="M150 450 H934" stroke="#8a7a5a" strokeWidth={4} strokeDasharray="12 10" opacity={0.7} />
        <text x={160} y={502} fontFamily={FONT6} fontWeight={600} fontSize={29} fill="#3c3428">পরীক্ষার্থী: রাফি আহমেদ</text>
        <text x={938} y={502} textAnchor="end" fontFamily={FONT6} fontWeight={700} fontSize={31} fill="#a8352b">নম্বর: ___ / ১০০</text>
        {/* questions */}
        {QS.map((q, qi) => (
          <g key={qi}>
            <text x={150} y={q.y} fontFamily={FONT6} fontWeight={700} fontSize={31} fill="#1e2a3a">{q.q}</text>
            {[0, 1, 2, 3].map((oi) => {
              const opt = [q.a, q.b, q.c, q.d][oi];
              const col = oi % 2 === 0 ? 150 : 560;
              const row = Math.floor(oi / 2);
              return (
                <text key={oi} x={col} y={q.y + 42 + row * 37} fontFamily={FONT6} fontWeight={600} fontSize={27} fill="#37424e">{opt}</text>
              );
            })}
            {/* student marks: tick near chosen */}
            <path d={`M900 ${q.y + 6} l10 13 l24 -28`} fill="none" stroke="#2a4a8a" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
          </g>
        ))}
        {/* rough margin note */}
        <text x={160} y={1262} fontFamily={FONT6} fontWeight={600} fontSize={24} fill="#7a6a52">* সময় শেষ হওয়ার আগেই জমা দাও</text>
        {/* red pen circles */}
        {CIRCLES.map((c, i) => {
          const p = ramp(t, c.at, c.at + 0.28, 0, 1, outCubic);
          if (p <= 0.001) return null;
          const k = p * 2.3;
          return (
            <g key={i} transform={`rotate(-2.5 ${c.cx} ${c.cy})`}>
              <ellipse cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill="none" stroke="#c22f22" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.min(1, k)} 1`} />
              {k > 1 && <ellipse cx={c.cx + 5} cy={c.cy + 3} rx={c.rx - 6} ry={c.ry - 5} fill="none" stroke="#c22f22" strokeWidth={6} strokeLinecap="round" opacity={0.5 * ramp(t, c.at + 0.3, c.at + 0.5)} />}
              {/* red cross near wrong answer */}
              {t > c.at + 0.2 && (
                <g opacity={ramp(t, c.at + 0.2, c.at + 0.35)} transform={`translate(${c.cx + (c.rx + 30) * c.side} ${c.cy - 26})`}>
                  <path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#c22f22" strokeWidth={11} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
};

// pen nib (foreground) moving near the highlighted circle
const PenNib = ({t, x, y, rot = -34}: {t: number; x: number; y: number; rot?: number}) => (
  <g transform={`translate(${x + Math.sin(t * 19) * 3} ${y + Math.cos(t * 23) * 2}) rotate(${rot})`}>
    <rect x={0} y={-16} width={360} height={34} rx={16} fill="#1e3a63" {...L6} strokeWidth={8} />
    <rect x={30} y={-22} width={70} height={46} rx={12} fill="#c53a2e" {...L6} strokeWidth={7} />
    <path d="M0 -10 L-46 0 L0 10 Z" fill="#d8c9a8" {...L6} strokeWidth={6} />
    <path d="M-44 0 L-60 0" stroke="#c22f22" strokeWidth={7} strokeLinecap="round" />
  </g>
);

const CountRing = ({t}: {t: number}) => {
  const left = 1 - ramp(t, 14.3, 19.85, 0, 1);
  const r = 82;
  const circ = 2 * Math.PI * r;
  const col = left > 0.34 ? '#ffd166' : '#ff5a44';
  const pulse = 1 + 0.05 * Math.max(0, Math.sin(t * 8 + 1)) * (left < 0.5 ? 1 : 0.3);
  return (
    <g transform="translate(186 246) scale(0.9)">
      <circle r={r + 26} fill="rgba(8,16,28,0.72)" stroke="#20364f" strokeWidth={6} />
      <circle r={r} fill="none" stroke="#2a4058" strokeWidth={16} />
      <circle
        r={r} fill="none" stroke={col} strokeWidth={16} strokeLinecap="round"
        strokeDasharray={`${circ * left} ${circ}`} transform="rotate(-90)"
        style={{filter: `drop-shadow(0 0 8px ${col})`}}
      />
      <g transform={`scale(${pulse})`}>
        <text x={0} y={-4} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={48} fill="#fff3d6">২:০০</text>
        <text x={0} y={34} textAnchor="middle" fontFamily={FONT6} fontWeight={600} fontSize={26} fill="#bfd8f2">মিনিট</text>
      </g>
    </g>
  );
};

const PaperShot = ({t}: {t: number}) => {
  // zoom follows the three quick cuts
  const segs = [
    {a: 14.0, b: 16.55, cx: 540, cy: 800, s: 1.06},
    {a: 16.55, b: 17.2, cx: 705, cy: 581, s: 1.9},
    {a: 17.2, b: 17.82, cx: 720, cy: 753, s: 1.9},
    {a: 17.82, b: 18.4, cx: 300, cy: 925, s: 1.9},
  ];
  const seg = segs.find((x) => t >= x.a && t < x.b) ?? segs[0];
  const drift = seg.a === 14.0 ? 1.06 + 0.03 * ramp(t, 14.0, 16.55) : 1.9 + 0.06 * ramp(t, seg.a, seg.b);
  return (
    <g>
      <Paper t={t} cx={seg.cx} cy={seg.cy} scale={drift} />
      {/* red pen during first pass */}
      {t < 16.55 && t > 14.45 && (
        <PenNib t={t} x={720 - 150 * Math.sin((t - 14.5) * 1.2)} y={790 + 90 * Math.sin(t * 2.6)} rot={-32 + 8 * Math.sin(t * 5)} />
      )}
      {segs.slice(1).map((sg, i) => {
        if (t < sg.a || t >= sg.b) return null;
        const c = CIRCLES[i];
        return <PenNib key={i} t={t} x={c.cx + 112} y={c.cy + 132} rot={-42 + 8 * Math.sin(t * 12)} />;
      })}
      {/* countdown ring (HUD — hidden during zoom cuts) */}
      {t < 16.55 && <CountRing t={t} />}
      {t < 16.55 && (
        <BigWords t={t} words={[['২', 15.86, '#ffe08a'], ['মিনিট', 16.04, '#ffc93c']]} size={118} top={150} end={16.56} gap={16} />
      )}
      {/* big cut numbers (dark badge so it reads over paper) */}
      {segs.slice(1).map((sg, i) => {
        if (t < sg.a || t >= sg.b) return null;
        const c = CIRCLES[i];
        const p = ramp(t, sg.a, sg.a + 0.2, 0, 1, outBack);
        return (
          <g key={i}>
            <rect width={W} height={H} fill="#fff8e8" opacity={0.85 * (1 - ramp(t, sg.a, sg.a + 0.16))} />
            <g transform={`translate(540 1600) scale(${0.5 + 0.5 * p})`}>
              <circle r={124} fill="#0d1c30" stroke="#ffd166" strokeWidth={14} opacity={0.97} />
              <text y={24} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={190} fill="#ffd166" stroke={P4.line} strokeWidth={18} paintOrder="stroke" style={{filter: 'drop-shadow(0 0 22px rgba(255,90,50,0.65))'}}>
                {c.num}
              </text>
            </g>
          </g>
        );
      })}
      <ColdDust t={t} id="exam-dust" n={12} o={0.35} col="#fff3d0" />
      <Vignette6 id="ex" strength={0.62} cy={0.48} inner={0.46} />
      <rect width={W} height={H} fill="#0a1e3c" opacity={0.12} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

const SirWow = ({t}: {t: number}) => {
  const lip = lipAt(t, 'sir');
  const push = 1 + 0.05 * ramp(t, 18.4, 19.7);
  const glint = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <g>
      <OfficeBackdrop t={t} id="of6w" />
      <g transform={`translate(540 860) scale(${push}) translate(-540 -860)`}>
        <OfficeChairBack x={560} y={1060} s={1.0} />
        <g transform="translate(560 700) scale(1.08)">
          <SirFace t={t} viseme={lip.viseme} open={lip.open} lookX={0.1} lookY={0.25} mood="surprised" browY={-24} eyeWide={0.85} glasses={1} glint={glint} seed={3} />
        </g>
      </g>
      <Vignette6 id="of6w" strength={0.74} cy={0.4} inner={0.4} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.18} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

export const ExamScene = ({t}: {t: number}) => {
  const wow = t >= 18.4;
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1320'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {!wow && <PaperShot t={t} />}
        {wow && <SirWow t={t} />}
        {!wow && t < 14.3 && <rect width={W} height={H} fill="#eaf4ff" opacity={0.6 * (1 - ramp(t, 13.9, 14.14))} />}
        {wow && <rect width={W} height={H} fill="#fff8e8" opacity={0.55 * (1 - ramp(t, 18.4, 18.64))} />}
      </svg>
      {t < 18.4 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 146, display: 'flex', justifyContent: 'center', opacity: ramp(t, 14.3, 14.5) * (1 - ramp(t, 15.68, 15.86))}}>
          <div style={{fontFamily: FONT6, fontWeight: 600, fontSize: 44, color: '#dbe9ff', letterSpacing: 8, textShadow: '0 0 18px rgba(120,180,255,0.5)'}}>
            খাতায় ৩টা ভুল
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
