# Synthesise the channel SFX set into a folder: .venv-whisperx/bin/python scripts/make_sfx.py public/sfx
import numpy as np, wave, sys, os
SR=44100; out=sys.argv[1]; rng=np.random.default_rng(7)
def save(name,x):
    x=x/ (np.max(np.abs(x))+1e-9)*0.9
    d=(x*32767).astype(np.int16)
    with wave.open(os.path.join(out,name),'wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(d.tobytes())
def t(s): return np.arange(int(SR*s))/SR
def lp(x,a):  # one-pole lowpass
    y=np.empty_like(x);acc=0.0
    for i,v in enumerate(x): acc+=a*(v-acc);y[i]=acc
    return y
# glass clink
tt=t(1.2); x=sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*d) for f,a,d in[(2350,1,5),(3870,.6,7),(5620,.4,9),(7410,.25,12)])
x[:200]+=rng.normal(0,.5,200); save('clink.wav',x)
# tray rattle: metallic hits
tt=t(0.7); x=np.zeros_like(tt)
for k,st in enumerate([0,.06,.14,.25,.38]):
    i=int(st*SR); n=len(tt)-i; s=tt[:n]
    x[i:]+= (1-k*.15)*sum(np.sin(2*np.pi*f*s)*np.exp(-s*d) for f,d in[(890+k*40,18),(1730,25),(2980,30)])
    x[i:i+300]+=rng.normal(0,.6,300)
save('rattle.wav',x)
# glass slide: band noise with rising filter
tt=t(0.9); n=rng.normal(0,1,len(tt)); hp=n-lp(n,0.2); env=np.sin(np.pi*tt/0.9)**2
save('slide.wav',lp(hp,0.5)*env*(0.5+tt))
# time stop: tape-stop sweep + sub drone
tt=t(2.2); f=700*np.exp(-tt*2.2)+40; ph=2*np.cumsum(np.pi*f)/SR
x=np.sin(ph)*np.exp(-tt*0.6)+0.5*np.sin(2*np.pi*55*tt)*np.minimum(1,tt*4)*np.exp(-tt*0.8)
x+=0.15*lp(rng.normal(0,1,len(tt)),0.02)
save('timestop.wav',x)
# shimmer: rising chimes
tt=t(1.6); x=np.zeros_like(tt)
for k,f in enumerate([1568,1976,2349,2637,3136,3951]):
    i=int(k*0.09*SR); s=tt[:len(tt)-i]; x[i:]+=np.sin(2*np.pi*f*s)*np.exp(-s*4)
save('shimmer.wav',x)
# tick
tt=t(0.05); x=np.sin(2*np.pi*3000*tt)*np.exp(-tt*120); save('tick.wav',x)
# thump
tt=t(0.6); f=120*np.exp(-tt*6)+35; x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*5); x[:400]+=rng.normal(0,.4,400); save('thump.wav',x)
# cafe ambience: murmur + distant cup clinks
tt=t(16); m=lp(rng.normal(0,1,len(tt)),0.03); m=m-lp(m,0.002)
mod=0.6+0.4*np.sin(2*np.pi*0.3*tt)*np.sin(2*np.pi*0.11*tt+1)
x=m*mod*3
for st in [2.1,5.3,8.8,13.2]:
    i=int(st*SR); s=tt[:int(0.4*SR)]; x[i:i+len(s)]+=0.08*np.sin(2*np.pi*(3100+st*20)*s)*np.exp(-s*14)
save('cafe.wav',x)
print('ok')
