import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, comps} from './lib/plan';

export const Root = () => (
  <>
    {comps.map((c) => (
      <Composition key={c.id} id={c.id} component={Video} width={c.width} height={c.height} fps={FPS} durationInFrames={c.durationInFrames} defaultProps={{comp: c.id}} />
    ))}
  </>
);
