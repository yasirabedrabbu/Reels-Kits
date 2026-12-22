import {AbsoluteFill, random} from 'remotion';
import {C} from '../theme';
import {FireflyLogo, H, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {ColdNote} from '../reel-5/TextFx';
import {FONT6, TicketFrontCard, Vignette6} from './Scenery6';
import {BigWords} from './OfficeScene';

// ============================================================
// OUTRO (62.84 - 67.79s) — HARD CUT TO BLACK
//   floating ticket (glowing ৪৮) + fireflies + FireflyLogo
//   "স্যার কে?" (62.84) -> "দোষকের নিচে ৪৮ নম্বর টিকিটে কী?" (63.78-66.04)
//   -> "চলবে... পর্ব ৭ আসছে।" (66.26-67.46) -> "কমেন্টে লেখো 👇" + গল্প জোনাকি
// ============================================================

const BrandRow = ({t}: {t: number}) => {
  const op = ramp(t, 66.35, 66.62);
  if (op <= 0.01) return null;
  const b = ramp(t, 66.4, 66.85, 0, 1, outBack);
  const pulse = 1 + 0.025 * Math.sin(t * 6);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: op}}>
      <div
        style={{
          transform: `scale(${(0.6 + 0.4 * b) * pulse})`, background: 'linear-gradient(180deg, #ffe08a 0%, #ffb938 100%)',
          border: `6px solid ${P4.line}`, borderRadius: 999, padding: '10px 46px 14px', fontFamily: FONT6, fontWeight: 700,
          fontSize: 56, lineHeight: 1.15, color: P4.line, boxShadow: '0 0 40px rgba(255,196,80,0.55), 0 8px 0 rgba(90,50,10,0.5)',
          display: 'flex', alignItems: 'center', gap: 14,
        }}
      >
        কমেন্টে লেখো
        <svg width={54} height={54} viewBox="0 0 64 64">
          <path d="M30 8 V40 M18 30 L30 44 L42 30" fill="none" stroke={P4.line} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, transform: `scale(${0.65 + 0.35 * b})`}}>
        <svg width={140} height={140} viewBox="-96 -104 192 200">
          <FireflyLogo t={t} s={0.78} />
        </svg>
        <div style={{fontFamily: FONT6, fontWeight: 700, fontSize: 74, lineHeight: 1.1, color: P4.cream, textShadow: '0 0 32px rgba(255,225,110,0.65), 0 0 74px rgba(255,200,60,0.32)'}}>
          গল্প জোনাকি
        </div>
      </div>
    </div>
  );
};

export const OutroScene = ({t}: {t: number}) => {
  const inO = ramp(t, 62.84, 62.9);
  const endFade = ramp(t, 67.56, 67.78, 0, 1, inOut);
  const bob = Math.sin(t * 1.9) * 12;
  const sway = Math.sin(t * 1.15) * 3.2;
  const glow = 0.55 + 0.35 * Math.sin(t * 5.2);
  const foldPulse = Math.max(0, 1 - Math.abs(t - 66.96) * 9);
  const q1Out = 1 - ramp(t, 63.66, 63.84);
  const q2Out = 1 - ramp(t, 66.0, 66.2);
  const b1 = ramp(t, 66.08, 66.42, 0, 1, outBack);
  const b2 = ramp(t, 66.26, 66.6, 0, 1, outBack);
  const b3 = ramp(t, 66.95, 67.25, 0, 1, outBack);
  const o1 = ramp(t, 66.08, 66.2);
  const o2 = ramp(t, 66.26, 66.38);
  const o3 = ramp(t, 66.95, 67.07);
  return (
    <AbsoluteFill style={{backgroundColor: '#030405'}}>
      <div style={{position: 'absolute', inset: 0, opacity: inO}}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
          <defs>
            <radialGradient id="ou6Glow" cx="0.5" cy="0.44" r="0.64">
              <stop offset="0" stopColor="#4c4a22" stopOpacity={0.62} />
              <stop offset="0.45" stopColor="#1e2416" stopOpacity={0.45} />
              <stop offset="1" stopColor="#000" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ou6Halo" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffe08a" stopOpacity={0.3} />
              <stop offset="0.5" stopColor="#d9a83c" stopOpacity={0.12} />
              <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ou6Fire" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffffd0" stopOpacity={0.95} />
              <stop offset="0.35" stopColor="#ffe45c" stopOpacity={0.6} />
              <stop offset="1" stopColor="#ffd23c" stopOpacity={0} />
            </radialGradient>
            <radialGradient id="ou6Vig" cx="0.5" cy="0.46" r="0.76">
              <stop offset="0.55" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.86} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="#040507" />
          <rect width={W} height={H} fill="url(#ou6Glow)" />
          {/* halo behind floating ticket */}
          <circle cx={540} cy={880} r={560} fill="url(#ou6Halo)" opacity={0.65 + 0.3 * Math.abs(Math.sin(t * 4.2))} />
          {/* floating golden dust */}
          {Array.from({length: 34}, (_, i) => {
            const x = random(`ou6-x${i}`) * W + Math.sin(t * 0.7 + i) * 22;
            const y = (((random(`ou6-y${i}`) * 1200 - t * (14 + random(`ou6-s${i}`) * 26)) % 1200) + 1200) % 1200 + 260;
            const r = 2 + random(`ou6-r${i}`) * 4;
            const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.9 + random(`ou6-t${i}`) * 1.6) + i * 1.7));
            return <circle key={i} cx={x} cy={y} r={r} fill="#ffdf8a" opacity={0.45 * tw} />;
          })}
          {/* fireflies buzzing around ticket */}
          {Array.from({length: 13}, (_, i) => {
            const r = (k: string) => random(`ou6ff-${i}-${k}`);
            const a = t * (0.65 + r('s') * 0.85) + r('a') * 6.28;
            const radX = 200 + r('d') * 240 + Math.sin(t * 1.6 + i) * 30;
            const radY = 150 + r('d') * 170 + Math.sin(t * 1.9 + i * 1.3) * 24;
            const fx = 540 + Math.cos(a) * radX;
            const fy = 880 + Math.sin(a * 1.28) * radY;
            const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (2.4 + r('t') * 2.2) + i * 1.4));
            return (
              <g key={i} opacity={tw}>
                <circle cx={fx} cy={fy} r={20 + r('r') * 12} fill="url(#ou6Fire)" />
                <circle cx={fx} cy={fy} r={4 + r('r') * 2} fill="#fffbd0" />
              </g>
            );
          })}
          {/* floating ticket */}
          <g transform={`translate(${540} ${880 + bob}) rotate(${sway + 1.5}) scale(${0.56} ${0.56 * (1 - 0.06 * foldPulse)}) translate(-480 -260)`}>
            <TicketFrontCard id="ou6ticket" t={t} glow={glow} />
          </g>
          <Sparkle x={230} y={540} r={22 + 6 * Math.sin(t * 7)} col="#ffe9a8" o={0.85} />
          <Sparkle x={880} y={640} r={18 + 5 * Math.sin(t * 6 + 1)} col="#ffe9a8" o={0.75} rot={20} />
          <Sparkle x={300} y={1180} r={16 + 5 * Math.sin(t * 8 + 2)} col="#ffe9a8" o={0.7} />
          <Sparkle x={820} y={1140} r={14 + 4 * Math.sin(t * 7 + 3)} col="#ffe9a8" o={0.65} rot={12} />
          <rect width={W} height={H} fill="url(#ou6Vig)" />
        </svg>

        {/* Q1: "স্যার কে?" (62.84 - 63.56) */}
        {t < 63.9 && q1Out > 0.01 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', opacity: q1Out}}>
            <div style={{display: 'flex', gap: 26, fontFamily: FONT6, fontWeight: 700, fontSize: 172, lineHeight: 1.1, whiteSpace: 'nowrap'}}>
              {[['স্যার', 62.84, '#f4f8ff'], ['কে?', 63.15, '#ffd166']].map(([txt, st, col], i) => {
                const p = ramp(t, Number(st) - 0.02, Number(st) + 0.22, 0, 1, outBack);
                const o = ramp(t, Number(st) - 0.02, Number(st) + 0.08);
                return (
                  <span key={i} style={{display: 'inline-block', opacity: o, color: col as string, transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * (i ? 6 : -6)}deg)`, WebkitTextStroke: `16px ${P4.line}`, paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,0.45), 0 0 46px rgba(255,200,80,0.55)'}}>
                    {txt}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Q2: "দোষকের নিচে ৪৮ নম্বর টিকিটে কী?" (63.78 - 66.04) */}
        {t >= 63.7 && t < 66.25 && q2Out > 0.01 && (
          <div style={{position: 'absolute', inset: 0, opacity: q2Out}}>
            <BigWords t={t} words={[['দোষকের', 63.78, '#f4f8ff'], ['নিচে', 64.17, '#f4f8ff']]} size={84} top={214} end={66.12} gap={18} />
            <BigWords t={t} words={[['৪৮', 64.44, '#ffd166'], ['নম্বর', 64.77, '#ffd166'], ['টিকিটে', 65.17, '#f4f8ff'], ['কী?', 65.62, '#ffe08a']]} size={98} top={326} end={66.12} gap={18} />
          </div>
        )}

        {/* Q3: "চলবে... পর্ব ৭ আসছে।" (66.08 - end) */}
        {o1 > 0.01 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 214, display: 'flex', justifyContent: 'center', opacity: o1}}>
            <div style={{fontFamily: FONT6, fontWeight: 700, fontSize: 100, lineHeight: 1.1, color: P4.cream, transform: `scale(${0.6 + 0.4 * b1})`, textShadow: '0 0 40px rgba(255,205,90,0.55), 0 6px 0 rgba(120,70,10,0.55)'}}>
              চলবে...
            </div>
          </div>
        )}
        {o2 > 0.01 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center', gap: 24, opacity: o2}}>
            <span style={{fontFamily: FONT6, fontWeight: 700, fontSize: 164, lineHeight: 1.1, color: '#ffe08a', display: 'inline-block', transform: `scale(${0.5 + 0.5 * b2}) rotate(-3deg)`, WebkitTextStroke: `16px ${P4.line}`, paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,0.45), 0 0 46px rgba(255,200,80,0.6)'}}>
              পর্ব
            </span>
            <span style={{fontFamily: FONT6, fontWeight: 700, fontSize: 164, lineHeight: 1.1, color: '#ffd166', display: 'inline-block', transform: `scale(${0.5 + 0.5 * b2}) rotate(3deg)`, WebkitTextStroke: `16px ${P4.line}`, paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,0.45), 0 0 46px rgba(255,200,80,0.6)'}}>
              ৭
            </span>
          </div>
        )}
        {o3 > 0.01 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', opacity: o3}}>
            <div style={{fontFamily: FONT6, fontWeight: 700, fontSize: 74, lineHeight: 1.15, color: '#fff6e4', transform: `scale(${0.6 + 0.4 * b3})`, textShadow: '0 0 28px rgba(255,220,130,0.6), 0 4px 0 rgba(60,35,5,0.6)'}}>
              আসছে।
            </div>
          </div>
        )}
        <BrandRow t={t} />
      </div>
      {endFade > 0.001 && <AbsoluteFill style={{backgroundColor: '#000', opacity: endFade}} />}
    </AbsoluteFill>
  );
};
