import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, cancelRender, continueRender, delayRender, interpolate, staticFile, useVideoConfig} from 'remotion';
import '@fontsource/hind-siliguri/700.css';
import {Captions} from './Captions';
import {Grade} from './Grade';
import {ShotView} from './ShotView';
import {comps, layoutSegment, manifest} from './lib/plan';
import {color} from './theme';

const useFont = () => {
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    document.fonts.load("700 60px 'Hind Siliguri'", 'আমি').then(() => continueRender(handle)).catch((e) => cancelRender(e));
  }, [handle]);
};

export const Video = ({comp}: {comp: string}) => {
  useFont();
  const {fps, durationInFrames} = useVideoConfig();
  const plan = comps.find((c) => c.id === comp);
  if (!plan) throw new Error(`Unknown composition ${comp}`);
  return (
    <AbsoluteFill style={{backgroundColor: color.night}}>
      {plan.segments.map((seg) => (
        <Sequence key={`shots${seg.startFrame}`} from={seg.startFrame} durationInFrames={seg.frames}>
          {layoutSegment(seg).map(({shot, from, frames}) => (
            <Sequence key={shot.id} from={from} durationInFrames={frames}><ShotView shot={shot} frames={frames} /></Sequence>
          ))}
          <Audio src={staticFile(`audio/voice_${seg.voice}.mp3`)} trimBefore={Math.round(seg.from * fps)} trimAfter={Math.round(seg.to * fps)} />
        </Sequence>
      ))}
      <Grade />
      {plan.segments.map((seg) => (
        <Sequence key={`cap${seg.startFrame}`} from={seg.startFrame} durationInFrames={seg.frames}><Captions voice={seg.voice} from={seg.from} /></Sequence>
      ))}
      {manifest.music && (
        <Audio src={staticFile('music/bed.mp3')} loop volume={(f) => 0.1 * interpolate(f, [0, fps * 1.5, durationInFrames - fps * 2, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      )}
    </AbsoluteFill>
  );
};
