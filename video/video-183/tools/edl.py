"""Single source of truth of the edit -> timeline.js / timeline.json, seq.npy (picture positions), silences trimmed like the reference.
M = frame of the client's file (43.03 s, 30 fps). take = the same take in 720p (17 frames shorter: the client slowed M763-840)."""
import json,numpy as np,os
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W=json.load(open(H+'/assets/align.json'))                         # [word, first frame, last frame] CTC-aligned on the client's voice
SEG=[(7,80),(84,127),(131,296),(307,389),(397,443),(451,511),(517,586),(590,682),(688,818),('pause',4),(819,929),(936,1032),(1039,1114),(1121,1166),(1167,1202),(1209,1290)]
M=[]                                                              # output frame -> M (float), audio position
for a,b in SEG:
    if a=='pause':
        k=len(M)-2; M=M[:k]+[817+i*6/10 for i in range(10)]       # M817-822 (silence) played over 10 frames instead of 6: the pause before the name
        skip=822
    else:
        M+= [m for m in range(a,b+1) if not (a==819 and m<=822)]
M=np.array(M,float); N=len(M)
CUT=[450,518,689,763,841,1039,1119,1206]                          # hard cuts already in the take: the picture never shows the frame before one
def pic(m):
    for c in CUT:
        if c-3<=m<c and np.any((M>=c)&(M<c+3)) and not np.any((M>=c-5)&(M<c-3)): m=c
    if m<763: return m
    if m<841: return 763+(m-763)*60/77
    return m-17
P=np.array([pic(m) for m in M])
k=int(np.argmax(M>=763)); P[k:k+7]=[763,764,765,766,767,767.45,768]    # the hand flies up: real frames, no in-betweens
np.save(H+'/out/seq.npy',P)
at=lambda m:int(np.argmax(M>=m-.01))                              # output frame of the source frame m
w={}; 
for i,(x,a,b) in enumerate(W): w.setdefault(x,[]).append(a)
O=[at(round(a)) for _,a,_ in W]
CAP="""doctors have a|new name for|what doomscrolling|does to you|and it's called|popcorn brain|where your brain gets|so used to|the instant stimulation|from scrolling|that real life|starts to feel|slow and boring|everyday life becomes|depressing and\\nunstimulating|so you grab|your phone to|swipe again|but that's why|you can't focus|in school and work|that's why you|can't read any|pages from a|book anymore|and unfortunately|willpower alone|will not work|deleting the apps|will not fix it|when you just|download it again|that's exactly why|we designed this|app WeLockIn|so you|set a timer|and select which app|you want to block|and whatever you|block on your phone|can also be|blocked on your laptop|and when you|try to doomscroll|it simply won't|let you|you get to|keep all of|your apps|but you quit|rotting your brain|so go download|WeLockIn off|the App Store|right now""".split('|')
caps=[];i=0
for c in CAP:
    n=len(c.replace('\\n',' ').split())+2*('WeLockIn' in c); caps.append([O[i],c.replace('\\n','\n')]); i+=n
assert i==len(W),(i,len(W))
caps[0][0]=0
f0=lambda seg:sum(1 for m in M if m<seg)
word=lambda k,n=0:[O[i] for i,(x,_,_) in enumerate(W) if x==k][n]
name=word('app',0)                                               # "app" is written, the card comes 14 frames later (reference: F0756 -> F0770)
P_=dict(P01=0,P02=word('where'),P03=word('that',0),P04=f0(307),P05=f0(397),P06=f0(451),P07=f0(517),P08=f0(590),P09=f0(688),P10=word('when'),P11=word("that's",2),
 P12=name+14,P13=word("set"),P14=f0(936),P15=word('can',0),P16=f0(1039),P17=f0(1121),P18=f0(1209))
ks=list(P_); plans=[[k,P_[k],(P_[ks[j+1]] if j+1<len(ks) else N)] for j,k in enumerate(ks)]
for c in caps:                                                    # captions change with the picture when they are within 2 frames
    for _,a,_ in plans:
        if abs(c[0]-a)<=3 and a: c[0]=a
caps=[[c[0],caps[j+1][0] if j+1<len(caps) else N,c[1]] for j,c in enumerate(caps)]
EV=dict(set=word('set'),timer=word('timer'),select=word('select'),toBlock=word('block',0),phone=word('phone',1),laptop=word('laptop'),doom=word('doomscroll'),simply=word('simply'),wont=word("won't",0),keep=word('keep'),apps=word('apps',1),quit=word('quit'),rot=word('rotting'),download=word('download',1),store=word('store'),now=word('now'))
T=dict(fps=30,frames=N,plans=plans,caps=caps,ev=EV,M=[round(float(x),3) for x in M])
json.dump(T,open(H+'/out/timeline.json','w'))
open(H+'/timeline.js','w').write('// written by tools/edl.py: do not edit by hand. Frames at 30 fps.\nexport const FPS=30,FRAMES=%d;\nexport const PLANS=%s;\nexport const CAPS=%s;\nexport const EV=%s;\n'%(N,json.dumps(plans),json.dumps(caps,ensure_ascii=False),json.dumps(EV)))
if __name__=='__main__':
    print(N,round(N/30,2)); print([(k,a,b-a) for k,a,b in plans]); print(EV)
    print([(c[0],c[1]-c[0],c[2]) for c in caps]); d=np.diff(P); print('picture jumps',[(i+1,round(float(x),1)) for i,x in enumerate(d) if x>1.6 or x<0])
