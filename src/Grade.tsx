import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {color} from './theme';

// grain + pink/blue duotone + vignette. Opacity kom, jate chehara-r rong na bodole.
export const Grade = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 3) % 9;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: `linear-gradient(135deg, ${color.pink}, transparent 55%)`, mixBlendMode: 'soft-light', opacity: 0.28}} />
      <AbsoluteFill style={{background: `linear-gradient(315deg, ${color.blue}, transparent 55%)`, mixBlendMode: 'soft-light', opacity: 0.32}} />
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.14}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(8,14,40,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};
