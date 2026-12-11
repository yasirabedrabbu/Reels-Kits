import {AbsoluteFill, Easing, Freeze, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {manifest, type Cam, type ShotDef} from './lib/plan';
import {Placeholder} from './Placeholder';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Ken Burns: image square-er upor, zoom + halka pan, easing diye (linear na)
const camAt = (cam: Cam, p: number) => {
  switch (cam) {
    case 'push': return {s: 1.02 + 0.08 * p, x: 0, y: 0};
    case 'pull': return {s: 1.10 - 0.08 * p, x: 0, y: 0};
    case 'L': return {s: 1.07, x: -2 + 4 * p, y: 0};
    case 'R': return {s: 1.07, x: 2 - 4 * p, y: 0};
    case 'up': return {s: 1.07, x: 0, y: -2 + 4 * p};
    default: return {s: 1.02 + 0.02 * p, x: 0, y: 0};
  }
};

const cover = {width: '100%', height: '100%', objectFit: 'cover'} as const;

export const ShotView = ({shot, frames}: {shot: ShotDef; frames: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const asset = manifest.shots[shot.id];
  const p = interpolate(frame, [0, Math.max(1, frames)], [0, 1], {easing: Easing.inOut(Easing.ease), ...clamp});
  const cam = camAt(shot.cam, p);

  // transition on entry
  const n = Math.max(2, Math.round(0.1 * fps)); // ~6 frames at 60fps
  const dir = Number(shot.id.slice(-1)) % 2 ? 1 : -1;
  let opacity = 1;
  let blur = 0;
  let shift = 0;
  let pop = 1;
  if (shot.tr === 'f') opacity = interpolate(frame, [0, Math.round(0.6 * fps)], [0, 1], clamp);
  if (shot.tr === 'w') {
    blur = interpolate(frame, [0, n], [22, 0], clamp);
    shift = interpolate(frame, [0, n], [dir * 140, 0], clamp);
  }
  if (shot.tr === 'm') pop = interpolate(frame, [0, n], [1.06, 1], clamp);

  let media;
  if (!asset) {
    media = <Placeholder shot={shot} />;
  } else if (asset.kind === 'image') {
    media = <Img src={staticFile(asset.file)} style={cover} />;
  } else {
    const need = frames / fps;
    const rate = Math.min(1, Math.max(0.5, asset.dur / need)); // clip chhoto hole slow kore
    const play = Math.min(frames, Math.max(1, Math.floor((asset.dur * fps) / rate)));
    const src = staticFile(asset.file);
    media = (
      <>
        <Sequence durationInFrames={play}><OffthreadVideo src={src} muted playbackRate={rate} style={cover} /></Sequence>
        {play < frames && (
          <Sequence from={play}><Freeze frame={Math.max(0, play - 1)}><OffthreadVideo src={src} muted playbackRate={rate} style={cover} /></Freeze></Sequence>
        )}
      </>
    );
  }

  return (
    <AbsoluteFill style={{opacity, filter: blur ? `blur(${blur}px)` : undefined, transform: `translateX(${shift}px) scale(${pop})`}}>
      <AbsoluteFill style={{transform: `translate(${cam.x}%, ${cam.y}%) scale(${cam.s})`}}>{media}</AbsoluteFill>
    </AbsoluteFill>
  );
};
