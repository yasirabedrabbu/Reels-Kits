"""Reel 6: Voice for Part 6.mp3 + public/sfx -> public/mix/reel-6.wav (-14.6 LUFS, stereo)

Part 6 ("ইন্টারভিউ") sound design:
  - 0.00-02.60 : dewal-ghori tick-tick + nicha heartbeat, fan
  - 02.60-07.25: khali koridor, durer pay-er shobdo, dorja khul/band
  - 07.25-23.00: office fan, file-er thap, dorja creak, Rafi-r hapa, kagoj/kolom,
                 protita bhul-e tick, chosma-rakhar click, swastir nishshash
  - 23.00-29.10: ticket pore jawa (slow-motion whoosh), 26.74-e music HATHAT bondho -> nistobdhota
  - 29.10-33.20: chair-er creak, bhari heartbeat, high-pitch ring
  - 33.20-38.85: nistobdh room ambience, nishshash, ticket scrape, dorja click
  - 38.85-44.25: bahirer pakhi, ticket ultano
  - 44.15-55.68: MAYER KONTHO - shudhu naram piano, voice-e halka reverb, pakhi khub nicha
  - 55.68-62.84: sob bondho -> ek heartbeat -> heartbeat digun -> nameplate-e bass hit + glitch
  - 62.84-shesh: end sting, chime, kagoj bhaanj-er mridu shobdo
"""
import os, re, subprocess, wave
import numpy as np

# ===== VOLUME: shudhu ei number-gulo bodlan =====
SFX_VOL = 0.22      # sound effect
MUSIC_VOL = 0.30    # background music / piano
# ================================================

SR = 44100
VOICE = 'public/voice/reel-6.mp3'
OUT = 'public/mix/reel-6.wav'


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

# ---- mayer kontho (44.15-54.80): halka reverb ----
def conv_fft(a, b):
    m = len(a) + len(b) - 1
    nf = 1
    while nf < m:
        nf *= 2
    return np.fft.irfft(np.fft.rfft(a, nf) * np.fft.rfft(b, nf), nf)[:len(a)]


i0, i1 = int(44.15 * SR), min(N, int(54.82 * SR))
rng_r = np.random.default_rng(606)
ir_len = int(0.85 * SR)
ir = np.exp(-np.arange(ir_len) / SR * 5.5) * rng_r.standard_normal(ir_len)
ir /= np.sqrt(np.sum(ir ** 2))
seg = voice[i0:i1].copy()
wet = np.stack([conv_fft(seg[:, 0], ir), conv_fft(seg[:, 1], ir)], 1)
env_w = np.ones(i1 - i0, np.float32)
k_in = int(0.08 * SR)
env_w[:k_in] = np.linspace(0, 1, k_in)
env_w[-k_in:] = np.linspace(1, 0, k_in)
voice[i0:i1] = seg + 0.32 * wet * env_w[:, None]

music = np.zeros((N, 2), np.float32)
amb = np.zeros((N, 2), np.float32)


def synth(name):
    rng = np.random.default_rng(len(name) * 7 + 11)
    tt = lambda sec: np.arange(int(sec * SR)) / SR
    smooth = lambda x, k: np.convolve(x, np.ones(k) / k, 'same')
    if name == 'tick':
        t = tt(0.09)
        nz = rng.standard_normal(len(t))
        x = np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 95) + 0.6 * np.sin(2 * np.pi * 3500 * t) * np.exp(-t * 130) + 0.5 * (nz - smooth(nz, 3)) * np.exp(-t * 240)
    elif name == 'tock':
        t = tt(0.09)
        x = np.sin(2 * np.pi * 1650 * t) * np.exp(-t * 85) + 0.5 * np.sin(2 * np.pi * 2500 * t) * np.exp(-t * 120)
    elif name == 'heartbeat':      # lub-dub
        t = tt(0.78)
        x = np.zeros_like(t)
        for st, f0, a in ((0.0, 66, 1.0), (0.24, 56, 0.78)):
            m = t >= st
            u = t[m] - st
            x[m] += a * np.sin(2 * np.pi * (f0 - 16 * u) * u) * np.exp(-u * 17) * (1 - np.exp(-u * 90))
        x += 0.12 * smooth(rng.standard_normal(len(t)), 30) * np.exp(-t * 9)
    elif name == 'fan':            # loopable fan hum
        t = tt(4)
        x = smooth(rng.standard_normal(len(t)), 130) * 11 + 0.5 * np.sin(2 * np.pi * 98 * t) * (1 + 0.25 * np.sin(2 * np.pi * 2.7 * t)) + 0.3 * np.sin(2 * np.pi * 49 * t)
    elif name == 'birds':          # bhorer pakhi (8s loop)
        t = tt(8)
        x = np.zeros_like(t)
        for _ in range(20):
            st = rng.uniform(0, 7.7)
            d = rng.uniform(0.05, 0.11)
            i = int(st * SR)
            u = np.arange(int(d * SR)) / SR
            f0 = rng.uniform(2700, 3900)
            x[i:i + len(u)] += np.sin(2 * np.pi * (f0 * u + 8500 * u * u)) * np.sin(np.pi * u / d)
    elif name == 'breath':         # heavy exhale
        t = tt(0.55)
        nz = rng.standard_normal(len(t))
        x = (smooth(nz, 14) - smooth(nz, 80)) * np.sin(np.pi * t / t[-1]) ** 1.4 * 2.4
        x += 0.30 * (smooth(nz, 40) - smooth(nz, 160)) * np.exp(-((t - 0.2) / 0.16) ** 2)
    elif name == 'sigh':           # swastir nishshash
        t = tt(1.0)
        nz = rng.standard_normal(len(t))
        x = (smooth(nz, 18) - smooth(nz, 110)) * np.sin(np.pi * np.minimum(1, t / 0.95) ** 0.8) ** 1.6 * 2.2
    elif name == 'thap':           # file / desk thump
        t = tt(0.32)
        nz = rng.standard_normal(len(t))
        x = np.sin(2 * np.pi * (88 - 30 * t) * t) * np.exp(-t * 22) + smooth(nz, 36) * 5 * np.exp(-t * 26)
    elif name == 'creak':          # dorja kholar creak
        t = tt(1.25)
        nz = rng.standard_normal(len(t))
        body = (smooth(nz, 26) - smooth(nz, 110)) * 3.0
        f = 150 + 130 * (t / t[-1]) + 22 * np.sin(2 * np.pi * 4.5 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR
        tone = np.sign(np.sin(ph)) * 0.35 + np.sin(2 * ph) * 0.12
        stick = np.abs(np.sin(2 * np.pi * (10 + 5 * t / t[-1]) * t + 0.6 * np.sin(2 * np.pi * 2.3 * t))) ** 5
        x = (tone + body) * stick
        x *= np.minimum(1, t / 0.08) * np.minimum(1, (t[-1] - t) / 0.22)
    elif name == 'chair':          # chair-er chotto creak
        t = tt(0.6)
        nz = rng.standard_normal(len(t))
        f = 230 + 90 * (t / t[-1]) + 15 * np.sin(2 * np.pi * 6 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR
        stick = np.abs(np.sin(2 * np.pi * 13 * t + 0.5 * np.sin(2 * np.pi * 3.1 * t))) ** 4
        x = (np.sign(np.sin(ph)) * 0.3 + (smooth(nz, 20) - smooth(nz, 90)) * 2.6) * stick
        x *= np.sin(np.pi * t / t[-1]) ** 0.7
    elif name == 'click':          # chosma rakha / dorja latch
        t = tt(0.07)
        nz = rng.standard_normal(len(t))
        x = np.sin(2 * np.pi * 3100 * t) * np.exp(-t * 150) + 0.7 * np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 100) + 0.5 * (nz - smooth(nz, 3)) * np.exp(-t * 320)
    elif name == 'ring':           # kan-er high-pitch ringing
        t = tt(3.2)
        x = np.sin(2 * np.pi * 4100 * t) * (0.55 + 0.45 * np.sin(2 * np.pi * 1.7 * t)) + 0.55 * np.sin(2 * np.pi * 6180 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 2.3 * t))
        x *= np.minimum(1, t / 0.6) * np.minimum(1, (t[-1] - t) / 0.9)
    elif name == 'scrape':         # ticket desk-e thela / ghosa
        t = tt(0.38)
        nz = rng.standard_normal(len(t))
        x = (smooth(nz, 7) - smooth(nz, 46)) * np.sin(np.pi * t / t[-1]) ** 0.8 * (0.62 + 0.38 * np.sin(2 * np.pi * 36 * t))
    elif name == 'paper':          # kagoj-er khoskhosh
        t = tt(0.6)
        nz = rng.standard_normal(len(t))
        x = (nz - smooth(nz, 6)) * np.exp(-t * 5) * (0.4 + np.abs(np.sin(2 * np.pi * 23 * t)))
    elif name == 'pen':            # kolom-er achhor
        t = tt(0.24)
        nz = rng.standard_normal(len(t))
        x = (nz - smooth(nz, 4)) * np.sin(np.pi * np.minimum(1, t / t[-1])) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 19 * t)))
    elif name == 'flutter':        # kagoj-er pata ghurche
        t = tt(0.5)
        nz = rng.standard_normal(len(t))
        x = (smooth(nz, 6) - smooth(nz, 50)) * np.sin(np.pi * t / t[-1]) * (0.35 + 0.65 * np.abs(np.sin(2 * np.pi * 11 * t + 0.4)))
    elif name == 'whoosh':
        t = tt(0.95)
        nz = rng.standard_normal(len(t))
        x = (smooth(nz, 8) - smooth(nz, 70)) * np.exp(-((t - 0.38) / 0.22) ** 2) * 2.4
    elif name == 'bass':           # nameplate reveal-er bhari bass hit
        t = tt(1.4)
        nz = rng.standard_normal(len(t))
        sweep = np.sin(2 * np.pi * (44 * t + (86 - 44) * 0.055 * (1 - np.exp(-t * 18))))
        x = sweep * np.exp(-t * 2.6) * (1 - np.exp(-t * 120)) + 0.45 * np.sin(2 * np.pi * 87.3 * t) * np.exp(-t * 5.5)
        x += 0.5 * smooth(nz, 40) * 6 * np.exp(-t * 22)
    elif name == 'glitch':         # 0.2s digital glitch
        t = tt(0.2)
        gate = (np.sin(2 * np.pi * 42 * t) > -0.1).astype(np.float64)
        nz = rng.standard_normal(len(t))
        tri = np.sign(np.sin(2 * np.pi * (1800 + 500 * np.sin(2 * np.pi * 27 * t)) * t))
        x = (0.55 * tri + 0.5 * (nz - smooth(nz, 5))) * gate
        x *= np.minimum(1, t / 0.01) * np.minimum(1, (t[-1] - t) / 0.02)
    elif name == 'sting':          # end transition sting
        t = tt(1.5)
        nz = rng.standard_normal(len(t))
        whoosh = (smooth(nz, 10) - smooth(nz, 90)) * np.exp(-((t - 0.32) / 0.26) ** 2) * 2.0
        x = whoosh.copy()
        for f in (293.66, 440.0, 587.33, 880.0):
            x += 0.2 * np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 3 * t)) * np.exp(-t * 2.2) * np.minimum(1, t / 0.03)
        x += 0.45 * np.sin(2 * np.pi * 880.0 * t) * np.exp(-t * 4.5)
    elif name == 'chime':          # jhonabi logo chime
        t = tt(1.4)
        x = np.zeros_like(t)
        for k, (f, st, d) in enumerate([(1318.5, 0.0, 1.1), (1567.98, 0.11, 1.0), (1975.53, 0.22, 0.95), (2637.0, 0.34, 0.9)]):
            m = t >= st
            u = t[m] - st
            x[m] += (np.sin(2 * np.pi * f * u) + 0.35 * np.sin(2 * np.pi * f * 2.01 * u)) * np.exp(-u * (5.2 - k * 0.4))
    elif name == 'shimmer':        # choto sonali shimmer (halka bell cluster)
        t = tt(1.7)
        x = np.zeros_like(t)
        for k, (f, st) in enumerate([(1318.5, 0.0), (1975.5, 0.07), (2637.0, 0.15), (3322.4, 0.24), (3951.1, 0.34)]):
            m = t >= st
            u = t[m] - st
            x[m] += np.sin(2 * np.pi * f * u) * np.exp(-u * (4.2 - k * 0.3)) * (1 - np.exp(-u * 200))
    elif name == 'drone':          # cliffhanger-er nicha tension drone (8s loop)
        t = tt(8)
        x = 0.5 * np.sin(2 * np.pi * 55 * t) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.5 * t)) \
            + 0.28 * np.sin(2 * np.pi * 82.4 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.33 * t + 1)) \
            + 0.18 * np.sin(2 * np.pi * 110.3 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t + 2)) \
            + 0.25 * smooth(rng.standard_normal(len(t)), 300) * 9
    elif name == 'fold':           # kagoj bhaanj-er mridu shobdo
        t = tt(0.55)
        nz = rng.standard_normal(len(t))
        env = np.exp(-((t - 0.10) / 0.045) ** 2) + 0.7 * np.exp(-((t - 0.30) / 0.06) ** 2) + 0.45 * np.exp(-((t - 0.44) / 0.05) ** 2)
        x = (smooth(nz, 5) - smooth(nz, 44)) * env
    elif name == 'piano':          # mayer line-er jonno naram piano (original, ~11.6s)
        dur = 11.6
        t = tt(dur)
        L = np.zeros_like(t)
        R = np.zeros_like(t)
        # chord progression: Dm - Bb - F - C - Dm - Bb (each ~1.95s)
        chords = [
            (146.83, [293.66, 349.23, 440.0, 523.25]),     # Dm
            (116.54, [233.08, 293.66, 349.23, 440.0]),     # Bb
            (174.61, [261.63, 349.23, 440.0, 523.25]),     # F
            (130.81, [261.63, 329.63, 392.0, 523.25]),     # C
            (146.83, [293.66, 349.23, 440.0, 587.33]),     # Dm
            (116.54, [233.08, 293.66, 349.23, 523.25]),    # Bb
        ]
        span = dur / len(chords)
        step = span / 8.0
        melody = [587.33, 523.25, 440.0, 523.25, 698.46, 587.33, 523.25, 440.0]
        for ci, (bass, arp) in enumerate(chords):
            base_t = ci * span
            for k in range(8):
                st = base_t + k * step
                # bass on beat 1 and 5
                if k in (0, 4):
                    u = t - st
                    m = (u >= 0) & (u < 3.2)
                    uu = u[m]
                    tone = (np.sin(2 * np.pi * bass * uu) + 0.4 * np.sin(2 * np.pi * bass * 2 * uu)) * np.exp(-uu * 1.3) * (1 - np.exp(-uu * 260)) * 0.55
                    L[m] += tone * 0.55
                    R[m] += tone * 0.50
                # arpeggio
                f = arp[[0, 1, 2, 3, 2, 1, 2, 3][k]]
                u = t - st
                m = (u >= 0) & (u < 2.6)
                uu = u[m]
                tone = (np.sin(2 * np.pi * f * uu) + 0.38 * np.sin(2 * np.pi * f * 2 * uu) + 0.16 * np.sin(2 * np.pi * f * 3 * uu) + 0.07 * np.sin(2 * np.pi * f * 4.01 * uu)) \
                    * np.exp(-uu * 2.3) * (1 - np.exp(-uu * 320))
                vel = (0.40 - 0.025 * k) * (1.0 if k % 2 == 0 else 0.82)
                pan = 0.5 + 0.32 * np.sin(k * 1.3 + ci)
                L[m] += tone * vel * (1 - pan * 0.55)
                R[m] += tone * vel * (0.45 + pan * 0.55)
            # melody: soft top line on beats 3 and 7
            for k, idx in ((2, ci % len(melody)), (6, (ci + 3) % len(melody))):
                st = base_t + k * step
                f = melody[idx]
                u = t - st
                m = (u >= 0) & (u < 3.4)
                uu = u[m]
                tone = (np.sin(2 * np.pi * f * uu) + 0.30 * np.sin(2 * np.pi * f * 2 * uu) + 0.08 * np.sin(2 * np.pi * f * 3 * uu)) \
                    * np.exp(-uu * 1.7) * (1 - np.exp(-uu * 260)) * 0.34
                L[m] += tone * 0.5
                R[m] += tone * 0.6
        x = np.stack([L, R], 1)
        x = x.astype(np.float32)
        x /= max(1e-6, float(np.percentile(np.abs(x), 99.6)))
        return x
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


S = {n_: load(n_) for n_ in ['music-sad', 'birds', 'fan', 'tick', 'tock', 'heartbeat', 'breath', 'sigh', 'thap', 'creak', 'chair',  # noqa
                              'click', 'ring', 'scrape', 'paper', 'pen', 'flutter', 'whoosh', 'bass', 'glitch', 'sting',
                              'chime', 'shimmer', 'drone', 'fold', 'piano']}


def put(buf, t, x, gain, fade):
    i = int(t * SR)
    if i >= N or x is None:
        return
    x = x[:N - i].copy()
    f = min(int(fade * SR), len(x) // 2)
    if f:
        x[:f] *= np.linspace(0, 1, f)[:, None]
        x[-f:] *= np.linspace(1, 0, f)[:, None]
    buf[i:i + len(x)] += x * gain


def loop_arr(name, dur):
    x = S.get(name)
    if x is None:
        return None
    n = int(dur * SR)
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
    return out


def one(name, t, gain, seconds=3.0):
    if S.get(name) is not None:
        put(amb, t, S[name][:int(seconds * SR)], gain, 0.08)


def amb_loop(name, s, e, gain, fade=1.0):
    put(amb, s, loop_arr(name, e - s), gain, fade)


# ---- Music ----
# 0-26.74: music-sad ... 26.74-e HATHAT bondho (ticket slow-motion, nistobdhota)
put(music, 0.0, loop_arr('music-sad', 26.74), 0.30, 0.10)
# 29.55-44.15: abar dhimiye ashe
put(music, 29.55, loop_arr('music-sad', 14.6), 0.27, 1.0)
# 44.05-55.68: MAYER KONTHO -> shudhu naram piano
put(music, 44.05, S['piano'], 0.46, 0.35)
# 58.0-62.84: cliffhanger drone
put(music, 58.0, loop_arr('drone', 4.84), 0.24, 0.7)

# ---- Ambience ----
amb_loop('fan', 0.0, 26.74, 0.085, 0.6)       # office/corridor fan
amb_loop('fan', 29.15, 33.2, 0.045, 0.4)      # suspense-e khub nicha
amb_loop('birds', 38.88, 55.66, 0.052, 1.2)   # bahirer bench
amb_loop('fan', 55.68, 62.84, 0.035, 0.4)     # office-e ferot

# ---- One-shot SFX ----
# hook: ghori + heartbeat
one('tick', 0.05, 0.17, 0.09)
one('tock', 0.55, 0.13, 0.09)
one('tick', 1.05, 0.18, 0.09)
one('tock', 1.55, 0.13, 0.09)
one('tick', 2.05, 0.17, 0.09)
one('heartbeat', 0.30, 0.22, 0.78)
one('heartbeat', 1.55, 0.18, 0.78)
# corridor
one('whoosh', 2.62, 0.09, 0.95)
one('thap', 3.15, 0.07, 0.3)
one('thap', 3.72, 0.065, 0.3)
one('thap', 4.28, 0.06, 0.3)
one('thap', 4.84, 0.055, 0.3)
one('creak', 5.02, 0.14, 1.25)
one('click', 6.12, 0.15, 0.07)
# office: sir closes file, Rafi at door panting
one('whoosh', 7.22, 0.08, 0.95)
one('thap', 7.55, 0.27, 0.32)
one('creak', 8.92, 0.16, 1.25)
one('breath', 9.15, 0.13, 0.55)
one('breath', 9.62, 0.11, 0.55)
one('breath', 10.10, 0.10, 0.55)
one('breath', 10.58, 0.09, 0.55)
one('breath', 11.85, 0.06, 0.55)
# exam
one('scrape', 14.00, 0.22, 0.38)
one('paper', 14.28, 0.10, 0.6)
for t_ in (14.62, 15.02, 15.38, 15.74, 16.08):
    one('pen', t_, 0.11, 0.24)
for t_ in (16.82, 17.42, 18.02):
    one('tick', t_, 0.26, 0.09)
for t_ in (16.66, 17.30, 17.80, 18.14, 18.40):
    one('tock', t_, 0.09, 0.09)
one('shimmer', 18.50, 0.07, 1.7)
# probation: chosma rakha + swastir nishshash
one('click', 21.12, 0.22, 0.07)
one('sigh', 21.38, 0.11, 1.0)
# ticket slip + slow-motion fall
one('flutter', 24.18, 0.11, 0.5)
one('whoosh', 24.72, 0.10, 0.95)
one('flutter', 25.35, 0.06, 0.5)
one('thap', 26.72, 0.15, 0.3)
# suspense 1
one('chair', 29.22, 0.16, 0.6)
for t_ in (29.55, 30.25, 30.95, 31.65, 32.35):
    one('heartbeat', t_, 0.23, 0.78)
one('ring', 30.70, 0.055, 3.2)
# sir's question / rafi's answer
one('breath', 33.45, 0.07, 0.55)
one('breath', 34.30, 0.06, 0.55)
one('breath', 35.35, 0.08, 0.55)
# ticket pushed back, Rafi leaves, door click
one('scrape', 36.42, 0.20, 0.38)
one('flutter', 37.12, 0.09, 0.5)
one('click', 38.26, 0.24, 0.07)
one('thap', 38.28, 0.13, 0.3)
one('whoosh', 38.42, 0.12, 0.95)
# bench: ultano
one('whoosh', 41.55, 0.09, 0.95)
one('flutter', 41.92, 0.08, 0.5)
one('shimmer', 42.22, 0.07, 1.7)
one('shimmer', 44.10, 0.06, 1.7)
one('shimmer', 52.30, 0.075, 1.7)
# flashback insert + wet eyes
one('whoosh', 53.52, 0.08, 0.95)
one('whoosh', 54.20, 0.07, 0.95)
# cliffhanger: sob bondho -> heartbeat -> digun -> bass hit
one('heartbeat', 55.80, 0.32, 0.78)
one('heartbeat', 57.58, 0.27, 0.78)
for t_ in (58.10, 58.74, 59.28, 59.70, 60.04):
    one('heartbeat', t_, 0.31, 0.78)
one('bass', 59.55, 0.42, 1.4)
one('glitch', 60.32, 0.16, 0.2)
one('glitch', 62.36, 0.09, 0.2)
one('shimmer', 61.30, 0.085, 1.7)
one('whoosh', 61.20, 0.07, 0.95)
# outro
one('sting', 62.86, 0.32, 1.5)
one('whoosh', 63.05, 0.09, 0.95)
one('chime', 65.32, 0.11, 1.4)
one('chime', 66.26, 0.13, 1.4)
one('fold', 66.92, 0.16, 0.55)
one('shimmer', 67.15, 0.06, 1.7)

# ---- Duck under voice ----
hop = SR // 50
mono = voice.mean(axis=1)
r = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, N, hop)])
talk = np.convolve(np.clip(r / 0.02, 0, 1), np.ones(30) / 30, 'same')
duck = np.interp(np.arange(N), np.arange(len(talk)) * hop, 1 - 0.62 * talk).astype(np.float32)[:, None]

mix = voice + music * duck * MUSIC_VOL + amb * (0.62 + 0.38 * duck) * SFX_VOL
fo = int(0.30 * SR)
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
print(f"reel-6: {lufs} LUFS, peak {peak} dBFS, length {N / SR:.3f}s -> {OUT}")
