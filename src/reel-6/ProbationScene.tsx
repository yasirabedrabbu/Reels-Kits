import {AbsoluteFill, Easing} from 'remotion';
import {C} from '../theme';
import {H, HandArt, inOut, outBack, outCubic, P4, ramp, W} from '../reel-4/common';
import {RafiFace, SirFace} from './Faces';
import {ColdDust, FONT6, OfficeBackdrop, OfficeChairBack, OfficeDesk, Vignette6} from './Scenery6';
import {lipAt} from './lips';
import {BigWords} from './OfficeScene';

// ============================================================
// SHOT 11-12 (19.70 - 23.00s)
//   19.70-20.55 : sir "ঠিক আছে," -> starts taking off glasses
//   20.55-21.78 : glasses off in slow close-up, warm amber light, "৩ মাস প্রবেশন"
//   21.78-23.00 : Rafi disbelieving smile, warm -> normal, "কাল ৮টায় এসো।" (sir VO)
// ============================================================

const SirProbation = ({t}: {t: number}) => {
  const lip = lipAt(t, 'sir');
  const remove = ramp(t, 20.55, 21.3, 0, 1, inOut);
  const glasses = 1 - ramp(t, 20.92, 21.22);
  const warm = ramp(t, 20.6, 21.2) * (1 - ramp(t, 21.65, 21.85));
  const push = 1 + 0.07 * ramp(t, 19.7, 21.8, 0, 1, Easing.inOut(Easing.quad));
  const soft = ramp(t, 20.9, 21.5);
  return (
    <g>
      <OfficeBackdrop t={t} id="of6p" warm={0.5 * warm} />
      <g transform={`translate(540 900) scale(${push}) translate(-540 -900)`}>
        <OfficeChairBack x={560} y={1040} s={1.0} />
        <g transform="translate(560 760) scale(1.0)">
          <SirFace
            t={t} viseme={lip.viseme} open={lip.open} lookX={-0.15} lookY={0.25}
            mood={soft > 0.5 ? 'soft' : 'neutral'} browY={soft * -8}
            glasses={glasses} gx={-8 * remove} gy={230 * remove} grot={10 * remove}
            rem={1} seed={3} tremor={0.25 * soft}
          />
        </g>
        {/* hand reaches up and takes the glasses down */}
        {remove > 0.01 && (
          <g opacity={Math.min(1, remove * 2.4) * (1 - ramp(t, 21.45, 21.75))}>
            <HandArt
              x={690 - 250 * remove} y={740 + 260 * remove} rot={-152 + 34 * remove}
              s={0.56} grip={0.3 + 0.3 * remove} col="#b98a62" shadow={false}
            />
          </g>
        )}
        <OfficeDesk t={t} id="of6p" nameplateGlow={0.3 * warm} />
      </g>
      {/* warm amber wash (light then normal) */}
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#ffb45a" opacity={0.22 * warm} style={{mixBlendMode: 'screen'}} />
      <Vignette6 id="of6p" strength={0.74} cy={0.42} inner={0.4} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.18 - 0.12 * warm} style={{mixBlendMode: 'soft-light'}} />
      <ColdDust t={t} id="of6p-dust" n={14} o={0.4} col={warm > 0.3 ? '#ffe6b0' : '#dbeaff'} />
    </g>
  );
};

const RafiSmile = ({t}: {t: number}) => {
  const smile = ramp(t, 21.78, 22.2, 0, 1, outCubic);
  const warm = 1 - ramp(t, 22.25, 22.75, 0, 1, inOut);
  const push = 1 + 0.05 * ramp(t, 21.78, 23.0);
  const bob = Math.sin(t * 2.2) * 2;
  return (
    <g>
      <defs>
        <linearGradient id="rs6-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#3b3a3c" />
          <stop offset="0.5" stopColor="#2a2a30" />
          <stop offset="1" stopColor="#141824" />
        </linearGradient>
        <radialGradient id="rs6-warm" cx="0.7" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.7} />
          <stop offset="0.5" stopColor="#ffb85c" stopOpacity={0.25} />
          <stop offset="1" stopColor="#ffb85c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rs6-bg)" />
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rs6-warm)" opacity={0.25 + 0.75 * warm} />
      <g opacity={0.4} style={{filter: 'blur(18px)'}}>
        <rect x={690} y={150} width={330} height={470} fill="#ffe2a8" opacity={0.4} />
        <rect x={60} y={300} width={200} height={440} fill="#1f2c3c" />
      </g>
      <g transform={`translate(540 ${730 + bob}) scale(${2.9 * push})`}>
        <RafiFace
          t={t} viseme="rest" open={0} lookX={-0.1} lookY={0.1}
          mood="smile" browY={-8} eyeWide={0.12} wet={0.25 * smile} sweat={0.25} seed={1}
        />
      </g>
      {/* warm light leak corner */}
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rs6-warm)" opacity={0.4 * warm} style={{mixBlendMode: 'screen'}} />
      <Vignette6 id="rs6" strength={0.74} cy={0.44} inner={0.38} />
    </g>
  );
};

export const ProbationScene = ({t}: {t: number}) => {
  const rafi = t >= 21.78;
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1320'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {!rafi ? <SirProbation t={t} /> : <RafiSmile t={t} />}
        {t < 19.95 && <rect width={W} height={H} fill="#fff3dc" opacity={0.5 * (1 - ramp(t, 19.7, 19.95))} />}
        {rafi && <rect width={W} height={H} fill="#ffe9c0" opacity={0.55 * (1 - ramp(t, 21.78, 22.02))} />}
      </svg>
      <BigWords t={t} words={[['৩ মাস', 20.74, '#ffe08a'], ['প্রবেশন', 21.09, '#ffc93c']]} size={124} top={190} end={21.78} gap={22} />
    </AbsoluteFill>
  );
};
