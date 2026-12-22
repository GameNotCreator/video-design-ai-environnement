"""voice (client's file, cut exactly like the picture) + soft bed + the two clicks of the reference -> out/mix.wav (48 kHz)"""
import numpy as np,soundfile as sf,subprocess,json,os
from scipy.signal import butter,sosfilt,fftconvolve
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR=48000;F=SR//30;T=json.load(open('out/timeline.json'));M=T['M'];n=len(M);N=n*F;P={k:a for k,a,_ in T['plans']}
subprocess.run(['ffmpeg','-v','error','-y','-i','assets/voice.m4a','-ac','1','-ar',str(SR),'out/voice.wav'],check=True);src=np.pad(sf.read('out/voice.wav')[0],(0,SR))
f=lambda x,k,c:sosfilt(butter(2,c,k,fs=SR,output='sos'),x)
# --- voice: runs of consecutive frames, 5 ms cross-fades in the silences; the pause before the name (fractional frames) is silent
v=np.zeros(N+F);i=0;h=int(.005*SR)
while i<n:
    j=i
    while j+1<n and abs(M[j+1]-M[j]-1)<1e-6:j+=1
    if j>i or M[i]==int(M[i]):
        a=int(M[i])*F;x=src[max(0,a-h):a+(j-i+1)*F+h].copy();o=h if a>=h else a
        x[:h]*=np.linspace(0,1,h);x[-h:]*=np.linspace(1,0,h);s=i*F-o;x=x[-s:] if s<0 else x;s=max(0,s);v[s:s+len(x)]+=x[:len(v)-s]
    i=j+1
v=v[:N];v=f(v,'high',75);v=v+.18*f(v,'high',4800);e=np.sqrt(np.maximum(f(v*v,'low',12),1e-9));g=np.where(e>.09,(e/.09)**-.32,1);v=v*g;v/=np.abs(v).max()
R=np.random.default_rng(11);tt=lambda d:np.arange(int(d*SR))/SR
def put(b,x,t,g=1,p=0):
    i=int(round(t*SR));x=x[max(0,-i):];i=max(0,i);x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4)*1.414;b[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)*1.414
# --- bed: felt keys and a round bass, si - do - ré every five seconds, mi for the last part (heard in the reference: 63, 67, 75 then 84 Hz)
bed=np.zeros((N,2));hz=lambda m:440*2**((m-69)/12);D=N/SR
def key(m,d,vel):
    t=tt(d);w=hz(m);y=(np.sin(2*np.pi*w*t+.55*np.sin(2*np.pi*w*t)*np.exp(-t*3))+.30*np.sin(4*np.pi*w*t)*np.exp(-t*4)+.06*np.sin(8*np.pi*w*t)*np.exp(-t*12))*np.exp(-t*1.15)
    return y*np.minimum(1,t/.018)*np.minimum(1,(d-t)/.3)*vel
def bass(m,d):
    t=tt(d);w=hz(m);y=np.tanh(1.3*(np.sin(2*np.pi*w*t)+.42*np.sin(4*np.pi*w*t)+.12*np.sin(6*np.pi*w*t)));return y*np.minimum(1,t/.06)*np.exp(-t*.55)*np.minimum(1,(d-t)/.25)
def pad(ms,d):
    t=tt(d);y=0
    for m in ms:
        for q in(-.06,.07):y=y+np.sin(2*np.pi*hz(m+q)*t+R.uniform(0,6))
    return y/len(ms)*np.sin(np.pi*np.minimum(1,t/d))**.6
C=5/3;t=0.;k=0;up=P['P12']/30;last=P['P16']/30
A=[(35,[59,64,67],[71,None,67,None]),(36,[60,64,67],[72,71,None,67]),(38,[57,62,66],[69,None,66,None])]          # Em/B, C, D
B=[(35,[62,67,71],[74,None,71,None]),(36,[60,64,71],[76,74,None,71]),(38,[62,66,69],[74,None,78,None])]
Z=[(40,[59,64,67],[79,None,76,None]),(36,[60,64,67],[76,74,None,71]),(38,[62,66,69],[74,None,69,None])]
while t<D:
    b,ch,mel=(Z if t>=last-.4 else B if t>=up-.4 else A)[k%3];d=C+.5
    put(bed,bass(b,d),t,.34);put(bed,pad(ch,d+.8),t-.2,.085,-.3);put(bed,pad([m+12 for m in ch],d+.8),t-.2,.03,.4)
    for j,m in enumerate(ch):put(bed,key(m,2.4,.8),t+j*.03,.075,(-.4,.1,.5)[j])
    for j,m in enumerate(mel):
        if m:put(bed,key(m,2.2,.9),t+j*C/4+R.uniform(0,.012),.10,(.3,-.2,.35,-.35)[j])
    t+=C;k+=1
ir=R.normal(size=(int(1.6*SR),2))*np.exp(-tt(1.6)*3.6)[:,None];ir=np.stack([f(ir[:,c],'low',3500) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));wet=np.stack([fftconvolve(bed[:,c],ir[:,c])[:N] for c in(0,1)],1);bed=bed*.75+wet*.45
bed=np.stack([f(f(bed[:,c],'low',3800),'high',42) for c in(0,1)],1);bed*=np.minimum(1,np.arange(N)/SR/.5)[:,None];bed[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))[:,None]
# --- the two clicks. A: press at -3 ms, release at +85 ms. B: shutter, -20 / +24 / +54 ms
def tap(fr,dec,d=.03,noise=.6):
    t=tt(d);y=sum(a*np.sin(2*np.pi*q*t+R.uniform(0,6))*np.exp(-t*dc) for q,a,dc in fr)+noise*f(R.normal(size=len(t)),'high',1800)*np.exp(-t*dec);y*=np.minimum(1,t/.0004);return y/np.abs(y).max()
press=tap([(1250,.7,260),(2650,.9,330),(4300,.5,520),(420,.35,170)],900);rel=tap([(1650,.5,320),(3300,.9,420),(5200,.6,600)],1100)*.72
b1=tap([(900,.9,150),(1900,.9,190),(3100,.6,260),(210,.8,70)],420,.07,1.);b2=tap([(1400,.8,190),(2700,.9,240),(4600,.6,330)],420,.05,1.);b3=tap([(700,.7,120),(1700,.8,160),(260,.7,80)],300,.08,.9)*.85
fx=np.zeros((N,2));CA=[1]+[P[k] for k in('P02','P03','P04','P05','P06','P07','P08','P09','P10','P12','P14','P15','P18')];CB=[P[k] for k in('P13','P16','P17')]
for c in CA:put(fx,press,c/30-.003,.31);put(fx,rel,c/30+.085,.31)
for c in CB:put(fx,b1,c/30-.020,.50);put(fx,b2,c/30+.024,.42);put(fx,b3,c/30+.054,.46)
rms=lambda x:np.sqrt(np.mean(x**2));bed*=rms(v)/rms(bed)*10**(-7.5/20);env=np.sqrt(np.maximum(f(np.abs(v),'low',3),0));duck=1-.22*np.clip(env/.45,0,1)
mix=np.stack([v,v],1)*.80+bed*duck[:,None]*.80+fx*.80;pk=np.abs(mix).max();mix*=min(1,.97/pk);sf.write('out/mix.wav',mix,SR,subtype='PCM_24')
sf.write('out/v.wav',v,SR);print('mix',N/SR,'peak',round(float(pk),3),'A',len(CA),'B',len(CB))
