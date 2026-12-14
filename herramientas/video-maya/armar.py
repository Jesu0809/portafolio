import json,subprocess
g=json.load(open('guion.json'))
with open('lista.txt','w') as lst:
    for i,s in enumerate(g): lst.write(f"file 'f{i}.png'\nduration {s['dur']+0.4}\n")
    lst.write("file 'frep.png'\nduration 6\nfile 'frep.png'\n")
n=len(g);parts=[]
for i in range(n): parts+=['-i',f'a{i}.wav']
flt=''.join(f'[{i}:a]aresample=24000,apad=pad_dur=0.4[p{i}];' for i in range(n))+''.join(f'[p{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1,apad=pad_dur=6[a]'
r=lambda a:subprocess.run(['ffmpeg','-y','-loglevel','error']+a,check=True)
r(parts+['-filter_complex',flt,'-map','[a]','-c:a','pcm_s16le','voz.wav'])
r(['-f','concat','-i','lista.txt','-i','voz.wav','-vf','scale=720:1280:flags=lanczos,fps=30,format=yuv420p','-c:v','libx264','-crf','20','-preset','slow','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart','llamada-maya.mp4'])
r(['-i','f3.png','-vf','scale=720:1280','-q:v','3','poster.jpg'])
