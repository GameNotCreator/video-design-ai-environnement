"""bake3.py <id>_<lang>: light of the v2 sets on the dubbed, re-dressed clip -> v2/fr/<key>/p%05d.webp, b%05d.jpg (film order)"""
import sys,re
S='/tmp/claude-0/s/316158959075/scratchpad/';key=sys.argv[1];n=key.split('_')[0]
s=open(S+'v2/bake.py').read()
s=s.replace("n=sys.argv[1];every=int(sys.argv[2]) if len(sys.argv)>2 else 1",f"n='{n}';KEY='{key}';every=int(sys.argv[2]) if len(sys.argv)>2 else 1")
s=s.replace("O=S+f'v2/fr/{n}/'","O=S+f'v2/fr/{KEY}/'").replace("fm=json.load(open(S+f'v2/{n}_map.json'))","JJ=json.load(open(S+f'v3/dub/{KEY}.json'));SRC=JJ['map'];KN=JJ['knots'];fm=list(range(len(SRC)))")
s=s.replace("rd(S+f'cut/{n}.mp4','rgb24',(W,H),3)","rd(S+f'v3/vid/{KEY}.mp4','rgb24',(W,H),3)").replace("rd(S+f'mat/{n}_a.mp4','gray',(W,H),1)","mattes()").replace("t=o/30;","t=float(np.interp(o/30,[k[0] for k in KN],[k[1] for k in KN]));")
s=s.replace("inv={}\n","""def mattes():
    A=[np.asarray(Image.fromarray(a).resize((540,960),Image.BILINEAR)) for a in rd(S+f'mat/{n}_a.mp4','gray',(540,960),1)]
    for x in SRC: yield np.asarray(Image.fromarray(A[min(len(A)-1,int(round(x)))]).resize((W,H),Image.BICUBIC))
inv={}
""",1)
assert "S+f'cut" not in s
exec(compile(s,'bake3','exec'))
import subprocess  # stray pieces of the matte (a hand, a bit of wall) are taken out before the render
print(subprocess.run([S+'v3/.mp/bin/python',S+'v3/clean.py',key],capture_output=True,text=True).stdout.strip(),flush=True)
