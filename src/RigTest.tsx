import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {RigCharacter, ScheduleItem, Gesture} from './rig/RigCharacter';
import {cast} from './theme';

const SEG = 4;
const SCHEDULE: ScheduleItem[] = [
  {at: 0.5, gesture: 'relaxed'},
  {at: 4.5, gesture: 'pointing'},
  {at: 8.5, gesture: 'pen'},
  {at: 12.5, gesture: 'ticket'},
];
const NAMES: Gesture[] = ['relaxed', 'pointing', 'pen', 'ticket'];

export const RigTest = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const seg = Math.min(SEG - 1, Math.floor(t / SEG));
  return (
    <AbsoluteFill style={{backgroundColor: '#16283e'}}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
        <defs>
          <linearGradient id="rt-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3f5a" />
            <stop offset="1" stopColor="#132133" />
          </linearGradient>
        </defs>
        <rect width={width} height={height} fill="url(#rt-bg)" />
        <line x1={0} y1={1780} x2={width} y2={1780} stroke="#0a1320" strokeWidth={8} />
        <g transform="translate(540 1780) scale(1.7)">
          <RigCharacter look={cast.rafi} seed={1} mood="neutral" viseme="rest" open={0} schedule={SCHEDULE} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: "'Hind Siliguri', sans-serif", fontWeight: 700, fontSize: 86, color: '#fff3d6'}}>
        {NAMES[seg]}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center', fontFamily: 'monospace', fontSize: 40, color: '#9fc0dd'}}>
        {t.toFixed(2)}s / f{frame}
      </div>
    </AbsoluteFill>
  );
};
