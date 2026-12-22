import {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import '@fontsource/atma/600.css';
import '@fontsource/atma/700.css';
import {H, P4, W} from '../reel-4/common';
import {ColdDust, FONT6, TicketBackCard, Vignette6} from './Scenery6';
import {NameplateArt} from './Faces';
import {DustMotes} from '../reel-4/common';

const useFonts = () => {
  const [handle] = useState(() => delayRender('thumb6-fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load("700 60px 'Hind Siliguri'", 'রাফির গল্প'),
      document.fonts.load("600 60px 'Hind Siliguri'", 'রাফির গল্প'),
      document.fonts.load("700 60px 'Atma'", 'মাহবুব'),
      document.fonts.load("600 60px 'Atma'", 'মাহবুব'),
    ])
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};

const TopPill = ({text}: {text: string}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 74, display: 'flex', justifyContent: 'center'}}>
    <div
      style={{
        fontFamily: FONT6, fontWeight: 700, fontSize: 62, lineHeight: 1.2, color: P4.goldBright,
        background: 'rgba(12,8,6,0.8)', border: `5px solid ${P4.gold}`, borderRadius: 999, padding: '10px 42px 14px',
        boxShadow: '0 8px 0 rgba(0,0,0,0.4), 0 0 34px rgba(255,190,70,0.45)',
      }}
    >
      {text}
    </div>
  </div>
);

// ---- Reel 6 thumbnail: ticket back ("মাহবুব" / ৪৮) + nameplate side by side + red "স্যার কে?" ----
export const Thumb6 = () => {
  useFonts();
  const T = 70; // sob reveal shesh
  return (
    <AbsoluteFill style={{backgroundColor: '#120c09'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <linearGradient id="th6Bg" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#3d2c22" />
            <stop offset="0.45" stopColor="#261a13" />
            <stop offset="1" stopColor="#0e0907" />
          </linearGradient>
          <radialGradient id="th6Warm" cx="0.82" cy="0.12" r="0.8">
            <stop offset="0" stopColor="#ffe6a8" stopOpacity={0.8} />
            <stop offset="0.45" stopColor="#ffbe62" stopOpacity={0.26} />
            <stop offset="1" stopColor="#ffbe62" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="th6Glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.45} />
            <stop offset="0.6" stopColor="#ffc95a" stopOpacity={0.14} />
            <stop offset="1" stopColor="#ffc95a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="th6Cold" cx="0.5" cy="0.46" r="0.62">
            <stop offset="0" stopColor="#3e6a98" stopOpacity={0.35} />
            <stop offset="1" stopColor="#000" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#th6Bg)" />
        <rect width={W} height={H} fill="url(#th6Warm)" />
        <ellipse cx={520} cy={850} rx={680} ry={680} fill="url(#th6Glow)" />
        <rect width={W} height={H} fill="url(#th6Cold)" opacity={0.6} />
        {/* light streaks */}
        <g style={{mixBlendMode: 'screen'}} opacity={0.4}>
          <path d="M1080 0 L1300 0 L420 1500 L200 1500 Z" fill="url(#th6Warm)" />
        </g>

        {/* ticket back, left/center */}
        <g transform="translate(408 836) rotate(-7) scale(0.72) translate(-480 -680)">
          <rect x={-20} y={-20} width={1000} height={1400} rx={34} fill="#000" opacity={0.4} />
          <TicketBackCard t={T} id="th6ticket" />
        </g>

        {/* faint connecting glowing line from ticket name to nameplate */}
        <line x1={690} y1={1000} x2={760} y2={1340} stroke="#ffe9a8" strokeWidth={16} strokeLinecap="round" opacity={0.45} style={{filter: 'blur(6px)'}} />
        <line x1={690} y1={1000} x2={760} y2={1340} stroke="#fff3c8" strokeWidth={6} strokeLinecap="round" opacity={0.85} />

        {/* nameplate, bottom right */}
        <g transform="rotate(3 600 1400)">
          <ellipse cx={640} cy={1480} rx={420} ry={46} fill="#000" opacity={0.5} style={{filter: 'blur(10px)'}} />
          <NameplateArt x={590} y={1388} s={1.12} rot={0} t={T} glow={0.35} id="th6np" />
        </g>

        {/* red question mark */}
        <g transform="translate(868 650) rotate(10)">
          <text x={0} y={0} textAnchor="middle" fontFamily={FONT6} fontWeight={700} fontSize={330} fill="#e63324" stroke="#fff3d0" strokeWidth={26} paintOrder="stroke" style={{filter: 'drop-shadow(0 12px 0 rgba(0,0,0,0.45)) drop-shadow(0 0 34px rgba(255,80,50,0.65))'}}>
            ?
          </text>
        </g>

        <DustMotes t={T} n={30} x={40} y={160} w={1000} h={1300} o={0.7} seed="th6" up={0} />
        <ColdDust t={T} id="th6dust" n={10} o={0.4} col="#ffe9c0" />
        <Vignette6 id="th6" strength={0.72} cy={0.46} inner={0.44} />
        <rect width={W} height={H} fill="#ffb45a" opacity={0.06} style={{mixBlendMode: 'screen'}} />
      </svg>

      <TopPill text="রাফির গল্প • পর্ব ৬" />

      {/* bottom ribbon: "স্যার কে?" */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 372}}>
        <div
          style={{
            position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #b8321f 0%, #7c1b14 100%)',
            borderTop: `10px solid ${P4.gold}`, boxShadow: '0 -10px 40px rgba(0,0,0,0.55)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 0,
          }}
        >
          <div style={{fontFamily: FONT6, fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: '#fff8e8', textShadow: '0 6px 0 rgba(40,10,0,0.6), 0 0 34px rgba(255,200,80,0.5)', display: 'flex', alignItems: 'baseline', gap: 10}}>
            স্যার কে
            <span style={{color: '#ffd166', fontSize: 168}}>?</span>
          </div>
          <div style={{fontFamily: FONT6, fontWeight: 700, fontSize: 52, lineHeight: 1.2, color: P4.goldBright, textShadow: '0 4px 0 rgba(40,10,0,0.65)'}}>
            ৪৮ নম্বর টিকিটের রহস্য
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
