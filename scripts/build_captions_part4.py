# Part 4: asol audio-r wave theke envelope + word-level captions banay
# -> src/part4/envelope.json, src/part4/captions.json
#
# Caption timing gulo audio-r speech segment dhore banaano (SRT-er time
# approximate chhilo, tai wave dekhe phrase-level boundary thik kora hoyeche).
import json, os, subprocess
import numpy as np

SR = 16000
AUDIO = 'public/Voice For Part 4.mp3'
OUT = 'src/part4'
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
# weight = word-ta bolte koto unit shomoy (syllable-er kachakachi)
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
    cue([(0.18, 2.16, [('ট্রায়ারে', 3), ('৪৭টা', 4), ('বাজের', 2), ('টিকিট,', 2)])]),
    cue([(2.81, 3.50, [('আর', 1), ('তার', 1), ('নিচে', 1)]),
         (3.96, 5.21, [('একটা', 3), ('ভাঁজ', 1), ('করা', 2), ('চিরকুট—', 3)])]),
    cue([(6.30, 7.13, [('মায়ের', 2), ('হাতের', 2), ('লেখা।', 2)])]),
    cue([(8.44, 8.91, [('বাবা,', 1)]),
         (9.64, 11.39, [('তুই', 1), ('যেদিন', 2), ('প্রথম', 2), ('বেতন', 2), ('পাবি,', 2)])]),
    cue([(12.76, 14.30, [('এই', 1), ('টিকিটগুলো', 4), ('দিয়ে', 2)]),
         (14.56, 15.96, [('আমাকে', 3), ('পুরো', 2), ('শহর', 2), ('ঘোরাস।', 2)])]),
    cue([(17.00, 18.14, [('আমি', 2), ('গুনে', 2), ('রেখেছি,', 3)])]),
    cue([(18.77, 21.68, [('কত', 2), ('দিন', 1), ('তুই', 1), ('বৃষ্টিতে', 3), ('ভিজে', 2), ('বাড়ি', 2), ('ফিরেছিস।', 3)])]),
    cue([(24.40, 25.02, [('মা', 1), ('নেই,', 1)])], 'oath'),
    cue([(27.58, 29.20, [('কিন্তু', 2), ('তোমার', 2), ('স্বপ্নটা', 2), ('রয়ে', 2), ('গেছে।', 2)])], 'oath'),
    cue([(29.84, 30.50, [('কাল', 1), ('সকালে', 2)])], 'oath'),
    cue([(30.72, 32.17, [('আমি', 2), ('প্রথম', 2), ('বাসটাই', 3), ('ধরব,', 2)])], 'oath'),
    cue([(32.60, 33.40, [('তোমার', 2), ('জন্য,', 2), ('মা।', 1)])], 'oath'),
    cue([(33.83, 34.56, [('পর্ব', 2), ('৫,', 1)]),
         (34.77, 35.35, [('প্রথম', 2), ('বাস!', 1)])], 'outro'),
    cue([(35.72, 36.48, [('ফলো', 2), ('করে', 1), ('রাখো।', 2)])], 'outro'),
]

# golden highlight word-gulo
GOLD = {'প্রথম', 'বেতন', 'পুরো', 'শহর', 'ঘোরাস।', 'গুনে', 'রেখেছি,', 'বৃষ্টিতে', 'ভিজে', 'বাসটাই', 'ধরব,'}
for c in C:
    c['gold'] = [i for i, w in enumerate(c['w']) if w[0] in GOLD]

# screen-e dekhanor jonno cue shesh hate 0.22s hold (outro te na)
for c in C:
    if c['style'] != 'outro':
        c['e'] = round(c['e'] + 0.22, 2)

json.dump(C, open(f'{OUT}/captions.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('duration', round(len(x) / SR, 3), 'envelope', len(env), 'cues', len(C))
for c in C:
    print(f"{c['s']:5.2f}-{c['e']:5.2f} [{c['style']}]", ' '.join(f"{w[0]}({w[1]}-{w[2]})" for w in c['w']))
