"""Original instrumental arrangement for the invitation. No sampled song or cover.
General MIDI acoustic instrument samples are from TimGM6mb.
"""
import ctypes as C, ctypes.util, numpy as np, wave, subprocess, tempfile, os
from pathlib import Path
lib=C.CDLL(ctypes.util.find_library('fluidsynth'))
def sig(name,args,restype=C.c_int):
 f=getattr(lib,name); f.argtypes=args; f.restype=restype; return f
P=C.c_void_p; I=C.c_int; D=C.c_double; S=C.c_char_p
settings=sig('new_fluid_settings',[],P)()
sig('fluid_settings_setnum',[P,S,D])(settings,b'synth.sample-rate',44100.0)
sig('fluid_settings_setnum',[P,S,D])(settings,b'synth.gain',.62)
synth=sig('new_fluid_synth',[P],P)(settings)
sf=sig('fluid_synth_sfload',[P,S,I])(synth,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)
program=sig('fluid_synth_program_select',[P,I,I,I,I])
cc=sig('fluid_synth_cc',[P,I,I,I])
on=sig('fluid_synth_noteon',[P,I,I,I]);off=sig('fluid_synth_noteoff',[P,I,I])
render=sig('fluid_synth_write_s16',[P,I,P,I,I,P,I,I])
# Acoustic guitar, hammered dulcimer (santoor-like), flute, warm strings,
# soft sitar punctuation and restrained hand percussion.
for ch,patch,vol,pan in [(0,24,80,44),(1,15,91,67),(2,73,92,64),(3,48,55,81),(4,104,64,32),(5,45,68,60)]:
 program(synth,ch,sf,0,patch);cc(synth,ch,7,vol);cc(synth,ch,10,pan);cc(synth,ch,91,33)
cc(synth,9,7,48);cc(synth,9,91,20)
# 6/8 at a gently flowing 82 dotted-quarter beats/min, 16 bars.
unit=60/82/3; bar=6*unit; notes=[]
def note(ch,pitch,beat,length,velocity):
 t=max(0,beat*unit);notes.append((t,1,ch,pitch,velocity));notes.append(((beat+length)*unit,0,ch,pitch,0))
# D major, Bm, G, A; rounded cadence. Voicing avoids overly bright brass.
chords=[(50,[62,66,69]),(47,[59,62,66]),(43,[55,59,62]),(45,[57,61,64]),(50,[62,66,69]),(47,[59,62,66]),(43,[55,59,62]),(45,[57,61,64]),(50,[62,66,69]),(49,[57,61,64]),(47,[59,62,66]),(43,[55,59,62]),(40,[52,55,59]),(45,[57,61,64]),(43,[55,59,62]),(50,[62,66,69])]
melody=[
 [(0,66,1),(1,69,2),(3,71,1),(4,69,2)],
 [(0,66,2),(2,62,1),(3,66,2),(5,64,1)],
 [(0,62,2),(2,66,1),(3,67,1),(4,69,2)],
 [(0,64,1),(1,66,1),(2,69,1),(3,73,2),(5,71,1)],
 [(0,69,2),(2,66,1),(3,74,2),(5,73,1)],
 [(0,71,2),(2,69,1),(3,66,2),(5,64,1)],
 [(0,62,1),(1,66,2),(3,67,1),(4,69,2)],
 [(0,64,2),(2,61,1),(3,64,2),(5,66,1)],
 [(0,69,1),(1,71,1),(2,74,2),(4,73,1),(5,71,1)],
 [(0,69,2),(2,66,1),(3,64,2),(5,66,1)],
 [(0,71,2),(2,74,1),(3,76,2),(5,74,1)],
 [(0,71,1),(1,69,1),(2,67,1),(3,66,2),(5,64,1)],
 [(0,64,2),(2,67,1),(3,71,2),(5,69,1)],
 [(0,66,1),(1,69,2),(3,73,2),(5,74,1)],
 [(0,71,2),(2,69,1),(3,67,2),(5,66,1)],
 [(0,64,1),(1,66,1),(2,69,1),(3,66,1),(4,62,2)]
]
chords=chords+chords
variation=[phrase.copy() for phrase in melody]
variation[4]=[(0,69,1),(1,71,1),(2,74,2),(4,76,1),(5,74,1)]
variation[9]=[(0,73,2),(2,71,1),(3,69,1),(4,66,2)]
variation[12]=[(0,67,1),(1,71,1),(2,76,2),(4,74,1),(5,71,1)]
melody=melody+variation
for j,(bass,voicing) in enumerate(chords):
 x=j*6
 # flowing guitar pattern, santoor sparkles and a warm bowed bed
 for k,p in enumerate([bass,voicing[0],voicing[1],voicing[2],voicing[1],voicing[0]]):
  note(0,p,x+k,.92,55+(k%3==0)*10)
 for v in voicing[:2]:note(3,v,x,5.8,37)
 note(5,bass+12,x,2.2,43)
 if j not in [0,15,16,31]:note(5,bass+12,x+3,1.8,36)
 for k,p,d in melody[j]:
  note(2,p,x+k,d*.93,64 if k in [0,3] else 56)
  if k in [0,3] or j in (0,4,8,12):note(1,p+12,x+k+.04,min(2,d),50)
 if j%4 in (1,3):note(4,voicing[2],x+4.5,1.2,44)
 # soft hand drums, not a club beat
 if j>=2 and j!=16:
  note(9,64,x+.04,.2,55);note(9,62,x+3,.16,48)
  if j%2==0:note(9,60,x+4.5,.15,34)
# Render stereo audio and add short fades at loop boundary.
rate=44100;total=int((len(chords)*bar+1.7)*rate)
buf=np.zeros((total,2),dtype=np.int16);last=0
for t,onset,ch,p,v in sorted(notes):
 at=min(total,round(t*rate))
 if at>last:
  chunk=buf[last:at];ptr=C.c_void_p(chunk.ctypes.data)
  render(synth,at-last,ptr,0,2,ptr,1,2);last=at
 (on if onset else off)(synth,ch,p,v) if onset else off(synth,ch,p)
if last<total:
 chunk=buf[last:];ptr=C.c_void_p(chunk.ctypes.data);render(synth,total-last,ptr,0,2,ptr,1,2)
audio=buf.astype(np.float64)/32768
fadein=int(.35*rate);fadeout=int(1.7*rate)
audio[:fadein]*=np.linspace(0,1,fadein)[:,None];audio[-fadeout:]*=np.linspace(1,0,fadeout)[:,None]
peak=np.max(np.abs(audio));audio*=min(.82/max(peak,.01),10.0)
output=Path(__file__).resolve().parents[1]/'public/assets/ganges-serenade.mp3'
with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
 with wave.open(tmp.name,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes((audio*32767).astype('<i2').tobytes())
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp.name,'-codec:a','libmp3lame','-b:a','112k',str(output)],check=True)
print(f'Created {output.name}: {total/rate:.1f}s (original composition)')
