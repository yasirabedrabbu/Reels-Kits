"""Part 4: Voice For Part 4.mp3 + public/sfx -> public/mix/part-4.wav (-14.6 LUFS, stereo)

Shob sound design ek jaygay:
  - 0:00 drawer creak
  - 0:05 kagoj khola / ultano
  - 0:13 brishti fade-in, ~0:22-23 fade-out (halka brishti 26.8 porjonto)
  - 0:25 bhorer pakhi
  - 0:31-0:33 bus engine + horn
  - 0:33.55 end sting, 0:35.95 chime
  - music: music-sad (0-24.3) -> music-hope (24.0-shesh)
"""
import os, re, subprocess, wave
import numpy as np

# ===== VOLUME: shudhu ei number-gulo bodlan =====
RAIN_VOL = 0.026    # brishti (halka, flashback-e jeno shona jay)
SFX_VOL = 0.22      # sound effect (user boleche 0.22)
MUSIC_VOL = 0.34    # background music
# ================================================

SR = 44100
VOICE = 'public/Voice For Part 4.mp3'
OUT = 'public/mix/part-4.wav'


def pcm(p, af='anull'):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2)


# Voice enhance + exact length (jate caption-er shomoy thik thake)
VOICE_FX = ('highpass=f=75,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=2.5,'
            'acompressor=threshold=0.09:ratio=2.5:attack=8:release=120:makeup=1.6')
n = len(pcm(VOICE))
voice = pcm(VOICE, VOICE_FX)[:n]
voice = np.pad(voice, ((0, n - len(voice)), (0, 0)))
N = len(voice)
END = N / SR

music = np.zeros((N, 2), np.float32)
amb = np.zeros((N, 2), np.float32)
rain = np.zeros((N, 2), np.float32)


# ---- File na thakle / notun sound code diye banano ----
def synth(name):
    rng = np.random.default_rng(len(name) * 7 + 1)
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
    elif name == 'paper':       # kagoj-er khoskhosh
        t = tt(0.6)
        nz = rng.standard_normal(len(t))
        x = (nz - smooth(nz, 6)) * np.exp(-t * 5) * (0.4 + np.abs(np.sin(2 * np.pi * 23 * t)))
    elif name == 'pencil':      # kolom diye lekhar khoskhosh (choto)
        t = tt(0.22)
        nz = rng.standard_normal(len(t))
        x = (nz - smooth(nz, 4)) * np.sin(np.pi * np.minimum(1, t / t[-1])) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 19 * t)))
    elif name == 'creak':       # kath-er darj-e khulche (stick-slip creak)
        t = tt(1.25)
        nz = rng.standard_normal(len(t))
        body = (smooth(nz, 26) - smooth(nz, 110)) * 3.0
        f = 150 + 130 * (t / t[-1]) + 22 * np.sin(2 * np.pi * 4.5 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR
        tone = np.sign(np.sin(ph)) * 0.35 + np.sin(2 * ph) * 0.12
        stick = np.abs(np.sin(2 * np.pi * (10 + 5 * t / t[-1]) * t + 0.6 * np.sin(2 * np.pi * 2.3 * t))) ** 5
        x = (tone + body) * stick
        x *= np.minimum(1, t / 0.08) * np.minimum(1, (t[-1] - t) / 0.22)
    elif name == 'sting':       # end transition sting: whoosh + bhorer chord
        t = tt(1.5)
        nz = rng.standard_normal(len(t))
        whoosh = (smooth(nz, 10) - smooth(nz, 90)) * np.exp(-((t - 0.35) / 0.28) ** 2) * 2.2
        x = whoosh.copy()
        for f in (523.25, 659.25, 783.99, 1046.5):
            x += 0.2 * np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 3 * t)) * np.exp(-t * 2.4) * np.minimum(1, t / 0.03)
        x += 0.55 * np.sin(2 * np.pi * 1046.5 * t) * np.exp(-t * 5) * (t > 0.0)
    elif name == 'chime':       # jhonabi logo-r choto madhur chime
        t = tt(1.4)
        x = np.zeros_like(t)
        for k, (f, st, d) in enumerate([(1318.5, 0.0, 1.1), (1567.98, 0.11, 1.0), (1975.53, 0.22, 0.95), (2637.0, 0.34, 0.9)]):
            m = t >= st
            u = t[m] - st
            x[m] += (np.sin(2 * np.pi * f * u) + 0.35 * np.sin(2 * np.pi * f * 2.01 * u)) * np.exp(-u * (5.2 - k * 0.4))
    elif name == 'birds':       # bhorer pakhi
        t = tt(8)
        x = np.zeros_like(t)
        for _ in range(26):
            st = rng.uniform(0, 7.7)
            d = rng.uniform(0.05, 0.12)
            i = int(st * SR)
            u = np.arange(int(d * SR)) / SR
            f0 = rng.uniform(2600, 3800)
            x[i:i + len(u)] += np.sin(2 * np.pi * (f0 * u + 9000 * u * u)) * np.sin(np.pi * u / d)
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
    s = synth(name)
    print(('synth sound: ' if s is not None else 'pawa jayni: ') + name)
    return s


S = {n: load(n) for n in ['music-sad', 'music-hope', 'rain', 'birds', 'horn', 'bus', 'paper', 'pencil', 'creak', 'sting', 'chime']}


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
    if S.get(name) is not None:
        put(amb, t, S[name][:int(seconds * SR)], gain, 0.08)


# ---- Brishti: 13.2 theke fade-in, ~23.2 te fade-out; 23.8-26.8 halka brishti (janalay) ----
loop('rain', 13.2, 23.4, 1.0, rain, 2.4)
loop('rain', 23.8, 26.9, 0.42, rain, 1.8)

# ---- Music: sad (0-24.4) theke hope (24.0-shesh) ----
loop('music-sad', 0.0, 24.6, 0.30, music, 1.2)
loop('music-hope', 24.0, END + 0.2, 0.32, music, 1.8)

# ---- Ambience: (nam, shuru, shesh, volume) ----
for name, s, e, g in [
    ('birds', 25.5, 33.2, .085),
    ('birds', 29.5, END, .05),
    ('bus', 30.85, 33.35, .15),
]:
    loop(name, s, e, g)

# ---- Ekbar bajbe: drawer creak, kagoj, pencil, horn, sting, chime ----
one('creak', 0.12, .20, 1.3)
one('creak', 0.55, .10, 1.0)
for tp in (3.96, 4.35, 4.75):
    one('paper', tp, .065, 0.5)
for tp in (5.3, 6.18, 6.9, 7.52, 8.02):
    one('paper', tp, .12, 0.6)
one('paper', 5.25, .08, 0.5)
for tp in (24.05, 34.86, 35.05):
    one('paper', tp, .09, 0.5)

# kolom diye lekha (chirkut-e word fute uthche)
for tp in (8.44, 9.64, 9.83, 10.22, 10.61, 11.0, 12.76, 12.98, 13.86, 14.56,
           15.03, 15.34, 15.65, 21.52, 21.68, 21.84, 21.98, 22.1, 22.18, 22.26, 22.38, 22.54, 22.68, 22.8):
    one('pencil', tp, .06, 0.25)

one('horn', 31.95, .16, 0.9)
one('horn', 32.5, .06, 0.9)
one('sting', 33.55, .38, 1.5)
one('chime', 35.75, .22, 1.4)
one('chime', 35.95, .16, 1.4)

# ---- Kotha cholle music ar sound nicher dike ----
hop = SR // 50
mono = voice.mean(axis=1)
r = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, N, hop)])
talk = np.convolve(np.clip(r / 0.02, 0, 1), np.ones(30) / 30, 'same')
duck = np.interp(np.arange(N), np.arange(len(talk)) * hop, 1 - 0.6 * talk).astype(np.float32)[:, None]

mix = (voice + music * duck * MUSIC_VOL + amb * (0.6 + 0.4 * duck) * SFX_VOL
       + rain * (0.65 + 0.35 * duck) * RAIN_VOL)
# shesh 0.5s halka fade-out
fo = int(0.5 * SR)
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
print(f"part-4: {lufs} LUFS, peak {peak} dBFS, length {N / SR:.3f}s -> {OUT}")
