import {AbsoluteFill, Easing, random} from 'remotion';
import {C} from '../theme';
import {FireflyLogo, H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {p5font as FONT, p5line as L, TargetIcon} from './Scenery5';
import {ColdNote} from './TextFx';

// ============================================================
// OUTRO (42.2 - 50.05s)
//   42.2-45.6 : interview room-er bondho dorja, "INTERVIEW" sign, ghame bheja hat hatle-r dike
//   45.6-45.9 : hard cut -> 0.3s kalo
//   45.9-50.05: sesher card - "চলবে..." / "পর্ব ৬: ইন্টারভিউ" / ফলো করো / গল্প জোনাকি + firefly
// ============================================================

const InterviewDoor = ({t}: {t: number}) => {
  const inO = ramp(t, 42.2, 42.42);
  const outO = 1 - ramp(t, 45.5, 45.6);
  const approach = ramp(t, 42.75, 45.42, 0, 1, Easing.inOut(Easing.quad));
  const zoom = 1 + 0.13 * ramp(t, 42.2, 45.6, 0, 1, Easing.inOut(Easing.quad));
  const fx = 600 + 90 * ramp(t, 42.2, 45.6, 0, 1, inOut);
  const fy = 880 + 100 * ramp(t, 42.2, 45.6, 0, 1, inOut);
  const handX = 1000 + (822 - 1000) * approach + Math.sin(t * 11) * 2 + Math.sin(t * 29) * 1.2;
  const handY = 1750 + (1092 - 1750) * approach + Math.cos(t * 9) * 3;
  const tremor = Math.sin(t * 17) * 2.4 + Math.sin(t * 37) * 1.1;
  const touch = ramp(t, 45.36, 45.55, 0, 1, outCubic);
  const pulse = 0.6 + 0.4 * Math.sin(t * 3.2);
  // falling sweat drop from the wrist (loops)
  const dropPh = ((t - 42.2) * 0.55) % 1;
  const dropX = handX + 70 + dropPh * 26;
  const dropY = handY + 250 + dropPh * dropPh * 320;

  return (
    <AbsoluteFill style={{opacity: inO * outO, backgroundColor: '#070b12', filter: `saturate(${0.42 - 0.1 * ramp(t, 44.5, 45.5)}) contrast(1.06) brightness(0.95)`}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="id5Wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3a4e" />
            <stop offset="0.55" stopColor="#1b2838" />
            <stop offset="1" stopColor="#0d151f" />
          </linearGradient>
          <linearGradient id="id5Floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#28323e" />
            <stop offset="1" stopColor="#0c121a" />
          </linearGradient>
          <linearGradient id="id5Door" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4f6c78" />
            <stop offset="0.5" stopColor="#3c5561" />
            <stop offset="1" stopColor="#273b46" />
          </linearGradient>
          <linearGradient id="id5Sign" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef3f6" />
            <stop offset="1" stopColor="#c3d0d8" />
          </linearGradient>
          <radialGradient id="id5Spot" cx="0.5" cy="0.2" r="0.7">
            <stop offset="0" stopColor="#dff0ff" stopOpacity={0.42} />
            <stop offset="0.6" stopColor="#bcd8f0" stopOpacity={0.12} />
            <stop offset="1" stopColor="#bcd8f0" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="id5Cone" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0" stopColor="#e6f3ff" stopOpacity={0.34} />
            <stop offset="1" stopColor="#e6f3ff" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="id5Vig" cx="0.5" cy="0.48" r="0.72">
            <stop offset="0.36" stopColor="#000" stopOpacity={0} />
            <stop offset="0.78" stopColor="#000" stopOpacity={0.55} />
            <stop offset="1" stopColor="#000" stopOpacity={0.92} />
          </radialGradient>
          <radialGradient id="id5Touch" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="0.4" stopColor="#cfe6ff" stopOpacity={0.5} />
            <stop offset="1" stopColor="#cfe6ff" stopOpacity={0} />
          </radialGradient>
        </defs>

        <g transform={`translate(${fx} ${fy}) scale(${zoom}) translate(${-fx} ${-fy})`}>
          {/* corridor wall + floor */}
          <rect x={-400} y={-300} width={W + 800} height={1700} fill="url(#id5Wall)" />
          <rect x={-400} y={1400} width={W + 800} height={900} fill="url(#id5Floor)" />
          <rect x={-400} y={1388} width={W + 800} height={22} fill="#3a4a5c" />
          {/* wall panel lines + skirting */}
          <path d="M0 0 V1400 M120 0 V1400 M960 0 V1400 M1080 0 V1400" stroke="#0c141e" strokeWidth={5} opacity={0.5} />
          <rect x={-400} y={1330} width={W + 800} height={64} fill="#22303e" />
          {/* ceiling lamp glow */}
          <ellipse cx={540} cy={120} rx={620} ry={440} fill="url(#id5Spot)" />

          {/* door frame */}
          <rect x={262} y={300} width={556} height={1120} rx={10} fill="#22303c" {...L} strokeWidth={12} />
          {/* door leaf */}
          <rect x={292} y={330} width={496} height={1070} rx={6} fill="url(#id5Door)" {...L} strokeWidth={10} />
          {/* door panels */}
          <rect x={330} y={370} width={420} height={330} rx={6} fill="#46626e" {...L} strokeWidth={6} />
          <rect x={330} y={740} width={420} height={600} rx={6} fill="#405a66" {...L} strokeWidth={6} />
          <rect x={346} y={386} width={388} height={298} rx={4} fill="none" stroke="#6d8b98" strokeWidth={4} opacity={0.6} />
          <rect x={346} y={756} width={388} height={568} rx={4} fill="none" stroke="#62808d" strokeWidth={4} opacity={0.55} />
          {/* door number plate */}
          <rect x={352} y={690} width={112} height={38} rx={6} fill="#d5dde2" {...L} strokeWidth={5} />
          <text x={408} y={718} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#1f2c38">রুম ৪</text>

          {/* signboard above the door: INTERVIEW */}
          <rect x={288} y={186} width={504} height={102} rx={12} fill="#16212c" {...L} strokeWidth={10} />
          <rect x={302} y={198} width={476} height={78} rx={7} fill="url(#id5Sign)" {...L} strokeWidth={5} />
          <text x={540} y={254} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={50} letterSpacing={7} fill="#1d2c3c">
            INTERVIEW
          </text>
          {/* little spotlight cone on the sign */}
          <path d="M540 110 L380 186 H700 Z" fill="url(#id5Cone)" style={{mixBlendMode: 'screen'}} />
          <rect x={524} y={96} width={32} height={20} rx={6} fill="#cfe0ee" />
          {/* sign glow line */}
          <rect x={302} y={334} width={476} height={6} fill="#9fc6e8" opacity={0.35} />

          {/* handle: plate + lever */}
          <g>
            <rect x={716} y={940} width={46} height={220} rx={12} fill="#8a97a2" {...L} strokeWidth={8} />
            <circle cx={739} cy={966} r={7} fill="#2a3540" />
            <circle cx={739} cy={1134} r={7} fill="#2a3540" />
            <rect x={650} y={1036} width={118} height={34} rx={17} fill="#c9d3dc" {...L} strokeWidth={8} />
            <rect x={654} y={1040} width={100} height={9} rx={4} fill="#ffffff" opacity={0.5} />
            {/* wet cold gleam on the lever */}
            <circle cx={666} cy={1050} r={10} fill="#eaf6ff" opacity={0.55 + 0.3 * pulse} />
          </g>

          {/* Rafi-r ghame bheja hat dhire hatle-r dike */}
          <ellipse cx={handX + 60} cy={handY + 200} rx={200} ry={60} fill="#000" opacity={0.3} style={{filter: 'blur(14px)'}} />
          <HandArt x={handX} y={handY} rot={-64 - 6 * approach} s={0.74} grip={0.25 + 0.2 * touch} tremor={tremor} col="#c08a66" />
          {/* sweat beads on the hand + wrist */}
          <g>
            {[[-18, 60, 9, 15], [-44, 110, 7, 12], [-8, 150, 8, 14], [-56, 200, 6, 11], [-20, 248, 9, 16], [-34, 330, 7, 12], [-74, 420, 8, 14]].map(([dx, dy, rx, ry], i) => (
              <g key={i}>
                <ellipse cx={handX + dx} cy={handY + dy} rx={rx} ry={ry} fill="#dcefff" opacity={0.75} />
                <ellipse cx={handX + dx - 2} cy={handY + dy - 4} rx={rx * 0.35} ry={ry * 0.3} fill="#ffffff" opacity={0.9} />
              </g>
            ))}
            {/* rolling drop */}
            <ellipse cx={dropX} cy={dropY} rx={8} ry={13} fill="#dcefff" opacity={0.85 * (1 - dropPh * 0.5)} />
          </g>
          {/* tiny shake wobble lines near the hand (nervousness) */}
          <path d={`M${handX + 90} ${handY + 120} q14 -10 26 2 M${handX + 100} ${handY + 156} q12 -8 22 2`} fill="none" stroke="#cfe4fa" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(t * 16)} />

          {/* touch ripple at the handle */}
          {touch > 0.01 && (
            <g opacity={touch}>
              <circle cx={664} cy={1050} r={40 + 150 * touch} fill="url(#id5Touch)" style={{mixBlendMode: 'screen'}} />
              <circle cx={664} cy={1050} r={30 + 120 * touch} fill="none" stroke="#eaf4ff" strokeWidth={8 - 5 * touch} opacity={0.8} />
            </g>
          )}
        </g>

        {/* cold dust in the corridor air */}
        {Array.from({length: 16}, (_, i) => {
          const r = (k: string) => random(`id5-d${i}-${k}`);
          const px = r('x') * 1000 + Math.sin(t * 0.5 + i) * 18;
          const py = 300 + ((r('y') * 900 + t * 16) % 900);
          return <circle key={i} cx={px} cy={py} r={2 + r('r') * 3} fill="#dbeaff" opacity={0.25 + 0.25 * Math.sin(t * 1.2 + i)} />;
        })}
        {/* heavy vignette */}
        <rect width={W} height={H} fill="url(#id5Vig)" />
        <rect width={W} height={H} fill="#0a1a30" opacity={0.16} style={{mixBlendMode: 'soft-light'}} />
        {/* white flash at touch (cut) */}
        <rect width={W} height={H} fill="#ffffff" opacity={ramp(t, 45.46, 45.58, 0, 0.55)} />
      </svg>
      {/* choto thanda shada text: "হাতে ঘাম..." */}
      <ColdNote t={t} text="হাতে ঘাম..." from={44.78} to={45.56} top={1176} />
    </AbsoluteFill>
  );
};

// ---- End card ----
const EndCard = ({t}: {t: number}) => {
  const op = ramp(t, 45.88, 45.98);
  if (op <= 0.001) return null;
  const bounce = (start: number) => ramp(t, start, start + 0.44, 0, 1, outBack);
  const fade = (start: number) => ramp(t, start, start + 0.18);
  const b1 = bounce(45.92), o1 = fade(45.92); // চলবে...
  const b2 = bounce(46.86), o2 = fade(46.86); // পর্ব ৬:
  const b3 = bounce(47.95), o3 = fade(47.95); // ইন্টারভিউ + logo
  const b4 = bounce(48.98), o4 = fade(48.98); // ফলো করো
  const float = (i: number) => Math.sin(t * 2.1 + i * 1.3) * 4;
  const pulse = 1 + 0.025 * Math.sin(t * 6);
  const endFade = ramp(t, 49.84, 50.03, 0, 1, inOut);

  return (
    <AbsoluteFill style={{opacity: op * (1 - endFade), backgroundColor: '#040507'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="ec5Glow" cx="0.5" cy="0.42" r="0.64">
            <stop offset="0" stopColor="#4a5a2a" stopOpacity={0.6} />
            <stop offset="0.45" stopColor="#1c2a18" stopOpacity={0.45} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ec5Vig" cx="0.5" cy="0.45" r="0.76">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.82} />
          </radialGradient>
          <radialGradient id="ec5Fire" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffd0" stopOpacity={0.95} />
            <stop offset="0.35" stopColor="#ffe45c" stopOpacity={0.6} />
            <stop offset="1" stopColor="#ffd23c" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ec5Halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe08a" stopOpacity={0.2} />
            <stop offset="0.5" stopColor="#d9a83c" stopOpacity={0.09} />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="#040507" />
        <rect width={W} height={H} fill="url(#ec5Glow)" />
        {/* soft brand glow behind the firefly side (radial, hard edge nei) */}
        <circle cx={540} cy={1030} r={640} fill="url(#ec5Halo)" opacity={0.75 + 0.25 * Math.abs(Math.sin(t * 4.5))} />
        {/* floating golden dust */}
        {Array.from({length: 30}, (_, i) => {
          const x = random(`ec5-x${i}`) * W + Math.sin(t * 0.7 + i) * 22;
          const y = ((random(`ec5-y${i}`) * 1200 - t * (14 + random(`ec5-s${i}`) * 26)) % 1200 + 1200) % 1200 + 300;
          const r = 2 + random(`ec5-r${i}`) * 4;
          const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.9 + random(`ec5-t${i}`) * 1.6) + i * 1.7));
          return <circle key={i} cx={x} cy={y} r={r} fill="#ffdf8a" opacity={0.45 * tw * o1} />;
        })}
        {/* fireflies buzzing around the logo (branding) */}
        {o3 > 0.01 &&
          Array.from({length: 11}, (_, i) => {
            const r = (k: string) => random(`ffly-${i}-${k}`);
            const a = t * (0.7 + r('s') * 0.9) + r('a') * 6.28;
            const rad = 90 + r('d') * 190 + Math.sin(t * 1.7 + i) * 26;
            const fx = 300 + Math.cos(a) * rad;
            const fy = 1040 + Math.sin(a * 1.3) * rad * 0.62;
            const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (2.4 + r('t') * 2.2) + i * 1.4));
            return (
              <g key={i} opacity={o3 * tw}>
                <circle cx={fx} cy={fy} r={22 + r('r') * 12} fill="url(#ec5Fire)" />
                <circle cx={fx} cy={fy} r={4.5 + r('r') * 2} fill="#fffbd0" />
              </g>
            );
          })}
        <rect width={W} height={H} fill="url(#ec5Vig)" />
        {/* sparkles */}
        <Sparkle x={160} y={560} r={20 + 6 * Math.sin(t * 7)} o={o1 * 0.8} />
        <Sparkle x={910} y={500} r={16 + 5 * Math.sin(t * 6 + 1)} o={o1 * 0.7} rot={20} />
        <Sparkle x={860} y={760} r={14 + 4 * Math.sin(t * 8 + 2)} o={o2 * 0.7} />
      </svg>

      {/* "চলবে..." (45.94-46.44) */}
      {o1 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 430 + (1 - b1) * 110 + float(0), display: 'flex', justifyContent: 'center', opacity: o1}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 154, lineHeight: 1.1, color: P4.cream, transform: `scale(${0.6 + 0.4 * b1})`, textShadow: '0 0 46px rgba(255,205,90,0.55), 0 8px 0 rgba(120,70,10,0.55)'}}>
            চলবে...
          </div>
        </div>
      )}

      {/* "পর্ব ৬: ইন্টারভিউ 🎯" - word-by-word (46.88, 47.11, 47.99) */}
      {o2 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 640 + (1 - b2) * 90 + float(1), display: 'flex', justifyContent: 'center', opacity: o2}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${0.62 + 0.38 * b2})`, fontFamily: FONT, fontWeight: 700, fontSize: 92, lineHeight: 1.15, whiteSpace: 'nowrap'}}>
            <span style={{color: P4.gold, textShadow: '0 0 32px rgba(255,200,80,0.55), 0 6px 0 rgba(110,60,0,0.6)'}}>পর্ব ৬:</span>
            {t >= 47.93 && (() => {
              const p3 = ramp(t, 47.93, 48.15, 0, 1, outBack);
              return (
                <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, opacity: ramp(t, 47.93, 48.03), transform: `scale(${0.5 + 0.5 * p3}) rotate(${(1 - p3) * -6}deg)`}}>
                  <span style={{color: P4.gold, textShadow: '0 0 32px rgba(255,200,80,0.55), 0 6px 0 rgba(110,60,0,0.6)'}}>ইন্টারভিউ</span>
                  <svg width={92} height={92} viewBox="-50 -50 100 100">
                    <TargetIcon s={1.02} />
                  </svg>
                </span>
              );
            })()}
          </div>
        </div>
      )}

      {/* "ফলো করো" pill (49.06-49.78) */}
      {o4 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 842 + (1 - b4) * 80 + float(2), display: 'flex', justifyContent: 'center', opacity: o4}}>
          <div style={{transform: `scale(${(0.55 + 0.45 * b4) * pulse})`, display: 'flex', alignItems: 'center', gap: 16, background: 'linear-gradient(180deg, #ffe08a 0%, #ffb938 100%)', border: `6px solid ${P4.line}`, borderRadius: 999, padding: '14px 54px 18px', boxShadow: '0 0 44px rgba(255,196,80,0.6), 0 10px 0 rgba(90,50,10,0.55)'}}>
            <svg width={44} height={44} viewBox="-23 -23 46 46">
              <circle r={21} fill={C.red} />
              <path d="M-10 0 H10 M0 -10 V10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 66, lineHeight: 1.1, color: P4.line}}>ফলো করো</div>
          </div>
        </div>
      )}

      {/* "গল্প জোনাকি" + glowing firefly logo (47.99+) */}
      {o3 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 976 + (1 - b3) * 80 + float(3), display: 'flex', justifyContent: 'center', opacity: o3}}>
          <div style={{transform: `scale(${0.6 + 0.4 * b3})`, display: 'flex', alignItems: 'center', gap: 10}}>
            <svg width={158} height={158} viewBox="-96 -104 192 200">
              <FireflyLogo t={t} s={0.84} />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 82, lineHeight: 1.15, color: P4.cream, textShadow: '0 0 34px rgba(255,225,110,0.65), 0 0 80px rgba(255,200,60,0.35)'}}>
              গল্প জোনাকি
            </div>
          </div>
        </div>
      )}

      {/* black hold 45.6-45.9 handled by op; final fade */}
      {endFade > 0.001 && <AbsoluteFill style={{backgroundColor: '#000', opacity: endFade}} />}
    </AbsoluteFill>
  );
};

export const OutroScene = ({t}: {t: number}) => {
  if (t < 42.2) return null;
  return (
    <AbsoluteFill style={{backgroundColor: '#040507'}}>
      {t < 45.9 && <InterviewDoor t={t} />}
      <EndCard t={t} />
    </AbsoluteFill>
  );
};


