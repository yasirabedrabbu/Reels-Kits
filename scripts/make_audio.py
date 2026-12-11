"""Voice + public/sfx -> public/mix/<id>.wav  (-14.6 LUFS, stereo)"""
import json, os, re, subprocess, wave
import numpy as np

# ===== VOLUME: shudhu ei number-gulo bodlan (kom = aste) =====
RAIN_VOL = 0.022    # brishti: khub halka. Aro halka 0.012, ektu beshi 0.035
SFX_VOL = 0.55      # tuk-tak sound
MUSIC_VOL = 0.45    # background music
# ============================================================

SR = 44100
videos = json.load(open('src/videos.json', encoding='utf-8'))['videos']

def pcm(p, af='anull'):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2)

# Voice enhance: gumgum shobdo kata, porishkar kora, halka compression
VOICE_FX = ('highpass=f=75,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=2.5,'
            'acompressor=threshold=0.09:ratio=2.5:attack=8:release=120:makeup=1.6')
parts = []
for i in range(1, 6):
    p = f'public/voice/v{i}.mp3'
    n = len(pcm(p))                      # ashol length, jate caption-er shomoy thik thake
    x = pcm(p, VOICE_FX)[:n]
    parts.append(np.pad(x, ((0, n - len(x)), (0, 0))))
voice = np.concatenate(parts)
N = len(voice)
END = N / SR
music = np.zeros((N, 2), np.float32)
amb = np.zeros((N, 2), np.float32)
rain = np.zeros((N, 2), np.float32)

# ---- File na thakle code diye sound banano (fallback) ----
def synth(name):
    rng = np.random.default_rng(len(name) * 7 + 1)
    tt = lambda sec: np.arange(int(sec * SR)) / SR
    smooth = lambda x, k: np.convolve(x, np.ones(k) / k, 'same')
    if name == 'bell':          # rickshaw bell: duto "tring"
        t = tt(1.2); x = np.zeros_like(t)
        for st in (0.0, 0.28):
            m = t >= st; u = t[m] - st
            x[m] += (np.sin(2 * np.pi * 2350 * u) + 0.6 * np.sin(2 * np.pi * 3170 * u)) * np.exp(-u * 7)
    elif name == 'horn':        # bus/gari horn
        t = tt(0.7)
        x = smooth(np.sign(np.sin(2 * np.pi * 415 * t)) + np.sign(np.sin(2 * np.pi * 520 * t)), 8)
        x *= np.minimum(1, np.minimum(t / 0.03, (t[-1] - t) / 0.08))
    elif name == 'bus':         # engine rumble
        t = tt(5)
        x = smooth(rng.standard_normal(len(t)), 200) * 8 + 0.4 * np.sin(2 * np.pi * 55 * t) * (1 + 0.3 * np.sin(2 * np.pi * 3 * t))
    elif name == 'paper':       # kagoj-er khoskhosh
        t = tt(0.6); n = rng.standard_normal(len(t))
        x = (n - smooth(n, 6)) * np.exp(-t * 5) * (0.4 + np.abs(np.sin(2 * np.pi * 23 * t)))
    elif name == 'shutter':     # lohar shutter namar khorkhor + shesh-e dhakka
        t = tt(1.6); n = rng.standard_normal(len(t))
        rattle = (np.sin(2 * np.pi * 22 * t) > 0.6).astype(float)
        x = smooth(n, 4) * (0.3 + rattle) * np.minimum(1, t / 0.05)
        m = t >= 1.45; u = t[m] - 1.45
        x[m] += 1.5 * np.sin(2 * np.pi * 180 * u) * np.exp(-u * 25)
    elif name == 'clock':       # tik tok
        t = tt(8); x = np.zeros_like(t)
        for s in range(8):
            i = int(s * SR); u = t[i:i + int(0.03 * SR)] - s
            x[i:i + len(u)] += np.sin(2 * np.pi * (1800 if s % 2 else 1400) * u) * np.exp(-u * 300)
    elif name == 'birds':       # bhorer pakhi
        t = tt(8); x = np.zeros_like(t)
        for _ in range(26):
            st = rng.uniform(0, 7.7); d = rng.uniform(0.05, 0.12)
            i = int(st * SR); u = np.arange(int(d * SR)) / SR
            f0 = rng.uniform(2600, 3800)
            x[i:i + len(u)] += np.sin(2 * np.pi * (f0 * u + 9000 * u * u)) * np.sin(np.pi * u / d)
    elif name == 'crickets':    # raater jhijhi poka
        t = tt(4)
        x = np.sin(2 * np.pi * 4600 * t) * ((t * 30) % 1 < 0.5) * ((t % 1.2) < 0.5)
    else:
        return None
    x = x.astype(np.float32)
    x /= max(1e-6, float(np.percentile(np.abs(x), 99.5)))
    return np.stack([x, x], 1)

def load(name):
    af = 'highpass=f=150,lowpass=f=6500' if name == 'rain' else 'highpass=f=60'
    for ext in ('mp3', 'wav', 'm4a'):
        p = f'public/sfx/{name}.{ext}'
        if os.path.exists(p):
            x = pcm(p, af)
            print('pawa geche:', p)
            return x / max(1e-6, float(np.percentile(np.abs(x), 99.5)))
    if name == 'music-emotional':
        print('pawa jayni: music-emotional -> music-sad use hobe')
        return load('music-sad')
    s = synth(name)
    print(('synth sound: ' if s is not None else 'pawa jayni: ') + name)
    return s

names = ['music-sad', 'music-hope', 'music-emotional', 'rain', 'machine', 'horn', 'bus',
         'bell', 'paper', 'shutter', 'clock', 'birds', 'crickets']
S = {n: load(n) for n in names}
if S['machine'] is not None: S['machine'] = S['machine'] * 0.35

def put(buf, t, x, gain, fade):
    i = int(t * SR)
    x = x[:N - i].copy()
    f = min(int(fade * SR), len(x) // 2)
    if f:
        x[:f] *= np.linspace(0, 1, f)[:, None]
        x[-f:] *= np.linspace(1, 0, f)[:, None]
    buf[i:i + len(x)] += x * gain

def loop(name, s, e, gain, buf=amb, fade=1.0):
    x = S[name]
    if x is None:
        return
    n = int((e - s) * SR)
    cf = min(int(0.5 * SR), len(x) // 4)          # loop-er jora jeno shona na jay
    y = x.copy()
    if cf:
        y[:cf] *= np.linspace(0, 1, cf)[:, None]
        y[-cf:] *= np.linspace(1, 0, cf)[:, None]
    out = np.zeros((n, 2), np.float32)
    i = 0
    while i < n:
        m = min(len(y), n - i)
        out[i:i + m] += y[:m]
        i += max(1, len(y) - cf)
    put(buf, s, out, gain, fade)

def one(name, t, gain, seconds=3.0):
    if S[name] is not None:
        put(amb, t, S[name][:int(seconds * SR)], gain, 0.1)

# ---- Brishti (1.0 = RAIN_VOL) ----
for s, e, g in [(0, 41, 1.0), (66.8, 76.2, 1.0), (76.2, 115, 0.45), (244.7, 254.5, 0.5)]:
    loop('rain', s, e, g, rain, 2.0)

# ---- Music (264.5-274 twist: nirobota) ----
for name, s, e in [('music-sad', 0, 121.7), ('music-hope', 121.7, 196), ('music-sad', 196, 203),
                   ('music-hope', 203, 244), ('music-sad', 244, 264.5), ('music-emotional', 274, 366),
                   ('music-hope', 366, 441.3), ('music-sad', 441.3, END)]:
    loop(name, s, e, 0.30, music, 1.5)

# ---- Ambience: (nam, shuru, shesh, volume) ----
for name, s, e, g in [('machine', 41.2, 54.8, .10), ('machine', 121.7, 147, .10), ('machine', 176.6, 186, .08),
                      ('machine', 244.7, 251, .12), ('machine', 403.6, 424, .05), ('clock', 86, 99.5, .03),
                      ('clock', 117, 121.7, .07), ('clock', 186.6, 188.7, .06), ('clock', 193, 203, .04),
                      ('bus', 20.5, 25.5, .16), ('bus', 432.4, 437.4, .12), ('crickets', 298, 376, .03),
                      ('birds', 424.5, 450, .09), ('birds', 458, END, .09)]:
    loop(name, s, e, g)

# ---- Ekbar bajbe: (nam, volume, shomoy...) ----
for name, g, times in [('bell', .12, [1.8, 3.4, 67.4, 70.2]),
                       ('shutter', .08, [5.0, 5.85, 6.7, 7.55]), ('shutter', .2, [13.2]),
                       ('horn', .14, [20.8]), ('horn', .06, [228, 433.2]),
                       ('paper', .14, [36.8, 46.0, 47.7, 49.5, 69.5, 165.8, 188.9, 215.4, 221, 236.3,
                                       259.8, 265.8, 277, 287, 291, 420.4, 434.8])]:
    for t in times:
        one(name, t, g)

# ---- Kotha cholle music ar sound nicher dike ----
hop = SR // 50
mono = voice.mean(axis=1)
r = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, N, hop)])
talk = np.convolve(np.clip(r / 0.02, 0, 1), np.ones(30) / 30, 'same')
duck = np.interp(np.arange(N), np.arange(len(talk)) * hop, 1 - 0.6 * talk).astype(np.float32)[:, None]

mix = (voice + music * duck * MUSIC_VOL + amb * (0.55 + 0.45 * duck) * SFX_VOL
       + rain * (0.6 + 0.4 * duck) * RAIN_VOL)
fo = int(1.5 * SR)
mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
peak_in = float(np.abs(mix).max())
if peak_in > 0.98:
    mix *= 0.98 / peak_in

def write(p, x):
    with wave.open(p, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())

def measure(p):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                         capture_output=True, text=True, encoding='utf-8', errors='ignore').stderr
    s = out[out.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', s)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', s)[1])

os.makedirs('public/mix', exist_ok=True)
for v in videos:
    seg = mix[int(v['from'] * SR):int(v['to'] * SR)]
    raw, out = f"public/mix/{v['id']}.raw.wav", f"public/mix/{v['id']}.wav"
    write(raw, seg)
    gain = -14.6 - measure(raw)[0]
    for _ in range(4):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af',
                        f'volume={gain}dB,aresample=176400,alimiter=limit=0.84:attack=4:release=60:level=false,aresample={SR}',
                        '-c:a', 'pcm_s16le', out], check=True)
        lufs, peak = measure(out)
        if abs(lufs + 14.6) < 0.15:
            break
        gain += -14.6 - lufs
    os.remove(raw)
    print(f"{v['id']}: {lufs} LUFS, peak {peak} dBFS")