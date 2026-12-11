import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, cancelRender, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import captions from './captions.json';
import envelope from './envelope.json';
import {Character, Viseme} from './Character';
import {Background, Bus, Glow, Rain} from './Scenery';
import {InsertArt} from './Inserts';
import {BookIntoBag, Conductor, Doorway, Drivers, Marker, Poster, RickshawRide, Sleeper, StandLamp, TeaStall} from './Extras';
import {Actor, dialogue, Shot, shots} from './shots';
import {C, cast} from './theme';

export type StoryProps = {from: number; to: number; hook: string; cta: string; audio: string; withAudio: boolean};
type Cap = {s: number; e: number; w: (string | number)[][]};
const caps = captions as Cap[];
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Bangla okkhor theke mukher shape (kachakachi, nikhut lipsync noy)
const visemeOf = (word: string, p: number): Viseme => {
  const seq: Viseme[] = [];
  for (const ch of word) {
    if ('পফবভম'.includes(ch)) seq.push('M');
    else if ('আা'.includes(ch)) seq.push('A');
    else if ('ইঈিীএেঐৈ'.includes(ch)) seq.push('E');
    else if ('উঊুূওোঔৌ'.includes(ch)) seq.push('O');
    else if (/[ক-হড়ঢ়য়]/.test(ch)) seq.push('half');
  }
  return seq.length ? seq[Math.min(seq.length - 1, Math.floor(p * seq.length))] : 'half';
};

const mouth = (id: string, t: number): {viseme: Viseme; open: number} => {
  const speaking = dialogue.some(([a, b, ids]) => t >= a && t < b && (ids as string[]).includes(id));
  const open = envelope[Math.floor(t * 30)] ?? 0;
  if (!speaking || open < 0.08) return {viseme: 'rest', open: 0};
  const word = caps.flatMap((c) => (t >= c.s - 0.1 && t < c.e + 0.1 ? c.w : [])).find((w) => t >= Number(w[1]) && t < Number(w[2]));
  return {viseme: word ? visemeOf(String(word[0]), (t - Number(word[1])) / (Number(word[2]) - Number(word[1]))) : 'half', open};
};

const SIT = ['sit', 'sitTalk', 'eat', 'draw', 'slump', 'pedal'];
// Wide shot-e figure ektu chhoto (matha frame-er upore kete jay na), baki shot-e ager moto
const scaleOf = (a: Actor, n: number, cam: Shot['cam']) => a.s ?? (cam === 'wide' ? (n > 1 ? 0.76 : 0.8) : n > 1 ? 0.9 : 1);

const ActorView = ({a, t, local, len, n, cam, silhouette}: {a: Actor; t: number; local: number; len: number; n: number; cam: Shot['cam']; silhouette: boolean}) => {
  const x = a.to === undefined ? a.x : interpolate(local, [0, len], [a.x, a.to], clamp);
  const arrived = a.to !== undefined && local > len - 0.05;
  const m = mouth(a.id, t);
  const scale = scaleOf(a, n, cam);
  return (
    <g transform={`translate(${x} ${a.y ?? 1470}) scale(${scale})`} style={silhouette ? {filter: 'brightness(0.18)'} : undefined}>
      <Character look={cast[a.id]} t={t} seed={a.id.length} act={arrived ? 'idle' : a.act} mood={a.mood} viseme={m.viseme} open={m.open} face={a.face} lookX={a.lookX} />
    </g>
  );
};

const ShotView = ({shot, end, t}: {shot: Shot; end: number; t: number}) => {
  const {width, height} = useVideoConfig();
  const wide = width > height;
  const len = end - shot.s, local = t - shot.s;
  const fx = shot.fx ?? [];
  const at = shot.s;

  // Bishesh scene
  const lying = at === 115 || at === 196.9;
  const marking = at === 126.4;
  const putDown = at === 143.8;
  const tea = at === 165.6;
  const packing = at === 188.7;
  const doorway = at === 307.1;
  const ticketBuy = at === 432.4;
  const ride = fx.includes('rickshaw');
  const insert = tea ? undefined : shot.insert;

  const people: Actor[] = shot.actors.map((a): Actor => {
    if (marking && a.id === 'imran') return {...a, act: 'point', lookX: 1};
    if (packing) return {...a, act: 'idle', x: 820};
    return a;
  });

  // 4.5s-er boro shot-e notun framing
  const parts = Math.ceil(len / 4.5), part = Math.min(parts - 1, Math.floor((local / len) * parts)), pl = len / parts;
  const pp = Easing.inOut(Easing.ease)(Math.min(1, Math.max(0, (local - part * pl) / pl)));
  const zFrom = {wide: 1, mid: 1.14, close: wide ? 1.75 : 1.55, push: 1.12, pan: 1.14}[shot.cam];
  const dz = shot.cam === 'push' ? 0.24 : 0.07;
  const bump = part % 2 ? 1.13 : 1;
  const z = (zFrom + dz * pp) * bump;
  const cx = shot.focus ?? (people.length ? people.reduce((s, p) => s + (p.to ?? p.x), 0) / people.length : 960);
  let camX = shot.cam === 'pan' ? interpolate(local, [0, len], [760, 1160], clamp) : shot.cam === 'wide' ? 960 : cx;
  let camY = shot.cam === 'close' ? 860 : shot.cam === 'push' ? interpolate(pp, [0, 1], [1040, 920]) : wide ? 1060 : 1040;
  // reel-e duijon thakle zoom kom, jate keu kata na pore
  let zoom = !wide && people.length > 1 ? Math.min(z, 1080 / (Math.abs((people[0].to ?? people[0].x) - (people[1].to ?? people[1].x)) + 380)) : z;
  // 16:9-e mathar upore kombokhom 70px jayga
  if (wide && shot.cam !== 'close' && people.length) {
    const headTop = Math.min(...people.map((p) => {
      const sc = scaleOf(p, people.length, shot.cam);
      return (p.y ?? 1470) - 880 * sc + (SIT.includes(p.act) ? 95 * sc : 0);
    }));
    camY = Math.min(camY, headTop + (height / 2 - 70) / zoom);
  }
  if (tea) { camX = 960; camY = 1030; zoom = 1.04 + 0.08 * pp; }
  if (ride) { camX = 940; camY = 1060; zoom = (wide ? 1.05 : 1) + 0.06 * pp; }
  if (marking) { camX = wide ? 1060 : 1120; zoom = wide ? 1.14 : 1; }
  const hand = Math.sin(t * 0.9) * 4;
  const insertSize = wide ? 920 : 1040;
  const lampX = people.length > 1 ? 1430 : wide ? 1330 : 1230;
  const lampOn = fx.includes('lamp');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" style={fx.includes('sepia') || tea ? {filter: 'sepia(0.85) contrast(0.95)'} : undefined}>
      <g transform={`translate(${width / 2 + hand} ${height / 2}) scale(${zoom}) translate(${-camX} ${-camY})`} style={insert ? {filter: 'blur(14px) brightness(0.5)'} : undefined}>
        {tea ? <TeaStall t={t} /> : <Background kind={shot.bg} t={t} local={local} />}
        {(shot.bg === 'street' || shot.bg === 'gate') && <Drivers t={t} />}
        {doorway && <Doorway x={1250} />}
        {(lampOn || fx.includes('lampOff')) && !fx.includes('table') && !doorway && <StandLamp x={lampX} on={lampOn} />}
        {marking && <Poster />}
        {fx.includes('bus') && <Bus x={1050 + local * 330} y={1380} s={0.9} />}
        {ride && <RickshawRide t={t} open={mouth('puller', t).open} />}
        {lying && <Sleeper t={t} phone={at === 115} />}
        {!ride && !lying && people.map((a, i) => <ActorView key={a.id + i} a={a} t={t} local={local} len={len} n={people.length} cam={shot.cam} silhouette={fx.includes('silhouette')} />)}
        {marking && <Marker x={1375} y={1020} rot={40 + Math.sin(t * 8) * 12} />}
        {fx.includes('busIn') && <Bus x={interpolate(local, [0, len * 0.8], [2200, 1270], {...clamp, easing: Easing.out(Easing.ease)})} y={1440} />}
        {ticketBuy && local > len * 0.35 && <Conductor t={t} viseme="rest" />}
        {putDown && (
          <g>
            <rect x={1250} y={1220} width={240} height={34} rx={8} fill={C.woodLight} stroke={C.line} strokeWidth={6} />
            <path d="M1270 1254 V1440 M1470 1254 V1440" stroke={C.wood} strokeWidth={24} />
            <Marker x={1340} y={interpolate(local, [0, 1], [1050, 1205], clamp)} rot={interpolate(local, [0, 1], [0, 90], clamp)} />
          </g>
        )}
        {fx.includes('table') && (
          <g stroke={C.line} strokeWidth={6} transform={people.some((p) => p.act === 'draw') ? 'translate(0 105)' : undefined}>
            <rect x={520} y={1215} width={880} height={52} rx={14} fill={C.woodLight} />
            {[560, 1330].map((x) => <rect key={x} x={x} y={1267} width={34} height={220} fill={C.wood} />)}
            <ellipse cx={1320} cy={1212} rx={48} ry={14} fill={C.metalDark} />
            <path d="M1320 1205 V1095" fill="none" strokeWidth={18} />
            <path d="M1240 1110 L1275 1005 H1365 L1400 1110 Z" fill={C.amber} />
            <rect x={590} y={1155} width={90} height={60} rx={10} fill={C.steel} />
            <rect x={590} y={1108} width={90} height={47} rx={10} fill={C.steel} />
          </g>
        )}
        {packing && <BookIntoBag p={(local - 0.4) / 1.6} />}
        {lampOn && <g style={{mixBlendMode: 'screen'}}><Glow x={fx.includes('table') ? 1320 : lampX} y={1080} rad={600} col={C.amber} o={0.5} /></g>}
        {fx.includes('lampOff') && <rect x={-300} y={-300} width={2520} height={2520} fill={C.nightTop} opacity={0.42} />}
      </g>
      {insert && (
        <g transform={`translate(${width / 2} ${height * (wide ? 0.45 : 0.44)}) scale(${(insertSize / 1000) * (0.92 + 0.1 * interpolate(local, [0, len], [0, 1], clamp))}) translate(-500 -500)`}>
          <InsertArt kind={insert} p={local / Math.min(len, 6)} t={t} />
        </g>
      )}
      {fx.includes('rain') && <Rain t={t} w={width} h={height} />}
      {fx.includes('wipe') && local < 0.45 && <rect x={interpolate(local, [0, 0.45], [0, width * 1.05], clamp)} y={0} width={width} height={height} fill={C.paper} />}
      {fx.includes('cream') && <rect width={width} height={height} fill={C.paper} opacity={interpolate(local, [len - 2.2, len - 0.1], [0, 1], clamp)} />}
    </svg>
  );
};

const Caption = ({t}: {t: number}) => {
  const {width, height} = useVideoConfig();
  const wide = width > height;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t - c.s, [0, 0.16], [0.92, 1], clamp);
  return (
    <div style={{position: 'absolute', left: wide ? 240 : 70, right: wide ? 240 : 70, bottom: wide ? 56 : 340, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `scale(${pop})`, background: C.paper, border: `5px solid ${C.line}`, borderRadius: 28, padding: wide ? '10px 34px' : '18px 34px', color: C.text, font: `700 ${wide ? 46 : 54}px/1.5 'Hind Siliguri'`, textAlign: 'center'}}>
        {c.w.map((w, i) => (
          <span key={i} style={{background: t >= Number(w[1]) && t < Number(w[2]) ? C.amber : 'transparent', borderRadius: 10, padding: '0 6px'}}>{w[0]} </span>
        ))}
      </div>
    </div>
  );
};

export const Story = ({from, to, hook, cta, audio, withAudio}: StoryProps) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    Promise.all([document.fonts.load("700 50px 'Hind Siliguri'", 'আমি'), document.fonts.load("600 50px 'Hind Siliguri'", 'আমি')])
      .then(() => continueRender(handle)).catch((e) => cancelRender(e));
  }, [handle]);

  const local = frame / fps, t = from + local, dur = to - from;
  let i = 0;
  while (i + 1 < shots.length && shots[i + 1].s <= t) i++;
  const end = shots[i + 1]?.s ?? to;
  const fade = interpolate(t - shots[i].s, [0, 0.18], [0.35, 1], clamp);
  const wide = width > height;
  const card = (text: string, bg: string, top: number, opacity: number) => (
    <div style={{position: 'absolute', top, left: 70, right: 70, display: 'flex', justifyContent: 'center', opacity}}>
      <div style={{background: bg, border: `6px solid ${C.line}`, borderRadius: 30, padding: '18px 40px', color: C.text, font: `700 ${wide ? 54 : 68}px/1.4 'Hind Siliguri'`, textAlign: 'center'}}>{text}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{backgroundColor: C.line}}>
      <AbsoluteFill style={{opacity: fade}}><ShotView shot={shots[i]} end={end} t={t} /></AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 58%, ${C.line}99 100%)`}} />
      <AbsoluteFill style={{opacity: 0.1, backgroundImage: `radial-gradient(${C.white} 1px, transparent 1.4px), radial-gradient(${C.line} 1px, transparent 1.4px)`, backgroundSize: '7px 7px, 11px 11px', backgroundPosition: `${(frame % 5) * 2}px ${(frame % 3) * 3}px, 3px 5px`}} />
      <Caption t={t} />
      {hook && local < 3 && card(hook, C.amber, wide ? 40 : 220, interpolate(local, [0, 0.2, 2.6, 3], [0.6, 1, 1, 0], clamp))}
      {cta && local > dur - 2.4 && card(cta, C.paper, wide ? 40 : 220, interpolate(local, [dur - 2.4, dur - 2], [0, 1], clamp))}
      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};