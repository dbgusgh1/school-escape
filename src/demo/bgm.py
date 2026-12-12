import numpy as np,wave,sys
dur=float(sys.argv[1]);fade_at=float(sys.argv[2]);SR=44100
N=int(dur*SR);out=np.zeros(N+SR)
def hz(m):return 440*2**((m-69)/12)
def env(n,d,v):
    t=np.arange(n)/SR;a=0.012
    return np.where(t<a,v*t/a,v*(1e-4/v)**np.clip((t-a)/(d-a),0,1))
def add(t0,sig):
    i=int(t0*SR)
    if i>=N:return
    out[i:i+len(sig)]+=sig[:len(out)-i]
def note(f,t0,d,typ,v):
    n=int((d+0.03)*SR);t=np.arange(n)/SR;ph=f*t
    if typ=='sine':w=np.sin(2*np.pi*ph)
    elif typ=='triangle':w=2*np.abs(2*(ph-np.floor(ph+0.5)))-1
    else:
        w=np.zeros(n);k=1
        while k*f<9000:w+=np.sin(2*np.pi*k*ph)/k;k+=2
        w*=4/np.pi
    add(t0,w*env(n,d,v))
def kick(t0):
    n=int(0.2*SR);t=np.arange(n)/SR;f=150*(45/150)**np.clip(t/0.12,0,1);ph=np.cumsum(f)/SR
    add(t0,np.sin(2*np.pi*ph)*0.22*(1e-4/0.22)**np.clip(t/0.16,0,1))
rng=np.random.default_rng(7)
def hat(t0,v):
    n=2205;w=rng.uniform(-1,1,n+1);w=(w[1:]-w[:-1])*0.6*(1-np.arange(n)/n);add(t0,w*v)
CH=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]];MEL=[0,1,2,1,0,2,1,2,2,1,0,1,2,0,1,0]
S=60/126/2;t=0.13;st=0
while t<dur:
    bar=(st//8)%8;ch=CH[(bar//2)%4];s8=st%8;m16=st%16
    if s8%4==0:kick(t)
    hat(t,0.05 if s8%2==1 else 0.02)
    if s8 in(0,3,6):note(hz(ch[0]-24),t,S*1.6,'triangle',0.16)
    note(hz(ch[MEL[m16]]+12+(2 if(bar%4==3 and s8>5)else 0)),t,S*0.9,'square',0.035)
    if s8==0:
        for n_ in ch:note(hz(n_),t,S*7,'sine',0.03)
    t+=S;st+=1
out=out[:N]*0.9
tt=np.arange(N)/SR;out*=np.clip(1-(tt-fade_at)/2.5,0,1)
out*=2.2;out=np.tanh(out)  # gentle loudness
pcm=(np.clip(out,-1,1)*32767*0.8).astype('<i2')
w=wave.open('bgm.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(np.repeat(pcm,2).tobytes());w.close()
print('bgm',dur,fade_at,float(np.abs(out).max()))
