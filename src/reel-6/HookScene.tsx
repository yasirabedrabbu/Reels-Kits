import {AbsoluteFill} from 'remotion';
import {H, P4, W} from '../reel-4/common';
import {PopWords, redWhite} from '../reel-5/TextFx';
import {ColdDust, CorridorArt, ClockHero, FONT6, Vignette6} from './Scenery6';
import {ramp} from '../reel-4/common';

// ============================================================
// SHOT 1 + 2 (0.00 - 7.25s)
//   0.00-2.60 : dewal-ghori 9:55 extreme close-up, "৯:৫৫" pop
//   2.60-7.25 : khali koridor + INTERVIEW dorja, shesh candidate beriye jay
// ============================================================
export const HookScene = ({t}: {t: number}) => {
  const isClock = t < 2.62;
  const flash = isClock ? ramp(t, 2.42, 2.62, 0, 1) * 0.0 : 1 - ramp(t, 2.62, 2.95, 0, 1);
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1320'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {isClock ? <ClockHero t={t} id="ck6" /> : <CorridorArt t={t} id="co6" />}
        {/* shot 2: last candidate leaving, cold light leak */}
        {!isClock && <Vignette6 id="hook2" strength={0.5} cy={0.48} inner={0.5} />}
        {/* transition white flash */}
        <rect width={W} height={H} fill="#eaf4ff" opacity={flash * 0.72} />
        <ColdDust t={t} id="hook-dust" n={isClock ? 0 : 14} o={0.4} />
      </svg>
      {isClock && (
        <PopWords
          t={t}
          words={[['৯:৫৫', 0.3]]}
          size={176}
          color={redWhite.color}
          stroke={redWhite.stroke}
          strokeW={18}
          glow={redWhite.glow}
          top={150}
          end={2.55}
        />
      )}
      {isClock && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 372, display: 'flex', justifyContent: 'center', opacity: ramp(t, 0.6, 0.9) * (1 - ramp(t, 2.3, 2.55))}}>
          <div style={{fontFamily: FONT6, fontWeight: 600, fontSize: 46, color: '#dbe9ff', letterSpacing: 10, textShadow: '0 0 20px rgba(120,180,255,0.55)'}}>
            সকাল ৯টা ৫৫ মিনিট
          </div>
        </div>
      )}
      {!isClock && (
        <PopWords
          t={t}
          words={[['ইন্টারভিউ', 2.42], ['শেষ!', 2.92]]}
          size={122}
          color={redWhite.color}
          stroke={redWhite.stroke}
          strokeW={16}
          glow={redWhite.glow}
          top={300}
          end={6.9}
          gap={20}
        />
      )}
      {!isClock && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 492, display: 'flex', justifyContent: 'center', opacity: ramp(t, 3.7, 4.0) * (1 - ramp(t, 6.6, 6.95))}}>
          <div
            style={{
              fontFamily: FONT6, fontWeight: 700, fontSize: 58, color: '#fff3d6',
              background: 'rgba(8,18,34,0.72)', border: `4px solid ${P4.gold}`, borderRadius: 999,
              padding: '6px 34px 10px', boxShadow: '0 8px 0 rgba(0,0,0,0.4), 0 0 30px rgba(255,200,90,0.35)',
            }}
          >
            রাফির ৫ মিনিট দেরি!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
