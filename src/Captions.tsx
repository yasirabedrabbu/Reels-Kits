import type {CSSProperties} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {captions} from './lib/plan';
import {color} from './theme';

// Lower-third, golden yellow + kalo outline. Vertical-e niche 400px faka (Reels UI).
export const Captions = ({voice, from}: {voice: number; from: number}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = from + frame / fps;
  const cur = (captions[String(voice)] ?? []).find((c) => t >= c.s && t < c.e);
  if (!cur) return null;
  const vertical = height > width;
  const pop = spring({frame: Math.max(0, Math.round((t - cur.s) * fps)), fps, config: {damping: 14}});
  const style: CSSProperties = {
    position: 'absolute', left: 60, right: 60, bottom: vertical ? 400 : 110, textAlign: 'center',
    font: `700 ${vertical ? 92 : 76}px/1.25 'Hind Siliguri', sans-serif`, color: color.gold,
    WebkitTextStroke: `${vertical ? 16 : 12}px ${color.black}`, paintOrder: 'stroke fill',
    transform: `scale(${0.85 + pop * 0.15})`,
  };
  return <div style={style}>{cur.t}</div>;
};
