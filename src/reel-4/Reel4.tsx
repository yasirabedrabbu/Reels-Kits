import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import '@fontsource/atma/600.css';
import '@fontsource/atma/700.css';
import captions from './captions.json';
import {FlashbackScene} from './FlashbackScene';
import {HookScene} from './HookScene';
import {NoteScene} from './NoteScene';
import {OathScene} from './OathScene';
import {OutroScene} from './OutroScene';
import {C} from '../theme';
import {inCubic, inOut, outBack, outCubic, P4, ramp} from './common';

export type Part4Props = {withAudio?: boolean; audio?: string};

type Cap = {s: number; e: number; w: (string | number)[][]; style: string; gold?: number[]};
const caps = captions as Cap[];
const FONT = "'Hind Siliguri', sans-serif";
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---- Caption card: 25% upore (bottom 474px), boro Bangla font, word-by-word highlight ----
const Caption4 = ({t}: {t: number}) => {
  const c = caps.find((x) => t >= x.s - 0.02 && t < x.e + 0.02);
  if (!c) return null;
  const oath = c.style === 'oath';
  const outro = c.style === 'outro';
  const pop = interpolate(t - c.s, [0, 0.18], [0.9, 1], {...clamp, easing: outBack});
  const fadeIn = ramp(t, c.s - 0.02, c.s + 0.1);
  const fadeOut = outro ? 1 - ramp(t, c.e - 0.1, c.e + 0.04, 0, 1) : 1 - ramp(t, c.e - 0.06, c.e + 0.04, 0, 1);
  const size = oath ? 66 : outro ? 58 : 56;
  const gold = c.gold ?? [];
  return (
    <div
      style={{
        position: 'absolute',
        left: 34,
        right: 34,
        bottom: 474,
        display: 'flex',
        justifyContent: 'center',
        opacity: fadeIn * fadeOut,
      }}
    >
      <div
        style={{
          transform: `scale(${pop})`,
          maxWidth: 1012,
          background: oath ? '#fff1cd' : C.paper,
          border: `${oath ? 6 : 5}px solid ${oath ? P4.goldDeep : C.line}`,
          borderRadius: 30,
          padding: oath ? '14px 36px 20px' : '14px 34px 18px',
          color: C.text,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.5,
          textAlign: 'center',
          boxShadow: oath
            ? '0 10px 0 rgba(70,35,0,0.4), 0 0 42px rgba(255,190,70,0.55)'
            : '0 10px 0 rgba(0,0,0,0.38), 0 0 26px rgba(0,0,0,0.3)',
          wordBreak: 'normal',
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
                display: 'inline-block',
                margin: '0 4px',
                padding: '0 8px',
                borderRadius: 12,
                background: active ? (isGold ? '#ffcf4a' : C.amber) : 'transparent',
                color: isGold && spoken ? '#8a4200' : C.text,
                opacity: spoken ? 1 : 0.78,
                transform: active ? 'scale(1.07) translateY(-3px)' : 'scale(1)',
                transition: 'none',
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

// ---- Hook-er boro pop-in text: "৪৭টা বাজের টিকিট" ----
const HookPop = ({t}: {t: number}) => {
  if (t < 0.68 || t > 2.9) return null;
  const out = 1 - ramp(t, 2.35, 2.8, 0, 1, inOut);
  const words: [string, number][] = [['৪৭টা', 0.72], ['বাজের', 1.44], ['টিকিট', 1.8]];
  const shake = Math.sin(t * 42) * (t > 0.72 && t < 1.0 ? (1 - (t - 0.72) / 0.28) * 8 : 0);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 292, display: 'flex', justifyContent: 'center', opacity: out}}>
      <div
        style={{
          display: 'flex',
          gap: 22,
          transform: `translateY(${shake}px)`,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 112,
          lineHeight: 1.25,
          whiteSpace: 'nowrap',
        }}
      >
        {words.filter(([, st]) => t >= st).map(([txt, st]) => {
          const p = ramp(t, st, st + 0.22, 0, 1, outBack);
          const o = ramp(t, st, st + 0.1);
          return (
            <span
              key={txt}
              style={{
                display: 'inline-block',
                opacity: o,
                transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -8}deg)`,
                color: P4.goldBright,
                WebkitTextStroke: `14px ${P4.line}`,
                paintOrder: 'stroke fill',
                textShadow: '0 10px 0 rgba(0,0,0,0.4), 0 0 40px rgba(255,196,80,0.7)',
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

export const Part4 = ({withAudio = true, audio = 'mix/part-4.wav'}: Part4Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const [handle] = useState(() => delayRender('part4-fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load("700 60px 'Hind Siliguri'", 'আমি'),
      document.fonts.load("600 60px 'Hind Siliguri'", 'আমি'),
      document.fonts.load("600 60px 'Atma'", 'আমি'),
      document.fonts.load("700 60px 'Atma'", 'আমি'),
    ])
      .then(() => continueRender(handle))
      .catch((e) => cancelRender(e));
  }, [handle]);

  const flash = ramp(t, 33.22, 33.62, 0, 1, inCubic) * (1 - ramp(t, 33.68, 34.14, 0, 1, outCubic));
  const endFade = ramp(t, 36.44, 36.66, 0, 1, inOut);
  const grainSeed = frame % 5;

  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      {/* ---- Scenes (niche theke upore) ---- */}
      {t < 6.05 && <HookScene t={t} />}
      {t >= 5.2 && t <= 24.12 && <NoteScene t={t} />}
      {t >= 16.68 && t <= 22.05 && <FlashbackScene t={t} />}
      {t >= 23.85 && t <= 34.25 && <OathScene t={t} />}
      {t >= 33.55 && <OutroScene t={t} />}

      {/* ---- Subtle film grain (Story-er moto) ---- */}
      <AbsoluteFill
        style={{
          opacity: t < 34.9 ? 0.1 : 0.05,
          backgroundImage: `radial-gradient(${C.white} 1px, transparent 1.4px), radial-gradient(${C.line} 1px, transparent 1.4px)`,
          backgroundSize: '7px 7px, 11px 11px',
          backgroundPosition: `${grainSeed * 2}px ${grainSeed * 3}px, 3px 5px`,
          pointerEvents: 'none',
        }}
      />

      {/* ---- White-golden flash (Oath -> Outro) ---- */}
      {flash > 0.001 && (
        <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, #fffdf2 0%, ${P4.goldBright} 55%, #ffc24a 100%)`, opacity: flash}} />
      )}

      {/* ---- Hook pop text + Captions ---- */}
      <HookPop t={t} />
      <Caption4 t={t} />

      {/* ---- End fade to black ---- */}
      {endFade > 0.001 && <AbsoluteFill style={{backgroundColor: '#000', opacity: endFade}} />}

      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
