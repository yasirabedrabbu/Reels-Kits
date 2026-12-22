import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import '@fontsource/atma/600.css';
import '@fontsource/atma/700.css';
import captions from './captions.json';
import {C} from '../theme';
import {inOut, outBack, P4, ramp} from '../reel-4/common';
import {HookScene} from './HookScene';
import {OfficeScene} from './OfficeScene';
import {ExamScene} from './ExamScene';
import {ProbationScene} from './ProbationScene';
import {SuspenseScene} from './SuspenseScene';
import {QuestionScene} from './QuestionScene';
import {BenchScene} from './BenchScene';
import {CliffScene} from './CliffScene';
import {OutroScene} from './OutroScene';

export type Reel6Props = {withAudio?: boolean; audio?: string};

type Cap = {s: number; e: number; w: (string | number)[][]; style: string; gold?: number[]};
const caps = captions as Cap[];
const FONT = "'Hind Siliguri', sans-serif";

// Hard cuts (0.2s white flash) — scene components-er nijer flash-er sathe mild
const CUTS: [number, number][] = [
  [7.25, 0.45], [13.9, 0.5], [19.7, 0.45], [23.0, 0.45], [24.35, 0.4], [29.05, 0.5], [30.8, 0.55],
  [33.25, 0.45], [38.85, 0.6], [40.35, 0.5], [44.2, 0.5], [54.65, 0.65], [58.1, 0.35], [59.55, 0.55],
];

// ---- Caption card (bottom 474px, Hind Siliguri Bold 700, word-by-word highlight) ----
// style: normal (white / warm on bench) | cold (sir: cold white, ektu choto) | gold (ma: golden tone)
// pop & outro: on-screen boro text / end card-e dekhano hoy -> caption card lagbe na
const Caption6 = ({t}: {t: number}) => {
  const c = caps.find((x) => t >= x.s - 0.02 && t < x.e + 0.02);
  if (!c) return null;
  if (c.style === 'outro' || c.style === 'pop') return null;
  const cold = c.style === 'cold';
  const goldStyle = c.style === 'gold';
  const warm = !cold && !goldStyle && t >= 38.6 && t < 55.0;
  const pop = ramp(t - c.s, 0, 0.18, 0.9, 1, outBack);
  const fadeIn = ramp(t, c.s - 0.02, c.s + 0.08);
  const fadeOut = 1 - ramp(t, c.e - 0.06, c.e + 0.03);
  const size = cold ? 47 : 54;
  const gold = c.gold ?? [];

  const bg = cold
    ? 'linear-gradient(180deg, rgba(8,22,40,0.92), rgba(4,12,24,0.92))'
    : goldStyle
      ? 'linear-gradient(180deg, rgba(48,28,12,0.93), rgba(22,12,6,0.93))'
      : warm
        ? 'linear-gradient(180deg, rgba(40,24,13,0.88), rgba(20,12,7,0.88))'
        : 'linear-gradient(180deg, rgba(10,22,38,0.88), rgba(5,12,22,0.88))';
  const border = cold ? '#7fb6e8' : goldStyle || warm ? '#ffd166' : '#3f6794';
  const textCol = cold ? '#e6f0ff' : goldStyle ? '#ffe9b8' : warm ? '#fff6e4' : '#f4f8ff';
  const shadow = cold
    ? '0 10px 0 rgba(0,0,0,0.45), 0 0 32px rgba(120,180,255,0.35)'
    : goldStyle
      ? '0 10px 0 rgba(40,18,0,0.5), 0 0 38px rgba(255,190,70,0.45)'
      : warm
        ? '0 10px 0 rgba(0,0,0,0.42), 0 0 30px rgba(255,180,80,0.3)'
        : '0 10px 0 rgba(0,0,0,0.42), 0 0 28px rgba(90,150,220,0.3)';

  return (
    <div style={{position: 'absolute', left: 34, right: 34, bottom: 220, display: 'flex', justifyContent: 'center', opacity: fadeIn * fadeOut}}>
      <div
        style={{
          transform: `scale(${pop})`, maxWidth: 1012, background: bg,
          border: `5px solid ${border}`, borderRadius: 30, padding: cold ? '12px 32px 16px' : '14px 34px 18px',
          color: textCol, fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.5, textAlign: 'center',
          boxShadow: shadow, wordBreak: 'normal',
        }}
      >
        {c.w.map((w, i) => {
          const a = Number(w[1]);
          const b = Number(w[2]);
          const active = t >= a && t < b;
          const spoken = t >= a;
          const isGold = goldStyle || gold.includes(i);
          const activeBg = isGold ? '#ffcf4a' : cold ? '#8fd0ff' : warm ? '#ffcf4a' : C.amber;
          const activeCol = isGold ? '#2e1d16' : cold ? '#04121f' : '#2e1d16';
          return (
            <span
              key={i}
              style={{
                display: 'inline-block', margin: '0 4px', padding: '0 8px', borderRadius: 12,
                background: active ? activeBg : 'transparent',
                color: active ? activeCol : isGold && spoken ? (cold ? '#ffe08a' : '#ffd166') : textCol,
                opacity: spoken ? 1 : 0.7,
                transform: active ? 'scale(1.07) translateY(-3px)' : 'scale(1)',
                textShadow: active ? 'none' : isGold && spoken ? '0 0 18px rgba(255,200,80,0.55)' : cold && spoken ? '0 0 14px rgba(150,200,255,0.35)' : 'none',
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

export const Reel6 = ({withAudio = true, audio = 'mix/reel-6.wav'}: Reel6Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const [handle] = useState(() => delayRender('reel6-fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load("700 60px 'Hind Siliguri'", 'আমি'),
      document.fonts.load("600 60px 'Hind Siliguri'", 'আমি'),
      document.fonts.load("700 60px 'Atma'", 'আমি'),
      document.fonts.load("600 60px 'Atma'", 'আমি'),
    ])
      .then(() => continueRender(handle))
      .catch((e) => cancelRender(e));
  }, [handle]);

  let cutFlash = 0;
  for (const [ct, st] of CUTS) {
    if (t >= ct && t <= ct + 0.24) {
      cutFlash = Math.max(cutFlash, st * (1 - (t - ct) / 0.24));
    }
  }
  const grainSeed = frame % 5;
  // colour grade per act: cold office-blue -> pale/heavy -> warm amber -> cold deep vignette
  const warmAct = t >= 38.85 && t < 54.65;
  const coldAct = t >= 54.65 && t < 62.84;
  const grade = warmAct
    ? 'saturate(1.06) sepia(0.06)'
    : coldAct
      ? 'saturate(0.86) contrast(1.04)'
      : t >= 27.2 && t < 38.85
        ? 'saturate(0.9) contrast(1.04)'
        : 'saturate(0.96)';

  return (
    <AbsoluteFill style={{backgroundColor: '#05080d', filter: grade}}>
      {/* ---- Scenes (audio-aligned) ---- */}
      {t < 7.25 && <HookScene t={t} />}
      {t >= 7.25 && t < 13.9 && <OfficeScene t={t} />}
      {t >= 13.9 && t < 19.7 && <ExamScene t={t} />}
      {t >= 19.7 && t < 23.0 && <ProbationScene t={t} />}
      {t >= 23.0 && t < 33.25 && <SuspenseScene t={t} />}
      {t >= 33.25 && t < 38.85 && <QuestionScene t={t} />}
      {t >= 38.85 && t < 54.65 && <BenchScene t={t} />}
      {t >= 54.65 && t < 62.84 && <CliffScene t={t} />}
      {t >= 62.84 && <OutroScene t={t} />}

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

      {/* ---- Cut flashes ---- */}
      {cutFlash > 0.001 && t < 62.8 && <AbsoluteFill style={{backgroundColor: '#f4f9ff', opacity: cutFlash * 0.7, pointerEvents: 'none'}} />}

      {/* ---- Extra colour-flow washes ---- */}
      {t >= 27.2 && t < 38.85 && <AbsoluteFill style={{backgroundColor: '#a8c4de', opacity: 0.08, mixBlendMode: 'soft-light', pointerEvents: 'none'}} />}
      {t >= 54.65 && t < 62.84 && <AbsoluteFill style={{backgroundColor: '#061a38', opacity: 0.16, mixBlendMode: 'soft-light', pointerEvents: 'none'}} />}

      {/* ---- Captions ---- */}
      <div style={{filter: 'none'}}>
        <Caption6 t={t} />
      </div>

      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

// keep inOut import used (shared easing convention)
export const _r6ease = inOut;
export const _r6gold = P4.gold;
