"""Blender PNG renders -> page assets.  assets.py <render dir>"""
import sys,shutil;from PIL import Image
d=sys.argv[1]
for n,(w,h) in dict(popbrain=(880,980),notif=(880,980),fez=(1000,1000),night=(880,980),day=(1000,1550),laptop=(1000,1550),eve=(1000,1550)).items():
    Image.open(f'{d}/{n}.png').convert('RGB').resize((w,h),Image.LANCZOS).save(f'assets/r-{n}.jpg',quality=93)
for q in('day','lap','lphone','lbody','night','eve'):shutil.copy(f'{d}/q_{q}.json',f'assets/q_{q}.json')
