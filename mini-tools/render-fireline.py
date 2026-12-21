"""Fireline, 32 bars / 120 BPM. Standalone instrumental score for seated lifts.
Requires Python, NumPy, SciPy and ffmpeg. All sources are synthesized here.
"""
from pathlib import Path
import subprocess
import numpy as np
from scipy import signal

SR=44100
TAU=2*np.pi
out=Path(__file__).resolve().parents[1]/'mini/audio'
out.mkdir(exist_ok=True)
def hz(m):
    return 440*2**((m-69)/12)

def time(n):
    return np.arange(round(n*SR))/SR

def env(t,a,r):
    return np.minimum(1,np.minimum(t/a,(t[-1]-t)/r)).clip(0)**1.35

def filter_at(x,f,mode='lowpass'):
    return signal.sosfilt(signal.butter(2,f,fs=SR,btype=mode,output='sos'),x)

def bell(k,d):
    # Hammer on an inharmonic steel tongue, with a soft felt second strike.
    t=time(d)
    p=TAU*hz(k)*t
    x=sum(g*np.sin(p*r)*np.exp(-t*s) for r,g,s in
          [(1,1,2.7),(1.004,.41,3.6),(2.01,.34,4),(3.875,.26,9),(5.21,.2,17),(8.11,.08,26)])
    return x*env(t,.002,.09)

def reed(k,d,choir=False):
    # French horn choir. Each player has a separate breath, drift and scoop.
    t=time(d)
    f=hz(k)
    attack=min(.075,d*.29)
    p=TAU*f*t+.26*np.sin(TAU*4.8*t)+1.6*np.exp(-t*63)
    v=np.zeros_like(t)
    for h in range(1,min(19,int(8400/f))):
        form=np.exp(-((f*h-(730 if choir else 1120))/430)**2)
        v+=np.sin(h*p+.1*h)*(.66+form*1.15)/(h**(.94 if choir else .72))
    return np.tanh(v)*env(t,attack,min(.17,.25*d))

def bowed(k,d):
    t=time(d)
    x=np.zeros_like(t)
    for off in [-.13,-.031,.046,.11]:
        p=TAU*hz(k+off)*t+.42*np.sin((4.7+off)*TAU*t)
        x+=signal.sawtooth(p,.88)
    return filter_at(x,3100)*env(t,min(.13,.21*d),min(.3,.3*d))*.38

def syllable(k,d,vowel,accent):
    # A talking bass: pitched glottal pulses through three vowel resonators.
    # The consonant and vowel change with the rhythm, without recorded vocals.
    t=time(d)
    bend=1.9*accent*np.exp(-52*t)-1.35*(t/d)**2
    ph=TAU*np.cumsum(hz(k+bend))/SR
    src=signal.sawtooth(ph,.065)+.24*np.sin(.5*ph)
    formants=[(740,1160,2450),(415,1850,2740),(355,740,2180),(510,970,2500),(310,2230,3030)]
    x=np.zeros_like(t)
    for f,g,q in zip(formants[vowel],[1,.71,.4],[4,8,10]):
        b,a=signal.iirpeak(f,q,fs=SR)
        x+=g*signal.lfilter(b,a,src)
    x=x/max(.07,np.std(x))
    consonant=filter_at(rng.normal(size=t.size),2900,'highpass')*np.exp(-105*t)
    return (.72*np.tanh(.92*x)+.25*consonant)*env(t,.002 if accent else .012,.036)

def sub(k,d,slide=0):
    t=time(d)
    f=hz(k+slide*np.clip((t/d-.62)/.38,0,1))
    p=TAU*(np.cumsum(f)/SR+1.72*(1-np.exp(-t*42)))
    x=np.sin(p)+.2*np.sin(2*p)+.11*np.sin(3*p)
    return np.tanh(1.47*x)*env(t,.009,.069)*np.exp(-t*.95)

def percussion():
    t=time(.74)
    w=rng.normal(size=len(t))
    thump=np.sin(TAU*(46*t+4.5*(1-np.exp(-t*38))))*np.exp(-t*12)
    stomp=thump+.34*np.sin(TAU*117*t)*np.exp(-t*32)+.46*w*np.exp(-t*223)
    rim=(np.sin(TAU*882*t)+.64*np.sin(TAU*1435*t)+.24*w)*np.exp(-t*47)
    snap=filter_at(w,1450,'highpass')*np.exp(-t*21)
    snap+=np.roll(snap,515)*.72+np.roll(snap,1090)*.52
    snap=filter_at(snap,8800)
    shake=filter_at(w,6700,'highpass')*np.exp(-t*66)*env(t,.005,.018)
    boom=sum(np.sin(TAU*(f*t+1.5*(1-np.exp(-27*t)))) for f in (66,104,136))*np.exp(-7*t)
    return [x*env(t,.0006,.04) for x in (stomp,rim,snap,shake,boom)]

# B flat minor. Leave space between the calls so the two registers can reply.
chords={
 'm':(34,[53,58,61,65]),'g':(30,[49,54,58,65]),'d':(37,[53,56,61,68]),
 'a':(32,[51,56,60,63]),'e':(39,[51,54,58,65]),'f':(29,[53,57,60,63])}
harmony='mgem'+'gdaf'+'mmga'+'emgf'+'gdea'+'gadm'+'egaf'+'gam'+'m'
# Pairs of eighth-note position, pitch and length. The brass enters only at 40s.
anthem=[
 [(0,70,3),(3,73,1),(4,77,3),(7,75,1)],[(0,72,5),(6,68,1),(7,72,1)],
 [(0,73,2),(2,72,1),(3,68,3),(6,65,2)],[(0,70,6),(6,65,2)],
 [(0,66,3),(3,70,2),(5,73,2),(7,75,1)],[(0,77,4),(4,78,2),(6,77,2)],
 [(0,75,3),(3,72,1),(4,68,2),(6,63,2)],[(0,65,3),(3,69,2),(5,72,1),(6,75,2)],
 [(0,82,6),(6,80,2)],[(0,75,4),(4,72,2),(6,68,2)],
 [(0,70,3),(3,73,1),(4,77,2),(6,73,2)],[(0,70,7.5)]]
flow=[
 'A..bC.a.D..cE.a.', 'A.ba.A..D.c..ba.', 'C.a.bba.D..e..c.', 'A...b.ac..E.d.c.',
 'A.b.c..bD.ca..e.', 'B..aC..bA.a.b.c.', 'C.ac..b.A..eC.b.', 'A..a.B.aD.......']
assert len(harmony)==32 and all(len(x)==16 for x in flow)

def render(rate):
    global rng
    rng=np.random.default_rng(40124)
    u=.125/rate
    samples=round(512*u*SR)
    mix=np.zeros((samples,2),np.float32)
    hall=np.zeros_like(mix)
    stomp,rim,snap,shake,boom=percussion()
    def add(i,x,g,p=0,room=0):
        start=round(i*u*SR)
        n=min(len(x),samples-start)
        if n<=0:return
        y=x[:n,None]*g*np.sqrt([1-p,1+p])
        mix[start:start+n]+=y
        if room:hall[start:start+n]+=y*room
    for bar,symbol in enumerate(harmony):
        bass,keys=chords[symbol]
        o=bar*16
        # 0-16 s. Hollow metal, quiet string harmonics, a heartbeat.
        if bar<8:
            for i,j in enumerate([1,3,2,0] if bar%2 else [0,2,1,3]):
                add(o+[0,6,8,14][i],bell(keys[j]+12,1.75),.09 if i%2 else .123,(-1)**i*.36,.54)
            for j,k in enumerate(keys[:3]):
                add(o,bowed(k-12,16*u),.052+.006*bar,(j-1)*.6,.6)
            for i in (0,8):
                add(o+i,stomp,.23 if bar<4 else .32)
                add(o+i,boom,.061,0,.4)
            if bar>=4:
                for i in (3,6,11,14):add(o+i,rim,.095,-.31,.26)
                add(o,sub(bass,12*u),.17)
        # 16-32 s. Dry half-time break, clipped consonants, staggered sub drops.
        if 8<=bar<16:
            for i,c in enumerate(flow[bar-8]):
                if c=='.':continue
                vowel=ord(c.lower())-97
                accent=c.isupper()
                pitch=46+[0,3,-2,5,0][vowel]+(5 if bar%2 else 0)
                if i>=8:pitch+=7 if bar%2==0 else -5
                length=1 if i<15 and flow[bar-8][i+1]!='.' else (2.65 if accent else 1.6)
                add(o+i,syllable(pitch,length*u,vowel,accent),.245 if accent else .169,.13 if i>=8 else -.13,.07)
                if accent:add(o+i+.07,syllable(pitch-12,length*u,vowel,1),.115,.3,.03)
            for i,d in [(0,5),(6,2),(10,5)]:
                add(o+i,sub(bass,d*u,-5 if i==10 else 0),.322)
                add(o+i,stomp,.423)
            add(o+8,snap,.34,0,.21)
            for i in (4,12):add(o+i,rim,.121,.38,.1)
            for i in [0,2,4,6,7,9,10,12,14,14.5,15]:
                add(o+i,shake,.21 if i%2 else .13,.48*(-1)**int(i))
            if bar%2:add(o+13,bell(keys[1]+24,.52),.095,-.48,.34)
        # 32-40 s. Sudden silence in the bass, bowed crescendo, snare roll.
        if 16<=bar<20:
            add(o,bell(keys[0]+12,2),.11,.32,.76)
            for j,k in enumerate(keys):
                add(o,bowed(k,16*u),.046*(bar-15),(-1)**j*.69,.42)
            for i in range(0,16,[8,4,2,1][bar-16]):
                if bar==19 and i>=14:continue
                add(o+i,boom,.07+.022*(bar-16),.35*(-1)**i,.24)
                if bar>=18:add(o+i,snap,.085+.012*i,0,.15)
            if bar==18:
                t=time(30*u)
                add(o,filter_at(rng.normal(size=len(t)),4000,'highpass')*(t/t[-1])**3*env(t,.1,.04),.12,0,.15)
        # 40-64 s. Stacked low brass, racing violas, orchestral drums, then a held cadence.
        if bar>=20:
            for i,k,n in anthem[bar-20]:
                for detune,pan in [(-.076,-.58),(.062,.57),(0,0)]:
                    add(o+2*i,reed(k+detune,2*n*u),.105,pan,.33)
                add(o+2*i,reed(k-12,2*n*u,True),.172,.08,.36)
                if bar>=24:add(o+2*i,reed(k-5,2*n*u,True),.082,-.21,.43)
            for j,k in enumerate(keys):
                add(o,bowed(k-12,16*u),.11,(-1)**j*.63,.26)
            for i in ([0] if bar==31 else range(0,16,2)):
                add(o+i,bowed(keys[[0,1,2,1,3,2,1,2][i//2]],1.89*u),.154,(-1)**(i//2)*.62,.19)
            for i in ([0] if bar==31 else [0,4,8,12]):
                add(o+i,stomp,.55)
                add(o+i,boom,.153 if not i%8 else .091,0,.29)
                if i%8:add(o+i,snap,.34,0,.3)
                add(o+i,sub(bass,3.7*u),.21)
            if bar in (20,24,28,31):
                t=time(1.7)
                add(o,filter_at(rng.normal(size=len(t)),4200,'highpass')*np.exp(-3*t)*env(t,.006,.05),.12,.24,.28)
            if bar in (23,27,30):
                for i in [10,11,13,14,15]:add(o+i,boom,.095,.19*(i-12),.16)
    t=time(1.33)
    for side in (0,1):
        ir=filter_at(rng.normal(size=len(t)),6200)*env(t,.041,.22)*np.exp(-4.6*t)
        ir/=np.linalg.norm(ir)
        mix[:,side]+=signal.fftconvolve(hall[:,side],ir)[:samples]
    mix=filter_at(mix.T,29,'highpass').T
    mix=.82*np.tanh(mix*1.38)
    mix[-SR:]*=np.linspace(1,0,SR)[:,None]
    print(rate,'RMS dB per four seconds',np.round([20*np.log10(np.std(x)) for x in np.array_split(mix,16)],1),flush=True)
    return (32767*mix).astype('<i2')

if __name__=='__main__':
    for rate in [1,.75,.5]:
        audio=render(rate)
        dest=out/f'fireline-{round(100*rate)}.mp3'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',
                        '-metadata','title=赤焰脉冲 / Fireline','-metadata','artist=AniGym',
                        '-b:a','192k',str(dest)],input=audio.tobytes(),check=True)
