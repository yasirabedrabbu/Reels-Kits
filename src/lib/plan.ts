import planJson from '../generated/plan.json';
import manifestJson from '../generated/manifest.json';
import captionsJson from '../generated/captions.json';
import shotsJson from '../data/shots.json';

export type Cam = 'push' | 'pull' | 'L' | 'R' | 'up' | 'st';
export type Tr = 'c' | 'w' | 'f' | 'm';
export type Segment = {voice: number; from: number; to: number; startFrame: number; frames: number};
export type CompPlan = {id: string; width: number; height: number; durationInFrames: number; segments: Segment[]};
export type ShotDef = {id: string; voice: number; start: number; end: number; type: string; place: string; who: string; cam: Cam; tr: Tr; desc: string};
export type Asset = {file: string; kind: 'image' | 'video'; dur: number};
export type Chunk = {s: number; e: number; t: string};

export const FPS = (planJson as {fps: number}).fps;
export const comps = (planJson as unknown as {comps: CompPlan[]}).comps;
export const manifest = manifestJson as unknown as {shots: Record<string, Asset>; music: boolean};
export const captions = captionsJson as unknown as Record<string, Chunk[]>;

type Row = [number, string, string, string, string, string, string];
const raw = shotsJson as unknown as Record<string, Row[]>;

export const shotsByVoice: Record<number, ShotDef[]> = {};
for (const key of Object.keys(raw)) {
  const voice = Number(key.slice(1));
  let start = 0;
  shotsByVoice[voice] = raw[key].map(([end, type, place, who, cam, tr, desc], i) => {
    const s: ShotDef = {id: `${key}_${String(i + 1).padStart(3, '0')}`, voice, start, end, type, place, who, cam: cam as Cam, tr: tr as Tr, desc};
    start = end;
    return s;
  });
}

// Shot boundaries = next shot's start, so there is never a gap or an overlap.
export const layoutSegment = (seg: Segment) => {
  const list = shotsByVoice[seg.voice].filter((s) => s.end > seg.from && s.start < seg.to);
  const edges = list.map((s, i) => (i === 0 ? 0 : Math.round((s.start - seg.from) * FPS)));
  return list
    .map((shot, i) => ({shot, from: edges[i], frames: (i === list.length - 1 ? seg.frames : edges[i + 1]) - edges[i]}))
    .filter((x) => x.frames > 0);
};
