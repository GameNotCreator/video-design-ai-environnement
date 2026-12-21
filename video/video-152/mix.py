"""Mix the single French take without changing its timing.

Usage: python mix.py fr
Read out/voix/fr.{wav,json}. Write out/mix_fr.wav (48 kHz stereo).
Check AAC true peak and integrated loudness in memory, without saving an
additional audio file. Requires NumPy, SciPy and FFmpeg.
"""
from pathlib import Path
import json
import re
import subprocess
import sys

import numpy as np
from scipy.io import wavfile
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from scipy.signal import butter, resample_poly, sosfilt

OUT = Path(__file__).resolve().parent / 'out'
RATE = 48000


def db(x):
    return 10 ** (x / 20)


def band(x, freq, kind, order=2):
    return sosfilt(butter(order, freq, fs=RATE, btype=kind, output='sos'), x)


def level(x, target):
    return x * (db(target) / max(1e-9, np.sqrt(np.mean(x * x))))


def room_voice(x):
    # Kokoro can put some energy into sibilants. Tame only strong fricatives.
    x = band(x, 76, 'highpass')
    hiss = band(x, 5400, 'highpass')
    energy = uniform_filter1d(hiss ** 2, int(.016 * RATE))
    x -= hiss * (.30 * energy / (energy + db(-26) ** 2))
    stereo = np.repeat(x[:, None], 2, axis=1)
    # Short, quiet reflections, as in a small, furnished room.
    dull = band(x, 3400, 'lowpass')
    for ms, left, right in [(6.3, .045, .023), (9.8, .022, .043),
                            (17.7, -.023, -.020), (28.1, .010, .019),
                            (33.4, .013, .008), (48.6, -.007, -.010)]:
        delay = round(RATE * ms / 1000)
        stereo[delay:] += dull[:-delay, None] * [left, right]
    return stereo


def room_tone(n):
    # A trace of air from the room keeps the comic pause audible.
    rng = np.random.default_rng(152)
    air = band(rng.standard_normal(n), [92, 1020], 'bandpass')
    diffuse = band(rng.standard_normal(n), [200, 1800], 'bandpass')
    mid, side = level(air, -57), level(diffuse, -63)
    return np.column_stack([mid + side, mid - side])


def limit(x, ceiling):
    # Stereo-linked gain envelope. A smoothed look-ahead attenuates only
    # peaks, without adding latency to the phoneme-aligned recording.
    envelope = np.max(abs(x), axis=1)
    peak = maximum_filter1d(envelope, size=1921, origin=480)
    gain = np.minimum(1, db(ceiling) / np.maximum(peak, 1e-8))
    for _ in range(2):
        gain = uniform_filter1d(gain, size=401, origin=70)
    return x * gain[:, None]


def measure(pcm):
    ffmpeg = ['ffmpeg', '-hide_banner', '-nostats', '-threads', '1']
    aac = subprocess.run(
        ffmpeg + ['-f', 's16le', '-ar', str(RATE), '-ac', '2', '-i', '-',
                  '-c:a', 'aac', '-b:a', '192k', '-f', 'adts', '-'],
        input=pcm.tobytes(), capture_output=True, check=True)
    report = subprocess.run(
        ffmpeg + ['-f', 'aac', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        input=aac.stdout, capture_output=True, check=True)
    summary = report.stderr.decode().rsplit('Summary:', 1)[-1]
    return tuple(float(re.search(label+r':\s+([-\d.]+)', summary).group(1))
                 for label in ('I', 'Peak'))


def render():
    src = OUT / 'voix' / 'fr'
    info = json.loads(src.with_suffix('.json').read_text())
    rate, raw = wavfile.read(src.with_suffix('.wav'))
    assert raw.dtype == np.int16 and raw.ndim == 1
    x = resample_poly(raw.astype(float)/32768, RATE, rate)
    assert abs(len(x) - RATE * info['duration']) <= 1
    mix = room_voice(x) + room_tone(len(x))
    for end, duration in [(mix, .015), (mix[::-1], .12)]:
        length = round(RATE * duration)
        end[:length] *= np.sin(np.linspace(0, np.pi/2, length))[:, None] ** 2
    gain, ceiling = 1.2, -2.45
    for _ in range(5):
        y = limit(mix * db(gain), ceiling)
        assert np.max(abs(y)) < 1
        pcm = np.rint(y * 32767).astype('<i2')
        loudness, peak = measure(pcm)
        print(f'FR {len(x)/RATE:.4f} s  AAC {loudness:.1f} LUFS  {peak:.1f} dBTP', flush=True)
        if peak <= -1.6 and abs(loudness + 14) <= .11:
            wavfile.write(OUT / 'mix_fr.wav', RATE, pcm)
            return
        if peak > -1.6:
            ceiling -= peak + 1.95
        gain += -14 - loudness
    raise RuntimeError('Check audio levels for the French voice track')


if __name__ == '__main__':
    if sys.argv[1:] not in ([], ['fr']):
        raise SystemExit('Usage: python mix.py fr')
    render()
