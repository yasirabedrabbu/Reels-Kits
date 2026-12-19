import {AbsoluteFill, Easing, interpolate} from 'remotion';
import captions from './captions.json';
import envelope from './envelope.json';
import {Character, Viseme} from '../Character';
import {Bus} from '../Scenery';
import {C, cast} from '../theme';
import {GlassDrops, H, hudText, inOut, outBack, outCubic, P4, ramp, RainStreaks, Sparkle, W} from './common';

type Cap = {s: number; e: number; w: (string | number)[][]; style: string};
const caps = captions as Cap[];
const env = envelope as number[];

// Bangla okkhor theke mukher shape (Story.tsx-er moto)
const visemeOf = (word: string, p: number): Viseme => {
  const seq: Viseme[] = [];
  for (const ch of word) {
    if ('পফবভম'.includes(ch)) seq.push('M');
    else if ('আা'.includes(ch)) seq.push('A');
    else if ('ইঈিীএেঐৈ'.includes(ch)) seq.push('E');
    else if ('উঊুূওোঔৌ'.includes(ch)) seq.push('O');
    else if (/[ক-হড়ঢ়য়]/.test(ch)) seq.push('half');
  }
  return seq.length ? seq[Math.min(seq.length - 1, Math.floor(p * seq.length))] : 'half';
};

const mouthAt = (t: number): {viseme: Viseme; open: number} => {
  const oath = caps.find((c) => c.style === 'oath' && t >= c.s - 0.05 && t < c.e - 0.2);
  const open = env[Math.floor(t * 30)] ?? 0;
  if (!oath || open < 0.08) return {viseme: 'rest', open: 0};
  const word = oath.w.find((w) => t >= Number(w[1]) && t < Number(w[2]));
  return {viseme: word ? visemeOf(String(word[0]), (t - Number(word[1])) / (Number(word[2]) - Number(word[1]))) : 'half', open};
};

const ROOM = {charX: 420, charY: 1560, winX: 600, winY: 300, winW: 400, winH: 820};

export const OathScene = ({t}: {t: number}) => {
  if (t < 23.85 || t > 34.2) return null;

  // ---- warm turning point (cool -> golden) ----
  const warm = ramp(t, 25.35, 29.6, 0, 1, inOut);
  const cool = 1 - ramp(t, 24.9, 27.8, 0, 1, inOut);
  const dawn = ramp(t, 25.35, 27.4, 0, 1, inOut);
  const sceneIn = ramp(t, 23.9, 24.25, 0, 1);

  // ---- camera: face close-up -> medium -> pull out to window ----
  const zClose = 3.35 + 0.12 * ramp(t, 24.0, 25.35);
  const back = ramp(t, 25.35, 26.3, 0, 1, inOut);
  const pull = ramp(t, 30.55, 32.35, 0, 1, inOut);
  let Z = interpolate(back, [0, 1], [zClose, 1.06]) * (1 + 0.045 * ramp(t, 26.3, 30.55));
  Z = interpolate(pull, [0, 1], [Z, 0.9]);
  const camX = interpolate(back, [0, 1], [ROOM.charX, 540]) + 10 * pull;
  const camY = interpolate(back, [0, 1], [838, 942]) - 12 * pull;

  // ---- character act + mood ----
  const act = t < 25.42 ? 'idle' : t < 27.55 ? 'chest' : t < 29.35 ? 'wipeFace' : 'resolve';
  const mood = t < 25.95 ? 'sad' : t < 32.1 ? 'neutral' : 'happy';
  const m = mouthAt(t);
  const lookX = t < 27.5 ? -0.2 : 1;

  // ---- tear roll (close-up) ----
  const tearIn = ramp(t, 24.5, 24.75) * (1 - ramp(t, 25.25, 25.6));
  const tearY = interpolate(ramp(t, 24.55, 25.4, 0, 1, Easing.in(Easing.quad)), [0, 1], [-664, -586]);
  const tearX = 60 + 8 * ramp(t, 24.55, 25.4);

  // ---- bus approaching outside ----
  const busP = ramp(t, 30.65, 32.45, 0, 1, outCubic);
  const busX = 1190 - 330 * busP;
  const busY = 1104 - 8 * busP;
  const busS = 0.15 + 0.07 * busP;
  const rainO = 1 - 0.75 * ramp(t, 25.4, 28.2, 0, 1, inOut);
  // "কিন্তু তোমার স্বপ্নটা রয়ে গেছে" (27.58-29.2): deyal-er poribar-er chhobi-te sonali alo
  const dream = ramp(t, 28.15, 28.7, 0, 1, outCubic) * (1 - ramp(t, 29.35, 29.9, 0, 1, inOut));

  // ---- HUD big text ----
  const hud1 = ramp(t, 30.72, 31.05, 0, 1, outBack) * (1 - ramp(t, 32.42, 32.85, 0, 1, inOut));
  const hud1Op = ramp(t, 30.72, 30.9, 0, 1) * (1 - ramp(t, 32.42, 32.85, 0, 1, inOut));
  const hud2Op = ramp(t, 32.6, 33.02, 0, 1, inOut);

  return (
    <AbsoluteFill style={{opacity: sceneIn}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="oathWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d130f" />
            <stop offset="0.55" stopColor="#2b1a13" />
            <stop offset="1" stopColor="#3a2418" />
          </linearGradient>
          <linearGradient id="oathFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c1b13" />
            <stop offset="1" stopColor="#150d09" />
          </linearGradient>
          <linearGradient id="oathSkyCool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a142c" />
            <stop offset="0.6" stopColor="#1d3257" />
            <stop offset="1" stopColor="#3a5178" />
          </linearGradient>
          <linearGradient id="oathSkyWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9884e" />
            <stop offset="0.45" stopColor="#f8b868" />
            <stop offset="1" stopColor="#ffe6b4" />
          </linearGradient>
          <radialGradient id="oathSun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff7dc" stopOpacity={0.95} />
            <stop offset="0.35" stopColor="#ffe08a" stopOpacity={0.7} />
            <stop offset="1" stopColor="#ffcf6a" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="oathShaft" x1="0.75" y1="0" x2="0.2" y2="1">
            <stop offset="0" stopColor="#ffd98a" stopOpacity={0.5} />
            <stop offset="0.55" stopColor="#ffc46a" stopOpacity={0.16} />
            <stop offset="1" stopColor="#ffc46a" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="oathWarmHalo" cx="0.6" cy="0.45" r="0.62">
            <stop offset="0" stopColor="#ffca6e" stopOpacity={0.5} />
            <stop offset="0.55" stopColor="#ffb85c" stopOpacity={0.16} />
            <stop offset="1" stopColor="#ffb85c" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="oathCurtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5e352c" />
            <stop offset="0.5" stopColor="#7a4436" />
            <stop offset="1" stopColor="#5a3028" />
          </linearGradient>
          <clipPath id="oathWinClip">
            <rect x={ROOM.winX} y={ROOM.winY} width={ROOM.winW} height={ROOM.winH} />
          </clipPath>
          <clipPath id="oathRoomClip">
            <rect x={-400} y={-400} width={1880} height={2720} />
          </clipPath>
        </defs>

        {/* ================= ROOM (camera space) ================= */}
        <g clipPath="url(#oathRoomClip)">
          <g transform={`translate(${W / 2} ${H / 2}) scale(${Z}) translate(${-camX} ${-camY})`}>
            {/* wall + floor */}
            <rect x={-400} y={-400} width={1880} height={2000} fill="url(#oathWall)" />
            <rect x={-400} y={1510} width={1880} height={810} fill="url(#oathFloor)" />
            <rect x={-400} y={1500} width={1880} height={22} fill="#4c2f20" opacity={0.8} />
            {/* wall panel lines */}
            <path d="M40 0 V1500 M230 0 V1500 M1040 0 V1500" stroke="#000" strokeWidth={4} opacity={0.22} />
            {/* framed family photo on the left wall (dhim) */}
            <g opacity={0.9}>
              <rect x={96} y={520} width={170} height={210} rx={6} fill="#5c402c" stroke={C.line} strokeWidth={8} />
              <rect x={116} y={540} width={130} height={170} fill="#8f7457" />
              <circle cx={156} cy={614} r={24} fill="#b08a66" />
              <circle cx={206} cy={622} r={19} fill="#b08a66" />
              <path d="M126 710 Q156 662 186 710 Z M186 710 Q206 674 232 710 Z" fill="#6a4e3a" />
            </g>
            {dream > 0.01 && (
              <g opacity={dream}>
                <ellipse cx={181} cy={625} rx={210} ry={200} fill="url(#oathWarmHalo)" style={{mixBlendMode: 'screen'}} />
                <rect x={96} y={520} width={170} height={210} rx={6} fill="none" stroke="#ffe08a" strokeWidth={9} />
                <Sparkle x={262} y={526} r={20 + 4 * Math.sin(t * 9)} />
                <Sparkle x={104} y={726} r={14} o={0.85} rot={18} />
                <Sparkle x={250} y={736} r={10} o={0.8} />
              </g>
            )}

            {/* ---- window ---- */}
            <rect x={ROOM.winX - 26} y={ROOM.winY - 26} width={ROOM.winW + 52} height={ROOM.winH + 52} rx={10} fill="#3d2a20" stroke={C.line} strokeWidth={12} />
            <g clipPath="url(#oathWinClip)">
              {/* sky cool + warm */}
              <rect x={ROOM.winX} y={ROOM.winY} width={ROOM.winW} height={ROOM.winH} fill="url(#oathSkyCool)" />
              <rect x={ROOM.winX} y={ROOM.winY} width={ROOM.winW} height={ROOM.winH} fill="url(#oathSkyWarm)" opacity={warm} />
              {/* cool moon + stars */}
              <g opacity={cool}>
                <circle cx={900} cy={420} r={46} fill="#dfeaff" opacity={0.85} />
                <circle cx={918} cy={408} r={40} fill="#16305a" opacity={0.85} />
                {[[650, 380, 3], [720, 450, 2], [820, 360, 2.5], [940, 520, 2], [680, 540, 2], [860, 600, 2.4]].map(([x, y, r], i) => (
                  <circle key={i} cx={x} cy={y} r={r} fill="#eaf2ff" opacity={0.5 + 0.4 * Math.abs(Math.sin(t * 1.6 + i))} />
                ))}
              </g>
              {/* rising sun */}
              <g opacity={dawn}>
                <circle cx={860} cy={790 - 46 * ramp(t, 25.4, 31, 0, 1)} r={210} fill="url(#oathSun)" />
                <circle cx={860} cy={790 - 46 * ramp(t, 25.4, 31, 0, 1)} r={70} fill="#fff2c8" />
              </g>
              {/* far skyline */}
              <g opacity={0.85}>
                {[[604, 990, 60, 126], [662, 1000, 52, 92], [716, 982, 74, 136], [786, 1004, 48, 86], [836, 976, 66, 130], [902, 996, 54, 104], [954, 984, 54, 122]].map(([x, y, w, h], i) => (
                  <rect key={i} x={x} y={y - h + 120} width={w} height={h} fill="#2c2a3e" opacity={0.82} />
                ))}
              </g>
              {/* road outside */}
              <rect x={ROOM.winX} y={1034} width={ROOM.winW} height={86} fill="#2d2c3a" />
              <rect x={ROOM.winX} y={1034} width={ROOM.winW} height={86} fill="#8a5a35" opacity={warm * 0.6} />
              <path d="M604 1078 H1000" stroke="#f4d79a" strokeWidth={5} strokeDasharray="34 28" opacity={0.5} />
              {/* bus approaching */}
              {t > 30.55 && (
                <g opacity={ramp(t, 30.65, 31.0)}>
                  <ellipse cx={busX - 56} cy={busY - 10} rx={70} ry={26} fill="#ffe08a" opacity={0.5} />
                  <Bus x={busX} y={busY} s={busS} />
                </g>
              )}
              {/* rain outside */}
              <RainStreaks t={t} x={ROOM.winX} y={ROOM.winY} w={ROOM.winW} h={ROOM.winH} n={34} o={rainO * 0.95} seed="oath-rain" speed={0.95} />
              {/* glass drops on the window */}
              <GlassDrops t={t} o={0.55 * rainO} n={8} top={340} bot={1040} seed="oath-gd" />
              {/* dark inner vignette */}
              <rect x={ROOM.winX} y={ROOM.winY} width={ROOM.winW} height={ROOM.winH} fill="#081226" opacity={0.28 * cool} />
              <rect x={ROOM.winX} y={ROOM.winY} width={ROOM.winW} height={ROOM.winH} fill="#ffb347" opacity={0.16 * warm} />
            </g>
            {/* mullions */}
            <path d={`M${ROOM.winX + ROOM.winW / 2} ${ROOM.winY} V${ROOM.winY + ROOM.winH} M${ROOM.winX} ${ROOM.winY + ROOM.winH * 0.36} H${ROOM.winX + ROOM.winW} M${ROOM.winX} ${ROOM.winY + ROOM.winH * 0.68} H${ROOM.winX + ROOM.winW}`} stroke="#3d2a20" strokeWidth={16} />
            <path d={`M${ROOM.winX + ROOM.winW / 2 + 6} ${ROOM.winY} V${ROOM.winY + ROOM.winH}`} stroke="#6a4a36" strokeWidth={4} opacity={0.6} />
            {/* sill */}
            <rect x={ROOM.winX - 56} y={ROOM.winY + ROOM.winH + 22} width={ROOM.winW + 112} height={36} rx={8} fill="#4f3424" stroke={C.line} strokeWidth={9} />
            <rect x={ROOM.winX - 56} y={ROOM.winY + ROOM.winH + 26} width={ROOM.winW + 112} height={8} fill="#a9714a" opacity={0.5} />
            {/* potted tulsi on the sill */}
            <g transform={`translate(${ROOM.winX + 44} ${ROOM.winY + ROOM.winH + 22})`}>
              <path d="M-24 0 L-18 -34 H18 L24 0 Z" fill="#9c5a3c" stroke={C.line} strokeWidth={7} />
              <path d="M0 -34 V-92 M0 -58 q-26 -20 -34 -46 M0 -70 q24 -22 32 -52 M0 -50 q-22 -16 -26 -40" fill="none" stroke="#3f7d4e" strokeWidth={8} strokeLinecap="round" />
              {[[-30, -92], [28, -112], [-20, -78], [18, -84]].map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx={13} ry={8} fill="#4f9560" transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y})`} />
              ))}
            </g>
            {/* curtain (left side of window) */}
            <path d={`M${ROOM.winX - 84} ${ROOM.winY - 50} H${ROOM.winX + 26} Q${ROOM.winX + 68} 720 ${ROOM.winX + 10} ${ROOM.winY + ROOM.winH + 70} H${ROOM.winX - 130} Q${ROOM.winX - 96} 760 ${ROOM.winX - 84} ${ROOM.winY - 50} Z`} fill="url(#oathCurtain)" stroke={C.line} strokeWidth={10} strokeLinejoin="round" />
            <path d={`M${ROOM.winX - 50} ${ROOM.winY - 30} Q${ROOM.winX - 18} 760 ${ROOM.winX - 62} ${ROOM.winY + ROOM.winH + 60} M${ROOM.winX} ${ROOM.winY - 30} Q${ROOM.winX + 30} 820 ${ROOM.winX - 6} ${ROOM.winY + ROOM.winH + 30}`} fill="none" stroke="#3d211b" strokeWidth={6} opacity={0.6} />
            <rect x={ROOM.winX - 150} y={ROOM.winY - 66} width={ROOM.winW + 250} height={20} rx={10} fill="#3a271c" stroke={C.line} strokeWidth={7} />

            {/* warm shaft of dawn light falling into the room */}
            <polygon points={`${ROOM.winX},${ROOM.winY + ROOM.winH * 0.2} ${ROOM.winX + ROOM.winW},${ROOM.winY + ROOM.winH * 0.2} 1560,1900 40,1900`} fill="url(#oathShaft)" opacity={warm} style={{mixBlendMode: 'screen'}} />
            <ellipse cx={760} cy={780} rx={640} ry={760} fill="url(#oathWarmHalo)" opacity={warm} style={{mixBlendMode: 'screen'}} />

            {/* ---- Rafi ---- */}
            <g transform={`translate(${ROOM.charX} ${ROOM.charY})`}>
              <Character look={cast.rafiHome} t={t} seed={5} act={act} mood={mood} viseme={m.viseme} open={m.open} face={1} lookX={lookX} />
              {/* wet eyes + rolling tear (close-up) */}
              {tearIn > 0.01 && (
                <g opacity={tearIn}>
                  <path d="M26 -706 Q52 -716 78 -704" fill="none" stroke="#dff1ff" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
                  <ellipse cx={tearX} cy={tearY} rx={7} ry={11} fill="#dff1ff" stroke="#9fc6e8" strokeWidth={2} />
                  <circle cx={tearX - 2} cy={tearY - 4} r={2.4} fill="#ffffff" />
                  <path d={`M${tearX} ${tearY + 8} q-5 12 0 16 q5 -4 0 -16`} fill="#cfe8ff" opacity={0.7} />
                </g>
              )}
            </g>

            {/* shadows / floor contact */}
            <ellipse cx={ROOM.charX} cy={ROOM.charY + 8} rx={190} ry={28} fill="#000" opacity={0.32} />
          </g>

          {/* cool / warm grade overlays in screen space (but inside camera clip) */}
          <rect width={W} height={H} fill="#16305c" opacity={0.3 * cool} style={{mixBlendMode: 'soft-light'}} />
          <rect width={W} height={H} fill="#ffbf5e" opacity={0.28 * warm} style={{mixBlendMode: 'soft-light'}} />
          <rect width={W} height={H} fill="url(#oathHudVig)" />
          <defs>
            <radialGradient id="oathHudVig" cx="0.5" cy="0.45" r="0.75">
              <stop offset="0.55" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.62} />
            </radialGradient>
          </defs>
        </g>
      </svg>

      {/* ================= BIG GOLDEN TEXT (screen space) ================= */}
      {hud1Op > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', opacity: hud1Op}}>
          <div style={{position: 'relative', transform: `scale(${0.72 + 0.28 * hud1}) rotate(${(1 - hud1) * -3}deg)`}}>
            <div style={{...hudText(96, P4.goldBright, 14), textShadow: '0 8px 0 rgba(96,44,0,0.55), 0 0 44px rgba(255,196,80,0.85), 0 0 90px rgba(255,170,40,0.5)'}}>
              প্রথম বাসটাই ধরবো
            </div>
            <span style={{position: 'absolute', left: -44, top: 4, fontSize: 52, color: P4.goldBright, opacity: 0.6 + 0.4 * Math.abs(Math.sin(t * 6)), filter: 'drop-shadow(0 0 14px rgba(255,210,90,0.9))'}}>✦</span>
            <span style={{position: 'absolute', right: -50, top: -18, fontSize: 40, color: P4.goldBright, opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 5 + 1)), filter: 'drop-shadow(0 0 12px rgba(255,210,90,0.9))'}}>✦</span>
          </div>
        </div>
      )}
      {hud2Op > 0.01 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center', opacity: hud2Op}}>
          <div style={{...hudText(90, P4.cream, 12), transform: `translateY(${(1 - hud2Op) * 20}px) scale(${0.94 + 0.06 * hud2Op})`, textShadow: '0 6px 0 rgba(96,44,0,0.45), 0 0 42px rgba(255,214,120,0.9)'}}>
            তোমার জন্য, মা।
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
