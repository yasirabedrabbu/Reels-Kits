"""Voice + original synth music + ambience/SFX -> public/mix/<id>.wav  (-14.6 LUFS, peak <= -1 dBFS, stereo)"""
import json, os, subprocess, wave, re
import numpy as np

SR = 44100
rng = np.random.default_rng(7)
videos = json.load(open('src/videos.json', encoding='utf-8'))['videos']

def pcm(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

voice = np.concatenate([pcm(f'public/voice/v{i}.mp3') for i in range(1, 6)])
N = len(voice)
music = np.zeros((N, 2), np.float32)
amb = np.zeros((N, 2), np.float32)

def add(buf, t, x, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    x = x[:N - i] * gain
    buf[i:i + len(x), 0] += x * (1 - max(0, pan))
    buf[i:i + len(x), 1] += x * (1 + min(0, pan))

def tt(d): return np.arange(int(d * SR)) / SR
def freq(m): return 440 * 2 ** ((m - 69) / 12)
def piano(m, d=2.6):
    t = tt(d); f = freq(m)
    x = sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.6 + h * 0.7)) for h, a in [(1, 1), (2, .38), (3, .16), (4, .07)])
    return (x * np.minimum(1, t / 0.008) * np.minimum(1, (d - t) / 0.1)).astype(np.float32)
def strings(m, d):
    t = tt(d); f = freq(m)
    x = sum(np.sin(2 * np.pi * f * k * t + 0.9 * np.sin(2 * np.pi * 4.8 * t) * 0.35) / n for k, n in [(1, 1), (1.004, 1.2), (2, 3), (3, 7)])
    return (x * np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.2)).astype(np.float32)
def noise(d, smooth=1):
    x = rng.standard_normal(int(d * SR)).astype(np.float32)
    return np.convolve(x, np.ones(smooth, np.float32) / smooth, 'same') if smooth > 1 else x
def env(x, a=0.01, decay=6.0):
    t = np.arange(len(x)) / SR
    return (x * np.minimum(1, t / a) * np.exp(-t * decay)).astype(np.float32)
def tone(f, d, decay=5.0): return env(np.sin(2 * np.pi * f * tt(d)).astype(np.float32), 0.005, decay)

# ---- Music: (start, end, chords, beat second, style) ----
Am, F, C, G, Dm, Em = [57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62], [50, 57, 65], [52, 55, 59]
sections = [
    (0, 59, [Am, F, C, Em], 1.0, 'solo'), (59, 107.5, [Am, Dm, F, Em], 0.95, 'soft'),
    (107.5, 121.7, [Dm, Am], 1.1, 'solo'), (121.7, 182, [C, G, Am, F], 0.62, 'beat'),
    (182, 196, [C, F, G, C], 0.7, 'beat'), (196, 203, [Am, Em], 1.4, 'solo'), (203, 244, [C, G, Am, F], 0.6, 'beat'),
    (244, 254.5, [Am, Em], 1.2, 'solo'), (254.5, 264.5, [Am, F], 1.3, 'solo'),
    # 264.5-274: twist — shompurno nirobota
    (274, 307, [F, C, Dm, Am], 1.0, 'strings'), (307, 366, [F, C, G, Am], 1.15, 'strings'),
    (366, 441.3, [C, G, Am, F], 0.58, 'beat'), (441.3, N / SR - 0.2, [F, G, C, C], 1.1, 'soft'),
]
for s, e, chords, beat, style in sections:
    t, k = s, 0
    while t < e - 0.3:
        ch = chords[(k // 4) % len(chords)]
        note = ch[[0, 1, 2, 1][k % 4]] + 12
        add(music, t, piano(note), 0.16, 0.25 if k % 2 else -0.25)
        if k % 4 == 0:
            add(music, t, piano(ch[0] - 12, 3.5), 0.13)
            if style in ('soft', 'strings', 'beat'):
                d = min(beat * 4 + 1.0, e - t + 0.6)
                if d > 2.5:
                    for j, m in enumerate(ch): add(music, t, strings(m, d), 0.05 if style == 'strings' else 0.028, (j - 1) * 0.4)
        if style == 'beat':
            add(music, t, tone(62 if k % 2 == 0 else 95, 0.25, 18), 0.16)
            add(music, t + beat / 2, env(noise(0.08), 0.002, 60), 0.02, 0.3)
        t += beat; k += 1

# ---- Ambience & SFX ----
def bed(s, e, x, gain):
    f = int(0.8 * SR); x = x.copy(); f = min(f, len(x) // 2)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    add(amb, s, x, gain)
def rain(s, e, g=0.035):
    bed(s, e, noise(e - s, 3), g)
    for _ in range(int((e - s) * 14)): add(amb, rng.uniform(s, e), tone(rng.uniform(1800, 4200), 0.03, 120), 0.012, rng.uniform(-.8, .8))
def bell(t): 
    for d in (0, 0.16): add(amb, t + d, tone(2350, 0.7, 7) + tone(3120, 0.7, 9) * 0.6, 0.05, -0.4)
def horn(t, g=0.07):
    d = tt(0.9); x = (np.sign(np.sin(2 * np.pi * 311 * d)) + np.sign(np.sin(2 * np.pi * 392 * d))).astype(np.float32)
    x = np.convolve(x, np.ones(12) / 12, 'same').astype(np.float32) * np.minimum(1, d / .05) * np.minimum(1, (0.9 - d) / .2)
    add(amb, t, x.astype(np.float32), g, 0.4)
def rumble(s, d, g=0.12): bed(s, s + d, noise(d, 220) * 6, g)
def paper(t, d=0.5, g=0.08):
    x = noise(d); x = np.diff(x, prepend=0).astype(np.float32)
    shape = np.repeat(rng.uniform(0, 1, int(d * 30) + 1), SR // 30)[:len(x)]
    add(amb, t, (x * shape * np.sin(np.pi * np.arange(len(x)) / len(x))).astype(np.float32), g)
def machine(s, e, g=0.06):
    t = s
    while t < e:
        add(amb, t, env(noise(0.2, 40) * 4, 0.003, 22), g, -0.5); add(amb, t + 0.31, env(noise(0.08, 6), 0.002, 45), g * 0.6, -0.5); t += 0.62
def ticks(s, e, g=0.05):
    for i, t in enumerate(np.arange(s, e, 0.5)): add(amb, t, tone(2600 if i % 2 else 2100, 0.04, 140), g, 0.3)
def birds(s, e):
    for t in np.arange(s, e, 1.7):
        for j in range(int(rng.integers(2, 5))):
            d = tt(0.1); add(amb, t + j * 0.14, env((np.sin(2 * np.pi * (3000 * d + 9000 * d * d))).astype(np.float32), 0.01, 25), 0.04, rng.uniform(-.8, .8))
def crickets(s, e):
    for t in np.arange(s, e, 0.9):
        d = tt(0.28); add(amb, t, (np.sin(2 * np.pi * 4300 * d) * (np.sin(2 * np.pi * 38 * d) > 0)).astype(np.float32), 0.009, 0.6)
def shutter(t):
    for i in range(14): add(amb, t + i * 0.11, env(noise(0.1, 10) * 2, 0.002, 30), 0.1)
def clank(t): add(amb, t, tone(1900, 0.35, 14) + tone(2750, 0.35, 18) * 0.5, 0.06, -0.2)

rain(0, 41); rain(66.8, 76.2); rain(76.2, 115, 0.01); rain(244.7, 254.5, 0.012)
for t in (1.8, 3.4, 67.4, 70.2): bell(t)
shutter(13.2); horn(20.8); rumble(20.5, 5); machine(41.2, 54.8); machine(121.7, 147); machine(176.6, 186, 0.045); machine(244.7, 251, 0.07); machine(403.6, 424, 0.03)
paper(36.8, 1.2); paper(41, .3, .15); ticks(86, 99.5, 0.02); clank(79.1); clank(80.4); ticks(117, 121.7); ticks(193, 203, 0.025)
for t in (165.8, 167, 188.9, 192, 215.4, 219.2, 221, 236.3, 238, 259.8, 265.8): paper(t, 0.7)
for d in np.arange(219.4, 223, 0.35): paper(d, 0.18, 0.05)
bed(215.2, 223, (np.sin(2 * np.pi * 100 * tt(7.8)) + 0.4 * np.sin(2 * np.pi * 300 * tt(7.8))).astype(np.float32), 0.008)
add(amb, 223.1, tone(1200, 0.5, 6), 0.06); horn(228, 0.035)
add(amb, 276.2, env(noise(0.6, 60) * 4, 0.05, 6), 0.15)
for t in np.arange(277, 283, 0.7): paper(t, 0.35, 0.06)
paper(287, .6); paper(291, .6); crickets(298, 376)
for t in (353.8, 354.1): clank(t)
for t in np.arange(385.5, 391.8, 0.45): paper(t, 0.15, 0.1)
birds(424.5, 450); rumble(432.4, 5, 0.1); horn(433.2, 0.04); paper(434.8, .8); birds(458, N / SR - 1)

# ---- Ducking: kotha thakle music nicher dike ----
hop = SR // 50
r = np.array([np.sqrt(np.mean(voice[i:i + hop] ** 2)) for i in range(0, N, hop)])
talk = np.clip(r / 0.02, 0, 1)
talk = np.convolve(talk, np.ones(30) / 30, 'same')
duck = np.interp(np.arange(N), np.arange(len(talk)) * hop, 1 - 0.6 * talk).astype(np.float32)
mix = music * duck[:, None] * 0.34 + amb * (0.55 + 0.45 * duck[:, None]) * 0.8 + voice[:, None]
fo = int(1.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]

def write(p, x):
    with wave.open(p, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())

def measure(p):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = out[out.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', s)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', s)[1])

os.makedirs('public/mix', exist_ok=True)
for v in videos:
    seg = mix[int(v['from'] * SR):int(v['to'] * SR)].copy()
    f = int(0.05 * SR); seg[:f] *= np.linspace(0, 1, f)[:, None]; seg[-f:] *= np.linspace(1, 0, f)[:, None]
    raw, out = f"public/mix/{v['id']}.raw.wav", f"public/mix/{v['id']}.wav"
    write(raw, seg)
    gain = -14.6 - measure(raw)[0]
    for _ in range(4):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'volume={gain}dB,aresample=176400,alimiter=limit=0.84:attack=4:release=60:level=false,aresample={SR}', '-c:a', 'pcm_s16le', out], check=True)
        lufs, peak = measure(out)
        if abs(lufs + 14.6) < 0.15: break
        gain += -14.6 - lufs
    os.remove(raw)
    print(f"{v['id']}: {lufs} LUFS, true peak {peak} dBFS, {len(seg) / SR:.2f}s")
