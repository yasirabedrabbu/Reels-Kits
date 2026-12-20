import {Composition} from 'remotion';
import {Story, StoryProps} from './Story';
import {Part4, Part4Props} from './part4/Part4';
import {Part5, Part5Props} from './part5/Part5';
import {Thumb4, Thumb5} from './part5/Thumbs';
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
    <Composition
      id="part-4" component={Part4} width={1080} height={1920} fps={FPS}
      durationInFrames={2201}
      defaultProps={{withAudio: true, audio: 'mix/part-4.wav'} satisfies Part4Props}
    />
    <Composition
      id="part-5" component={Part5} width={1080} height={1920} fps={FPS}
      durationInFrames={3003}
      defaultProps={{withAudio: true, audio: 'mix/part-5.wav'} satisfies Part5Props}
    />
    {/* Thumbnail still-er jonno 1-frame composition (GitHub Actions: thumbnails artifact) */}
    <Composition id="thumb-4" component={Thumb4} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="thumb-5" component={Thumb5} width={1080} height={1920} fps={30} durationInFrames={1} />
  </>
);
