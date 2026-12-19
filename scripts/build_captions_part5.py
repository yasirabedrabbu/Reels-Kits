# Part 5: asol audio-r wave theke envelope + word-level captions banay
# -> src/part5/envelope.json, src/part5/captions.json
#
# Caption timing gulo audio-r speech segment dhore banaano (SRT-er time
# approximate chhilo, tai wave dekhe phrase-level boundary thik kora hoyeche).
import json, os, subprocess
import numpy as np

SR = 16000
AUDIO = 'public/Voice for Part 5.mp3'
OUT = 'src/part5'
os.makedirs(OUT, exist_ok=True)

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', AUDIO, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32)

# ---- mouth envelope (30 Hz) ----
hop = SR // 30
rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
env = np.clip(rms / np.percentile(rms, 95), 0, 1)
json.dump([round(float(v), 2) for v in env], open(f'{OUT}/envelope.json', 'w'), separators=(',', ':'))

# ---- caption cues ----
# protita cue = koyekta group; group = (shuru, shesh, [(word, weight), ...])
def cue(groups, style='normal'):
    words = []
    for a, b, ws in groups:
        sw = sum(w for _, w in ws)
        t = a
        for text, w in ws:
            d = (b - a) * w / sw
            words.append([text, round(t, 2), round(t + d, 2)])
            t += d
    return {'s': round(groups[0][0], 2), 'e': round(groups[-1][1], 2), 'style': style, 'w': words}

C = [
    cue([(1.21, 2.30, [('ভোর', 1), ('৫:৪০,', 3)])]),
    cue([(2.72, 3.72, [('প্রথম', 2), ('বাস', 1), ('এসে', 1), ('গেছে,', 2)])]),
    cue([(4.10, 5.52, [('কিন্তু', 2), ('রাফির', 2), ('জায়গা', 2), ('হলো', 1), ('না।', 2)])]),
    cue([(7.43, 9.16, [('একদিন', 2), ('শেষ', 1), ('বাস', 1), ('মিস', 1), ('করেছিল,', 3)])]),
    cue([(9.76, 9.96, [('আজ', 1)]),
         (10.12, 11.34, [('প্রথম', 2), ('বাসেও', 2), ('জায়গা', 2), ('নেই।', 2)])]),
    cue([(12.17, 13.04, [('সিট', 2), ('নাই,', 2)]),
         (13.35, 14.17, [('পেছনে', 2), ('যান।', 2)])], 'call'),
    cue([(17.16, 17.70, [('ঠিক', 1), ('আছে,', 2)]),
         (18.04, 18.99, [('আমি', 1), ('হেঁটেই', 2), ('যাব।', 2)])]),
    cue([(20.03, 20.32, [('বুকে', 2)]),
         (20.50, 21.98, [('মায়ের', 2), ('টিকিট', 2), ('আছে,', 2)]),
         (22.34, 23.15, [('ভয়', 1), ('কিসের?', 2)])]),
    cue([(23.76, 25.27, [('মায়ের', 2), ('স্বপ্ন', 2), ('বুকে', 2), ('নিয়ে', 2)]),
         (25.61, 26.80, [('রাফি', 2), ('হাঁটা', 2), ('শুরু', 2), ('করল।', 2)])]),
    cue([(29.00, 29.42, [('রাফি,', 2)]),
         (29.80, 30.15, [('দাঁড়া,', 2)]),
         (30.40, 30.85, [('দাঁড়া!', 2)])], 'call'),
    cue([(32.43, 33.85, [('প্রেসে', 2), ('একটা', 2), ('খালি', 1), ('পোস্ট', 2), ('আছে,', 2)]),
         (34.22, 35.12, [('আজই', 2), ('ইন্টারভিউ!', 3)])], 'call'),
    cue([(36.22, 36.80, [('আজই?', 1)]),
         (37.27, 38.43, [('তাহলে', 2), ('দৌড়াতে', 2), ('হবে।', 2)])]),
    cue([(38.80, 39.24, [('মা,', 1)]),
         (39.58, 40.28, [('দোয়া', 2)]),
         (40.82, 41.55, [('করো।', 2)])]),
    cue([(42.14, 43.39, [('ইন্টারভিউ', 3), ('রুমের', 2), ('দরজা,', 2)]),
         (43.89, 45.25, [('আর', 1), ('রাফির', 2), ('হাতে', 1), ('ঘাম।', 2)])]),
    cue([(45.94, 46.44, [('চলবে,', 2)]),
         (46.88, 47.57, [('পর্ব', 1), ('৬,', 2)]),
         (47.99, 48.60, [('ইন্টারভিউ,', 2)]),
         (49.06, 49.78, [('ফলো', 1), ('করে', 1), ('রাখো।', 2)])], 'outro'),
]

# golden highlight word-gulo
GOLD = {'প্রথম', 'বাস', 'বাসেও', 'ভয়', 'কিসের?', 'স্বপ্ন', 'বুকে', 'আজই', 'ইন্টারভিউ!', 'দোয়া', 'করো।', 'ঘাম।'}
for c in C:
    c['gold'] = [i for i, w in enumerate(c['w']) if w[0] in GOLD]

# screen-e dekhanor jonno cue shesh hate 0.2s hold (outro te na)
for c in C:
    if c['style'] != 'outro':
        c['e'] = round(c['e'] + 0.2, 2)

json.dump(C, open(f'{OUT}/captions.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('duration', round(len(x) / SR, 3), 'envelope', len(env), 'cues', len(C))
for c in C:
    print(f"{c['s']:5.2f}-{c['e']:5.2f} [{c['style']}]", ' '.join(f"{w[0]}({w[1]}-{w[2]})" for w in c['w']))
