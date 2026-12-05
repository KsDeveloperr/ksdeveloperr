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

# ---- extra set for full videos ----
def noise(s): return rng.normal(0,1,int(SR*s))
def env_ad(n,a=0.01,d=0.3):
    tt=np.arange(n)/SR; return np.minimum(1,tt/a)*np.exp(-tt/d)
# beep (start light / UI)
tt=t(0.18); save('beep.wav',np.sin(2*np.pi*880*tt)*np.minimum(1,(0.18-tt)*40)*np.minimum(1,tt*200))
# buzzer
tt=t(0.6); sq=np.sign(np.sin(2*np.pi*140*tt))+0.5*np.sign(np.sin(2*np.pi*283*tt)); save('buzzer.wav',lp(sq,0.25)*np.minimum(1,(0.6-tt)*20))
# door (car door thunk)
tt=t(0.5); f=90*np.exp(-tt*8)+45; x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*9); x[:900]+=lp(rng.normal(0,1,900),0.3)*1.2; save('door.wav',x)
# keys (keyboard clatter)
tt=t(0.9); x=np.zeros_like(tt)
for k in range(9):
    i=int((0.05+k*0.09+rng.random()*0.03)*SR); n=int(0.03*SR); w=rng.normal(0,1,n); x[i:i+n]+=(w-lp(w,0.3))*env_ad(n,0.001,0.006)
save('keys.wav',x)
# hit (ball strike)
tt=t(0.25); x=np.sin(2*np.pi*(420*np.exp(-tt*20)+180)*tt)*np.exp(-tt*30); x[:300]+=rng.normal(0,1,300)*0.8; save('hit.wav',x)
# bang (starting gun)
tt=t(1.0); n=noise(1.0); x=n*np.exp(-tt*9)+lp(n,0.05)*np.exp(-tt*3)*2; save('bang.wav',x)
# rev (engine rev)
tt=t(1.4); f=60+80*np.sin(np.pi*np.minimum(tt/1.2,1))**1.5; ph=2*np.pi*np.cumsum(f)/SR
saw=sum(np.sin(k*ph)/k for k in range(1,12)); save('rev.wav',lp(saw,0.15)*np.minimum(1,tt*8)*np.minimum(1,(1.4-tt)*5))
# cheer (crowd swell)
tt=t(2.0); n=noise(2.0); b=lp(n,0.12)-lp(n,0.02); save('cheer.wav',b*np.sin(np.pi*tt/2.0)**1.5)
# heartbeat (lub-dub)
tt=t(0.8); x=np.zeros_like(tt)
for st,a in [(0,1),(0.22,0.7)]:
    i=int(st*SR); s=tt[:len(tt)-i]; x[i:]+=a*np.sin(2*np.pi*(55+20*np.exp(-s*30))*s)*np.exp(-s*18)
save('heartbeat.wav',x)
# screech (tyre)
tt=t(1.1); f=1900+300*np.sin(2*np.pi*7*tt); w=noise(1.1); x=np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+0.3*(w-lp(w,0.4)); save('screech.wav',x*np.minimum(1,tt*10)*np.minimum(1,(1.1-tt)*4))
# crash (impact + debris)
tt=t(1.6); n=noise(1.6); x=lp(n,0.2)*np.exp(-tt*4)*2+ (n-lp(n,0.3))*np.exp(-tt*2.5)*0.6
for k,f0 in enumerate([620,1340,2210]): x+=0.4*np.sin(2*np.pi*f0*tt)*np.exp(-tt*(6+k*3))
f=80*np.exp(-tt*5)+30; x+=1.5*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*4); save('crash.wav',x)
# alarm (two-tone warning)
tt=t(1.0); f=np.where((tt*4).astype(int)%2==0,960,720); save('alarm.wav',np.sin(2*np.pi*np.cumsum(f)/SR)*0.8)
# ambiences (16 s loops)
tt=t(16)
save('amb-lab.wav',0.6*np.sin(2*np.pi*60*tt)+0.3*np.sin(2*np.pi*120*tt)+0.5*lp(noise(16),0.02))
n=noise(16); save('amb-street.wav',lp(n,0.03)*(0.7+0.3*np.sin(2*np.pi*0.07*tt))+0.15*(lp(n,0.2)-lp(n,0.05)))
save('amb-room.wav',0.4*np.sin(2*np.pi*50*tt)+0.6*lp(noise(16),0.01))
n=noise(16); save('amb-crowd.wav',(lp(n,0.15)-lp(n,0.03))*(0.8+0.2*np.sin(2*np.pi*0.2*tt)))
ph=2*np.pi*np.cumsum(70+6*np.sin(2*np.pi*0.3*tt))/SR; save('amb-engine.wav',lp(sum(np.sin(k*ph)/k for k in range(1,8)),0.1)+0.2*lp(noise(16),0.05))
save('amb-night.wav',lp(noise(16),0.006)*(0.7+0.3*np.sin(2*np.pi*0.05*tt)))
print('extra ok')
