"""P16: the two hands. Picture -> assets/P16.jpg (plate, 1404x2496) + P16-over.webp (right thumb, left thumb tip) + the screen's corners in assets/quads.json.  hands.py <P16 png> <esr.onnx>"""
import os; os.environ['OPENVINO_TELEMETRY']='0'
import sys,json,cv2,numpy as np,openvino as ov
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));im=cv2.imread(sys.argv[1]);h,w=im.shape[:2]
X0,Y0,W=103,104,569;HH=round(W*1248/702)                             # crop: the phone fills the card like in the reference
QD=np.array([[238.5,266],[533.5,261],[538.5,872],[250,881]],float)    # corners of the screen in the picture
c=ov.Core();m=c.read_model(sys.argv[2]);m.reshape([1,3,h,w]);e=c.compile_model(m,'CPU',{'INFERENCE_PRECISION_HINT':'bf16'})
r=e([im[...,::-1].transpose(2,0,1)[None].astype(np.float32)/255])[0][0].transpose(1,2,0)[...,::-1].clip(0,1)*255
S=2;r=cv2.resize(r.astype(np.float32),(w*S,h*S),interpolation=cv2.INTER_AREA);p=cv2.resize(im,(w*S,h*S),interpolation=cv2.INTER_CUBIC).astype(np.float32);big=(p*.45+r*.55).clip(0,255)
f=cv2.GaussianBlur(im,(0,0),1).astype(int);B,G,R=f[...,0],f[...,1],f[...,2];skin=((R>78)&(R-B>18)&(R-G>6)).astype(np.uint8)
def part(x0,y0,x1,y1):
    k=np.zeros_like(skin);k[y0:y1,x0:x1]=skin[y0:y1,x0:x1];k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    n,l,s,_=cv2.connectedComponentsWithStats(k);k=(l==1+s[1:,4].argmax()).astype(np.uint8);cs,_=cv2.findContours(k,0,2);k=np.zeros_like(k);cv2.drawContours(k,cs,-1,1,-1);return k
TH=[(418.5,790),(419.500,780),(423.500,772.500),(430,767),(438,765.500),(450,766.500),(465,768.500),(478,771),(500,772),(520,773),(534,773.500),(545,772.500),(556,775.500),(566,781),(575,788.500),(590,801.500),(605,812.500),(620,823.500),(640,837),(660,851),(660,905),(572,905),(566,889),(556,879),(546,868),(537,860.500),(531,857),(528.500,851),(526,847.500),(510,847.500),(495,846.500),(480,842.500),(465,836.500),(452,830.500),(440,823.500),(430,814.500),(423.500,805),(419.500,797)]   # outline of the right thumb
a=np.zeros((h*4,w*4),np.uint8);cv2.fillPoly(a,[(np.array(TH)*4).round().astype(np.int32)],255);a=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255;xs=np.arange(w);a*=np.clip((640-xs)/70,0,1)[None]          # right thumb, fading out at its base
b=part(196,664,262,800).astype(np.float32);b*=(xs>228)[None]
up=lambda z:cv2.GaussianBlur(cv2.resize(z,(w*S,h*S),interpolation=cv2.INTER_CUBIC),(0,0),1.6).clip(0,1)
cut=lambda z:cv2.resize(z[Y0*S:(Y0+HH)*S,X0*S:(X0+W)*S],(1404,2496),interpolation=cv2.INTER_AREA if W*S>1404 else cv2.INTER_CUBIC)
cv2.imwrite(H+'/assets/P16.jpg',cut(big).clip(0,255).astype(np.uint8),[1,91])
for n,z in(('over',a),('left',b)):cv2.imwrite(f'{H}/assets/P16-{n}.webp',np.dstack([cut(big),cut(up(z))*255]).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
q=json.load(open(H+'/assets/quads.json'));k=702/W;q['P16']=[[round((x-X0)*k,1),round((y-Y0)*k,1)] for x,y in QD];q['r16']=46;q['pivot']=[round((640-X0)*k),round((868-Y0)*k)];json.dump(q,open(H+'/assets/quads.json','w'));print(q)
