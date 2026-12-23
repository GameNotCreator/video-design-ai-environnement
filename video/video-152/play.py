from animate import *
import textwrap
from pathlib import Path
def timestamp(x):
    n=round(x*1000)
    return f'00:{n//60000:02d}:{n//1000%60:02d},{n%1000:03d}'
def subtitles():
    pts=data["phrases"]
    txt,segments=[],[]
    for i,P in enumerate(pts):
        start=P["start"];end=min(P["end"]+.105,pts[i+1]["start"]-.02) if i+1<len(pts) else dur
        line=P["text"]
        if i==4:
            segments.extend([(start,6.73,'Et en vingt minutes,'),(6.73,end,'tu sais ce que j’ai écrit\nsur ma fiche ?')])
        elif i==8:
            segments.extend([(start,16.61,'Et même si je craque,'),(16.61,end,'impossible de les rouvrir\navant la fin.')])
        else:
            breaks={0:'Je ferme Insta pour réviser.',6:'Du coup, avec mes potes,\non a installé WeLockIn.',10:'Allez checker WeLockIn\ndans l’App Store.'}
            segments.append((0 if not i else start,end,breaks.get(i,textwrap.fill(line,27,break_long_words=False))))
    for i,(a,b,t) in enumerate(segments):
        txt.append(f'{i+1}\n{timestamp(a)} --> {timestamp(b)}\n{t}\n')
    Path('output/subtitles_fr.srt').write_text('\n'.join(txt))
    Path('output/video-152_v1_texte.md').write_text('# Insta, TikTok et la date\n\n'+
        '\n\n'.join('**'+timestamp(P['start'])[3:11]+'**\n\n'+P['text'] for P in pts)+'\n')
def run():
    subtitles()
    out='output/video-152_v1.mp4'
    cmd=['ffmpeg','-y','-loglevel','warning','-f','rawvideo','-s','1080x1920','-pix_fmt','bgr24','-r','60','-i','-',
         '-i','out/mix_fr.wav','-i','output/subtitles_fr.srt','-map','0:v','-map','1:a','-map','2:s',
         '-filter_threads','1','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+bilinear,format=yuv420p',
         '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',
         '-c:v','libx264','-preset','veryfast','-crf','18','-threads','2','-profile:v','high','-level','4.2','-maxrate','8M','-bufsize','12M',
         '-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-c:s','mov_text','-disposition:s:0','0',
         '-metadata:s:s:0','language=fra','-metadata:s:a:0','language=fra','-metadata','title=WeLockIn · Insta, TikTok et la date',
         '-metadata','comment=Personnage et voix de synthèse. Fiction publicitaire.',
         '-movflags','+faststart','-t',str(nf/fps),out]
    start=time.time()
    proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    for f in range(nf):
        pic=frame(f)
        proc.stdin.write(memoryview(pic))
        if f%120==0:print(f,'/',nf,round(time.time()-start,1),'seconds',flush=True)
    proc.stdin.close()
    if proc.wait():raise RuntimeError('encoding failed')
if __name__=='__main__':run()
