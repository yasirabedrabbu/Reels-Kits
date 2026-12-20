import captions from './captions.json';
import envelope from './envelope.json';
import {Viseme} from '../Character';

type Cap = {s: number; e: number; w: (string | number)[][]; style: string};
const caps = captions as Cap[];
const env = envelope as number[];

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

export type Speaker = 'rafi' | 'imran' | 'none';

// Part 5-e Imran bole 28.9-31.2 (রাফি! দাঁড়া!) ar 32.3-35.4 (প্রেসে... ইন্টারভিউ!)
export const speakerAt = (t: number): Speaker => {
  if ((t >= 28.9 && t <= 31.25) || (t >= 32.3 && t <= 35.45)) return 'imran';
  if (t >= 36.1 && t <= 42.0) return 'rafi';
  if (t >= 17.0 && t <= 19.1) return 'rafi';
  return 'none';
};

// mukher shape + open (audio envelope theke) - word timing onujayi
export const lipAt = (t: number, who: Speaker): {viseme: Viseme; open: number} => {
  if (who === 'none') return {viseme: 'rest', open: 0};
  const open = env[Math.floor(t * 30)] ?? 0;
  if (open < 0.07) return {viseme: 'rest', open: 0};
  const c = caps.find((x) => t >= x.s - 0.03 && t < x.e && x.style !== 'outro');
  if (!c) return {viseme: 'rest', open: 0};
  const word = c.w.find((w) => t >= Number(w[1]) && t < Number(w[2]));
  if (!word) return {viseme: 'half', open: open * 0.7};
  const a = Number(word[1]);
  const b = Number(word[2]);
  return {viseme: visemeOf(String(word[0]), (t - a) / Math.max(0.05, b - a)), open};
};

// envelope pause (nishshash / pant) - 0..1
export const audioLevel = (t: number): number => env[Math.floor(t * 30)] ?? 0;
