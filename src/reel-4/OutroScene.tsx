import {AbsoluteFill, Easing, interpolate, random} from 'remotion';
import {C} from '../theme';
import {DustMotes, FireflyLogo, H, inOut, MiniBusIcon, outBack, outCubic, P4, ramp, Sparkle, W} from './common';

const FONT = "'Hind Siliguri', sans-serif";
const L = {stroke: C.line, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- Bus front (signboard "প্রথম বাস" soho) ----
const BusFront = ({t, s, y}: {t: number; s: number; y: number}) => {
  const bob = Math.sin(t * 15) * 4;
  const wob = Math.sin(t * 13 + 1) * 0.5;
  const headOn = ramp(t, 33.6, 33.95);
  return (
    <g transform={`translate(${W / 2} ${y + bob}) rotate(${wob}) scale(${s})`}>
      <defs>
        <linearGradient id="busBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2553f" />
          <stop offset="0.65" stopColor="#c13a2e" />
          <stop offset="1" stopColor="#9d2a24" />
        </linearGradient>
        <linearGradient id="busGlass" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#314a68" />
          <stop offset="0.5" stopColor="#4f7094" />
          <stop offset="1" stopColor="#22344c" />
        </linearGradient>
        <linearGradient id="busSign" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe89a" />
          <stop offset="1" stopColor="#ffc84a" />
        </linearGradient>
        <radialGradient id="busLamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe6" stopOpacity={0.95} />
          <stop offset="0.45" stopColor="#ffe08a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="busRoad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f4a34" />
          <stop offset="1" stopColor="#3a2418" />
        </linearGradient>
      </defs>

      {/* shadow on road */}
      <ellipse cx={0} cy={438} rx={430} ry={58} fill="#000" opacity={0.32} />

      {/* mirrors */}
      <path d="M-330 -310 L-408 -292 L-420 -190 L-388 -190 L-380 -266 L-330 -272 Z" fill="#3b2a22" {...L} strokeWidth={10} />
      <path d="M330 -310 L408 -292 L420 -190 L388 -190 L380 -266 L330 -272 Z" fill="#3b2a22" {...L} strokeWidth={10} />

      {/* roof cap */}
      <path d="M-316 -432 Q0 -486 316 -432 L300 -386 H-300 Z" fill="#f4e4c2" {...L} strokeWidth={12} />

      {/* destination signboard */}
      <g>
        <rect x={-282} y={-470} width={564} height={122} rx={20} fill="#2f1c12" {...L} strokeWidth={12} />
        <rect x={-268} y={-456} width={536} height={94} rx={12} fill="url(#busSign)" {...L} strokeWidth={8} />
        <text x={0} y={-390} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={82} fill="#7a2418">
          প্রথম বাস
        </text>
        <Sparkle x={-292} y={-470} r={22 + 5 * Math.sin(t * 9)} o={0.9 * headOn} />
        <Sparkle x={296} y={-462} r={16 + 4 * Math.sin(t * 8 + 1)} o={0.8 * headOn} rot={20} />
      </g>

      {/* body */}
      <rect x={-336} y={-370} width={672} height={790} rx={64} fill="url(#busBody)" {...L} strokeWidth={14} />
      {/* windshield */}
      <rect x={-280} y={-336} width={560} height={252} rx={34} fill="url(#busGlass)" {...L} strokeWidth={12} />
      <path d="M-250 -318 L-130 -318 L-230 -104 L-262 -104 Z" fill="#dff0ff" opacity={0.18} />
      <path d="M-20 -320 L70 -320 L-90 -92 L-170 -92 Z" fill="#dff0ff" opacity={0.12} />
      {/* wipers */}
      <path d="M-160 -100 L-40 -250 M160 -100 L40 -250" stroke="#1c1410" strokeWidth={12} strokeLinecap="round" />
      {/* driver hint */}
      <circle cx={130} cy={-190} r={36} fill="#2a1b14" opacity={0.55} />
      <path d="M74 -100 Q130 -166 186 -100 Z" fill="#2a1b14" opacity={0.55} />

      {/* cream stripe + green band */}
      <rect x={-336} y={-62} width={672} height={44} fill="#f6e7c4" {...L} strokeWidth={10} />
      <rect x={-336} y={-18} width={672} height={46} fill="#2f8f5b" {...L} strokeWidth={10} />
      <text x={0} y={64} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#ffe9bd">
        ঢাকা পরিবহন
      </text>

      {/* headlights */}
      {[-228, 228].map((x) => (
        <g key={x}>
          <circle cx={x} cy={150} r={112} fill="url(#busLamp)" opacity={headOn} />
          <circle cx={x} cy={150} r={48} fill="#fff7dc" {...L} strokeWidth={11} />
          <circle cx={x} cy={150} r={26} fill="#ffd166" stroke="#e8a21a" strokeWidth={6} />
          <circle cx={x - 8} cy={142} r={10} fill="#ffffff" opacity={0.9} />
        </g>
      ))}
      {/* small indicators */}
      {[-112, 112].map((x) => <rect key={x} x={x - 32} y={138} width={64} height={26} rx={12} fill="#ffb938" {...L} strokeWidth={7} />)}

      {/* bumper */}
      <rect x={-352} y={238} width={704} height={74} rx={26} fill="#3c4a44" {...L} strokeWidth={12} />
      <rect x={-352} y={246} width={704} height={14} fill="#9fb0a6" opacity={0.4} />
      {/* number plate */}
      <rect x={-96} y={254} width={192} height={44} rx={8} fill="#f8f1de" {...L} strokeWidth={6} />
      <text x={0} y={288} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill="#2e1d16">ঢাকা মেট্রো ব ১১-০৫</text>

      {/* wheels */}
      {[-242, 242].map((x) => (
        <g key={x}>
          <rect x={x - 62} y={318} width={124} height={116} rx={34} fill="#1c1512" {...L} strokeWidth={12} />
          <rect x={x - 34} y={350} width={68} height={52} rx={14} fill="#5b4a40" />
        </g>
      ))}
      {/* plate top highlight */}
      <path d="M-300 -352 Q0 -380 300 -352" fill="none" stroke="#ffb0a0" strokeWidth={7} opacity={0.45} />
    </g>
  );
};

const BusPhase = ({t}: {t: number}) => {
  const op = ramp(t, 33.55, 33.85, 0, 1) * (1 - ramp(t, 34.8, 35.02, 0, 1, inOut));
  if (op <= 0.001) return null;
  const p = ramp(t, 33.55, 34.95, 0, 1, Easing.out(Easing.cubic));
  const s = 0.7 + 0.32 * p;
  const y = 990 + 18 * p;
  const sh = Math.sin(t * 38) * (1 - p) * 0.35;
  return (
    <AbsoluteFill style={{opacity: op, backgroundColor: '#f6b552'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="boSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff4da" />
            <stop offset="0.42" stopColor="#ffe0a0" />
            <stop offset="0.7" stopColor="#ffbe62" />
            <stop offset="1" stopColor="#f09a3c" />
          </linearGradient>
          <radialGradient id="boSun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="0.4" stopColor="#fff2c0" stopOpacity={0.65} />
            <stop offset="1" stopColor="#ffe08a" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="boRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7c5438" />
            <stop offset="1" stopColor="#3a2418" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#boSky)" />
        {/* sun glow + rays */}
        <circle cx={540} cy={560} r={520} fill="url(#boSun)" />
        {Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2 + t * 0.12;
          return <path key={i} d={`M540 560 L${540 + Math.cos(a) * 1200} ${560 + Math.sin(a) * 1200} L${540 + Math.cos(a + 0.1) * 1200} ${560 + Math.sin(a + 0.1) * 1200} Z`} fill="#fff7dc" opacity={0.1} />;
        })}
        {/* far skyline silhouette */}
        {Array.from({length: 12}, (_, i) => {
          const x = i * 96 - 20;
          const h = 150 + random(`bo-h${i}`) * 190;
          return <rect key={i} x={x} y={1400 - h} width={84} height={h} rx={8} fill="#d98a3e" opacity={0.45} />;
        })}
        <rect x={0} y={1350} width={W} height={570} fill="url(#boRoad)" />
        <path d="M0 1350 H1080" stroke="#ffd98a" strokeWidth={10} opacity={0.7} />
        {/* road perspective lines */}
        <path d="M430 1350 L300 1920 M650 1350 L780 1920" stroke="#f6d79a" strokeWidth={12} strokeDasharray="70 58" opacity={0.55} strokeDashoffset={-t * 900} />
        <path d="M180 1350 L-120 1920 M900 1350 L1200 1920" stroke="#f6d79a" strokeWidth={10} opacity={0.32} />
        {/* speed lines */}
        {Array.from({length: 14}, (_, i) => {
          const yy = 1400 + random(`bo-sy${i}`) * 480;
          const xx = ((random(`bo-sx${i}`) * 1300 - t * 520) % 1300 + 1300) % 1300 - 110;
          return <path key={i} d={`M${xx} ${yy} h${80 + random(`bo-sl${i}`) * 140}`} stroke="#ffe7b6" strokeWidth={5} strokeLinecap="round" opacity={0.35} />;
        })}
        <DustMotes t={t} n={26} x={40} y={300} w={1000} h={1100} o={0.55} seed="bo-dust" up={40} />
        {/* bus */}
        <BusFront t={t} s={s} y={y + sh} />
        {/* foreground warm bloom + vignette */}
        <radialGradient id="boBloom" cx="0.5" cy="0.48" r="0.6">
          <stop offset="0" stopColor="#fff6dc" stopOpacity={0.32} />
          <stop offset="0.6" stopColor="#ffe2b0" stopOpacity={0.1} />
          <stop offset="1" stopColor="#ffe2b0" stopOpacity={0} />
        </radialGradient>
        <rect width={W} height={H} fill="url(#boBloom)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---- Black end-card with bounce-in ----
const Card = ({t}: {t: number}) => {
  const op = ramp(t, 34.84, 35.02, 0, 1);
  if (op <= 0.001) return null;
  const bounce = (start: number) => ramp(t, start, start + 0.42, 0, 1, outBack);
  const fade = (start: number) => ramp(t, start, start + 0.2, 0, 1);
  const b1 = bounce(35.0), o1 = fade(35.0);
  const b2 = bounce(35.2), o2 = fade(35.2);
  const b3 = bounce(35.5), o3 = fade(35.5);
  const b4 = bounce(35.68), o4 = fade(35.68);
  const float = (i: number) => Math.sin(t * 2.1 + i * 1.3) * 4;
  const pulse = 1 + 0.025 * Math.sin(t * 6);

  return (
    <AbsoluteFill style={{opacity: op, backgroundColor: '#040302'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="ecGlow" cx="0.5" cy="0.44" r="0.62">
            <stop offset="0" stopColor="#5a3a12" stopOpacity={0.75} />
            <stop offset="0.5" stopColor="#2a1a08" stopOpacity={0.5} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="ecVig" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.8} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="#040302" />
        <rect width={W} height={H} fill="url(#ecGlow)" />
        {/* floating golden dust */}
        {Array.from({length: 30}, (_, i) => {
          const x = random(`ec-x${i}`) * W + Math.sin(t * 0.7 + i) * 22;
          const y = ((random(`ec-y${i}`) * 1300 - t * (14 + random(`ec-s${i}`) * 26)) % 1300 + 1300) % 1300 + 340;
          const r = 2 + random(`ec-r${i}`) * 4;
          const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.9 + random(`ec-t${i}`) * 1.6) + i * 1.7));
          return <circle key={i} cx={x} cy={y} r={r} fill="#ffdf8a" opacity={0.5 * tw} />;
        })}
        {/* glow around the logo side */}
        <circle cx={560} cy={1100} r={300} fill="#ffcf5a" opacity={0.06 + 0.04 * Math.abs(Math.sin(t * 5))} />
        <rect width={W} height={H} fill="url(#ecVig)" />
        {/* sparkles */}
        <Sparkle x={170} y={640} r={20 + 6 * Math.sin(t * 7)} o={o1 * 0.8} />
        <Sparkle x={900} y={560} r={16 + 5 * Math.sin(t * 6 + 1)} o={o1 * 0.7} rot={20} />
        <Sparkle x={860} y={850} r={14 + 4 * Math.sin(t * 8 + 2)} o={o2 * 0.7} />
      </svg>

      {/* "চলবে..." */}
      {o1 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 522 + (1 - b1) * 110 + float(0), display: 'flex', justifyContent: 'center', opacity: o1}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 156, lineHeight: 1.1, color: P4.cream, transform: `scale(${0.6 + 0.4 * b1})`, textShadow: '0 0 46px rgba(255,205,90,0.55), 0 8px 0 rgba(120,70,10,0.55)'}}>
            চলবে...
          </div>
        </div>
      )}

      {/* "পর্ব ৫: প্রথম বাস" + bus icon */}
      {o2 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 742 + (1 - b2) * 90 + float(1), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: o2}}>
          <div style={{transform: `scale(${0.6 + 0.4 * b2})`, display: 'flex', alignItems: 'center', gap: 20}}>
            <svg width={134} height={104} viewBox="-76 -56 152 118">
              <MiniBusIcon s={1.05} />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 92, lineHeight: 1.15, color: P4.gold, textShadow: '0 0 36px rgba(255,200,80,0.55), 0 6px 0 rgba(110,60,0,0.6)'}}>
              পর্ব ৫: প্রথম বাস
            </div>
          </div>
        </div>
      )}

      {/* "ফলো করো" pill button */}
      {o3 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 906 + (1 - b3) * 80 + float(2), display: 'flex', justifyContent: 'center', opacity: o3}}>
          <div style={{transform: `scale(${(0.55 + 0.45 * b3) * pulse})`, display: 'flex', alignItems: 'center', gap: 16, background: 'linear-gradient(180deg, #ffe08a 0%, #ffb938 100%)', border: `6px solid ${P4.line}`, borderRadius: 999, padding: '16px 56px 20px', boxShadow: '0 0 44px rgba(255,196,80,0.6), 0 10px 0 rgba(90,50,10,0.55)'}}>
            <svg width={46} height={46} viewBox="-23 -23 46 46">
              <circle r={21} fill={C.red} />
              <path d="M-10 0 H10 M0 -10 V10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 68, lineHeight: 1.1, color: P4.line}}>ফলো করো</div>
          </div>
        </div>
      )}

      {/* "গল্প জোনাকি" + glowing firefly */}
      {o4 > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1054 + (1 - b4) * 80 + float(3), display: 'flex', justifyContent: 'center', opacity: o4}}>
          <div style={{transform: `scale(${0.6 + 0.4 * b4})`, display: 'flex', alignItems: 'center', gap: 14}}>
            <svg width={168} height={168} viewBox="-96 -104 192 200">
              <FireflyLogo t={t} s={0.86} />
            </svg>
            <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 84, lineHeight: 1.15, color: P4.cream, textShadow: '0 0 34px rgba(255,225,110,0.65), 0 0 80px rgba(255,200,60,0.35)'}}>
              গল্প জোনাকি
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const OutroScene = ({t}: {t: number}) => {
  if (t < 33.55) return null;
  return (
    <AbsoluteFill style={{backgroundColor: '#040302'}}>
      <BusPhase t={t} />
      <Card t={t} />
    </AbsoluteFill>
  );
};
