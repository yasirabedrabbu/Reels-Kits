import {AbsoluteFill, Easing} from 'remotion';
import {C} from '../theme';
import {H, HandArt, inOut, outBack, outCubic, P4, ramp, Sparkle, W} from '../reel-4/common';
import {RafiFace, SirFace} from './Faces';
import {ColdDust, FONT6, L6, OfficeBackdrop, OfficeChairBack, OfficeDesk, TicketFrontCard, Vignette6} from './Scenery6';
import {lipAt} from './lips';
import {BigWords} from './OfficeScene';

// ============================================================
// SHOT 18-21 (33.25 - 38.85s)
//   33.25-35.22 : sir close-up, shaky lips: "এটা তুমি কোথায় পেলে?"
//   35.22-36.30 : Rafi close-up, confused: "মায়ের, স্যার। কেন?"
//                 moisture shimmer + god ray
//   36.30-38.85 : sir pushes ticket back, looks to window: "কিছু না। যাও।"
//                 door click -> iris close
// ============================================================

const SirQuestion = ({t}: {t: number}) => {
  const lip = lipAt(t, 'sir');
  const push = 1 + 0.07 * ramp(t, 33.25, 35.22);
  const shake = Math.sin(t * 19) * 1.4 + Math.sin(t * 39) * 0.7;
  const tremor = Math.sin(t * 15) * 2.2 + Math.sin(t * 33) * 1.1;
  return (
    <g>
      <defs>
        <linearGradient id="sq6-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#1e334c" />
          <stop offset="0.55" stopColor="#12233a" />
          <stop offset="1" stopColor="#07111e" />
        </linearGradient>
        <radialGradient id="sq6-gold" cx="0.8" cy="0.16" r="0.7">
          <stop offset="0" stopColor="#ffd98a" stopOpacity={0.4} />
          <stop offset="0.5" stopColor="#ffb85c" stopOpacity={0.12} />
          <stop offset="1" stopColor="#ffb85c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#sq6-bg)" />
      {/* blurred office window behind */}
      <g opacity={0.42} style={{filter: 'blur(18px)'}}>
        <rect x={680} y={130} width={340} height={500} fill="#9cc4ee" />
        <rect x={50} y={240} width={210} height={460} fill="#2c4563" />
      </g>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#sq6-gold)" opacity={0.7} />
      <g transform={`translate(${540 + shake} ${930 + shake * 0.5}) scale(${2.42 * push})`}>
        <SirFace
          t={t} viseme={lip.viseme} open={lip.open}
          lookX={0.18} lookY={0.2} mood="trembling" browTilt={-10} browY={-6}
          eyeWide={0.3} wet={0.55} sweat={0.75} glasses={1} glint={0.55 + 0.25 * Math.sin(t * 5)}
          tremor={tremor} seed={3}
        />
      </g>
      <ColdDust t={t} id="sq6-dust" n={14} o={0.45} />
      <Vignette6 id="sq6" strength={0.82} cy={0.44} inner={0.36} />
      <rect x={-400} y={0} width={W + 800} height={H} fill="#0a1e3c" opacity={0.2} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

const RafiConfused = ({t}: {t: number}) => {
  const lip = lipAt(t, 'rafi');
  const push = 1 + 0.06 * ramp(t, 35.22, 36.3);
  const bob = Math.sin(t * 2.2) * 2;
  const rayShift = Math.sin(t * 0.8) * 18;
  return (
    <g>
      <defs>
        <linearGradient id="rq6-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#243a52" />
          <stop offset="0.55" stopColor="#13263c" />
          <stop offset="1" stopColor="#08121e" />
        </linearGradient>
        <linearGradient id="rq6-ray" x1="0.9" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#fff3cf" stopOpacity={0.5} />
          <stop offset="0.45" stopColor="#ffe2a8" stopOpacity={0.18} />
          <stop offset="1" stopColor="#ffe2a8" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="rq6-shimmer" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dff1ff" stopOpacity={0.75} />
          <stop offset="1" stopColor="#dff1ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={0} width={W + 800} height={H} fill="url(#rq6-bg)" />
      <g opacity={0.4} style={{filter: 'blur(18px)'}}>
        <rect x={70} y={150} width={330} height={460} fill="#ffdca0" />
        <rect x={740} y={280} width={220} height={440} fill="#27405c" />
      </g>
      {/* god ray from top-right */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.8}>
        <path d={`M${820 + rayShift} -120 L${1120 + rayShift} -120 L${420 - rayShift} 1920 L${-60 - rayShift} 1920 Z`} fill="url(#rq6-ray)" />
        <path d={`M${980 + rayShift * 0.6} -120 L${1160 + rayShift * 0.6} -120 L${720 - rayShift * 0.6} 1920 L${480 - rayShift * 0.6} 1920 Z`} fill="url(#rq6-ray)" opacity={0.6} />
      </g>
      <g transform={`translate(540 ${900 + bob}) scale(${2.86 * push})`}>
        <RafiFace
          t={t} viseme={lip.viseme} open={lip.open}
          lookX={-0.12} lookY={-0.05} mood="confused" browTilt={-7} browY={-6}
          eyeWide={0.18} wet={0.42} sweat={0.35} seed={1}
        />
        {/* tear shimmer on lower lids */}
        <ellipse cx={-104} cy={-2} rx={42} ry={7} fill="url(#rq6-shimmer)" opacity={0.75} />
        <ellipse cx={104} cy={-2} rx={42} ry={7} fill="url(#rq6-shimmer)" opacity={0.75} />
      </g>
      {/* floating shimmer sparkles */}
      <Sparkle x={800} y={520} r={14 + 4 * Math.sin(t * 6)} col="#fff3cf" o={0.7} rot={16} />
      <Sparkle x={240} y={660} r={10 + 3 * Math.sin(t * 7 + 1)} col="#fff3cf" o={0.55} />
      <ColdDust t={t} id="rq6-dust" n={18} o={0.55} col="#fff0cc" />
      <Vignette6 id="rq6" strength={0.8} cy={0.44} inner={0.36} />
    </g>
  );
};

const SirDismiss = ({t}: {t: number}) => {
  const lip = lipAt(t, 'sir');
  const slide = ramp(t, 36.38, 36.98, 0, 1, outCubic);
  const turn = ramp(t, 36.98, 37.42, 0, 1, inOut);
  const push = 1 + 0.05 * ramp(t, 36.3, 38.85);
  const tremor = Math.sin(t * 15) * 1.8 + Math.sin(t * 31) * 0.9;
  const iris = 1 - ramp(t, 38.42, 38.84, 0, 1, inOut);
  return (
    <g>
      <OfficeBackdrop t={t} id="of6d" />
      <g transform={`translate(540 900) scale(${push}) translate(-540 -900)`}>
        <OfficeChairBack x={560} y={1040} s={1.0} />
        <g transform="translate(560 760) scale(0.96)">
          <SirFace
            t={t} viseme={lip.viseme} open={lip.open} lookX={-0.4 + 1.25 * turn} lookY={0.2 - 0.25 * turn}
            mood="blank" browY={-4} browTilt={-4} eyeWide={0.15} wet={0.25} sweat={0.45} glasses={1} glint={0.35} tremor={tremor} seed={3}
          />
        </g>
        <OfficeDesk t={t} id="of6d" nameplateGlow={0.2} />
        {/* ticket pushed back across desk toward left/bottom */}
        <g transform={`translate(${520 - 230 * slide} ${1408 + 24 * slide}) rotate(${-6 - 10 * slide}) scale(0.27) translate(-480 -260)`}>
          <TicketFrontCard id="d6ticket" t={t} glow={0.35} />
        </g>
        {/* pushing hand */}
        <g opacity={1 - ramp(t, 37.2, 37.5)}>
          <HandArt x={650 - 230 * slide} y={1372 + 16 * slide} rot={-152} s={0.46} grip={0.4} tremor={tremor * 0.7} col="#b98a62" shadow={false} />
        </g>
      </g>
      {/* iris close gradient */}
      {iris < 0.999 && (
        <g>
          <defs>
            <radialGradient id="q6-iris" cx="0.5" cy="0.48" r="0.78">
              <stop offset={Math.max(0, iris - 0.04)} stopColor="#000" stopOpacity={0} />
              <stop offset={Math.max(0.001, iris)} stopColor="#03070d" stopOpacity={1} />
              <stop offset={1} stopColor="#03070d" stopOpacity={1} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#q6-iris)" />
        </g>
      )}
      <Vignette6 id="of6d" strength={0.76} cy={0.44} inner={0.4} />
      <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#0a1e3c" opacity={0.16} style={{mixBlendMode: 'soft-light'}} />
    </g>
  );
};

export const QuestionScene = ({t}: {t: number}) => {
  const mode = t < 35.22 ? 'sir' : t < 36.3 ? 'rafi' : 'dismiss';
  return (
    <AbsoluteFill style={{backgroundColor: '#0a1320'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {mode === 'sir' && <SirQuestion t={t} />}
        {mode === 'rafi' && <RafiConfused t={t} />}
        {mode === 'dismiss' && <SirDismiss t={t} />}
        {mode === 'sir' && t < 33.5 && <rect width={W} height={H} fill="#dcecff" opacity={0.55 * (1 - ramp(t, 33.25, 33.5))} />}
        {mode === 'rafi' && <rect width={W} height={H} fill="#fff6e6" opacity={0.5 * (1 - ramp(t, 35.22, 35.46))} />}
        {mode === 'dismiss' && <rect width={W} height={H} fill="#dcecff" opacity={0.45 * (1 - ramp(t, 36.3, 36.54))} />}
      </svg>
      {mode === 'sir' && (
        <BigWords
          t={t}
          words={[['এটা', 33.38, '#f4f8ff'], ['তুমি', 34.08, '#f4f8ff'], ['কোথায়', 34.36, '#ffe08a'], ['পেলে?', 34.64, '#ffe08a']]}
          size={104}
          top={180}
          end={35.18}
          gap={16}
        />
      )}
    </AbsoluteFill>
  );
};
