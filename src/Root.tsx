import {Composition} from 'remotion';
import {Story, StoryProps} from './Story';
import {Reel4, Reel4Props} from './reel-4/Reel4';
import {Reel5, Reel5Props} from './reel-5/Reel5';
import {Thumb4, Thumb5} from './reel-5/Thumbs';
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
      id="reel-4" component={Reel4} width={1080} height={1920} fps={FPS}
      durationInFrames={2201}
      defaultProps={{withAudio: true, audio: 'mix/reel-4.wav'} satisfies Reel4Props}
    />
    <Composition
      id="reel-5" component={Reel5} width={1080} height={1920} fps={FPS}
      durationInFrames={3003}
      defaultProps={{withAudio: true, audio: 'mix/reel-5.wav'} satisfies Reel5Props}
    />
    {/* Thumbnail still-er jonno 1-frame composition (GitHub Actions: thumbnails artifact) */}
    <Composition id="thumb-4" component={Thumb4} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="thumb-5" component={Thumb5} width={1080} height={1920} fps={30} durationInFrames={1} />
  </>
);
