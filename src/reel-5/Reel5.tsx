import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import captions from './captions.json';
import {HookScene} from './HookScene';
import {StandScene} from './StandScene';
import {NewsScene} from './NewsScene';
import {OutroScene} from './OutroScene';
import {C} from '../theme';
import {inOut, outBack, P4, ramp} from '../reel-4/common';

export type Reel5Props = {withAudio?: boolean; audio?: string};

type Cap = {s: number; e: number; w: (string | number)[][]; style: string; gold?: number[]};
const caps = captions as Cap[];
const FONT = "'Hind Siliguri', sans-serif";
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---- Caption card: bottom 474px (Part 4-er moto), word-by-word highlight ----
// style: normal | call (conductor/Imran-er chitkar) | outro (kalo card-er upore dark pill)
const Caption5 = ({t}: {t: number}) => {
  const c = caps.find((x) => t >= x.s - 0.02 && t < x.e + 0.02);
  if (!c) return null;
  // outro cue-r shob kotha end-card-e already boro kore dekhano hoy -> niche caption card lagbe na
  if (c.style === 'outro') return null;
  const call = c.style === 'call';
  const outro = c.style === 'outro';
  const pop = interpolate(t - c.s, [0, 0.18], [0.9, 1], {...clamp, easing: outBack});
  const fadeIn = ramp(t, c.s - 0.02, c.s + 0.1);
  const fadeOut = outro ? 1 - ramp(t, c.e - 0.16, c.e + 0.02, 0, 1) : 1 - ramp(t, c.e - 0.06, c.e + 0.04, 0, 1);
  const size = call ? 62 : outro ? 52 : 54;
  const gold = c.gold ?? [];

  const bg = outro ? 'rgba(8,10,16,0.86)' : call ? '#fff1cd' : C.paper;
  const border = outro ? P4.gold : call ? P4.goldDeep : C.line;
  const textCol = outro ? P4.cream : C.text;
  const shadow = outro
    ? '0 10px 0 rgba(0,0,0,0.5), 0 0 34px rgba(255,200,80,0.35)'
    : call
      ? '0 10px 0 rgba(70,35,0,0.4), 0 0 36px rgba(255,190,70,0.5)'
      : '0 10px 0 rgba(0,0,0,0.38), 0 0 26px rgba(0,0,0,0.3)';

  return (
    <div style={{position: 'absolute', left: 34, right: 34, bottom: 474, display: 'flex', justifyContent: 'center', opacity: fadeIn * fadeOut}}>
      <div
        style={{
          transform: `scale(${pop})`, maxWidth: 1012, background: bg,
          border: `${outro ? 5 : call ? 6 : 5}px solid ${border}`, borderRadius: 30,
          padding: call ? '12px 34px 18px' : '14px 34px 18px',
          color: textCol, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.5, textAlign: 'center',
          boxShadow: shadow, wordBreak: 'normal',
        }}
      >
        {c.w.map((w, i) => {
          const a = Number(w[1]);
          const b = Number(w[2]);
          const active = t >= a && t < b;
          const spoken = t >= a;
          const isGold = gold.includes(i);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block', margin: '0 4px', padding: '0 8px', borderRadius: 12,
                background: active ? (isGold ? '#ffcf4a' : call ? '#ffb938' : C.amber) : 'transparent',
                color: active ? '#2e1d16' : isGold && spoken ? (outro ? P4.goldBright : '#8a4200') : spoken ? textCol : textCol,
                opacity: spoken ? 1 : 0.72,
                transform: active ? 'scale(1.07) translateY(-3px)' : 'scale(1)',
                textShadow: active ? 'none' : isGold && spoken ? '0 0 18px rgba(255,200,80,0.55)' : 'none',
              }}
            >
              {w[0]}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const Reel5 = ({withAudio = true, audio = 'mix/reel-5.wav'}: Reel5Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const [handle] = useState(() => delayRender('reel5-fonts'));
  useEffect(() => {
    Promise.all([document.fonts.load("700 60px 'Hind Siliguri'", 'আমি'), document.fonts.load("600 60px 'Hind Siliguri'", 'আমি')])
      .then(() => continueRender(handle))
      .catch((e) => cancelRender(e));
  }, [handle]);

  // golden run -> cold door: ektu shada flash (match cut)
  const cutFlash = ramp(t, 41.98, 42.2, 0, 1, inOut) * (1 - ramp(t, 42.24, 42.62, 0, 1, inOut));
  const grainSeed = frame % 5;

  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      {/* ---- Scenes ---- */}
      {t < 6.35 && <HookScene t={t} />}
      {t >= 6.35 && t < 27.36 && <StandScene t={t} />}
      {t >= 27.3 && t < 42.22 && <NewsScene t={t} />}
      {t >= 42.2 && <OutroScene t={t} />}

      {/* ---- Subtle film grain (puro video) ---- */}
      <AbsoluteFill
        style={{
          opacity: 0.085,
          backgroundImage: `radial-gradient(${C.white} 1px, transparent 1.4px), radial-gradient(${C.line} 1px, transparent 1.4px)`,
          backgroundSize: '7px 7px, 11px 11px',
          backgroundPosition: `${grainSeed * 2}px ${grainSeed * 3}px, 3px 5px`,
          pointerEvents: 'none',
        }}
      />

      {/* ---- Match-cut flash ---- */}
      {cutFlash > 0.001 && <AbsoluteFill style={{backgroundColor: '#fff8e8', opacity: cutFlash * 0.85}} />}

      {/* ---- Captions ---- */}
      <Caption5 t={t} />

      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
