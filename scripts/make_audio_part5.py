"""Part 5: Voice for Part 5.mp3 + public/sfx -> public/mix/part-5.wav (-14.6 LUFS, stereo)

Part 5-e SFX khub-i halka rakha hoyeche (voice + music pradhan):
  - music-hope: puro video (0-50s), 42-46s-e ektu chapa (tension)
  - bus engine + horn: hook / bus chole jawa (0-14.4s), khub low
  - bhorer pakhi: haatar shot theke doura porjonto (23.6-42s)
  - whoosh: Imran-er entry (27.7s), doura shuru (38.45s), tight face (40.85s)
  - end sting 45.72s, chime 47.99s / 48.9s
"""
import os, re, subprocess, wave
import numpy as np

# ===== VOLUME: shudhu ei number-gulo bodlan =====
SFX_VOL = 0.22      # sound effect (halka)
MUSIC_VOL = 0.30    # background music
# ================================================

SR = 44100
VOICE = 'public/Voice for Part 5.mp3'
OUT = 'public/mix/part-5.wav'


def pcm(p, af='anull'):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2)


VOICE_FX = ('highpass=f=75,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=2.5,'
            'acompressor=threshold=0.09:ratio=2.5:attack=8:release=120:makeup=1.6')
n = len(pcm(VOICE))
voice = pcm(VOICE, VOICE_FX)[:n]
voice = np.pad(voice, ((0, n - len(voice)), (0, 0)))
N = len(voice)
END = N / SR

music = np.zeros((N, 2), np.float32)
amb = np.zeros((N, 2), np.float32)


def synth(name):
    rng = np.random.default_rng(len(name) * 7 + 5)
    tt = lambda sec: np.arange(int(sec * SR)) / SR
    smooth = lambda x, k: np.convolve(x, np.ones(k) / k, 'same')
    if name == 'horn':          # bus horn
        t = tt(0.9)
        x = smooth(np.sign(np.sin(2 * np.pi * 415 * t)) + np.sign(np.sin(2 * np.pi * 520 * t)), 8)
        x *= np.minimum(1, np.minimum(t / 0.03, (t[-1] - t) / 0.1))
        x *= 0.75 + 0.25 * np.sin(2 * np.pi * 2.2 * t) ** 2
    elif name == 'bus':         # engine rumble
        t = tt(4)
        x = smooth(rng.standard_normal(len(t)), 200) * 8 + 0.4 * np.sin(2 * np.pi * 55 * t) * (1 + 0.3 * np.sin(2 * np.pi * 3 * t))
    elif name == 'birds':       # bhorer pakhi
        t = tt(8)
        x = np.zeros_like(t)
        for _ in range(22):
            st = rng.uniform(0, 7.7)
            d = rng.uniform(0.05, 0.11)
            i = int(st * SR)
            u = np.arange(int(d * SR)) / SR
            f0 = rng.uniform(2700, 3900)
            x[i:i + len(u)] += np.sin(2 * np.pi * (f0 * u + 8500 * u * u)) * np.sin(np.pi * u / d)
    elif name == 'whoosh':      # dour/whip-pan whoosh
        t = tt(0.95)
        nz = rng.standard_normal(len(t))
        x = (smooth(nz, 8) - smooth(nz, 70)) * np.exp(-((t - 0.38) / 0.22) ** 2) * 2.4
    elif name == 'sting':       # end transition sting
        t = tt(1.5)
        nz = rng.standard_normal(len(t))
        whoosh = (smooth(nz, 10) - smooth(nz, 90)) * np.exp(-((t - 0.32) / 0.26) ** 2) * 2.0
        x = whoosh.copy()
        for f in (523.25, 659.25, 783.99, 1046.5):
            x += 0.2 * np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 3 * t)) * np.exp(-t * 2.4) * np.minimum(1, t / 0.03)
        x += 0.5 * np.sin(2 * np.pi * 1046.5 * t) * np.exp(-t * 5) * (t > 0.0)
    elif name == 'chime':       # jhonabi logo chime
        t = tt(1.4)
        x = np.zeros_like(t)
        for k, (f, st, d) in enumerate([(1318.5, 0.0, 1.1), (1567.98, 0.11, 1.0), (1975.53, 0.22, 0.95), (2637.0, 0.34, 0.9)]):
            m = t >= st
            u = t[m] - st
            x[m] += (np.sin(2 * np.pi * f * u) + 0.35 * np.sin(2 * np.pi * f * 2.01 * u)) * np.exp(-u * (5.2 - k * 0.4))
    else:
        return None
    x = x.astype(np.float32)
    x /= max(1e-6, float(np.percentile(np.abs(x), 99.5)))
    return np.stack([x, x], 1)


def load(name):
    for ext in ('mp3', 'wav', 'm4a'):
        p = f'public/sfx/{name}.{ext}'
        if os.path.exists(p):
            x = pcm(p, 'highpass=f=60')
            print('pawa geche:', p)
            return x / max(1e-6, float(np.percentile(np.abs(x), 99.5)))
    s = synth(name)
    print(('synth sound: ' if s is not None else 'pawa jayni: ') + name)
    return s


S = {n_: load(n_) for n_ in ['music-hope', 'music-sad', 'birds', 'horn', 'bus', 'whoosh', 'sting', 'chime']}


def put(buf, t, x, gain, fade):
    i = int(t * SR)
    if i >= N:
        return
    x = x[:N - i].copy()
    f = min(int(fade * SR), len(x) // 2)
    if f:
        x[:f] *= np.linspace(0, 1, f)[:, None]
        x[-f:] *= np.linspace(1, 0, f)[:, None]
    buf[i:i + len(x)] += x * gain


def loop(name, s, e, gain, buf=amb, fade=1.0):
    x = S.get(name)
    if x is None:
        return
    n = int((e - s) * SR)
    cf = min(int(0.5 * SR), len(x) // 4)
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
    if S.get(name) is not None:
        put(amb, t, S[name][:int(seconds * SR)], gain, 0.08)


# ---- Music: music-hope puro video; 42-46s (interview door) e ektu chapa ----
loop('music-hope', 0.0, END + 0.2, 0.30, music, 1.2)
tin = np.interp(np.arange(N) / SR, [0, 41.7, 42.3, 45.5, 46.2, END], [0, 0, 1, 1, 0, 0]).astype(np.float32)[:, None]
music *= 1 - 0.42 * tin

# ---- Ambience: bus + pakhi ----
loop('bus', 0.0, 14.5, 0.10, amb, 1.5)
loop('birds', 23.6, 42.1, 0.055, amb, 2.2)

# ---- One-shot SFX ----
one('horn', 2.35, 0.085, 0.9)
one('horn', 8.7, 0.05, 0.9)
one('whoosh', 27.62, 0.13, 0.95)
one('whoosh', 38.32, 0.09, 0.95)
one('whoosh', 40.72, 0.08, 0.95)
one('whoosh', 45.62, 0.10, 0.95)
one('sting', 45.74, 0.30, 1.5)
one('chime', 47.95, 0.15, 1.4)
one('chime', 48.88, 0.12, 1.4)

# ---- Duck under voice ----
hop = SR // 50
mono = voice.mean(axis=1)
r = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, N, hop)])
talk = np.convolve(np.clip(r / 0.02, 0, 1), np.ones(30) / 30, 'same')
duck = np.interp(np.arange(N), np.arange(len(talk)) * hop, 1 - 0.6 * talk).astype(np.float32)[:, None]

mix = voice + music * duck * MUSIC_VOL + amb * (0.6 + 0.4 * duck) * SFX_VOL
fo = int(0.45 * SR)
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
raw = OUT + '.raw.wav'
write(raw, mix)
gain = -14.6 - measure(raw)[0]
for _ in range(5):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af',
                    f'volume={gain}dB,aresample=176400,alimiter=limit=0.84:attack=4:release=60:level=false,aresample={SR}',
                    '-c:a', 'pcm_s16le', OUT], check=True)
    lufs, peak = measure(OUT)
    if abs(lufs + 14.6) < 0.15:
        break
    gain += -14.6 - lufs
os.remove(raw)
print(f"part-5: {lufs} LUFS, peak {peak} dBFS, length {N / SR:.3f}s -> {OUT}")
