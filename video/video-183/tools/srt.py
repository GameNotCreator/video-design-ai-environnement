"""out/timeline.json -> output/subtitles_en.srt"""
import json,os
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=json.load(open(H+'/out/timeline.json'));os.makedirs(H+'/output',exist_ok=True)
ts=lambda f:'%02d:%02d:%02d,%03d'%(f//108000,f//1800%60,f//30%60,round(f%30/30*1000))
open(H+'/output/subtitles_en.srt','w').write('\n'.join(f'{i+1}\n{ts(a)} --> {ts(b)}\n{t}\n' for i,(a,b,t) in enumerate(T['caps'])))
