"""lag.py <key>: is the mouth in time with the voice? natural = 33 ms ahead (source clips). Too early (100 ms or more): relip.py, then measured again."""
import sys,subprocess,numpy as np;sys.path.insert(0,'.');from ridge import data,curve
k=sys.argv[1];L=list(range(-10,11))
def go():
    subprocess.run(['.mp/bin/python','mcurve.py',f'dub/{k}_lips.mp4',f'mc/{k}.npy'],stderr=subprocess.DEVNULL,check=True);c=curve([data(f'mc/{k}.npy',f'dub/{k}.wav')],L);b=int(np.argmax(c));return L[b],round(float(c[b]),2)
j,r=go();print('LAG',k,j*33,'ms r',r,flush=True)
if j<=-3:
    print(subprocess.run(['.mp/bin/python','relip.py',k,str(min(5,-1-j))],capture_output=True,text=True).stdout.strip());j,r=go();print('LAG',k,'after',j*33,'ms r',r,flush=True)
