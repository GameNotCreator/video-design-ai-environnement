"""v2 timeline: phrases re-ordered and re-timed -> new words, frame map, voice. Writes tools/remotion/src/ugc2/timeline.json"""
import json,subprocess,os,re
S=os.environ['UGC2_WORK']+'/';R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
W=json.load(open(R+'tools/remotion/src/ugc/words.json'))
# (name, start of first word, end of last word) in v1 time; order = new edit; sp = speaking speed
E={
'153':(1.05,[('tik',2.6,4.26),('seule',4.26,5.42),('partiels',0,2.6),('potes',5.42,7.7),('choisis',8.04,9.54),('craques',9.82,13.42),('notif',13.84,15.46),('aidee',15.84,17.08),('cta',17.36,18.72)]),
'154':(1.06,[('combien',22.56,24.56),('plains',0,2.54),('ecran',2.74,4.64),('largement',4.82,6.24),('app',6.5,8.76),('select',9.04,11.5),('temps',11.86,13.16),('impossible',13.46,15.56),('tester',20.58,21.9)]),
'155':(1.04,[('disc',4.14,5.42),('access',5.68,6.78),('told',0,3.72),('start',7.12,8.64),('cage',8.94,13.34),('cant',13.74,16.02),('mine',16.26,17.36),('cta',18.0,19.64)]),
'156':(1.05,[('every',4.06,6.96),('lies',7.22,7.54),('finals',0,3.88),('sched',7.9,10.08),('time',10.32,12.62),('nego',13.16,13.86),('cta',14.32,16.24)]),
'157':(1.03,[('cheat',16.16,18.12),('tonight',0,2.78),('ten',2.94,6.44),('weak',6.66,8.76),('block',9.12,15.8),('cta',18.3,21.22)]),
'158':(1.05,[('top',15.76,17.82),('first',0,4.48),('pers',4.96,5.9),('adds',6.32,10.46),('climb',12.66,15.36),('counts',10.78,12.22),('help',20.9,21.96),('cta',18.34,20.54)]),
'159':(1.05,[('leo',11.96,15.04),('lib',0,3.58),('tik',4.08,5.4),('group',5.86,8.06),('same',9.5,11.56),('two',15.36,17.68),('cta',18.02,20.84)]),
}
CAP={('153','tik'):None}
O={}
for n,(sp,segs) in E.items():
    ws=W[n];dur={'153':18.9,'154':24.7333,'155':19.9333,'156':16.5333,'157':21.4667,'158':22.2,'159':21.2}[n]
    t=0;words=[];fm=[];sg=[];fg='';la=''
    for i,(name,a,b) in enumerate(segs):
        prev=max([w[2] for w in ws if w[2]<=a+.011] or [0]);nx=min([w[1] for w in ws if w[1]>=b-.011] or [dur])
        A=max(0,a-min(.06,(a-prev)/2));B=min(dur-.04,b+min(.13,max(0,(nx-b)/2)))
        nf=round((B-A)/sp*30);T=nf/30
        fm+=[round((A+k/30*sp)*30) for k in range(nf)]
        for w in ws:
            if w[1]>=a-.011 and w[2]<=b+.011: words.append([w[0],round(t+(w[1]-A)/sp,3),round(t+(w[2]-A)/sp,3)])
        sg.append([name,round(t,3),round(t+T,3)]);t+=T
        fg+=f"[0:a]atrim=start={A:.4f}:end={B:.4f},asetpts=PTS-STARTPTS,aresample=48000,atempo={sp},apad=whole_dur={T:.5f},atrim=duration={T:.5f},afade=t=in:d=0.01,afade=t=out:st={T-.02:.4f}:d=0.02[a{i}];";la+=f'[a{i}]'
    # sentence starts read as such
    O[n]=dict(end=round(t,4),segs=sg,words=words,frames=len(fm));json.dump(fm,open(S+f'v2/{n}_map.json','w'))
    v=S+f'vc/{n}.wav'
    if os.path.exists(v): subprocess.run(['ffmpeg','-y','-v','error','-i',v,'-filter_complex',fg+la+f'concat=n={len(segs)}:v=0:a=1[a]','-map','[a]','-c:a','pcm_s16le',S+f'v2/{n}.wav'],check=True)
    print(n,round(t,2),len(fm),' '.join(f'{x[0]}@{x[1]:.2f}' for x in sg),'| voice' if os.path.exists(v) else '| (no voice yet)')
    print('   ',' '.join(f'{w[0]}@{w[1]:.2f}' for w in words))
os.makedirs(R+'tools/remotion/src/ugc2',exist_ok=True);json.dump(O,open(R+'tools/remotion/src/ugc2/timeline.json','w'),ensure_ascii=False)
