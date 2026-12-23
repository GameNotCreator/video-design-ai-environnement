from rig import *
from scipy.spatial.transform import Rotation
from scipy.ndimage import gaussian_filter1d
from math import sin,cos,exp
import json
data=json.load(open('out/voix/fr.json'))
dur=data['duration']
fps=60
nf=round(dur*fps)
# Speech coarticulation based on the durations extracted by the neural voice synthesizer.
phonemes={
 'a':{'A':.87,'E':.13},'ɑ̃':{'A':.62,'O':.38},
 'ɔ':{'O':.92,'A':.08},'ɔ̃':{'O':.79,'U':.21},'ə':{'M':.28,'O':.28,'rest':.44},
 'œ':{'O':.46,'rest':.54},'ø':{'O':.39,'U':.61},
 'ɛ':{'E':.68,'rest':.32},'ɛ̃':{'E':.48,'A':.14,'rest':.38},
 'i':{'I':.71,'rest':.29},'e':{'E':.38,'I':.29,'rest':.33},
 'y':{'U':.78,'rest':.22},'w':{'U':1},'u':{'U':.93,'O':.07},
 'mpb':{'shut':1},'fv':{'F':.65,'M':.35},
 'tdn':{'rest':.52,'M':.48},'szt':{'M':.45,'I':.18,'rest':.37},
 'ʃʒ':{'U':.66,'rest':.34},'l':{'E':.18,'rest':.82},
 'kʁ':{'rest':.48,'O':.16,'M':.36}}
lookup={}
for group,weights in phonemes.items():
    for phone in ([group] if '̃' in group else group):
        lookup[phone]=np.array([weights.get(k,0) for k in LIPS])
def table(seq,attrs):
    return np.array([attrs[k] if k in attrs else 0. for k in seq],dtype='f')
def speech():
    times=np.arange(-.2,dur+.2,.002)
    neutral=table(LIPS,{'M':.69,'rest':.31})
    arr=np.tile(neutral,(len(times),1))
    ends=[]
    for ph in data['phonemes']:
        k,a,b=ph['phone'],ph['start'],ph['end']
        w=lookup[k]
        # A relaxed sibilant or velar anticipates the next vowel.
        lead=.037 if k in 'mpbwuy' else .029
        a-=lead;b-=lead
        if k in 'mpb':ends.append((a,b))
        if k in ('a','ɑ̃','ɔ','i','ɛ','e'):
            m=.88+.094*sin(a*9.)
            w=m*w+(1-m)*lookup['l']
        arr[(times>=a)&(times<=b)]=w
    for a,b in ends:
        arr[(times>=a-.017)&(times<=b+.016)]=lookup['m']
    # Ease into a closed, relaxed smile during sentence pauses.
    for p,q in zip(data['phrases'],data['phrases'][1:]):
        if q['start']-p['end']>.165:
            a,b=p['end']-.025,q['start']-.045
            idx=(times>=a)&(times<=b)
            w=.76*blend(0,.085,times[idx]-a)*blend(0,.085,b-times[idx])
            arr[idx]=neutral[None,:]*(1-w[:,None])+lookup['m'][None,:]*w[:,None]
    arr=gaussian_filter1d(arr,14.5,axis=0)
    return arr[np.round((np.arange(nf)/fps+.2)/.002).astype(int)]
speech_track=speech()
def G(x,mu,std):return exp(-.5*((x-mu)/std)**2)
def pulses(t,*items):return sum(a*G(t,u,s) for u,s,a in items)
def action(f):
    t=f/fps; mouth=speech_track[f].copy()
    smile=pulses(t,(2.76,.29,.22),(5.45,.3,.34),(10.05,.26,.26),(19.1,.38,.24),(21.25,.33,.40),(23.83,.25,.75))
    smile*=1-mouth[2]
    mouth=mouth*(1-smile)+table(LIPS,{'smile':smile})
    jaw=mouth@np.array([.05,0,-.21,.19,.53,1,.47,.07,-.08,.09])
    # Asymmetric lid closures with variable duration and a glance toward the notebook.
    shut=max(G(t,b,width*(.8 if t<b else 1.24)) for b,width in [(1.69,.052),(3.07,.046),(5.53,.062),(8.49,.051),(9.99,.065),(12.99,.041),(15.32,.064),(17.21,.042),(18.92,.056),(21.57,.047),(23.54,.05)])
    glance=pulses(t,(1.76,.155,.54),(5.33,.205,.55),(8.55,.16,.64),(13.16,.167,.32),(18.91,.21,.74),(21.19,.175,.24))
    brow=pulses(t,(.39,.35,.47),(2.28,.36,.66),(4.95,.38,.8),(6.37,.34,.47),(8.15,.31,.75),(10.5,.29,.26),(12.39,.25,.34),(14.79,.32,.65),(16.88,.29,.68),(19.73,.37,.25),(22.55,.33,.38))
    squint=pulses(t,(1.34,.21,.52),(3.85,.37,.68),(5.54,.31,.67),(7.16,.3,.23),(9.43,.49,.91),(11.8,.27,.33),(13.94,.24,.41),(16.18,.25,.65),(18.39,.31,.4),(20.87,.41,.83),(23.74,.36,.50))
    eye=table(EYES,{'up':brow,'glance':glance,'squint':squint})
    if eye.sum()>1:eye/=eye.sum()
    eye[0]=1-eye.sum()
    eye*=max(0,1-shut*2)
    eye[1]=max(0,shut*2-1);eye[2]=1-abs(shut*2-1)
    # Handheld front camera, breathing torso and independent 3D head movement.
    p=sin(t*2.93+.9)*1.3+sin(4.74*t)*.67+sin(1.05*t)*1.18
    for n in [.82,2.37,3.83,5.09,6.31,7.72,9.26,11.63,12.63,14.87,16.40,17.82,19.37,21.1,22.61,23.46]:
        p+=G(t,n,.109)*2.37-G(t,n-.18,.147)*1.25
    p+=glance*4+.53*jaw
    yaw=sin(2.01*t-.66)*2.13+sin(3.28*t)*1.25+sin(6.32*t)*.34+glance*4.3+sin(12.52*t)*1.05*G(t,16.8,.41)
    roll=sin(2.24*t+.1)*1.21+sin(.725*t)*1.4+sin(4.1*t)*.41+pulses(t,(2.38,.44,2.31),(5.23,.4,-2.04),(8.95,.44,2.83),(14.55,.48,1.51),(19.78,.52,-2.16),(22.59,.64,2.03))
    R=Rotation.from_euler('xyz',[p,yaw,roll],degrees=True).as_matrix().ravel()
    bx=6*sin(1.31*t)+2.3*sin(3.4*t);by=5*sin(1.9*t+.59)+1.9*sin(3.2*t)
    hx=6*sin(2.07*t)+6*sin(1.25*t+.83)+2.6*sin(4.21*t)
    hy=3.4*sin(2.6*t+.07)+1.8*cos(5.21*t)+1.8*jaw
    hz=14*sin(1.91*t)+7*sin(3.17*t)-18*G(t,8.9,.48)-12*G(t,21,.48)
    # Cut into a closer frame for the punchline, again when she explains the lock.
    framing=1.085
    if 1.737<t<2.944:framing=1.138
    if 4.33<t<5.55:framing=1.157
    if 5.55<=t<8.84:framing=1.083+.015*(t-5.55)
    if 8.84<=t<10.02:framing=1.27
    if 13.13<t<15.36:framing=1.149
    if 15.36<=t<18.9:framing=1.096+.018*(t-15.36)
    if 19.02<t<21.55:framing=1.167
    sx=-12+6.3*sin(1.87*t)+3.4*cos(4.15*t)+1.25*sin(8.09*t)+.54*cos(21.11*t)
    sy=4.3*sin(2.14*t)+2.97*sin(3.93*t+.22)+1.4*sin(8.74*t)+.46*sin(19.69*t)+84*(framing-1)
    zoom=framing+.006*sin(t*2.16)+.0026*sin(3.78*t)
    angle=.006*sin(t*2.43)+.003*sin(t*4.68)+.0016*sin(t*9.4)
    traj=np.array([*R,hx,hy,hz,bx,by,jaw,sx,sy,zoom,angle],dtype='f')
    return mouth,eye,traj
