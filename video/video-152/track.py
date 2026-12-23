from ai_edge_litert.interpreter import Interpreter
import numpy as np,cv2
from sculpt import mat
net=Interpreter(model_path='../../.tools/live/face_landmark.tflite',num_threads=1)
net.allocate_tensors()
def face(pic):
    crop=pic[159:479,101:421]
    feed=cv2.resize(crop,(192,192),interpolation=cv2.INTER_AREA)
    net.set_tensor(net.get_input_details()[0]['index'],feed[None,:,:,::-1].astype('f')/255)
    net.invoke()
    k=net.get_tensor(net.get_output_details()[0]['index']).reshape(-1,3)*320/192+[101,159,0]
    return k
def imagecoord(k):
    p=k.copy()
    p[:,:2]=cv2.transform(p[None,:,:2],cv2.invertAffineTransform(mat(512)))[0]
    p[:,2]*=892/512
    return p
if __name__=='__main__':
    from pathlib import Path
    for f in sorted(Path('out/poses').glob('*.png')):
        pts=face(cv2.imread(str(f)))
        print(f.name,np.round(pts[[13,14,61,291,152,1],:2].ravel(),1))
        if f.stem=='rest':print(imagecoord(pts)[[10,152,1,33,263,61,291,234,454]])
