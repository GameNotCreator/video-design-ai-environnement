"""video-180, 181, 182: three orders of the same take. Cuts sit in the measured silences; natural pauses are kept (0.2 to 0.4 s), speed is never changed.
usage: tl.py <take.mp4> <out dir>   -> <out>/timeline.json (segments, frame map, words) and <out>/<id>.wav"""
import json, subprocess, sys, numpy as np, soundfile as sf
SR = 48000; take, out = sys.argv[1:3]
S = dict(name=(.22, 4.30), used=(4.36, 10.02), focus=(15.02, 17.18), book=(17.18, 19.62), will=(19.68, 22.88), app=(25.42, 27.45), set=(27.45, 30.52),
         laptop=(30.62, 33.94), wont=(34.02, 36.72), keep=(36.78, 39.62), cta=(39.66, 42.45), name2=(2.76, 4.32), grab=(13.20, 14.98), power=(20.67, 22.90), delete=(22.90, 25.42), wont2=(34.255, 36.72))
CUT = {'180': 'name used focus book will app set laptop wont keep cta'.split(),
       '181': 'book name2 used grab will delete app set wont keep cta'.split(),
       '182': 'wont2 power delete app set laptop keep cta'.split()}
RAW = """Doctors 0.28 have .48 a .74 new .84 name .98 for 1.2 what 1.38 doomscrolling 1.54 does 2.0 to 2.3 you, 2.5 and 2.83 it's 2.92 called 3.04 popcorn 3.32 brain, 3.62
where 4.44 your 4.5 brain 4.62 gets 4.84 so 5.0 used 5.3 to 5.54 the 5.68 instant 5.84 stimulation 6.12 from 6.68 scrolling 6.96 that 7.36 real 7.7 life 7.98 starts 8.24 to 8.46 feel 8.67 slow 8.82 and 9.24 boring. 9.46
so 13.28 you 13.38 grab 13.48 your 13.66 phone 13.82 to 14.04 swipe 14.16 again. 14.32
But 15.08 that's 15.18 why 15.38 you 15.48 can't 15.62 focus 15.88 in 16.12 school 16.36 and 16.56 work. 16.74 That's 17.28 why 17.44 you 17.54 can't 17.66 read 17.94 any 18.06 pages 18.32 from 18.6 a 18.78 book 18.9 anymore. 19.1
And 19.74 unfortunately, 19.84 willpower 20.71 alone 21.2 will 21.66 not 22.02 work. 22.3 Deleting 22.98 the 23.24 apps 23.4 will 23.64 not 23.82 fix 24.02 it 24.24 when 24.42 you 24.52 just 24.6 download 24.74 it 25.02 again. 25.14
That's 25.45 exactly 25.6 why 25.94 we 26.12 designed 26.22 this 26.46 app, 26.6 WeLockIn. 26.9 So 27.47 you 27.62 set 27.86 a 28.04 timer 28.16 and 28.62 select 28.74 which 29.1 app 29.38 you 29.7 want 29.84 to 29.98 block. 30.06
And 30.71 whatever 30.8 you 31.02 block 31.18 on 31.44 your 31.58 phone 31.76 can 32.06 also 32.3 be 32.62 blocked 32.8 on 33.08 your 33.22 laptop. 33.36
And 34.12 when 34.22 you 34.32 try 34.42 to 34.58 doomscroll, 34.7 it 35.52 simply 35.62 won't 35.9 let 36.2 you. 36.34 You 36.87 get 36.96 to 37.06 keep 37.18 all 37.34 of 37.58 your 37.7 apps, 37.84 but 38.41 you 38.5 quit 38.62 rotting 38.78 your 39.08 brain. 39.2
So 39.74 go 39.86 download 40.02 WeLockIn 40.32 off 40.98 the 41.2 App 41.34 Store 41.5 right 41.76 now. 42.0""".split()
W = [(RAW[i], float(RAW[i + 1])) for i in range(0, len(RAW), 2)]
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', take, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
T = {}
for k, names in CUT.items():
    t = 0; A = []; M = []; segs = []; words = []
    for n in names:
        a, b = S[n]; nf = round((b - a) * 30); d = nf / 30; x = v[int(a * SR):int(a * SR) + round(d * SR)].copy(); e = int(.01 * SR); x[:e] *= np.linspace(0, 1, e); x[-e:] *= np.linspace(1, 0, e)
        A.append(x); M += [min(1273, round(a * 30) + i) for i in range(nf)]; segs.append([n, round(t, 3), round(t + d, 3)])
        ws = [q for q in W if a - .04 <= q[1] < b - .05]
        for i, (w, q) in enumerate(ws):
            nx = ws[i + 1][1] if i + 1 < len(ws) else b - .1
            words.append([w[0].upper() + w[1:] if i == 0 and n in ('wont2', 'power', 'name2', 'grab') else w, round(t + max(0, q - a), 3), round(t + nx - a, 3)])
        t += d
    T[k] = dict(end=round(t, 4), frames=len(M), segs=segs, words=words, map=M); sf.write(f'{out}/{k}.wav', np.concatenate(A), SR); print(k, round(t, 2), 's', ' '.join(f'{n}:{a:.2f}' for n, a, b in segs))
json.dump(T, open(f'{out}/timeline.json', 'w'))
