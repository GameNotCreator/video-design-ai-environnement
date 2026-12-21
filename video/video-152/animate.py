import ctypes as ct,time,sys,subprocess,json
from motion import *
cv2.setNumThreads(1)
lib=ct.CDLL('./out/stage.so')
ptr=ct.c_void_p
lib.render.argtypes=[ct.c_int,ct.c_int,ptr,ptr,ct.c_int,ptr,ptr,ct.c_int,ct.c_int,ptr]
lib.render.restype=None
rig=np.load('out/rig.npz')
tex=cv2.imread('assets/portrait.png')
patches=[rig['patch0'],rig['patch1']]
mesh,shapes=rig['mesh'],rig['deltas']
uv=np.zeros((480,270,2),'f')
def frame(f,w=1080):
    mouth,eye,traj=action(f)
    for pair,reg,amount in zip(patches,RECT,(mouth,eye)):
        x,y,X,Y=reg
        tile=tex[y:Y,x:X]
        idx=np.nonzero(amount>.003)[0]
        if len(idx)==1:tile[:]=pair[idx[0]]
        else:
            a,b=idx[:2]
            cv2.addWeighted(pair[a],amount[a],pair[b],amount[b],0,dst=tile)
            for i in idx[2:]:cv2.addWeighted(tile,1,pair[i],amount[i],0,dst=tile)
    weights=np.concatenate((mouth,eye)).astype('f')
    uv.fill(-1)
    lib.render(mesh.shape[1],mesh.shape[0],mesh.ctypes.data,shapes.ctypes.data,len(weights),
               weights.ctypes.data,traj.ctypes.data,uv.shape[1],uv.shape[0],uv.ctypes.data)
    if uv.min()<-23:raise ValueError(f)
    if (uv[:,:,1]==-1).sum()>1:raise ValueError(('missing',f,(uv[:,:,1]==-1).sum()))
    mapping=cv2.resize(uv,(w,w*16//9),interpolation=cv2.INTER_LINEAR)
    return cv2.remap(tex,mapping,None,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT_101)
def test():
    a=time.time()
    times=[.05,.33,.46,.79,1.41,1.69,2.25,4.85,5.22,6.33,7.4,8.66,9.3,9.63,11.12,12.51,14.84,16.84,19.37,20.01,21.26,22.33,23.47,23.83]
    pics=[]
    for t in times:
        p=frame(round(60*t))
        pics.append(cv2.resize(p[520:1200,200:880],(278,278),interpolation=cv2.INTER_AREA))
        if t in [.05,.33,2.25,8.66,9.3,12.51,16.84,21.26,23.83]:
            cv2.imwrite(f'stills/{t}.jpg',cv2.resize(p,(504,896),interpolation=cv2.INTER_AREA),[1,96])
    print('t/frame',(time.time()-a)/len(times))
    cv2.imwrite('stills/heads.jpg',np.vstack([np.hstack(pics[i:i+6]) for i in range(0,len(pics),6)]),[1,95])
if __name__=='__main__':test()
