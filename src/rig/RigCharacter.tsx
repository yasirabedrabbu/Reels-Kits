import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Look} from '../theme';
import {Mood, Viseme} from '../Character';

// ============================================================
// RigCharacter — same face / hair / colours / art style as Character,
// with a nested shoulder > elbow > wrist arm rig.
// ============================================================

export type Gesture = 'relaxed' | 'pointing' | 'pen' | 'ticket';
export type ScheduleItem = {at: number; gesture: Gesture};
type ArmPose = {sh: number; el: number; wr: number};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// limits: shoulder -30..60, elbow 0..120 (one-way bend), wrist -20..20
const limit = (p: ArmPose): ArmPose => ({
  sh: clamp(p.sh, -30, 60),
  el: clamp(p.el, 0, 120),
  wr: clamp(p.wr, -20, 20),
});

const POSES: Record<Gesture, {right: ArmPose; left: ArmPose}> = {
  relaxed: {right: {sh: -4, el: 8, wr: 0}, left: {sh: -4, el: 8, wr: 0}},
  pointing: {right: {sh: -30, el: 12, wr: -14}, left: {sh: -4, el: 8, wr: 0}},
  pen: {right: {sh: -15, el: 72, wr: 8}, left: {sh: -4, el: 8, wr: 0}},
  ticket: {right: {sh: -30, el: 97, wr: 0}, left: {sh: -30, el: 97, wr: 0}},
};

const line = {stroke: C.line, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const CAP = {strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

type P = {
  look: Look;
  seed?: number;
  act?: string;
  mood?: Mood;
  viseme?: Viseme;
  open?: number;
  face?: 1 | -1;
  lookX?: number;
  noShadow?: boolean;
  gesture?: Gesture;
  schedule?: ScheduleItem[];
};

// ---------- Hand: palm + thumb + fingers, pose-specific props ----------
const Hand = ({kind, skin, sleeve, side, showTicket = false}: {kind: Gesture; skin: string; sleeve: string; side: number; showTicket?: boolean}) => {
  const out = {stroke: C.line, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  // finger lengths per pose (index, middle, ring, pinky)
  const fl: number[] = kind === 'pointing' ? [44, 16, 15, 14] : kind === 'pen' ? [18, 17, 26, 16] : kind === 'ticket' ? [22, 20, 19, 17] : [30, 33, 30, 24];
  const fy = 34;
  return (
    <g transform={`scale(${side} 1)`}>
      {/* thumb */}
      <path d={`M-15 8 L-33 24`} stroke={C.line} strokeWidth={17} {...CAP} />
      <path d={`M-15 8 L-33 24`} stroke={skin} strokeWidth={10} {...CAP} />
      {/* palm (overlaps wrist) */}
      <rect x={-19} y={-8} width={39} height={46} rx={13} fill={skin} {...out} />
      {/* fingers */}
      {[-13.5, -4.5, 4.5, 13.5].map((fx, i) => {
        const len = fl[i];
        const yy = kind === 'relaxed' ? fy - 2 + (i === 3 ? -3 : 0) : fy;
        return (
          <g key={i}>
            <path d={`M${fx} ${yy - 4} L${fx + side * 0} ${yy + len}`} stroke={C.line} strokeWidth={12 + 5} {...CAP} />
            <path d={`M${fx} ${yy - 4} L${fx + side * 0} ${yy + len}`} stroke={skin} strokeWidth={12} {...CAP} />
          </g>
        );
      })}
      {/* palm cover to hide finger roots */}
      <rect x={-17} y={22} width={35} height={16} rx={8} fill={skin} />
      {/* held objects live INSIDE the hand group */}
      {kind === 'pen' && (
        <g>
          <path d="M6 18 L24 88" stroke={C.line} strokeWidth={15} {...CAP} />
          <path d="M6 18 L24 88" stroke="#2f6fb5" strokeWidth={9} {...CAP} />
          <path d="M22 82 L26 98 L16 90 Z" fill="#e0b84a" {...out} strokeWidth={4} />
        </g>
      )}
      {kind === 'ticket' && showTicket && (
        <g transform="translate(-31 68) rotate(-4)">
          <rect x={-58} y={-34} width={116} height={68} rx={7} fill={C.ticket} {...out} />
          <path d="M-46 0 H46" stroke={C.red} strokeWidth={7} />
          <path d="M-20 -18 h14 M10 -18 h14" stroke={C.blue} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

// ---------- Arm: nested groups, rotation around joints only ----------
const Arm = ({side, pose, kind, look}: {side: -1 | 1; pose: ArmPose; kind: Gesture; look: Look}) => {
  const sleeve = look.outfit === 'shirt' || look.outfit === 'panjabi' ? look.top : look.outfit === 'saree' || look.outfit === 'vest' || look.outfit === 'apron' || look.outfit === 'home' ? look.top : look.top;
  const L1 = 125, L2 = 125;
  return (
    // shoulder anchored inside torso
    <g transform={`translate(${side * 84} -505)`}>
      {/* shoulder joint -> upper arm */}
      <g transform={`rotate(${side * pose.sh} 0 0)`}>
        <path d={`M0 0 L0 ${L1}`} stroke={C.line} strokeWidth={42 + 11} {...CAP} />
        <path d={`M0 0 L0 ${L1}`} stroke={sleeve} strokeWidth={42} {...CAP} />
        <circle cx={0} cy={0} r={24} fill={sleeve} {...line} />
        {/* elbow joint -> forearm */}
        <g transform={`translate(0 ${L1})`}>
          <g transform={`rotate(${side * pose.el} 0 0)`}>
            <circle cx={0} cy={0} r={17} fill={look.skin} />
            <path d={`M0 0 L0 ${L2}`} stroke={C.line} strokeWidth={34 + 11} {...CAP} />
            <path d={`M0 0 L0 ${L2}`} stroke={look.skin} strokeWidth={34} {...CAP} />
            {/* wrist joint -> hand */}
            <g transform={`translate(0 ${L2})`}>
              <g transform={`rotate(${side * pose.wr} 0 0)`}>
                <circle cx={0} cy={0} r={17} fill={look.skin} />
                <Hand kind={kind} skin={look.skin} sleeve={sleeve} side={side} showTicket={side === 1} />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
};

export const RigCharacter = ({
  look, seed = 1, act = 'idle', mood = 'neutral', viseme = 'rest', open = 0, face = 1, lookX = 0, noShadow = false, gesture = 'relaxed', schedule,
}: P) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // ---- gesture schedule: anticipation -> move -> settle -> hold ----
  let curKind: Gesture = gesture;
  let prevKind: Gesture = gesture;
  let prog = 1;
  let fSince = 999;
  if (schedule && schedule.length) {
    let idx = -1;
    for (let i = 0; i < schedule.length; i++) if (t >= schedule[i].at) idx = i;
    if (idx < 0) idx = 0;
    curKind = schedule[idx].gesture;
    prevKind = idx > 0 ? schedule[idx - 1].gesture : curKind;
    fSince = frame - schedule[idx].at * fps;
    prog = spring({frame: Math.max(0, fSince), fps, config: {damping: 14, stiffness: 110, mass: 0.7}});
    prog = clamp(prog, 0, 1);
  } else {
    prog = 1;
  }
  const moving = curKind !== prevKind;
  const antic = moving ? interpolate(fSince, [0, 6, 14], [0, -4, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const poseFor = (side: -1 | 1): ArmPose => {
    const from = POSES[prevKind][side === 1 ? 'right' : 'left'];
    const to = POSES[curKind][side === 1 ? 'right' : 'left'];
    const breathe = Math.sin(t * 1.6 + seed + side) * 1.1;
    return limit({
      sh: from.sh + (to.sh - from.sh) * prog + antic + breathe,
      el: from.el + (to.el - from.el) * prog,
      wr: from.wr + (to.wr - from.wr) * prog,
    });
  };
  const pr = poseFor(1);
  const pl = poseFor(-1);
  // gesture object kind shown in hand = current gesture after settle
  const handR: Gesture = prog > 0.45 ? curKind : prevKind;
  const handL: Gesture = handR === 'ticket' ? 'ticket' : 'relaxed';

  const sitting = ['sit', 'sitTalk', 'eat', 'draw', 'slump', 'pedal'].includes(act);
  const speed = 6;
  const bob = Math.sin(t * 2.2 + seed) * 4;
  const drop = sitting ? 95 : 0;
  const lean = act === 'slump' ? 5 : 0;
  const blink = (t + seed * 0.71) % 3.6 < 0.13 ? 0.1 : mood === 'tired' ? 0.65 : 1;
  const down = ['read', 'draw', 'phone', 'fold', 'wipe', 'eat', 'slump', 'hide'].includes(act);
  const tilt = Math.sin(t * 1.3 + seed) * 2 + (down ? 4 : 0) + (viseme !== 'rest' ? Math.sin(t * 5) * 1.6 : 0) + (act === 'slump' ? 9 : 0);
  const brow = mood === 'sad' ? 15 : mood === 'tired' ? 8 : mood === 'happy' ? -5 : mood === 'surprised' ? -8 : 0;
  const browY = mood === 'surprised' ? -68 : -53;
  const f = !!look.female;
  const long = look.outfit === 'saree' || look.outfit === 'home' || look.outfit === 'panjabi';

  const leg = (k: -1 | 1) => {
    const hip: [number, number] = [k * 42, -250 + drop];
    const sw = act === 'pedal' ? Math.sin(t * 5 + (k > 0 ? Math.PI : 0)) * 0.6 : 0;
    const foot: [number, number] = [k * 52 + sw * 72, -18];
    const knee: [number, number] = sitting ? [k * 125, -170] : [(hip[0] + foot[0]) / 2, (hip[1] + foot[1]) / 2];
    const pts: [number, number][] = [hip, knee, foot];
    const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
    return (
      <g key={k}>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke={C.line} strokeWidth={50 + 11} />
          <path d={d} stroke={look.bottom} strokeWidth={50} />
        </g>
        <ellipse cx={foot[0] + k * 8} cy={foot[1] + 8} rx={42} ry={19} fill={look.outfit === 'shirt' ? C.metal : C.wood} {...line} />
        {look.outfit === 'shirt' && <path d={`M${foot[0] - 28} ${foot[1] + 14} h60`} stroke={C.white} strokeWidth={7} />}
      </g>
    );
  };

  return (
    <g transform={`scale(${face} 1)`}>
      {!noShadow && <ellipse cx={0} cy={6} rx={165} ry={24} fill={C.line} opacity={0.22} />}
      {leg(-1)}{leg(1)}
      <g transform={`translate(0 ${bob + drop}) rotate(${lean} 0 -250)`}>
        {long && (
          <path d={look.outfit === 'panjabi' ? 'M-96 -300 L-118 -130 L118 -130 L96 -300 Z' : sitting ? 'M-100 -285 Q-205 -250 -185 -150 Q0 -110 185 -150 Q205 -250 100 -285 Z' : 'M-96 -290 L-128 -55 Q0 -30 128 -55 L96 -290 Z'} fill={look.outfit === 'panjabi' ? look.top : look.bottom} {...line} />
        )}
        {look.outfit === 'home' && [-60, 0, 60].map((x) => <path key={x} d={`M${x} -270 L${x * 1.3} ${sitting ? -150 : -62}`} stroke={look.accent} strokeWidth={5} opacity={0.8} />)}
        {look.outfit === 'saree' && !sitting && <g><path d="M-124 -80 Q0 -55 124 -80" fill="none" stroke={look.accent} strokeWidth={20} />{[-40, -12, 16].map((x) => <path key={x} d={`M${x} -270 L${x - 14} -64`} fill="none" stroke={look.accent} strokeWidth={5} />)}</g>}
        {/* torso */}
        <path d="M-94 -520 Q0 -560 94 -520 L100 -258 Q0 -236 -100 -258 Z" fill={f ? look.accent : look.top} {...line} />
        {look.outfit === 'saree' && (
          <g>
            <path d="M-98 -268 L-100 -420 L52 -540 L96 -516 L104 -440 L72 -256 Q0 -240 -98 -268 Z" fill={look.top} {...line} />
            <path d="M-100 -420 L52 -540" fill="none" stroke={look.accent} strokeWidth={17} />
            <path d="M-92 -405 L60 -526" fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="6 14" />
          </g>
        )}
        {look.outfit === 'shirt' && <g><path d="M0 -520 V-250" stroke={C.line} strokeWidth={4} /><path d="M-48 -535 L0 -500 L48 -535" fill="none" {...line} />{[-455, -400, -345, -290].map((y) => <circle key={y} cx={12} cy={y} r={6} fill={C.white} />)}</g>}
        {look.outfit === 'panjabi' && <g><path d="M0 -535 V-400" stroke={look.accent} strokeWidth={22} />{[-510, -470, -430].map((y) => <circle key={y} cx={0} cy={y} r={6} fill={C.white} />)}</g>}
        {look.outfit === 'apron' && <g><path d="M-62 -440 H62 L84 -180 H-84 Z" fill={look.accent} {...line} /><path d="M-62 -440 L-36 -535 M62 -440 L36 -535" {...line} /><rect x={-40} y={-330} width={80} height={60} rx={8} fill="none" {...line} /><rect x={6} y={-362} width={14} height={50} rx={5} fill={C.red} {...line} strokeWidth={4} /></g>}
        {look.outfit === 'vest' && <path d="M-80 -530 Q-40 -470 10 -300 L-14 -255 L-66 -270 Q-20 -380 -96 -505 Z" fill={look.accent} {...line} />}
        {look.bag && <g><path d="M-70 -530 L105 -300" fill="none" stroke={look.accent} strokeWidth={22} /><rect x={68} y={-325} width={106} height={128} rx={22} fill={look.accent} {...line} /><path d="M68 -285 H174" stroke={C.metal} strokeWidth={6} /></g>}
        {/* arms rig (both drawn over torso so held props stay visible) */}
        <Arm side={-1} pose={pl} kind={handL} look={look} />
        <Arm side={1} pose={pr} kind={handR} look={look} />
        {/* neck + head: identical art to Character */}
        <rect x={-29} y={-578} width={58} height={62} fill={look.skin} {...line} />
        <g transform={`translate(0 -690) rotate(${tilt})`}>
          {f && <g><circle cx={105} cy={65} r={66} fill={look.hair} {...line} /><path d="M-140 -10 Q-158 -172 0 -170 Q158 -172 140 -10 L132 85 Q0 130 -132 85 Z" fill={look.hair} {...line} /></g>}
          {[-1, 1].map((k) => <g key={k}><ellipse cx={k * 119} cy={14} rx={22} ry={30} fill={look.skin} {...line} />{f && <circle cx={k * 124} cy={50} r={9} fill={C.amber} {...line} strokeWidth={3} />}</g>)}
          <path d="M-118 -35 Q-120 -138 0 -140 Q120 -138 118 -35 Q114 100 40 134 Q0 150 -40 134 Q-114 100 -118 -35 Z" fill={look.skin} {...line} />
          <path d={f ? 'M-120 -10 Q-132 -155 0 -157 Q132 -155 120 -10 Q96 -98 4 -122 Q-82 -102 -120 -10 Z' : 'M-122 -28 Q-140 -170 0 -166 Q112 -190 128 -92 Q138 -60 120 -24 Q106 -98 62 -98 Q-6 -66 -58 -100 Q-104 -92 -122 -28 Z'} fill={look.hair} {...line} />
          {f && <path d="M0 -122 L0 -156" stroke={C.homeWall} strokeWidth={4} />}
          {look.greyHair && <path d="M-96 -66 Q-70 -122 -18 -134 M40 -130 Q84 -110 100 -62" fill="none" stroke={C.steel} strokeWidth={6} strokeLinecap="round" />}
          {[-1, 1].map((k) => (
            <g key={k}>
              <path d="M-28 0 Q0 -9 28 0" fill="none" transform={`translate(${k * 52} ${browY}) rotate(${k * brow})`} {...line} strokeWidth={10} />
              <g transform={`translate(${k * 52} -8) scale(1 ${blink * (mood === 'surprised' ? 1.18 : 1)})`}>
                <ellipse rx={27} ry={21} fill={C.white} {...line} strokeWidth={5} />
                <circle cx={lookX * 9 + Math.sin(t * 0.7 + seed) * 3} cy={down ? 8 : 1} r={12} fill={C.line} />
                <circle cx={lookX * 9 + 4} cy={down ? 4 : -4} r={4} fill={C.white} />
              </g>
              {look.tired && <path d={`M${k * 52 - 22} 22 q22 12 44 0`} fill="none" stroke={C.line} strokeWidth={4} opacity={0.35} />}
              <ellipse cx={k * 76} cy={46} rx={20} ry={11} fill={C.red} opacity={f || mood === 'happy' ? 0.16 : 0} />
            </g>
          ))}
          {look.glasses && <g fill="none" stroke={C.metalDark} strokeWidth={6}><rect x={-90} y={-36} width={76} height={55} rx={22} /><rect x={14} y={-36} width={76} height={55} rx={22} /><path d="M-14 -14 Q0 -24 14 -14 M-90 -14 L-116 -2 M90 -14 L116 -2" /></g>}
          {f && <circle cx={0} cy={-86} r={8} fill={C.red} />}
          <path d="M-3 8 Q-14 46 8 48" fill="none" {...line} />
          {f && <circle cx={-16} cy={40} r={5} fill={C.amber} />}
          {look.beard && <path d="M-96 60 Q-84 170 0 178 Q84 170 96 60 Q50 80 34 74 Q0 62 -34 74 Q-50 80 -96 60 Z" fill={look.beard} {...line} />}
          <RigMouth v={viseme} open={open} mood={mood} />
          {(look.mustache || look.beard) && <path d="M-44 78 Q-20 56 0 70 Q20 56 44 78 Q20 74 0 80 Q-20 74 -44 78 Z" fill={look.beard ?? look.hair} {...line} strokeWidth={4} />}
        </g>
      </g>
    </g>
  );
};

// mouth: exact same shapes as Character
const RigMouth = ({v, open, mood}: {v: Viseme; open: number; mood: Mood}) => {
  const o = Math.max(0.35, open);
  if (v === 'A') return (<g><ellipse cx={0} cy={94} rx={30} ry={10 + o * 24} fill={C.mouth} {...line} /><ellipse cx={0} cy={100 + o * 12} rx={17} ry={4 + o * 7} fill={C.tongue} /></g>);
  if (v === 'E') return (<g><path d={`M-42 86 Q0 82 42 86 Q26 ${104 + o * 20} 0 ${106 + o * 20} Q-26 ${104 + o * 20} -42 86 Z`} fill={C.mouth} {...line} /><rect x={-25} y={87} width={50} height={9} rx={4} fill={C.white} /></g>);
  if (v === 'O') return <ellipse cx={0} cy={95} rx={14 + o * 6} ry={14 + o * 12} fill={C.mouth} {...line} />;
  if (v === 'M') return <path d="M-30 93 Q0 96 30 93" fill="none" {...line} strokeWidth={10} />;
  if (v === 'half') return <ellipse cx={0} cy={93} rx={27} ry={6 + o * 9} fill={C.mouth} {...line} />;
  const c = mood === 'happy' ? 24 : mood === 'sad' ? -17 : mood === 'tired' ? -6 : 4;
  if (mood === 'surprised') return <ellipse cx={0} cy={96} rx={15} ry={20} fill={C.mouth} {...line} />;
  return <path d={`M-34 ${92 - c / 3} Q0 ${92 + c} 34 ${92 - c / 3}`} fill="none" {...line} />;
};
