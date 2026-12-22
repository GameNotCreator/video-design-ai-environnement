"""sound cues and subtitles of video-167 v2 from tl.json (run from the repo root)"""
import json
J=json.load(open('/tmp/claude-0/s/316158959075/scratchpad/mix/tl.json'));A={s[0]:s[2] for s in J['segs']};E=J['end']
def W(w,k=0): return [x for x in J['words'] if x[0].lower().startswith(w)][k][1]
pc=W('popcorn');f=[[0,'pop',.7]]
f+=[[round(pc+i/22*2,3),'pop',.45+.2*(i%3==0)] for i in range(8)]+[[pc,'thud',.8]]
f+=[[round(W('instant')-.2+i/5,3),'pop',.35] for i in range(6)]+[[W('that')-.02,'whoosh',.4],[W('feel'),'leave',.5],[W('grab')-.05,'whoosh',.5]]
f+=[[A[k]-.02,'whoosh',.65] for k in('every','focus','finals','will','sched')]
f+=[[W('minutes')-.1,'click',.7],[W('then'),'click',.8],[W('lies')-.03,'thud',.9],[A['finals']+.15,'pop',.6],[W('study'),'thud',.6],[W('never'),'flap',.6],[A['book'],'pop',.35],[A['book']+.4,'ticks',.45],[W('willpower'),'leave',.6],[A['delete'],'pop',.35],[W('apps')+.1,'pop',.8],[W('download')-.1,'ticks',.4],[W('again',1),'ding',.5],
 [W('welockin')-.12,'pop',.7],[A['sched']+1,'pop',.35],[A['time'],'switch',.6],[W('block',1),'lock',1.2],[A['nego'],'pop',.7],[A['nego']+.22,'stamp',.8],[W('welockin',1)-.1,'pop',.7],[E,'pluck',.9],[E+.3,'thud',.5]]
json.dump({"dur":round(J['frames']/30+3.6,4),"end":round(E,4),"reveal":round(A['sched'],3),"voice":"assets/voice_v2.m4a","out":"out/mix.wav","music":{"id":"client-do-not-disturb","drop":45.01,"gain":1.0},"sfx":sorted([[round(t,3),n,g] for t,n,g in f])},open('video/video-167/sound_v2.json','w'),indent=1)
g=[];cur=[]
for x in J['words']:
    cur.append(x)
    if len(cur)>=7 or x[0][-1] in '.,?!': g.append(cur);cur=[]
ft=lambda t:f"{int(t//3600):02}:{int(t//60%60):02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
open('video/video-167/output/subtitles_en_v2.srt','w').write('\n'.join(f"{i+1}\n{ft(q[0][1])} --> {ft(q[-1][2])}\n{' '.join(w[0] for w in q)}\n" for i,q in enumerate(g)))
