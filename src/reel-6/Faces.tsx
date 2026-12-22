import React from 'react';
import {Mood, Viseme} from '../Character';
import {RigCharacter, Gesture, ScheduleItem} from '../rig/RigCharacter';
import {C, cast, Look} from '../theme';

const line = {stroke: C.line, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const FONT = "'Hind Siliguri', sans-serif";

// ============================================================
// Reel 6 close-up faces: canonical Character art (same Rafi/Sir
// as previous reels) framed so the face centre sits at (0,0).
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
  browTilt?: number;
  seed?: number;
};

export type RafiMood = 'neutral' | 'determined' | 'confused' | 'surprised' | 'smile' | 'sad';

type RafiFaceProps = FaceBase & {
  mood?: RafiMood; sweat?: number; reflection?: number; tremor?: number; gesture?: Gesture; schedule?: ScheduleItem[];
};

const FACE_SCALE = 1.9;

// Character-er matha (0,-690) ke wrapper-er (0,0) te ana
const Frame = ({children, s = FACE_SCALE}: {children: React.ReactNode; s?: number}) => (
  <g transform={`translate(0 ${690 * s}) scale(${s})`}>{children}</g>
);

export const RafiFace = (props: RafiFaceProps) => {
  const {t, viseme = 'rest', open = 0, lookX = 0, mood = 'neutral', seed = 1, gesture = 'relaxed', schedule} = props;
  void t;
  const cm: Mood = mood === 'smile' ? 'happy' : mood === 'sad' ? 'sad' : mood === 'surprised' ? 'surprised' : 'neutral';
  return (
    <Frame>
      <RigCharacter look={cast.rafi} seed={seed} act="idle" mood={cm} viseme={viseme} open={open} lookX={lookX} gesture={gesture} schedule={schedule} noShadow />
    </Frame>
  );
};

export type SirMood = 'neutral' | 'strict' | 'surprised' | 'soft' | 'trembling' | 'blank';

type SirFaceProps = FaceBase & {
  mood?: SirMood; glasses?: number; gx?: number; gy?: number; grot?: number; hand?: number; rem?: number; glint?: number; sweat?: number; tremor?: number;
};

export const SirFace = (props: SirFaceProps) => {
  const {viseme = 'rest', open = 0, lookX = 0, mood = 'neutral', glasses = 1, seed = 3} = props;
  const cm: Mood = mood === 'surprised' ? 'surprised' : mood === 'trembling' ? 'sad' : 'neutral';
  const lookOn: Look = cast.sir;
  const lookOff: Look = {...cast.sir, glasses: false};
  const ch = (look: Look, op = 1) => (
    <g opacity={op}>
      <RigCharacter look={look} seed={seed} act="idle" mood={cm} viseme={viseme} open={open} lookX={lookX} gesture="relaxed" noShadow />
    </g>
  );
  return (
    <Frame>
      {glasses <= 0.01 ? ch(lookOff) : glasses >= 0.99 ? ch(lookOn) : (
        <g>
          {ch(lookOff)}
          {ch(lookOn, glasses)}
        </g>
      )}
    </Frame>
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
