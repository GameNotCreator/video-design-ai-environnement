"""Generate facial expression textures on the 21-point 3D LivePortrait rig."""
import os,cv2,time,sys
import onnxruntime as rt
import numpy as np
from scipy.spatial.transform import Rotation
from pathlib import Path
cv2.setNumThreads(1)
base=Path('../../.tools/live')
dest=Path('out/poses')
dest.mkdir(exist_ok=True)
def model(name):
    opt=rt.SessionOptions()
    opt.intra_op_num_threads=2
    opt.inter_op_num_threads=1
    opt.add_session_config_entry("session.intra_op.allow_spinning", "0")
    return rt.InferenceSession(str(base/(name+'.onnx')),opt,providers=['CPUExecutionProvider'])
def infer(name,data):return model(name).run(None,{'input':data})
def mat(size):
    m=cv2.getRotationMatrix2D((496,650),-6.7,size/892)
    m[:,2]+=[size/2-496,size/2-650]
    return m
def setup():
    frame=cv2.imread('assets/portrait.png')
    x=cv2.warpAffine(frame,mat(512),(512,512),borderMode=cv2.BORDER_REFLECT)
    arr=(cv2.resize(x,(256,256),interpolation=cv2.INTER_AREA)[:,:,::-1].transpose(2,0,1)[None].astype('f')/255)
    feat=infer('feature_extractor',arr)[0]
    pi,ya,ro,s,tr,ex,k=infer('motion_extractor',arr)
    print(pi,ya,ro,s,tr,ex)
    R=Rotation.from_euler('xyz',[float(pi),float(ya),float(ro)],degrees=True).as_matrix().astype('f').T
    src=(k@R+ex)*s+tr
    lip=model('lip_retargeter')
    eyes=model('eye_retargeter')
    gen=model('generator')
    def pose(name,opening=None,rounding=0,smile=0,blink=0,brow=0,gaze=0,side=0,low=0):
        fn=dest/(name+'.png')
        if fn.exists():return
        new=src.copy()
        if opening is not None:
            v=np.r_[src.ravel(),0.121,opening].astype('f')[None]
            new+=lip.run(None,{'input':v})[0].reshape(src.shape)
        if blink:
            v=np.r_[src.ravel(),.345,.34,0.0].astype('f')[None]
            new+=eyes.run(None,{'input':v})[0].reshape(src.shape)*blink
        y=new[0,:,1]
        z=new[0,:,2]
        y[19]-=.009*rounding
        z[19]-=.039*rounding
        z[20]-=.012*rounding
        y[14]+=.015*rounding
        y[20]-=.012*smile
        y[14]-=.022*smile
        y[17]+=.01*smile
        y[[3,7]]-=.0035*smile
        y[1]+=.012*brow
        y[2]-=.018*brow
        y[[11,15]]+=.01*gaze
        y[[13,16]]+=.004*gaze
        new[0,[11,15],0]+=.015*side
        y[19]+=low*.01
        start=time.time()
        out=gen.run(None,{'feature_volume':feat,'source':new,'target':src})[0][0]
        pic=np.clip(out.transpose(1,2,0)[:,:,::-1]*255+.5,0,255).astype('uint8')
        cv2.imwrite(str(fn),pic)
        print(name, time.time()-start,flush=True)
    return pose

if __name__=='__main__':
    pose=setup()
    pose('rest')
    pose('A',.47)
    pose('M',0,low=.6)
    pose('U',.16,1)
    pose('blink',blink=1.08)
    pose('I',.17,0,.65)
    pose('O',.34,1.0)
    pose('E',.29,0,.38)
    pose('shut',-.18,low=.38)
    pose('pucker',.205,-.97,-.46)
    pose('oh',.38,-.61,-.32)
    pose('up',brow=.95)
    pose('glance',gaze=.8,side=-.96)
    pose('half',blink=.54)
    pose('smile',.13,0,.82)
    pose('squint',blink=.27,brow=-.44)
    pose('F',.065,.05,-.15)
