import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import bible from './data/bible.json';
import {color} from './theme';
import type {ShotDef} from './lib/plan';

type Place = {top: string; bottom: string; moon: boolean; rain: boolean; desc: string};

// Asset na thakle eta dekhabe. Eta final look na, shudhu bujhar jonno.
export const Placeholder = ({shot}: {shot: ShotDef}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const p = (bible.places as Record<string, Place>)[shot.place];
  const u = Math.min(width, height) / 1000;
  const drops = p.rain ? Array.from({length: 46}, (_, i) => {
    const x = random(`rx${i}`) * 1000;
    const speed = 14 + random(`rs${i}`) * 10;
    const y = ((random(`ry${i}`) * 1000 + frame * speed) % 1100) - 50;
    return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 38} stroke={color.cream} strokeWidth={2.5} opacity={0.35} />;
  }) : null;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1000 1000" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id={`g${shot.place}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.top} /><stop offset="1" stopColor={p.bottom} /></linearGradient></defs>
        <rect width={1000} height={1000} fill={`url(#g${shot.place})`} />
        {p.moon && <circle cx={720} cy={230} r={90} fill={color.cream} stroke={color.line} strokeWidth={6} />}
        <rect y={760} width={1000} height={240} fill={color.line} opacity={0.35} />
        {drops}
      </svg>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: 80 * u}}>
        <div style={{background: color.cream, border: `${5 * u}px solid ${color.line}`, borderRadius: 24 * u, padding: `${28 * u}px ${36 * u}px`, maxWidth: 640 * u, textAlign: 'center', color: color.line, fontFamily: "'Hind Siliguri', sans-serif", boxShadow: `${10 * u}px ${10 * u}px 0 ${color.coral}`}}>
          <div style={{fontSize: 30 * u, fontWeight: 700, color: color.coral, letterSpacing: 2}}>PLACEHOLDER — ASSET NEI</div>
          <div style={{fontSize: 64 * u, fontWeight: 700, margin: `${8 * u}px 0`}}>{shot.id}</div>
          <div style={{fontSize: 32 * u, lineHeight: 1.35}}>{shot.desc}</div>
          <div style={{fontSize: 24 * u, marginTop: 14 * u, opacity: 0.7}}>public/shots/{shot.id}.png ba .mp4</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
