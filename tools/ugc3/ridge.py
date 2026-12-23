"""lag between a mouth-opening curve and its sound: how well one 40 ms slice of sound predicts the opening, for every lag (ridge, held-out blocks)"""
import numpy as np,subprocess,os,sys
from scipy.fft import dct
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
fb=None
def mel(x,n):
    global fb
    N=640;hz=np.fft.rfftfreq(N,1/16000)
    if fb is None:
        m=np.linspace(2595*np.log10(1+100/700),2595*np.log10(1+7000/700),26);e=700*(10**(m/2595)-1);fb=np.stack([np.clip(np.minimum((hz-a)/(b-a),(c-hz)/(c-b)),0,None) for a,b,c in zip(e,e[1:],e[2:])])
    h=16000/30;x=np.pad(x,(N,N*3));F=np.stack([x[int((i+.5)*h)+N-N//2:int((i+.5)*h)+N+N//2]*np.hanning(N) for i in range(n)]);P=np.abs(np.fft.rfft(F))**2
    return np.log(P@fb.T+1e-4)
hp=lambda z,w=45:z-np.apply_along_axis(lambda c:np.convolve(c,np.ones(w)/w,'same'),0,z)
def data(k,w):
    m=np.load(k);x=load(w);n=min(len(m),int(len(x)/16000*30));m=m[:n];m=np.where(np.isnan(m),np.nanmedian(m),m);m=hp(m[:,None])[:,0];return m/m.std(),hp(mel(x,n))
def curve(sets,lags=range(-10,11),lam=30.):
    out=[]
    for j in lags:                                    # lag j: opening at frame i goes with sound at frame i-j  (j<0: lips early)
        X,Y,G=[],[],[]
        for g,(m,a) in enumerate(sets):
            i=np.arange(24,len(m)-24);X.append(a[i-j]);Y.append(m[i]);G.append(g*1000+i//60)
        X,Y,G=np.vstack(X),np.concatenate(Y),np.concatenate(G);X=(X-X.mean(0))/X.std(0);P=np.zeros_like(Y)
        for h in range(5):
            te=(G%1000+G//1000)%5==h;A=X[~te];P[te]=X[te]@np.linalg.solve(A.T@A+lam*np.eye(A.shape[1]),A.T@Y[~te])
        out.append(np.corrcoef(P,Y)[0,1])
    return np.array(out)
if __name__=='__main__':
    L=list(range(-10,11))
    def show(t,s): c=curve(s,L);b=int(np.argmax(c));print(f'{t:14s} best {L[b]*33:5d} ms r={c[b]:.2f} |',' '.join(f'{j*33}:{v:.2f}' for j,v in zip(L,c)),flush=True)
    C='/tmp/claude-0/s/316158959075/scratchpad/cut/'
    o=[(f'mc/orig{k}.npy',C+k+'.wav') for k in ('153','155','156','157') if os.path.exists(f'mc/orig{k}.npy')];d=[(f'mc/{k}.npy',f'dub/{k}.wav') for k in ('155_fr','156_fr','157_fr') if os.path.exists(f'mc/{k}.npy')]
    O=[data(*q) for q in o];Dd=[data(*q) for q in d]
    show('originals',O);show('french',Dd)
    for q,s in list(zip(o,O))+list(zip(d,Dd)): show(q[0][3:-4],[s])
