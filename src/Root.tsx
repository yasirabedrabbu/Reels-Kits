import {Composition} from 'remotion';
import {Story, StoryProps} from './Story';
import {videos} from './videos.json';

const FPS = 60;
export const Root = () => (
  <>
    {videos.map((v) => (
      <Composition
        key={v.id} id={v.id} component={Story} width={v.width} height={v.height} fps={FPS}
        durationInFrames={Math.round((v.to - v.from) * FPS)}
        defaultProps={{from: v.from, to: v.to, hook: v.hook, cta: v.cta, audio: `mix/${v.id}.wav`, withAudio: true} satisfies StoryProps}
      />
    ))}
  </>
);
