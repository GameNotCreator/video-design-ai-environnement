#!/usr/bin/env python3
"""Sépare la voix du reste, puis (option) chaque personne qui parle.
usage : separer_voix.py ref.wav dossier [--personnes 2 | --personnes auto] [--mots mots.json]
Écrit voix.wav, fond.wav (musique et bruits) ; avec --personnes : voix_A.wav, voix_B.wav… et personnes.json [[personne, début, fin], …].
Installer : pip install "audio-separator[cpu]" ; pour --personnes : pip install sherpa-onnx. Modèles téléchargés au premier usage."""
import argparse, glob, json, os, subprocess, sys, tarfile, urllib.request, wave
import numpy as np
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('e'); a.add_argument('d'); a.add_argument('--personnes'); a.add_argument('--mots'); a.add_argument('--modeles', default=os.path.expanduser('~/.cache/separation')); A = a.parse_args(); os.makedirs(A.d, exist_ok=True); os.makedirs(A.modeles, exist_ok=True)
MDX = 'UVR-MDX-NET-Inst_HQ_3.onnx'
def lit(f, r, c=1): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vn', '-ac', str(c), '-ar', str(r), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
def ecrit(f, x, r=48000): w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(r); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
def prend(u, f):
    if not os.path.exists(f):
        print('téléchargement', os.path.basename(f))
        try: urllib.request.urlretrieve(u, f + '.part'); os.rename(f + '.part', f)
        except OSError as e: sys.exit(f'✗ modèle inaccessible ({e}) : {u}\n  Le télécharger ailleurs et le poser dans {A.modeles}')
    return f
v, fo = os.path.join(A.d, 'voix.wav'), os.path.join(A.d, 'fond.wav')
if not (os.path.exists(v) and os.path.getmtime(v) > os.path.getmtime(A.e)):
    try: from audio_separator.separator import Separator
    except ImportError: sys.exit('✗ pip install "audio-separator[cpu]"')
    S = Separator(output_dir=A.d, model_file_dir=A.modeles, output_format='WAV', log_level=40)
    try: S.load_model(MDX); S.separate(A.e, {'Vocals': 'brutvoix', 'Instrumental': 'brutfond'})
    except Exception as e: sys.exit(f'✗ séparation impossible : {str(e)[:300]}')
    for s, o in (('brutvoix', v), ('brutfond', fo)): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(A.d, s + '.wav'), '-ar', '48000', '-c:a', 'pcm_s16le', o], check=True); os.remove(os.path.join(A.d, s + '.wav'))
x, y, z = lit(v, 48000), lit(fo, 48000), lit(A.e, 48000); db = lambda s: 10 * np.log10(np.mean(s * s) + 1e-12); n = min(map(len, (x, y, z))); print(f'voix {db(x):.1f} dB, fond {db(y):.1f} dB, écart de reconstruction {db(z[:n] - x[:n] - y[:n]) - db(z):.0f} dB (plus bas = mieux)')
if db(y) < db(x) - 30: print('! presque aucun fond : la vidéo est une voix seule, garder ref.wav tel quel')
if A.personnes:
    try: import sherpa_onnx as so
    except ImportError: sys.exit('✗ pip install sherpa-onnx')
    G = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/'; sg = os.path.join(A.modeles, 'sherpa-onnx-pyannote-segmentation-3-0', 'model.onnx')
    if not os.path.exists(sg): t = prend(G + 'speaker-segmentation-models/sherpa-onnx-pyannote-segmentation-3-0.tar.bz2', os.path.join(A.modeles, 'seg.tar.bz2')); tarfile.open(t).extractall(A.modeles, filter='data')
    em = prend(G + 'speaker-recongition-models/3dspeaker_speech_eres2net_base_sv_zh-cn_3dspeaker_16k.onnx', os.path.join(A.modeles, 'empreinte.onnx')); N = -1 if A.personnes == 'auto' else int(A.personnes)
    K = so.OfflineSpeakerDiarization(so.OfflineSpeakerDiarizationConfig(segmentation=so.OfflineSpeakerSegmentationModelConfig(pyannote=so.OfflineSpeakerSegmentationPyannoteModelConfig(model=sg)), embedding=so.SpeakerEmbeddingExtractorConfig(model=em), clustering=so.FastClusteringConfig(num_clusters=N, threshold=.75), min_duration_on=.25, min_duration_off=.4)); R = [[s.speaker, s.start, s.end] for s in K.process(lit(v, K.sample_rate)).sort_by_start_time()]
    if not R: sys.exit('✗ aucune voix trouvée')
    noms = {}; [noms.setdefault(s, chr(65 + len(noms))) for s, *_ in R]; R = [[noms[s], round(b, 2), round(c, 2)] for s, b, c in R]
    if A.mots:   # chaque mot va à une seule personne, on ne coupe jamais au milieu d'un mot
        M = json.load(open(A.mots, encoding='utf-8')); pers = lambda m: max(R, key=lambda r: (min(m[2], r[2]) - max(m[1], r[1]), -abs((m[1] + m[2]) / 2 - (r[1] + r[2]) / 2)))[0]; Q = []
        for m in M:
            p = pers(m)
            if Q and Q[-1][0] == p and m[1] - Q[-1][2] < 1: Q[-1][2] = m[2]; Q[-1][3] += ' ' + m[0]
            else: Q.append([p, m[1], m[2], m[0]])
        R = Q
    json.dump(R, open(os.path.join(A.d, 'personnes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0); k = 960
    for p in sorted({r[0] for r in R}):
        g = np.zeros(len(x), np.float32); [g.__setitem__(slice(max(0, int((r[1] - .05) * 48000)), int((r[2] + .08) * 48000)), 1) for r in R if r[0] == p]; g = np.convolve(g, np.ones(k) / k, 'same'); ecrit(os.path.join(A.d, f'voix_{p}.wav'), x * g); print(f"personne {p} : {sum(r[2] - r[1] for r in R if r[0] == p):.1f} s" + (' : « ' + next(r[3] for r in R if r[0] == p)[:60] + ' »' if A.mots else ''))
