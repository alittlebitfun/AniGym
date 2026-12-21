"""AniGym OST 01 / 逆光宣言 + OST 02 / 赤焰脉冲. Render with Python, numpy, scipy and ffmpeg.
Run from the repository root. No sample packs or network access required.
"""
from pathlib import Path
import argparse
import subprocess
import numpy as np
from scipy.io import wavfile
from scipy import signal

SR = 44100
OUT = Path(__file__).resolve().parents[1] / 'mini/audio'
OUT.mkdir(exist_ok=True)
tau = 2*np.pi
sin = np.sin
exp = np.exp
rng = np.random.default_rng(1927)

def hz(key):
    return 440 * 2**((key-69)/12)

def clock(duration):
    return np.arange(round(SR*duration))/SR

def filt(x, f, kind='lowpass', order=2):
    return signal.sosfilt(signal.butter(order,f,fs=SR,btype=kind,output='sos'),x,axis=0)

def noise(t, freq=4000):
    return filt(rng.normal(size=len(t)),freq,'highpass')

def env(t, attack=.003, release=.02):
    return np.clip(np.minimum(t/attack,(t[-1]-t)/release),0,1)

def put(bus, at, voice, gain=1, pan=0):
    start = round(at*SR)
    n = min(len(voice),len(bus)-start)
    if n <= 0:
        return
    x = voice[:n]*gain
    if bus.ndim==1:
        bus[start:start+n] += x
    else:
        bus[start:start+n,0] += x*np.sqrt(1-pan)
        bus[start:start+n,1] += x*np.sqrt(1+pan)

def ping(key, length=.21, color=1):
    t = clock(length)
    phase = tau*hz(key)*t
    return (sin(phase+color*exp(-28*t)*sin(phase*2.02))+.18*sin(phase*3.01))*exp(-4*t/length)*env(t,.001)

def sfx():
    # Non-overlapping one-second regions. Keep in sync with rhythm-audio.js.
    bank = np.zeros(SR*10)
    t = clock(.23)
    for index, key in enumerate((74,81)):
        # Springy pair, with a woodblock transient to cut through the lead.
        body = sin(tau*(hz(key-12)*t+2.9*(1-exp(-125*t))))*exp(-34*t)
        click = noise(t,2400)*exp(-180*t)
        put(bank,index,body+.36*ping(key,.23,.7)+.21*click,.66)
    put(bank,2,ping(81,.18,2),.54)
    put(bank,2.041,ping(86,.29),.51)
    put(bank,3,sin(tau*(112*t+4*(1-exp(-34*t))))*env(t)*exp(-20*t),.7)
    put(bank,3,noise(t,1200)*exp(-30*t),.14)
    for index, keys, step, size in [(4,[74,81,89],.054,.30),(5,[69,74,77,81,86],.054,.38),
                                    (6,[74,78,81,86,90,93],.084,.49),(7,[69],.05,.24),
                                    (8,[74,81],.052,.26),(9,[81,86],.033,.145)]:
        for j,key in enumerate(keys):
            put(bank,index+j*step,ping(key,size,.85),.5)
            put(bank,index+j*step+.044,ping(key-12,size,1.4),.17)
    t = clock(.29)
    put(bank,5,filt(noise(t,1200),6800)*sin(np.pi*t/.29)**2,.19)
    bank = np.tanh(bank)
    wavfile.write(OUT/'arcade.wav',SR,np.int16(bank*32500))
    return bank

# A bar is four 200 BPM pulses. Tuple lengths use the eighth-note grid.
# The first phrase leaps up a fifth, then answers with a falling minor third.
# Returning material is reharmonised and doubled at the octave.
chords = {
    'd':(38,[53,57,62,64]), 'b':(34,[53,57,58,62]), 'f':(41,[53,57,60,65]),
    'c':(36,[52,55,60,62]), 'g':(31,[50,55,58,65]), 'A':(33,[52,57,61,64]),
    'e':(40,[52,55,58,62]), 'a':(33,[52,57,60,64]), 'D':(38,[54,57,62,69])
}
# Each string starts with the harmony. '-' extends, '.' rests.
verse = [
 'd 69 - 76 77 - 76 74 72', 'b 74 - - - . 69 70 72',
 'f 69 - 65 - 72 - 69 -', 'A 73 - - 76 - - . .',
 'd 69 69 . 69 74 - 72 69', 'c 67 - 64 - . 67 69 72',
 'b 70 - 69 67 65 - 62 -', 'A 64 - - 61 64 67 69 .',
 'd 69 69 . 69 76 - 74 72', 'a 72 - 69 - . 67 69 72',
 'b 74 - 77 - 76 74 72 -', 'f 69 - - - . . 65 67',
 'g 70 - 70 - 69 67 65 67', 'e 70 - 74 - 76 - 77 -',
 'A 76 - - . 73 74 76 .',
]
chorus = [
 'b 77 - - 76 74 - 69 72', 'c 79 - - 77 76 - 72 -',
 'a 76 - 77 76 72 - 69 -', 'd 74 - - - . 69 72 74',
 'g 82 - - 81 79 - 77 76', 'f 81 - - 79 77 - 76 -',
 'e 74 - 70 - 67 69 70 74', 'A 73 - - - 76 - - .',
]
bridge = [
 'b 77 - 76 74 77 - 79 -', 'c 76 - - 72 76 77 79 81',
 'A 85 - . . . . 69 73',
 'd 74 . 69 74 77 . 76 74', 'c 72 . 67 72 76 . 77 79',
 'b 77 74 70 69 70 74 77 81', 'g 82 - 81 79 77 76 74 70',
 'A 73 74 76 77 79 81 82 85',
]
outro = [
 'b 77 - 74 - 81 - 79 77', 'c 76 - 79 - 84 - 82 79',
 'A 81 - 76 - 73 74 76 79', 'd 77 - 76 74 - . 69 72',
 'A 73 76 79 81 85 - 81 -', 'D 86 - - - - - - -'
]
arrangement = verse+chorus+bridge+chorus+outro
assert len(arrangement)==45

def wave(key,duration,part):
    t=clock(duration)
    f=hz(key)
    p=tau*f*t
    if part=='lead':
        vibrato=.0038*np.sin(tau*5.6*t)*np.clip((t-.08)*8,0,1)
        p=tau*f*np.cumsum(1+vibrato-.027*exp(-t*92))/SR
        # Saw harmonics with a rounded reed-like core.
        v=sum(sin(p*k)/k**1.23 for k in range(1,min(12,int(9200/f))))
        v += .44*sin(p+1.5*sin(2*p)*exp(-16*t))+.28*sin(p*.501)
        return np.tanh(v)*env(t,.008,.053)*(.74+.26*exp(-16*t))
    if part=='pluck':
        return (sin(p+exp(-9*t)*2.3*sin(p*2))+.25*sin(2.005*p))*exp(-6*t)*env(t,.002,.064)
    if part=='bass':
        return np.tanh(1.6*sin(p)+.55*sin(2*p)+.38*sin(3*p)+.25*sin(4*p))*env(t,.003,.029)
    if part=='guitar':
        p+=.28*(1-exp(-85*t))
        x=sum(sin(p*k+.6)/k for k in range(1,10))
        power=x+sin(p*1.501)+.6*sin(p*2.002)+.7*sin(p*3.002)+.29*noise(t)*exp(-84*t)
        return filt(filt(np.tanh(2.8*power),3600),145,'highpass')*env(t,.003,.031)*(.55+.45*exp(-16*t))
    return (sin(p)+.47*sin(2*p)+.31*sin(3*p)+.24*sin(4*p)+.16*sin(5*p))*env(t,.04,.12)

def drums():
    t=clock(.36)
    kick=sin(tau*(49*t+3.9*(1-exp(-56*t))+.76*(1-exp(-470*t))))
    kick=np.tanh(1.85*kick*exp(-10*t)+.21*noise(t)*exp(-160*t))*env(t,.0005)
    snare=filt(noise(t,1100),10400)*exp(-18*t)*.8
    snare+=sin(tau*(183*t+1.3*(1-exp(-140*t))))*exp(-23*t)
    clap=np.zeros(len(t))
    for delay in [0,.011,.021]:
        put(clap,delay,filt(noise(t,950),5300)*exp(-31*t))
    snare=np.tanh(snare+.46*clap)*env(t,.001)
    hat=filt(noise(t,7400),14900)*env(t,.001)
    t=clock(1.6)
    crash=filt(noise(t,5100),12500)*env(t,.002)*exp(-3.5*t)
    return kick,snare,hat*exp(-55*clock(.36)),hat*exp(-14*clock(.36)),crash

def render(speed, kit=None):
    global rng
    rng = np.random.default_rng(921)
    unit=.15/speed
    length=round(360*unit*SR)
    beat,back,melody=[np.zeros((length,2),np.float32) for _ in range(3)]
    kick,snare,hat,openhat,crash=drums()
    pumps=np.ones(length)
    def play(bus,pos,key,n,part,gain,pan=0):
        put(bus,pos*unit,wave(key,n*unit,part),gain,pan)
    for b,bar in enumerate(arrangement):
        code,*line=bar.split()
        assert len(line)==8
        bass,voicing=chords[code]
        offset=b*8
        drop=15<=b<25 or 31<=b<=43
        build=26<=b<31
        if b in [0,4,8,15,23,26,31,39,44]:
            put(beat,offset*unit,crash,.14,-.19)
        # One beat of silence before the last run.
        if b==25:
            play(back,offset,bass,2,'bass',.21)
        for i,tok in enumerate(line):
            pos=offset+i
            at=pos*unit
            if tok.isdigit():
                n=1
                while i+n<8 and line[i+n]=='-':
                    n+=1
                k=int(tok)
                if b==25 or 4<=b<=11:
                    play(melody,pos,k,n+.5,'pluck',.125,.05)
                play(melody,pos,k,n*.98,'lead',.168 if not 4<=b<=11 else .116)
                if drop or b in [0,1,2,3,44]:
                    play(melody,pos,k-12,n,'lead',.063,-.18)
                    if n>1 and b!=44:
                        third=next(x for x in range(k-3,k-6,-1) if x%12 in [0,2,4,5,7,9,10])
                        play(melody,pos,third,n,'pad',.043,.35)
            if b==25 or (b==44 and i>0):
                continue
            if i in ([0,2,4,6] if drop or b<4 or b>=41 else [0,3,6]):
                put(beat,at,kick,.57)
                idx=round(SR*at)
                curve=1-.53*exp(-clock(.25)/.09)
                span=min(len(curve),length-idx)
                pumps[idx:idx+span]=curve[:span]
            if i in ([2,6] if drop or build else [4]):
                put(beat,at,snare,.34)
            if b in (3,7,11,14,24,30,38,42) and i>=5:
                put(beat,at,snare,.14+.045*(i-5),.24*(i-6))
                if i==7:
                    put(beat,(pos+.5)*unit,snare,.17,-.16)
            put(beat,at,openhat if i%2 and drop else hat,.135 if i%2 else .064,.38*(-1)**i)
            if i%2==0 or drop or build:
                k=bass+(12 if i%4==3 else 0)
                play(back,pos,k,.92 if drop or build else 1.87,'bass',.255)
            if i==0:
                for j,k in enumerate(voicing):
                    for side in [-1,1]:
                        play(back,pos,k+side*.082,7.8,'pad',.036,side*.83)
            if i in ([0,3,4,6] if not drop else [0,2,3,5,6]):
                for side in [-1,1]:
                    play(back,pos+.037*(side+1),bass+12+.058*side,1.75 if i in [0,4,6] else .85,
                         'guitar',.078 if drop else .061,.76*side)
            if b<4 or b>=8:
                play(back,pos,voicing[[0,2,1,3,0,1,3,2][i]]+12,1.7,'pluck',.065,(-1)**i*.61)
            if b==30 and i>=4:
                put(beat,at+.5*unit,snare,.15+.02*(i-4))
        if b in [12,23,28,41]:
            t=clock(3*8*unit)
            sweep=noise(t,2600)*np.linspace(0,1,len(t))**3*env(t,.1,.05)
            put(beat,offset*unit,sweep,.085,.12)
    # Stereo dotted delay, a short diffuse room and kick ducking.
    for delay,gain in [(3,.155),(6,.083),(9,.041)]:
        n=round(delay*unit*SR)
        back[n:]+=gain*melody[:-n,::-1]
    for c in range(2):
        t=clock(.83)
        ir=filt(rng.normal(size=len(t)),7200)*exp(-t*6)*env(t,.026)
        ir/=np.linalg.norm(ir)
        send=filt(melody[:,c]+.48*back[:,c]+.24*beat[:,c],420,'highpass')
        back[:,c]+=.115*signal.fftconvolve(send,ir)[:length]
    if kit:
        for name,stem in [('drums',beat),('backing-fx',back*pumps[:,None]),('lead',melody)]:
            wavfile.write(kit/f'{name}.wav',SR,stem.astype(np.float32))
    x=back*pumps[:,None]+melody+beat
    x=filt(x,29,'highpass')
    x=.93*np.tanh(1.61*x)
    fade=round(.36*SR)
    x[-fade:]*=np.linspace(1,0,fade)[:,None]
    print(speed,len(x)/SR,'seconds, peak',round(abs(x).max(),3),'rms',round(np.sqrt((x*x).mean()),3),flush=True)
    return np.int16(x*32767)


# OST 02 / 赤焰脉冲. 32 bars in E minor. Each step is an eighth note.
# Low staccato guitars yield to a half-time bridge, then a harmonised reprise.
fire_chords={
 'e':(28,[52,55,59,66]), 'C':(36,[48,55,59,64]), 'G':(31,[50,55,59,62]),
 'D':(38,[50,54,57,64]), 'a':(33,[52,57,60,64]), 'B':(35,[51,54,59,63]),
 'b':(35,[50,54,59,62])
}
fire_hook=[
 'C 76 - - 74 76 - 79 83', 'D 81 - - - 78 - 76 74',
 'e 79 - 78 76 - 71 74 76', 'G 74 - - - . 71 74 79',
 'C 84 - - 83 79 - 76 74', 'a 81 - - 79 76 74 72 -',
 'B 71 - 75 - 78 81 83 -', 'e 76 - - - - . 71 74'
]
fire_lines=[
 'e 64 - . 67 69 - 71 -','e . 71 74 71 - . 67 66',
 'C 64 - - 67 72 - 71 -','B 66 - - - . 63 66 71',
 'e 76 - . 74 71 - 67 69','G 71 - 74 71 - . 67 66',
 'a 69 - 72 - 76 74 72 -','B 71 - 75 - 78 - 81 83'
]+fire_hook+[
 'C 79 - - - 76 - 74 -','G 71 - - - . . 74 76',
 'a 72 - - - 76 - 79 -','B 78 - . 75 78 81 83 .'
]+fire_hook[:7]+[
 'e 83 - - 81 79 - 78 -','C 76 - - 74 76 - 79 -',
 'D 81 - - - 78 - 74 -','B 75 - 78 - 81 - 83 -','e 76 - - - - - - -'
]

def overdrive(key,length,muted):
    t=clock(length)
    p=tau*hz(key)*t+.32*(1-exp(-100*t))
    x=sum(sin(k*p+.21*k)/k for k in range(1,10))
    x+=.85*sin(1.499*p)+.55*sin(2.997*p)+.37*noise(t,3200)*exp(-75*t)
    x=np.tanh((3.2 if muted else 2.5)*x)
    x=filt(filt(x,125,'highpass'),2400 if muted else 4450,'lowpass',4)
    return x*env(t,.001,.028)*(.33+.67*exp(-t*(13 if muted else 3)))

def render_fire(speed):
    global rng
    rng=np.random.default_rng(761)
    u=.25/speed
    length=round(256*u*SR)
    beat,band,lead=[np.zeros((length,2),np.float32) for _ in range(3)]
    kick,snare,hat,opened,crash=drums()
    t=clock(.63)
    tom=sin(tau*(84*t+3.6*(1-exp(-38*t))))*exp(-8*t)*env(t)
    assert len(fire_lines)==32
    for bar,line in enumerate(fire_lines):
        code,*notes=line.split()
        assert len(notes)==8
        bass,keys=fire_chords[code]
        bridge=16<=bar<20
        full=8<=bar<16 or 20<=bar<31
        for i,note in enumerate(notes):
            at=(bar*8+i)*u
            if bar in (0,4,8,12,16,20,24,28,31) and not i:
                put(beat,at,crash,.24,.32)
                put(beat,at,tom,.26)
            if note.isdigit():
                k=int(note)
                n=1
                while i+n<8 and notes[i+n]=='-':n+=1
                span=n*u*.97
                # Bends and delayed vibrato on the long notes.
                t=clock(span)
                p=tau*hz(k)*t-1.15*(1-exp(-68*t))+.58*sin(tau*5.6*t)*np.clip((t-.10)*7,0,1)
                voice=np.tanh(1.45*sin(p)+.48*sin(2*p)+.37*sin(3*p)+.31*sin(p*2.004))
                put(lead,at,voice*env(t,.012,.08),.12 if bridge else .195)
                put(lead,at,wave(k-12,span,'lead'),.089,-.2)
                if full and n>=2:
                    harmony=next(h for h in range(k-3,k-6,-1) if h%12 in (0,2,4,6,7,9,11))
                    put(lead,at+.012,wave(harmony,span,'lead'),.078,.55)
                if bridge or bar<4:put(lead,at,ping(k+12,u*2),.079,.35)
            if not i:
                for j,key in enumerate(keys):
                    put(band,at,wave(key,7.98*u,'pad'),.049 if bridge else .03,.65*(-1)**j)
            if bar==31 and i:continue
            if i in ([0,4] if bridge else [0,2,3,4,6] if full else [0,3,4,7]):
                put(beat,at,kick,.63)
            if i in ([4] if bridge or bar<4 else [2,6]):
                put(beat,at,snare,.39,-.09)
            if bar in (3,7,15,19,23,27,30) and i>=4:
                for sub in (0,.5):
                    put(beat,at+sub*u,tom if i<6 else snare,.14+.037*(i-4),.25*(i-6))
            put(beat,at,opened if full and i%2 else hat,.094 if i%2 else .061,.52)
            if bridge:
                put(band,at,wave(keys[[0,2,1,3,0,2,1,3][i]]+12,2.1*u,'pluck'),.107,(-1)**i*.61)
            if not bridge or i%4==0:
                span=7.7 if bar==31 else 3.82 if bridge else .94
                put(band,at,wave(bass,span*u,'bass'),.226)
            if (bridge and i) or (full and i in (1,4,7)):continue
            muted=not (bridge or full or i in (0,3,6))
            span=7.85 if bridge or bar==31 else 1.94 if full and i in (0,3,6) else .83
            for side in (-1,1):
                put(band,at+.006*(1+side),overdrive(bass+12+side*.064,span*u,muted),
                    .06 if bridge else .138,.86*side)
        if bar in (6,18,26):
            t=clock(16*u)
            put(beat,bar*8*u,noise(t,2700)*env(t,.05,.08)*np.linspace(0,1,len(t))**3,.097)
    for delay,gain in [(1.5,.16),(3,.09),(4.5,.052)]:
        n=round(delay*u*SR)
        band[n:]+=gain*lead[:-n,::-1]
    for c in range(2):
        t=clock(1.16)
        ir=filt(rng.normal(size=len(t)),6500)*exp(-t*5.2)*env(t,.019)
        send=filt(lead[:,c]+.28*beat[:,c]+.37*band[:,c],370,'highpass')
        band[:,c]+=.175*signal.fftconvolve(send,ir/np.linalg.norm(ir))[:length]
    x=.92*np.tanh(1.73*filt(beat+band+lead,32,'highpass'))
    x[-SR:]*=np.linspace(1,0,SR)[:,None]
    print('Fireline',speed,len(x)/SR,'seconds, peak',round(abs(x).max(),3),'rms',round(np.sqrt((x*x).mean()),3),flush=True)
    return np.int16(x*32767)


def export_kit(folder,bank):
    import mido
    folder.mkdir(parents=True,exist_ok=True)
    sounds=folder/'SFX'
    sounds.mkdir(exist_ok=True)
    names='left right perfect miss combo change clear count go select'.split()
    for i,name in enumerate(names):
        x=bank[i*SR:(i+1)*SR]
        stop=np.flatnonzero(abs(x)>1e-5)[-1]+441
        wavfile.write(sounds/f'{i:02d}-{name}.wav',SR,np.int16(x[:stop]*32500))

    # A two-track composition sketch at the exercise tempo (100 BPM).
    midi=mido.MidiFile(ticks_per_beat=480)
    lead,harmony=midi.add_track('Lead'),midi.add_track('Harmony')
    lead.append(mido.MetaMessage('set_tempo',tempo=600000))
    for ch,track in enumerate((lead,harmony)):
        track.append(mido.Message('program_change',channel=ch,program=[81,48][ch]))
    delay=0
    for bar in arrangement:
        code,*line=bar.split()
        for i,tok in enumerate(line):
            if tok=='.':
                delay+=120
            elif tok.isdigit():
                n=1
                while i+n<8 and line[i+n]=='-':
                    n+=1
                lead.append(mido.Message('note_on',note=int(tok),velocity=96,time=delay))
                lead.append(mido.Message('note_off',note=int(tok),time=120*n))
                delay=0
        bass,notes=chords[code]
        for key in [bass]+notes:
            harmony.append(mido.Message('note_on',note=key,channel=1,velocity=55))
        for i,key in enumerate([bass]+notes):
            harmony.append(mido.Message('note_off',note=key,channel=1,time=0 if i else 960))
    midi.save(folder/'Skyline-Oath.mid')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--effects-only', action='store_true')
    parser.add_argument('--preview',type=Path,help='Also export a dry SFX reel and lossless song master here')
    parser.add_argument('--kit',type=Path,help='Export 10 one-shots, MIDI and 3 premaster stems (requires mido)')
    parser.add_argument('--fire-only',action='store_true',help='Render only track 02')
    args=parser.parse_args()
    if not args.effects_only:
        for speed in [1,.75,.5]:
            pcm=render_fire(speed)
            dest=OUT/f'fireline-{int(speed*100)}.mp3'
            subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',
                            '-metadata','title=赤焰脉冲 / Fireline','-metadata','artist=AniGym',
                            '-b:a','192k',str(dest)],input=pcm.tobytes(),check=True)
    if args.fire_only:
        raise SystemExit
    bank=sfx()
    if args.preview:
        args.preview.mkdir(exist_ok=True,parents=True)
        reel=np.zeros(SR*6)
        for i,j in enumerate([7,7,8,0,1,0,1,2,3,4,5,6]):
            put(reel,.44*i,bank[j*SR:(j+1)*SR])
        wavfile.write(args.preview/'AniGym-SFX.wav',SR,np.int16(reel*30700))
    if args.effects_only:
        raise SystemExit
    if args.kit:
        export_kit(args.kit,bank)
    for speed in [1,.75,.5]:
        pcm=render(speed,args.kit if speed==1 else None)
        if speed==1 and args.preview:
            wavfile.write(args.preview/'逆光宣言.wav',SR,pcm)
        dest=OUT/f'skyline-{int(speed*100)}.mp3'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',
                        '-metadata','title=逆光宣言 / Skyline Oath','-metadata','artist=AniGym',
                        '-b:a','192k',str(dest)],input=pcm.tobytes(),check=True)
