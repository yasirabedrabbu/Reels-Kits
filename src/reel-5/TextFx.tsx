import React from 'react';
import {C} from '../theme';
import {inOut, outBack, P4, ramp} from '../reel-4/common';

const FONT = "'Hind Siliguri', sans-serif";

// Boro Bangla pop-in text: protita word tar nijer somoy-e bounce kore dhukbe,
// puro group center-e thakbe (word na bola porjonto hide).
export const PopWords = ({t, words, size = 96, color = P4.goldBright, stroke = P4.line, strokeW = 14, top = 290, end, gap = 18, shake = 0, align = 'center', glow = 'rgba(255,190,70,0.6)', weight = 700}: {
  t: number; words: [string, number][]; size?: number; color?: string; stroke?: string; strokeW?: number; top?: number;
  end: number; gap?: number; shake?: number; align?: 'center' | 'left'; glow?: string; weight?: number;
}) => {
  const start = words[0][1] - 0.06;
  if (t < start || t > end) return null;
  const out = 1 - ramp(t, end - 0.22, end, 0, 1, inOut);
  const sh = shake > 0 ? Math.sin(t * 46) * shake * Math.sin(ramp(t, start, end, 0, 1) * Math.PI) : 0;
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: align === 'center' ? top : undefined, display: 'flex', justifyContent: 'center', opacity: out}}>
      <div
        style={{
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', columnGap: gap, rowGap: 0,
          transform: `translate(${sh}px, ${Math.abs(sh) * 0.4}px)`,
          fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.32, whiteSpace: 'nowrap',
        }}
      >
        {words.filter(([, st]) => t >= st - 0.02).map(([txt, st], i) => {
          const p = ramp(t, st - 0.02, st + 0.2, 0, 1, outBack);
          const o = ramp(t, st - 0.02, st + 0.08);
          return (
            <span
              key={`${txt}-${i}`}
              style={{
                display: 'inline-block', opacity: o,
                transform: `scale(${0.42 + 0.58 * p}) rotate(${(1 - p) * (i % 2 ? 6 : -6)}deg)`,
                color, WebkitTextStroke: `${strokeW}px ${stroke}`, paintOrder: 'stroke fill',
                textShadow: `0 10px 0 rgba(0,0,0,0.4), 0 0 38px ${glow}`,
              }}
            >
              {txt}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Choto callout (speech bubble-er moto) - narrator caption-er sathe overlap na kore upore thake
export const SmallNote = ({t, text, from, to, top, color = '#fff7ea', bg = 'rgba(20,16,14,0.72)', border = P4.gold, size = 50}: {
  t: number; text: string; from: number; to: number; top: number; color?: string; bg?: string; border?: string; size?: number;
}) => {
  if (t < from || t > to) return null;
  const a = ramp(t, from, from + 0.18, 0, 1, outBack);
  const o = ramp(t, from, from + 0.1) * (1 - ramp(t, to - 0.2, to, 0, 1));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div
        style={{
          transform: `scale(${0.8 + 0.2 * a})`, background: bg, border: `4px solid ${border}`, borderRadius: 999,
          padding: '6px 34px 10px', fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.3, color,
          boxShadow: '0 8px 0 rgba(0,0,0,0.35)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

// Choto thanda shada note (outro-r "হাতে ঘাম..." r moto)
export const ColdNote = ({t, text, from, to, top, size = 48}: {t: number; text: string; from: number; to: number; top: number; size?: number}) => {
  if (t < from || t > to) return null;
  const o = ramp(t, from, from + 0.25) * (1 - ramp(t, to - 0.15, to, 0, 1));
  const y = (1 - ramp(t, from, from + 0.3, 0, 1, outBack)) * 16;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: top + y, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{fontFamily: FONT, fontWeight: 600, fontSize: size, lineHeight: 1.2, color: '#e8f2ff', letterSpacing: 1, textShadow: '0 0 18px rgba(140,190,255,0.55), 0 4px 0 rgba(8,20,40,0.6)'}}>
        {text}
      </div>
    </div>
  );
};

export const redWhite = {color: '#ff4d3d', stroke: '#fff8ec', glow: 'rgba(255,60,40,0.75)'};
export const coldWhite = {color: '#e6f0ff', stroke: '#16304f', glow: 'rgba(150,200,255,0.5)'};
export const creamLine = {color: C.paper, stroke: P4.line, glow: 'rgba(255,205,110,0.55)'};
