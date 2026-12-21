import {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {HookScene} from '../reel-4/HookScene';
import {P4, W} from '../reel-4/common';
import {NewsScene} from './NewsScene';

const FONT = "'Hind Siliguri', sans-serif";

// CI-te font load na hoye Bangla tofu ashar somvabona thake -> font na porjonto wait
const useFonts = () => {
  const [handle] = useState(() => delayRender('thumb-fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load("700 60px 'Hind Siliguri'", 'রাফির গল্প'),
      document.fonts.load("600 60px 'Hind Siliguri'", 'রাফির গল্প'),
    ])
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};

// Thumbnail-er upore choto "রাফির গল্প" pill
const TopPill = ({text, col = P4.goldBright}: {text: string; col?: string}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 84, display: 'flex', justifyContent: 'center'}}>
    <div
      style={{
        fontFamily: FONT, fontWeight: 700, fontSize: 64, lineHeight: 1.2, color: col,
        background: 'rgba(12,8,6,0.78)', border: `5px solid ${P4.gold}`, borderRadius: 999, padding: '10px 44px 14px',
        boxShadow: '0 8px 0 rgba(0,0,0,0.4), 0 0 34px rgba(255,190,70,0.45)',
      }}
    >
      {text}
    </div>
  </div>
);

// Niche boro title ribbon
const BottomRibbon = ({main, sub, from = '#b8321f', to = '#7c1b14'}: {main: string; sub: string; from?: string; to?: string}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 360}}>
    <div
      style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)`,
        borderTop: `10px solid ${P4.gold}`, boxShadow: '0 -10px 40px rgba(0,0,0,0.55)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
      }}
    >
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 118, lineHeight: 1.15, color: '#fff8e8', textShadow: '0 6px 0 rgba(40,10,0,0.6), 0 0 34px rgba(255,200,80,0.5)'}}>
        {main}
      </div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 58, lineHeight: 1.2, color: P4.goldBright, textShadow: '0 4px 0 rgba(40,10,0,0.65)'}}>
        {sub}
      </div>
    </div>
  </div>
);

// ---- Part 4 thumbnail: drawer + 47 tickets + "৪৭টা বাজের টিকিট" ----
export const Thumb4 = () => {
  useFonts();
  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      <HookScene t={2.12} />
      <TopPill text="রাফির গল্প • পর্ব ৪" />
      <BottomRibbon main="৪৭টা বাজের টিকিট" sub="মায়ের ভালোবাসার শেষ চিরকুট" />
    </AbsoluteFill>
  );
};

// ---- Part 5 thumbnail: golden run + "মা, দোয়া করো!" ----
// showText={false}: thumbnail-e boro pop-text pill/ribbon-er sathe overlap korto
export const Thumb5 = () => {
  useFonts();
  return (
    <AbsoluteFill style={{backgroundColor: '#070504'}}>
      <NewsScene t={41.4} showText={false} />
      <TopPill text="রাফির গল্প • পর্ব ৫" />
      <BottomRibbon main="প্রথম বাস" sub="মা, দোয়া করো!" from="#c9761a" to="#8a3f0c" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 10, background: P4.gold, width: W}} />
    </AbsoluteFill>
  );
};
