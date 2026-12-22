"""Chosen pictures -> assets/P??.jpg (864x972, two halves of a panel), graded like the reference: P04-P07 dark and cold, P08 black and white.  assets.py <pictures dir>"""
import sys,os,json
from PIL import Image,ImageEnhance as E,ImageOps
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));PICK=json.load(open(H+'/assets/pick.json'))
for n,(seed,cy,z,fl,cx) in PICK.items():                    # [seed, vertical centre of the crop 0-1, zoom, mirrored, horizontal centre]
    im=Image.open(f'{sys.argv[1]}/{n}_{seed}.png').convert('RGB')
    if n=='P16':continue
    w,h=im.size;r=864/972 if n!='P01L' else 864/436;cw=min(w,h*r)/z;ch=cw/r;x=max(0,min(w-cw,cx*w-cw/2));y=max(0,min(h-ch,cy*h-ch/2))
    im=im.crop((round(x),round(y),round(x+cw),round(y+ch))).resize((864,972 if n!='P01L' else 436),Image.LANCZOS)
    if fl:im=ImageOps.mirror(im)
    if n[:3] in('P04','P05','P06','P07'):im=E.Brightness(E.Color(im).enhance(.72)).enhance(.84)
    if n[:3]=='P08':im=ImageOps.grayscale(im).convert('RGB');im=E.Contrast(im).enhance(1.12)
    im.save(f'{H}/assets/{n}.jpg',quality=90)
print('ok')
