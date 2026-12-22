import React from 'react';
import {C} from '../theme';
import {Viseme} from '../Character';

const line = {stroke: C.line, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const FONT = "'Hind Siliguri', sans-serif";

// ============================================================
// Close-up faces for Reel 6 (local coords: face centre = 0,0)
// Same hand-drawn flat style as Character, but detailed enough
// for extreme close-ups (eyes, lips, sweat, glasses).
// ============================================================

type FaceBase = {
  t: number;
  viseme?: Viseme;
  open?: number;
  lookX?: number;
  lookY?: number;
  eyeWide?: number;
  wet?: number;
  blinks?: number;
  browY?: number;
  browTilt?: number;   // + = inner ends niche (raag/determined), - = inner up (worried)
  seed?: number;
};

// ---------------- RAFI ----------------
export type RafiMood = 'neutral' | 'determined' | 'confused' | 'surprised' | 'smile' | 'sad';

export const RafiMouth = ({viseme = 'rest', open = 0, mood = 'neutral', tremor = 0}: {
  viseme?: Viseme; open?: number; mood?: RafiMood; tremor?: number;
}) => {
  const tx = Math.sin(tremor * 2.1) * 2.4;
  const ty = Math.cos(tremor * 2.7) * 1.6;
  const o = Math.max(0, Math.min(1, open));
  if (viseme === 'A') {
    return (
      <g transform={`translate(${tx} ${ty})`}>
        <ellipse cx={0} cy={196} rx={48} ry={12 + o * 46} fill={C.mouth} {...line} strokeWidth={12} />
        <ellipse cx={0} cy={196 + o * 16} rx={30} ry={4 + o * 12} fill={C.tongue} />
        <path d={`M-40 ${186 - o * 6} H40`} stroke={C.white} strokeWidth={9} strokeLinecap="round" />
      </g>
    );
  }
  if (viseme === 'E') {
    return (
      <g transform={`translate(${tx} ${ty})`}>
        <path d={`M-58 184 Q0 178 58 184 Q38 ${212 + o * 30} 0 ${216 + o * 30} Q-38 ${212 + o * 30} -58 184 Z`} fill={C.mouth} {...line} strokeWidth={12} />
        <rect x={-36} y={186} width={72} height={12} rx={6} fill={C.white} />
      </g>
    );
  }
  if (viseme === 'O') {
    return <ellipse cx={0} cy={200} rx={26 + o * 10} ry={24 + o * 22} fill={C.mouth} {...line} strokeWidth={12} transform={`translate(${tx} ${ty})`} />;
  }
  if (viseme === 'M') {
    return <path d={`M-42 196 Q0 202 42 196`} fill="none" {...line} strokeWidth={15} transform={`translate(${tx} ${ty})`} />;
  }
  if (viseme === 'half') {
    return <ellipse cx={0} cy={198} rx={40} ry={8 + o * 16} fill={C.mouth} {...line} strokeWidth={12} transform={`translate(${tx} ${ty})`} />;
  }
  // rest
  if (mood === 'surprised') return <ellipse cx={0} cy={200} rx={26} ry={32} fill={C.mouth} {...line} strokeWidth={12} />;
  const curve = mood === 'smile' ? 46 : mood === 'determined' ? 16 : mood === 'confused' ? -8 : mood === 'sad' ? -22 : 14;
  return (
    <g transform={`translate(${tx} ${ty})`}>
      <path d={`M-58 186 Q0 ${188 + curve} 58 186`} fill="none" {...line} strokeWidth={14} />
      {mood === 'smile' && <path d="M-34 214 Q0 234 34 214" fill="none" stroke="#8a5a3c" strokeWidth={7} strokeLinecap="round" opacity={0.55} />}
      <path d="M-26 240 Q0 250 26 240" fill="none" stroke="#8a5a3c" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
    </g>
  );
};

export const RafiFace = ({t, viseme = 'rest', open = 0, lookX = 0, lookY = 0, eyeWide = 0, wet = 0, blinks = 1, browY = 0, browTilt = 0, mood = 'neutral', sweat = 0, reflection = 0, seed = 1, tremor = 0}: FaceBase & {
  mood?: RafiMood; sweat?: number; reflection?: number; tremor?: number;
}) => {
  const blink = Math.min(blinks, (t + seed * 0.53) % 4.3 < 0.11 ? 0.08 : 1);
  const eyeSY = (1 + 0.24 * eyeWide) * blink;
  const browLift = browY - eyeWide * 18 - (mood === 'surprised' ? 16 : 0) + (mood === 'determined' ? 10 : 0) + (mood === 'sad' ? -6 : 0);
  const bead = (sweat > 0.01 ? ((t * 0.42) % 1) : 0);
  return (
    <g>
      <defs>
        <linearGradient id="rf6Skin" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#c98a5f" />
          <stop offset="0.55" stopColor="#b97c55" />
          <stop offset="1" stopColor="#a86a46" />
        </linearGradient>
        <radialGradient id="rf6EyeGloss" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.85} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* shoulders + shirt */}
      <path d="M-470 600 Q-440 400 -170 345 L-86 300 L86 300 L170 345 Q440 400 470 600 Z" fill="#7ea6c9" {...line} strokeWidth={15} />
      <path d="M-170 345 Q-60 430 0 470 Q60 430 170 345 L120 560 Q0 590 -120 560 Z" fill="#6f97ba" opacity={0.55} />
      {/* neck */}
      <path d="M-92 190 L-102 320 Q0 376 102 320 L92 190 Z" fill="#a86a46" {...line} strokeWidth={14} />
      {/* collar */}
      <path d="M-150 330 L-92 322 L0 470 L-84 512 Z" fill="#9fc0dd" {...line} strokeWidth={13} />
      <path d="M150 330 L92 322 L0 470 L84 512 Z" fill="#9fc0dd" {...line} strokeWidth={13} />
      <path d="M0 470 V590" stroke={C.line} strokeWidth={8} />
      {/* ears */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <ellipse cx={k * 236} cy={18} rx={36} ry={58} fill="#b97c55" {...line} strokeWidth={13} />
          <path d={`M${k * 236} -14 q${k * 18} 24 0 50`} fill="none" stroke="#8a5a3c" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        </g>
      ))}
      {/* face */}
      <path d="M-216 -95 Q-228 -292 0 -302 Q228 -292 216 -95 Q218 110 128 232 Q66 304 0 304 Q-66 304 -128 232 Q-218 110 -216 -95 Z" fill="url(#rf6Skin)" {...line} strokeWidth={15} />
      {/* jaw / cheek shadow */}
      <path d="M128 232 Q66 304 0 304 Q-30 304 -58 292 Q30 282 96 210 Q150 140 172 30 Q196 150 128 232 Z" fill="#8f5a3c" opacity={0.28} />
      {/* hair */}
      <path d="M-226 -92 Q-262 -336 0 -354 Q256 -344 230 -104 Q214 -196 152 -224 Q78 -166 -6 -208 Q-86 -164 -158 -220 Q-206 -168 -226 -92 Z" fill="#1a100c" {...line} strokeWidth={15} />
      <path d="M-168 -278 Q-96 -322 -24 -316 M64 -330 Q150 -316 196 -252" fill="none" stroke="#3d2a1e" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      {/* tired under-eye bags */}
      <path d="M-152 6 Q-108 34 -60 8 M60 8 Q108 34 152 6" fill="none" stroke="#8a5a3c" strokeWidth={7} strokeLinecap="round" opacity={0.45} />
      {/* eyebrows */}
      <g transform={`translate(0 ${browLift})`}>
        <path d="M-168 -100 Q-112 -128 -48 -106" fill="none" stroke="#1a100c" strokeWidth={25} strokeLinecap="round" transform={`rotate(${browTilt} -112 -108)`} />
        <path d="M168 -100 Q112 -128 48 -106" fill="none" stroke="#1a100c" strokeWidth={25} strokeLinecap="round" transform={`rotate(${-browTilt} 112 -108)`} />
      </g>
      {/* eyes */}
      {[-1, 1].map((k) => {
        const cx = k * 104;
        const ex = lookX * 13;
        const ey = lookY * 9;
        return (
          <g key={k}>
            <g transform={`translate(${cx} -34) scale(1 ${eyeSY})`}>
              <path d="M-50 0 Q0 -58 50 0 Q0 34 -50 0 Z" fill={C.white} {...line} strokeWidth={12} />
              <clipPath id={`rf6Eye${k}`}><path d="M-50 0 Q0 -58 50 0 Q0 34 -50 0 Z" /></clipPath>
              <g clipPath={`url(#rf6Eye${k})`}>
                <circle cx={ex} cy={-4 + ey} r={30} fill="#3a2416" />
                <circle cx={ex} cy={-4 + ey} r={15} fill="#120b08" />
                <circle cx={ex - 11} cy={-14 + ey} r={9} fill="#ffffff" />
                <circle cx={ex + 9} cy={2 + ey} r={4} fill="#ffe7c4" opacity={0.85} />
                {reflection > 0.01 && (
                  <g opacity={reflection}>
                    <rect x={ex - 20} y={-24 + ey} width={16} height={24} rx={3} fill="#dff0ff" opacity={0.85} />
                    <path d={`M${ex - 20} ${-12 + ey} h16`} stroke="#5f8fbf" strokeWidth={3} />
                  </g>
                )}
              </g>
              {/* wet glisten */}
              {wet > 0.01 && (
                <g opacity={wet}>
                  <ellipse cx={0} cy={10} rx={40} ry={8} fill="#eaf6ff" opacity={0.75} />
                  <circle cx={-6} cy={-8} r={26} fill="url(#rf6EyeGloss)" opacity={0.7} />
                </g>
              )}
            </g>
            {/* lower lid line */}
            <path d={`M${cx - 46} ${6 - 0 * k} Q${cx} 32 ${cx + 46} 6`} fill="none" stroke={C.line} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            {wet > 0.01 && (
              <g opacity={wet}>
                <path d={`M${cx - 44} 10 Q${cx - 30} 40 ${cx - 12} 50`} fill="none" stroke="#eaf6ff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
                <ellipse cx={cx - 12} cy={58 + Math.min(60, wet * 60)} rx={9} ry={13} fill="#e6f4ff" opacity={0.9} />
                <ellipse cx={cx - 14} cy={54 + Math.min(60, wet * 60)} rx={3} ry={5} fill="#ffffff" />
              </g>
            )}
          </g>
        );
      })}
      {/* nose */}
      <path d="M-6 12 Q-26 92 8 104 Q28 104 36 88" fill="none" {...line} strokeWidth={13} />
      <path d="M-22 108 Q4 122 28 108" fill="none" stroke="#8a5a3c" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
      {/* cheeks */}
      <ellipse cx={-164} cy={92} rx={34} ry={18} fill={C.red} opacity={mood === 'smile' ? 0.2 : 0.1} />
      <ellipse cx={164} cy={92} rx={34} ry={18} fill={C.red} opacity={mood === 'smile' ? 0.2 : 0.1} />
      {/* stubble hint */}
      <path d="M-70 250 Q0 286 70 250" fill="none" stroke="#3a2418" strokeWidth={12} strokeLinecap="round" opacity={0.14} />
      {/* mouth */}
      <RafiMouth viseme={viseme} open={open} mood={mood} tremor={tremor} />
      {/* sweat */}
      {sweat > 0.01 && (
        <g opacity={Math.min(1, sweat)}>
          <ellipse cx={186} cy={-152} rx={10} ry={16} fill="#dcefff" opacity={0.8} />
          <ellipse cx={182} cy={-157} rx={3} ry={5} fill="#ffffff" opacity={0.9} />
          <ellipse cx={198} cy={-104} rx={7} ry={11} fill="#dcefff" opacity={0.7} />
          <ellipse cx={-190} cy={-136} rx={8} ry={13} fill="#dcefff" opacity={0.65} />
          <ellipse cx={-168 + bead * 22} cy={-168 + bead * 120} rx={7} ry={11} fill="#dcefff" opacity={0.8 * (1 - bead * 0.4)} />
        </g>
      )}
      {mood === 'surprised' && (
        <g opacity={0.75}>
          <path d="M-286 -140 q-22 -16 -12 -40 M286 -140 q22 -16 12 -40" fill="none" stroke="#fff3d0" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ---------------- SIR ----------------
export type SirMood = 'neutral' | 'strict' | 'surprised' | 'soft' | 'trembling' | 'blank';

export const SirMouth = ({viseme = 'rest', open = 0, mood = 'neutral', tremor = 0}: {
  viseme?: Viseme; open?: number; mood?: SirMood; tremor?: number;
}) => {
  const tx = Math.sin(tremor * 2.3) * 3.2;
  const ty = Math.cos(tremor * 2.9) * 2.0;
  const o = Math.max(0, Math.min(1, open));
  const lower = Math.sin(tremor * 3.1) * 2.2;
  if (viseme === 'A' || viseme === 'E' || viseme === 'O' || viseme === 'half') {
    const rx = viseme === 'O' ? 26 + o * 8 : viseme === 'E' ? 54 : 44;
    const ry = viseme === 'O' ? 20 + o * 26 : 9 + o * 34;
    return (
      <g transform={`translate(${tx} ${ty + lower})`}>
        <ellipse cx={0} cy={204} rx={rx} ry={ry} fill={C.mouth} {...line} strokeWidth={12} />
        {viseme !== 'O' && <path d={`M${-rx + 8} ${196 - ry * 0.2} H${rx - 8}`} stroke={C.white} strokeWidth={10} strokeLinecap="round" />}
        <path d={`M${-rx + 6} 206 Q0 ${204 + ry} ${rx - 6} 206`} fill="none" stroke="#9a5348" strokeWidth={11} strokeLinecap="round" />
      </g>
    );
  }
  if (viseme === 'M') {
    return <path d="M-46 204 Q0 210 46 204" fill="none" {...line} strokeWidth={15} transform={`translate(${tx} ${ty})`} />;
  }
  const droop = mood === 'trembling' ? -6 : mood === 'soft' ? 14 : mood === 'surprised' ? -4 : 6;
  return (
    <g transform={`translate(${tx} ${ty + lower})`}>
      <path d={`M-54 198 Q-24 190 0 198 Q24 190 54 198`} fill="none" {...line} strokeWidth={13} />
      <path d={`M-46 ${206} Q0 ${214 + droop} 46 ${206}`} fill="none" stroke="#9a5348" strokeWidth={14} strokeLinecap="round" />
      <path d={`M-26 240 Q0 250 26 240`} fill="none" stroke="#8a5a3c" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
    </g>
  );
};

export const SirFace = ({t, viseme = 'rest', open = 0, lookX = 0, lookY = 0, eyeWide = 0, wet = 0, blinks = 1, browY = 0, browTilt = 0, mood = 'neutral', glasses = 1, gx = 0, gy = 0, grot = 0, hand = 0, rem = 0, glint = 0, sweat = 0, seed = 3, tremor = 0}: FaceBase & {
  mood?: SirMood; glasses?: number; gx?: number; gy?: number; grot?: number; hand?: number; rem?: number; glint?: number; sweat?: number; tremor?: number;
}) => {
  const blink = Math.min(blinks, (t + seed * 0.77) % 5.1 < 0.12 ? 0.08 : 1);
  const eyeSY = (1 + 0.22 * eyeWide) * blink;
  const browLift = browY - eyeWide * 14 - (mood === 'surprised' ? 22 : 0) + (mood === 'strict' ? 8 : 0);
  const gl = Math.sin((t * 0.9 + 0.3) * Math.PI) * 0.5 + 0.5;
  return (
    <g>
      <defs>
        <linearGradient id="sr6Skin" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#c6976e" />
          <stop offset="0.55" stopColor="#b98a62" />
          <stop offset="1" stopColor="#a67a55" />
        </linearGradient>
        <linearGradient id="sr6Lens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dff0ff" stopOpacity={0.22} />
          <stop offset="0.5" stopColor="#dff0ff" stopOpacity={0.05} />
          <stop offset="1" stopColor="#dff0ff" stopOpacity={0.16} />
        </linearGradient>
      </defs>
      {/* shoulders + shirt */}
      <path d="M-490 620 Q-460 410 -180 350 L-90 305 L90 305 L180 350 Q460 410 490 620 Z" fill="#dfe3e8" {...line} strokeWidth={15} />
      <path d="M-180 350 Q-90 430 -40 470 L-100 600 Q-260 560 -350 520 Q-300 420 -180 350 Z" fill="#c3cad3" opacity={0.7} />
      <path d="M180 350 Q90 430 40 470 L100 600 Q260 560 350 520 Q300 420 180 350 Z" fill="#c3cad3" opacity={0.7} />
      {/* neck */}
      <path d="M-96 190 L-108 330 Q0 386 108 330 L96 190 Z" fill="#a67a55" {...line} strokeWidth={14} />
      {/* collar */}
      <path d="M-158 336 L-96 328 L-12 476 L-98 520 Z" fill="#eef2f6" {...line} strokeWidth={13} />
      <path d="M158 336 L96 328 L12 476 L98 520 Z" fill="#eef2f6" {...line} strokeWidth={13} />
      <path d="M0 476 V620" stroke={C.line} strokeWidth={8} />
      {[530, 580].map((y) => <circle key={y} cx={0} cy={y} r={8} fill="#9aa4b0" {...line} strokeWidth={5} />)}
      {/* ears */}
      {[-1, 1].map((k) => (
        <g key={k}>
          <ellipse cx={k * 232} cy={22} rx={36} ry={60} fill="#b98a62" {...line} strokeWidth={13} />
          <path d={`M${k * 232} -12 q${k * 18} 26 0 54`} fill="none" stroke="#8a5a3c" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        </g>
      ))}
      {/* face (slightly longer) */}
      <path d="M-212 -110 Q-224 -308 0 -320 Q224 -308 212 -110 Q214 112 134 244 Q72 328 0 326 Q-72 328 -134 244 Q-214 112 -212 -110 Z" fill="url(#sr6Skin)" {...line} strokeWidth={15} />
      <path d="M134 244 Q72 328 0 326 Q-32 326 -62 312 Q34 300 102 224 Q158 150 180 30 Q204 158 134 244 Z" fill="#82563a" opacity={0.28} />
      {/* hair: side parted, grey at temples */}
      <path d="M-218 -112 Q-248 -340 -30 -356 Q120 -372 208 -268 Q240 -220 222 -112 Q206 -196 152 -238 Q80 -226 28 -286 Q-58 -220 -140 -238 Q-196 -180 -218 -112 Z" fill="#3a3532" {...line} strokeWidth={15} />
      <path d="M-206 -150 Q-226 -230 -188 -282 M-188 -140 Q-204 -208 -176 -252" fill="none" stroke="#b9c0c8" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
      <path d="M200 -150 Q222 -228 186 -278 M182 -138 Q200 -204 172 -246" fill="none" stroke="#b9c0c8" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
      <path d="M-10 -330 Q60 -344 120 -320" fill="none" stroke="#5b5552" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      {/* forehead wrinkles */}
      <path d="M-118 -230 Q0 -248 118 -230 M-90 -206 Q0 -220 90 -206" fill="none" stroke="#8a6244" strokeWidth={7} strokeLinecap="round" opacity={0.45} />
      {/* crow's feet */}
      <path d="M-196 -18 l-26 -12 M-196 0 l-28 6 M196 -18 l26 -12 M196 0 l28 6" fill="none" stroke="#8a6244" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      {/* eyebrows (thick, grey-dark) */}
      <g transform={`translate(0 ${browLift})`}>
        <path d="M-170 -106 Q-116 -130 -50 -112" fill="none" stroke="#46423f" strokeWidth={27} strokeLinecap="round" transform={`rotate(${browTilt} -112 -112)`} />
        <path d="M170 -106 Q116 -130 50 -112" fill="none" stroke="#46423f" strokeWidth={27} strokeLinecap="round" transform={`rotate(${-browTilt} 112 -112)`} />
        <path d="M-156 -108 Q-118 -124 -72 -116 M156 -108 Q118 -124 72 -116" fill="none" stroke="#b9c0c8" strokeWidth={7} strokeLinecap="round" opacity={0.7} transform={`rotate(${browTilt} -112 -112)`} />
      </g>
      {/* eyes */}
      {[-1, 1].map((k) => {
        const cx = k * 102;
        const ex = lookX * 12;
        const ey = lookY * 9;
        return (
          <g key={k}>
            <g transform={`translate(${cx} -40) scale(1 ${eyeSY})`}>
              <path d="M-48 0 Q0 -50 48 0 Q0 26 -48 0 Z" fill={C.white} {...line} strokeWidth={12} />
              <clipPath id={`sr6Eye${k}`}><path d="M-48 0 Q0 -50 48 0 Q0 26 -48 0 Z" /></clipPath>
              <g clipPath={`url(#sr6Eye${k})`}>
                <circle cx={ex} cy={-2 + ey} r={27} fill="#34241a" />
                <circle cx={ex} cy={-2 + ey} r={13} fill="#120b08" />
                <circle cx={ex - 9} cy={-10 + ey} r={8} fill="#ffffff" />
                <circle cx={ex + 8} cy={4 + ey} r={3.5} fill="#ffe7c4" opacity={0.85} />
              </g>
              {wet > 0.01 && (
                <g opacity={wet}>
                  <ellipse cx={0} cy={6} rx={38} ry={7} fill="#eaf6ff" opacity={0.8} />
                  <circle cx={-4} cy={-10} r={22} fill="#ffffff" opacity={0.28} />
                </g>
              )}
            </g>
            <path d={`M${cx - 42} 2 Q${cx} 22 ${cx + 42} 2`} fill="none" stroke={C.line} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            {wet > 0.01 && (
              <g opacity={wet}>
                <path d={`M${cx + k * 34} 12 Q${cx + k * 46} 36 ${cx + k * 40} 54`} fill="none" stroke="#eaf6ff" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
              </g>
            )}
          </g>
        );
      })}
      {/* glasses */}
      {glasses > 0.01 && (
        <g transform={`translate(${gx} ${gy}) rotate(${grot} 0 -48)`} opacity={glasses}>
          <rect x={-172} y={-92} width={132} height={92} rx={22} fill="url(#sr6Lens)" stroke="#3d4852" strokeWidth={11} />
          <rect x={40} y={-92} width={132} height={92} rx={22} fill="url(#sr6Lens)" stroke="#3d4852" strokeWidth={11} />
          <path d="M-40 -56 Q0 -74 40 -56 M-172 -54 L-226 -40 M172 -54 L226 -40" fill="none" stroke="#3d4852" strokeWidth={11} strokeLinecap="round" />
          {/* glass glints */}
          <g opacity={0.35 + 0.5 * Math.max(glint, gl * 0.5)}>
            <path d="M-156 -78 L-126 -78 L-152 -22 L-168 -22 Z" fill="#ffffff" opacity={0.55} />
            <path d="M56 -78 L86 -78 L60 -22 L44 -22 Z" fill="#ffffff" opacity={0.55} />
            <path d="M-108 -78 L-96 -78 L-122 -22 L-134 -22 Z" fill="#ffffff" opacity={0.35} />
            <path d="M104 -78 L116 -78 L90 -22 L78 -22 Z" fill="#ffffff" opacity={0.35} />
          </g>
        </g>
      )}
      {/* hand holding removed glasses (for shot 7) */}
      {hand > 0.01 && (
        <g opacity={hand} transform={`translate(${gx - 40} ${gy + 120})`}>
          <path d="M60 300 Q40 190 18 128 Q2 88 34 78 Q62 74 74 120 L96 210 L150 330 Z" fill="#b98a62" {...line} strokeWidth={13} />
          <path d="M-6 112 Q-34 74 -2 58 Q34 52 40 96" fill="#b98a62" {...line} strokeWidth={13} />
          <path d="M30 130 Q70 120 84 152 Q70 178 34 168" fill="#b98a62" {...line} strokeWidth={11} />
          <path d="M70 200 l40 0 M76 224 l40 0" stroke="#8a5a3c" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        </g>
      )}
      {/* glasses-off nose pads / indentation */}
      {rem > 0.01 && glasses <= 0.01 && (
        <g opacity={rem}>
          <path d="M-190 -50 l-12 -8 M190 -50 l12 -8" stroke="#8a5a3c" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      {/* nose */}
      <path d="M-8 8 Q-34 98 10 114 Q40 114 50 94" fill="none" {...line} strokeWidth={13} />
      <path d="M-24 118 Q8 132 36 116" fill="none" stroke="#8a5a3c" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
      {/* nasolabial folds */}
      <path d="M-64 116 Q-92 160 -80 200 M64 116 Q92 160 80 200" fill="none" stroke="#8a5a3c" strokeWidth={7} strokeLinecap="round" opacity={0.45} />
      {/* mustache */}
      <path d="M-88 146 Q-48 110 0 132 Q48 110 88 146 Q46 158 0 152 Q-46 158 -88 146 Z" fill="#4a4642" {...line} strokeWidth={9} />
      <path d="M-66 142 Q-36 128 -10 138 M30 136 Q54 128 70 144" fill="none" stroke="#aab1b8" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      {/* mouth */}
      <SirMouth viseme={viseme} open={open} mood={mood} tremor={tremor} />
      {/* sweat sheen */}
      {sweat > 0.01 && (
        <g opacity={Math.min(1, sweat)}>
          <ellipse cx={-150} cy={-180} rx={12} ry={7} fill="#dcefff" opacity={0.6} transform="rotate(-18 -150 -180)" />
          <ellipse cx={162} cy={-150} rx={8} ry={13} fill="#dcefff" opacity={0.75} />
          <ellipse cx={158} cy={-190} rx={5} ry={8} fill="#dcefff" opacity={0.7} />
          <ellipse cx={190} cy={-96} rx={7} ry={11} fill="#dcefff" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

// choto brass nameplate "মাহবুব" (office desk-e & reveal shot-e use)
export const NameplateArt = ({x = 0, y = 0, s = 1, rot = 0, t = 0, glow = 0, id = 'np6'}: {
  x?: number; y?: number; s?: number; rot?: number; t?: number; glow?: number; id?: string;
}) => {
  const sheen = 0.25 + 0.2 * Math.sin(t * 1.8);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dfa0" />
          <stop offset="0.45" stopColor="#d9ae58" />
          <stop offset="1" stopColor="#a77a30" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity={0.7} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* base block */}
      <path d="M-300 44 L-270 86 H286 L316 44 Z" fill="#3a2a1c" {...line} strokeWidth={10} />
      <rect x={-330} y={-74} width={660} height={132} rx={18} fill={`url(#${id}-brass)`} {...line} strokeWidth={11} />
      <rect x={-312} y={-60} width={624} height={104} rx={10} fill="none" stroke="#7a5722" strokeWidth={5} opacity={0.65} />
      <text x={0} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={102} fill="#3a2412" letterSpacing={4}>
        মাহবুব
      </text>
      <rect x={-258 + 120 * Math.sin(t * 0.9)} y={-66} width={70} height={116} fill={`url(#${id}-sheen)`} opacity={sheen} />
      {glow > 0.01 && (
        <g opacity={glow} style={{mixBlendMode: 'screen'}}>
          <rect x={-336} y={-80} width={672} height={150} rx={22} fill="none" stroke="#ffe9a8" strokeWidth={14} />
          <rect x={-336} y={-80} width={672} height={150} rx={22} fill="#ffd166" opacity={0.22} />
        </g>
      )}
    </g>
  );
};

// helper: small soft glow circle (for bloom)
export const Glow = ({x, y, r, col = '#ffe2a0', o = 0.5, id}: {x: number; y: number; r: number; col?: string; o?: number; id: string}) => {
  if (o <= 0.01) return null;
  return (
    <g style={{mixBlendMode: 'screen'}} opacity={o}>
      <defs>
        <radialGradient id={id} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={col} stopOpacity={0.9} />
          <stop offset="0.45" stopColor={col} stopOpacity={0.35} />
          <stop offset="1" stopColor={col} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
};
