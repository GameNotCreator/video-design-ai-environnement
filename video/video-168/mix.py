"""voice (client's take, untouched timing) + original soft bed + effects on the picture events -> out/mix.wav (48 kHz)"""
import numpy as np,soundfile as sf,subprocess,sys,re,json
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;SRC=sys.argv[1];D=43.0;N=int(D*SR)
subprocess.run(['ffmpeg','-v','error','-y','-i',SRC,'-ac','1','-ar',str(SR),'out/voice.wav'],check=True)
v=sf.read('out/voice.wav')[0][:N];v=np.pad(v,(0,N-len(v)))
f=lambda x,k,c:sosfilt(butter(2,c,k,fs=SR,output='sos'),x)
v=f(v,'high',75);v=v+.22*f(v,'high',5200)                       # clean low end, a little air
env=np.sqrt(np.maximum(f(v*v,'low',12),1e-9));th=.09;g=np.where(env>th,(env/th)**(-.35),1);v=v*g;v/=np.abs(v).max()
R=np.random.default_rng(7);T=lambda d:np.arange(int(d*SR))/SR
def put(b,x,t,g=1,p=0):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4)*1.414;b[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)*1.414
# --- bed: warm electric keys + sub, 84 bpm, minor until the app is named, then major
bed=np.zeros((N,2));bt=60/84;hz=lambda m:440*2**((m-69)/12)
def key(m,d,vel):
    t=T(d);h=hz(m);y=np.sin(2*np.pi*h*t+.9*vel*np.sin(2*np.pi*h*2*t)*np.exp(-t*5))*np.exp(-t*1.5)+.22*np.sin(2*np.pi*h*4*t)*np.exp(-t*9)
    return y*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.12)*vel
dark=[[45,60,64,67,71],[41,60,64,67,69],[38,57,60,65,69],[40,59,62,67,71]];bright=[[41,60,64,67,72],[43,59,62,67,74],[45,60,64,67,72],[43,59,62,67,71]]
SW=26.93;t=0.;b=0
start=SW%(4*bt)-4*bt
t=start;b=0
while t<D:
    ch=(bright if t>=SW-.05 else dark)[b%4]
    for q,(o,vel) in enumerate(((0,.8),(1.5,.45),(2.5,.6))):
        for i,m in enumerate(ch[1:]):
            tt=t+o*bt+i*.012+R.uniform(0,.006)
            if tt>=0:put(bed,key(m,2.2,vel*R.uniform(.85,1)),tt,.10,(-.5,.4,-.2,.5)[i])
    for o in(0,2.5):
        x=T(1.1);s=np.sin(2*np.pi*hz(ch[0]-12+12*(ch[0]<40))*x)*np.exp(-x*2.2)*np.minimum(1,x/.01)
        if t+o*bt>=0:put(bed,s,t+o*bt,.30)
    if t>=SW-.05:
        for o in range(4):
            x=T(.05);put(bed,f(R.normal(size=len(x)),'high',7000)*np.exp(-x*90),t+(o+.5)*bt,.05,.3)
            if o in(0,2):x=T(.28);put(bed,np.sin(2*np.pi*(48*x+38*(1-np.exp(-x*32))/32*2))*np.exp(-x*11),t+o*bt,.45)
            else:x=T(.12);put(bed,f(R.normal(size=len(x)),'band',[1400,5200])*np.exp(-x*38),t+o*bt,.13)
    t+=4*bt;b+=1
ir=R.normal(size=(int(1.3*SR),2))*np.exp(-T(1.3)*4.5)[:,None];ir/=np.sqrt((ir**2).sum(0));wet=np.stack([fftconvolve(bed[:,c],ir[:,c])[:N] for c in(0,1)],1);bed=bed*.8+wet*.35
bed=np.stack([f(bed[:,c],'low',4200) for c in(0,1)],1);bed*=(np.minimum(1,np.arange(N)/SR/.4)*np.minimum(1,(D-np.arange(N)/SR)/.35))[:,None]
# --- effects
fx=np.zeros((N,2))
def whip(d=.34):
    x=T(d);n=R.normal(size=len(x));o=np.zeros(len(x));k=x/d
    for c,w in((900,np.exp(-((k-.25)/.16)**2)),(2200,np.exp(-((k-.42)/.15)**2)),(4500,np.exp(-((k-.58)/.17)**2))):o+=f(n,'band',[c*.6,c*1.6])*w
    return o
def tap(h=1500,d=.05):x=T(d);return np.sin(2*np.pi*h*x*(1-.8*x))*np.exp(-x*95)+.35*f(R.normal(size=len(x)),'high',3000)*np.exp(-x*240)
def pop(h=420):x=T(.11);return np.sin(2*np.pi*(h*x+h*.9*x*x*6))*np.exp(-x*38)*np.minimum(1,x/.003)
def lock():
    x=T(.38);y=np.zeros(len(x))
    for a,h,g in((0,2300,.8),(.075,1250,1)):
        i=int(a*SR);z=x[:len(x)-i];y[i:]+=g*(f(R.normal(size=len(z)),'band',[h*.6,h*2])*np.exp(-z*85)+.6*np.sin(2*np.pi*h*z)*np.exp(-z*60))
    i=int(.075*SR);z=x[:len(x)-i];y[i:]+=.9*np.sin(2*np.pi*88*z)*np.exp(-z*17);return y
def chime():
    x=T(1.2);return sum(np.sin(2*np.pi*h*np.maximum(0,x-a))*np.exp(-np.maximum(0,x-a)*5)*(x>=a) for h,a in((880,0),(1318.5,.07)))
js=open('timeline.js').read();TT=dict(re.findall(r'(\w+):(\d+\.\d+)',js[js.index('T={'):]));L=lambda k:[float(z) for z in re.search(k+r':\[([^\]]+)\]',js).group(1).split(',')]
cards=[float(a) for a in re.findall(r"\{id:'\w+',a:([\d.]+)",js[js.index('CARDS='):js.index('INS=')])];ins=[float(a) for a in re.findall(r"\{id:'\w+',a:([\d.]+)",js[js.index('INS='):js.index('T={')])]
for a in cards[1:]:put(fx,whip(.2),a-.05,.05)
for a in ins:put(fx,whip(),a-.06,.17)
for k,a in enumerate([.0,.12,.31,.45,.7]):put(fx,pop(380+60*k),a+.02,.10,(-.4,.3,-.1,.5,0)[k])          # popcorn
for a in(5.2,6.0,6.75,14.2,14.62,*L('swipes'),31.69,32.87):put(fx,whip(.16),a,.07)
for k,a in enumerate(L('ticks')):put(fx,tap(1300+90*k),a,.16)
for k in range(7):put(fx,tap(2100,.03),float(TT['minutes'])-.33+k*.055,.05)
put(fx,tap(700),float(TT['del'])-.02,.16);put(fx,pop(300)[::-1],float(TT['del'])+.02,.10);put(fx,pop(520),float(TT['ring'])+.62,.13)
for k in('lockPhone','lockLap','feedLock'):put(fx,lock(),float(TT[k]),.32)
for k in range(6):put(fx,tap(1700,.03),38.12+k*.05,.06)
put(fx,chime(),26.96,.055);put(fx,pop(480),float(TT['badge']),.12);put(fx,tap(1500),float(TT['open'])+.1,.15)
# --- levels: bed ~22 dB under the voice, ducked
r=lambda x:np.sqrt((x**2).mean());V=np.stack([v,v],1);V*=.12/r(V);duck=1-.35*np.clip(f(np.abs(v),'low',3)/.06,0,1)
bed*=(.12*10**(-19/20)/r(bed));m=V+bed*duck[:,None]+fx*.42
m/=np.abs(m).max()/.9;sf.write('out/mix.wav',m,SR,subtype='PCM_24');sf.write('out/bed.wav',bed/np.abs(bed).max()*.6,SR);print('mix',len(m)/SR)
