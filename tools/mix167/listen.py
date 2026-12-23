import numpy as np;L=np.load('/tmp/claude-0/s/316158959075/scratchpad/mix/lm.npy')
h=np.linalg.norm(L[:,152,:2]-L[:,10,:2],axis=1)+1e-6;m=np.linalg.norm(L[:,14,:2]-L[:,13,:2],axis=1)/h;e=(np.linalg.norm(L[:,159,:2]-L[:,145,:2],axis=1)+np.linalg.norm(L[:,386,:2]-L[:,374,:2],axis=1))/2/h
C=[0,283,633,899,1051];r=[]
for w in (14,20,30):
    for i in range(1,1051-w):
        if any(i<c<i+w for c in C): continue
        r.append((m[i:i+w].max()*1.0+max(0,.055-e[i:i+w].min())*2,w,i,round(m[i:i+w].max(),3),round(e[i:i+w].min(),3)))
    print(w,sorted([q for q in r if q[1]==w])[:6])
print(np.percentile(e,[5,25,50,75]).round(3),np.percentile(m,[5,25,50,75]).round(3))
