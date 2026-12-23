"""Calibrate expression textures and a personalized 3D face surface."""
from pathlib import Path
import cv2,numpy as np
from scipy.spatial import Delaunay
from scipy.interpolate import LinearNDInterpolator
from scipy.ndimage import gaussian_filter
cv2.setNumThreads(1)
LIPS=['rest','M','shut','I','E','A','O','U','F','smile']
EYES=['rest','blink','half','up','squint','glance']
RECT=[(355,741,701,991),(298,477,730,741)]
def blend(a,b,x):
    u=np.clip((x-a)/(b-a),0,1)
    return u*u*(3-2*u)
def bake():
    from track import face,imagecoord
    from sculpt import mat
    photo=cv2.imread('assets/portrait.png')
    pics={k:cv2.imread('out/poses/'+k+'.png') for k in set(LIPS+EYES)}
    measured={k:imagecoord(face(p)) for k,p in pics.items()}
    # Use the geometry of the student's face as the neutral skeleton.
    base=measured['rest'].copy()
    Y,X=np.mgrid[-20:1696:4,-20:965:4].astype('f')
    # Fill the back of the head and skull outside the tracked 468 vertices.
    shell=np.array([[305,390,125],[372,314,80],[477,266,65],[590,283,85],
                    [660,347,132],[704,458,201],[741,646,215],[709,836,170],
                    [634,956,162],[544,1008,137],[467,964,138],[375,896,156],
                    [325,785,189],[281,684,200],[269,541,173],[476,421,1],
                    [391,481,-19],[578,447,-5],[651,552,34],
                    [448,388,12],[524,363,28],[410,220,150],[510,160,180],
                    [465,138,213],[351,250,140],[277,482,160]],float)
    full=np.r_[base,shell]
    depth=LinearNDInterpolator(full[:,:2],full[:,2],fill_value=170)(X,Y)
    depth=gaussian_filter(depth,2.7)
    def ell(x,y,rx,ry):return ((X-x)/rx)**2+((Y-y)/ry)**2
    skull=np.minimum.reduce([ell(480,494,275,300),ell(480,287,177,144),ell(510,637,217,276),ell(533,755,185,228)])
    head=blend(1.69,.76,skull)
    dress=blend(765,1030,Y+.30*(460-X))*blend(1.75,.96,ell(376,1440,600,600))
    body=np.maximum(dress,head)*blend(1780,1140,Y)
    jaw=blend(889,960,Y+.095*(X-525))*blend(1130,965,Y)*blend(1.2,.32,ell(543,947,142,150))
    mesh=np.stack([X,Y,depth,head,body,jaw],-1).astype('f')
    tri=Delaunay(base[:,:2])
    layers={'mesh':mesh}
    delta=[]
    # Project the camera texture from every expression onto a common UV atlas.
    # Preserve independent eyelid, eyebrow, lip and jaw movement on each mesh.
    for channel,names in enumerate((LIPS,EYES)):
        x1,y1,x2,y2=RECT[channel]
        yy,xx=np.mgrid[y1:y2,x1:x2].astype('f')
        dest=photo[y1:y2,x1:x2].astype('f')
        xy=np.stack([xx,yy],axis=-1)
        at=cv2.transform(xy,mat(512))
        if channel==0:
            r=np.hypot((at[:,:,0]-262)/87,(at[:,:,1]-376)/60)
            mask=blend(.99,.65,r)
        else:
            r=np.minimum(*[np.hypot((at[:,:,0]-cx)/68,(at[:,:,1]-244)/63) for cx in (210,311)])
            mask=blend(1,.65,r)
        mask*=blend(0,13,np.minimum.reduce([xx-x1,x2-1-xx,yy-y1,y2-1-yy]))
        samples=[]
        for key in names:
            dev=measured[key]-base
            # Reject rigid tracking drift. Interpolate local muscle offsets.
            outside=[6,197,195,5,168,127,356] if channel==0 else [1,98,327,13,14,152]
            dev-=np.median(dev[outside],axis=0)
            if channel==0:
                dev*= (blend(767,817,base[:,1])*blend(969,909,base[:,1])*blend(162,95,abs(base[:,0]-528)))[:,None]
            else:
                dev*=(blend(735,683,base[:,1]))[:,None]
            dev[:,2]*=.52
            surf=LinearNDInterpolator(tri,dev,fill_value=0)(X,Y)
            surf=gaussian_filter(surf,(.78,.78,0)).astype('f')
            duv=cv2.remap(surf,(xx+20)/4,(yy+20)/4,cv2.INTER_CUBIC)
            uv=cv2.transform(xy+duv[:,:,:2],mat(512))
            texture=cv2.remap(pics[key],uv,None,cv2.INTER_CUBIC).astype('f')
            # Match the camera's white balance and preserve fine skin detail.
            hi=texture-cv2.GaussianBlur(texture,(0,0),1.7)
            texture+=hi*.45
            texture=texture*mask[...,None]+dest*(1-mask[...,None])
            if channel==0:
                amt={'U':.245,'O':.17,'A':.045,'I':-.02,'smile':-.024}.get(key,0)
                fall=blend(1.24,.42,np.hypot((X-529)/152,(Y-854)/94))
                surf[:,:,0]-=amt*(X-529)*fall
                surf[:,:,2]-=amt*44*fall
                if key in ('U','O'):
                    # Contract the corners and purse both lips around the oral aperture.
                    cy=854-.117*(X-529)
                    s=1 if key=='U' else .61
                    surf[:,:,0]-=.18*s*(X-529)*fall
                    surf[:,:,1]+=.18*s*fall*(Y-cy)*np.exp(-((X-529)/51)**2)
                    surf[:,:,1]-=.20*s*fall*(Y-cy)*np.clip(abs(X-529)/70,0,1)
            samples.append(texture.clip(0,255).astype('uint8'))
            delta.append(surf)
        layers['patch'+str(channel)]=np.array(samples)
    layers['deltas']=np.array(delta)
    np.savez('out/rig.npz',**layers)
if __name__=='__main__':bake()
