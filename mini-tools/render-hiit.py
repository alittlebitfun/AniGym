"""Pulse Relay. 32 bars at 120 BPM. Run with Python, numpy, scipy and ffmpeg."""
import subprocess
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
beat = .5
rng = np.random.default_rng(302)
mix = np.zeros((64*SR,2))
tau = 2*np.pi

def clock(length):
    return np.arange(round(SR*length))/SR

def tone(key):
    return 440*2**((key-69)/12)

def put(at, x, vol, pan=0):
    i = round(at*SR)
    n = min(len(x), len(mix)-i)
    if n > 0:
        mix[i:i+n] += (vol*x[:n])[:,None]*np.sqrt([1-pan,1+pan])

def noise(t, hz):
    return sosfilt(butter(2,hz,btype='highpass',fs=SR,output='sos'),rng.normal(size=len(t)))

def env(t, a, r):
    return np.minimum(1,t/a)*np.minimum(1,(t[-1]-t)/r)

def lead(at, key, length, gain):
    t = clock(length)
    f = tone(key)
    # Bright, picked attack with a late vibrato and a dotted-eighth echo.
    p = tau*f*t + .54*np.sin(tau*5.7*t)*np.minimum(1,t/.28)
    x = np.tanh(1.4*np.sin(p+.78*np.exp(-13*t)*np.sin(3*p))+.47*np.sin(2.003*p)+.18*np.sin(3*p))
    x *= env(t,.004,.062)*(.68+.32*np.exp(-18*t))
    for k, pan in enumerate([0,.75,-.75]):
        put(at+.375*k,x,gain*.28**k,pan)

def riff(at, key, duration, gain):
    t = clock(duration)
    for pan in [-.7,.7]:
        p = tau*tone(key)*t*(1+pan*.003)
        chord = np.sin(p)+.57*np.sin(1.5*p)+.45*np.sin(2*p)+.27*np.sin(3*p)
        x = np.tanh((2.7+np.exp(-32*t))*chord)
        x = sosfilt(butter(2,[165,4100],btype='bandpass',fs=SR,output='sos'),x)
        put(at,x*env(t,.005,.047)*np.exp(-.9*t),gain,pan)

t = clock(.38)
kick = np.tanh(1.75*np.sin(tau*(49*t+3.15*(1-np.exp(-48*t)))))*np.exp(-10*t)
kick += noise(t,4900)*np.exp(-390*t)*.26
snare = (noise(t,1700)*.56+np.sin(tau*186*t)*.68)*np.exp(-17*t)
hat = noise(t,8600)*np.exp(-51*t)
roots = [38,34,41,36,38,34,36,33]
melody = [
 [(0,74,3),(3,77,1),(4,81,2),(7,79,1)],
 [(0,77,3),(4,74,1),(5,72,1),(6,74,2)],
 [(0,69,2),(2,72,1),(3,77,3),(6,81,2)],
 [(0,79,4),(5,76,1),(6,72,2)],
 [(0,74,1),(1,77,1),(2,81,3),(6,84,2)],
 [(0,82,3),(3,81,1),(4,77,2),(6,74,2)],
 [(0,76,2),(3,79,2),(5,76,1),(6,72,2)],
 [(0,73,2),(2,76,2),(4,81,3)]]
for bar in range(32):
    at = bar*2
    block, n = divmod(bar-2,10)
    work = bar>=2 and n<8
    key = roots[n] if work else (38 if n==8 else 33)
    if not work:
        # Drop to a roomy half-time pulse during the stepping breaks.
        put(at,kick,.64)
        put(at+1,snare,.26)
        for j in range(4):
            lead(at+.5*j,key+[24,31,36,31][j],.34,.13)
        if n==9 and bar<31:
            t = clock(1.95)
            put(at,noise(t,5200)*(t/2)**3*env(t,.1,.04),.11)
            for j in range(8):
                put(at+1+.125*j,snare,.035+j*.022)
        continue
    if n==0:
        t=clock(1.45)
        put(at,noise(t,4300)*np.exp(-4*t),.32)
    # Squats get a lower, syncopated bass break. The last set doubles the hook.
    for j in range(16):
        pos = at+j*.125
        if j in ([0,3,6,10,12] if block==1 else [0,4,8,12]):
            put(pos,kick,.93)
        if j in ([8] if block==1 else [4,12]):
            put(pos,snare,.59)
        if j%2==0 or block==2 or n==7:
            put(pos,hat,.27 if j%4==2 else .1,.4 if j%4 else -.5)
        if n in (3,7) and j>=13:
            put(pos,snare,.17+.075*(j-13))
        if j in ([0,3,6,10,12,15] if block==1 else [0,2,4,6,8,10,12,14]):
            t=clock(.232 if j!=15 else .11)
            p=tau*tone(key+(12 if j in (6,14) else 0))*t
            bass=np.sin(p)+.25*np.sin(2*p+.7*np.sin(3*p))
            put(pos,bass*env(t,.005,.04),.21 if j%4==0 else .41)
    for j in ([0,6,12] if block==1 else [0,3,6,10,12]):
        riff(at+.125*j,key+12,.32 if j!=12 else .47,.108 if block==1 else .147)
    for j,k,d in melody[n]:
        if block==1 and j%2:continue
        lead(at+j*.25,k-(12 if block==1 else 0),d*.25-.012,.25)
        if block==2:
            lead(at+j*.25,k-12,d*.25-.025,.115)
mix = np.tanh(mix*1.17)*.65
mix[-SR:] *= np.linspace(1,0,SR)[:,None]
dest = Path(__file__).resolve().parents[1]/'mini/audio/relay-100.mp3'
subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',
                '-metadata','title=脉冲接力 / Pulse Relay','-metadata','artist=AniGym',
                '-b:a','128k',str(dest)],input=(mix*32767).astype('<i2').tobytes(),check=True)
