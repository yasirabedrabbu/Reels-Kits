import captions from './captions.json';
import envelope from './envelope.json';
import {Viseme} from '../Character';

type Cap = {s: number; e: number; w: (string | number)[][]; style: string};
const caps = captions as Cap[];
const env = envelope as number[];

// Bangla word -> mouth shape sequence (consonant = half-open, vowel = open shape)
const visemeOf = (word: string, p: number): Viseme => {
  const seq: Viseme[] = [];
  for (const ch of word) {
    if ('পফবভম'.includes(ch)) seq.push('M');
    else if ('আা'.includes(ch)) seq.push('A');
    else if ('ইঈিীএেঐৈ'.includes(ch)) seq.push('E');
    else if ('উঊুূওোঔৌ'.includes(ch)) seq.push('O');
    else if (/[ক-হড়ঢ়য়]/.test(ch)) seq.push('half');
  }
  if (!seq.length) return 'half';
  return seq[Math.min(seq.length - 1, Math.floor(p * seq.length))];
};

export type Speaker = 'rafi' | 'sir' | 'mother' | 'none';

// Part 6: kon samoy ke kotha bolche (voice-r speech segment onujayi)
export const speakerAt = (t: number): Speaker => {
  if (t >= 7.25 && t <= 9.36) return 'sir';       // শেষ ক্যান্ডিডেটও চলে গেছে। কাল এসো।
  if (t >= 9.72 && t <= 12.9) return 'rafi';      // স্যার, অজুহাত দেব না। শুধু ৫ মিনিট দিন।
  if (t >= 14.2 && t <= 16.4) return 'sir';       // এই পাতায় ৩টা ভুল আছে। ২ মিনিট।
  if (t >= 19.72 && t <= 22.58) return 'sir';     // ঠিক আছে, ৩ মাস প্রবেশন। কাল ৮টায় এসো।
  if (t >= 33.32 && t <= 34.94) return 'sir';     // এটা তুমি কোথায় পেলে?
  if (t >= 35.24 && t <= 36.16) return 'rafi';    // মায়ের, স্যার। কেন?
  if (t >= 36.5 && t <= 38.4) return 'sir';       // কিছু না। যাও।
  if (t >= 44.2 && t <= 54.72) return 'mother';   // মায়ের কণ্ঠ
  if (t >= 55.64 && t <= 58.44) return 'rafi';    // আজ... একজন জিজ্ঞেস করেছে। স্যারের
  return 'none';
};

// mukher shape + open (audio envelope theke) - only when the on-screen character is the one speaking
export const lipAt = (t: number, who: Speaker): {viseme: Viseme; open: number} => {
  if (who === 'none') return {viseme: 'rest', open: 0};
  if (speakerAt(t) !== who) return {viseme: 'rest', open: 0};
  const raw = env[Math.floor(t * 30)] ?? 0;
  if (raw < 0.07) return {viseme: 'rest', open: 0};
  const open = Math.max(0, Math.min(1, (raw - 0.07) / 0.6));
  const c = caps.find((x) => t >= x.s - 0.03 && t < x.e && x.style !== 'outro');
  if (!c) return {viseme: 'rest', open: 0};
  const word = c.w.find((w) => t >= Number(w[1]) && t < Number(w[2]));
  if (!word) return {viseme: 'half', open: open * 0.6};
  const a = Number(word[1]);
  const b = Number(word[2]);
  return {viseme: visemeOf(String(word[0]), (t - a) / Math.max(0.05, b - a)), open};
};

// envelope pause (nishshash / pant) - 0..1
export const audioLevel = (t: number): number => env[Math.floor(t * 30)] ?? 0;
