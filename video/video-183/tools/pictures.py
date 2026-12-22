"""Illustrations of the panels, painted on the CPU with RealVisXL V5.0 Lightning (SDXL, openrail++). pictures.py <model dir> <out dir> [name[:seed] ...]"""
import sys,os,time,torch
from diffusers import StableDiffusionXLPipeline,DPMSolverMultistepScheduler
NEG='text, watermark, logo, extra fingers, deformed hands, cartoon, plastic skin'
PH=', candid editorial photograph, 35mm film, natural light, realistic, muted colours'
Q={ # name: (w, h, prompt)
'P01L':(832,936,'Freshly popped popcorn bursting and flying out of a red and white striped paper box, golden kernels in mid air, plain warm cream background, sharp studio photograph, high speed flash.'),
'P01R':(832,936,'A teenage boy lying in bed on his stomach at night, face lit by the smartphone he holds, rumpled dark blue sheets, seen from the side'+PH),
'P02L':(832,936,'A young woman looking down at her smartphone, side view, her head dissolving into thousands of small floating pixel cubes and glowing red notification bubbles with white hearts, dark teal background, digital illustration, detailed.'),
'P02R':(832,936,'Vintage caricature illustration of a man in profile with the top of his skull open like a lid, his pink brain sitting next to him on a small stool holding a smartphone, flat muted colours, paper texture, 1950s magazine drawing.'),
'P03L':(832,936,'A crowd of commuters walking fast through a train station, long exposure motion blur streaks, one person standing still in the centre, grey daylight'+PH),
'P03R':(832,936,'A bored office worker in a white shirt asleep at his desk, cheek resting on the keyboard, fluorescent office light, beige computer, papers'+PH),
'P04L':(832,936,'A lone silhouette of a person standing on an empty road in thick fog, early morning, bare trees fading away, desaturated blue grey'+PH),
'P04R':(832,936,'A young man sitting on the floor in the corner of a dark empty room, knees pulled up, head down, a thin ray of light on the wall, very dark, desaturated'+PH),
'P05L':(832,936,'Close-up of one hand holding a smartphone with a bright glowing white screen in a completely dark bedroom at night, seen from above, blue light on the fingers and the sheets'+PH),
'P05R':(832,936,'Close-up of a tired young woman lying in bed in the dark, her face lit by the cold blue light of her smartphone, eyes open wide'+PH),
'P06L':(832,936,'Rows of empty wooden desks in a large university lecture room under long ceiling neon lights, exam sheets on the desks, perspective, cold light'+PH),
'P06R':(832,936,'A stressed student leaning over sheets of paper at a desk, both hands in his hair, elbows on the table, open notebooks, view from the front, dim library light'+PH),
'P07L':(832,936,'A thick open book lying on a dark wooden table, two pages full of small printed lines, a pair of reading glasses resting on the page, seen from above at an angle, window light'+PH),
'P07R':(832,936,'A person reading an old book alone under a small warm desk lamp in a very dark room, strong shadows'+PH),
'P08L':(832,936,'Black and white photograph of a man pushing a huge round boulder up a steep rocky hill, strained muscles, dramatic sky, high contrast, grain.'),
'P08R':(832,936,'Black and white photograph of an exhausted marathon runner bent forward with hands on knees, sweat, a race bib on his chest, high contrast, grain.'),
'P10R':(832,936,'One hand holding a modern black smartphone upright, the screen is completely black and empty, facing the camera, blurred cosy living room behind, daylight'+PH),
'P16':(768,1360,'First person view of two hands holding a modern black smartphone vertically with both thumbs near the bottom of the screen, the screen is completely plain solid bright green, wooden cafe table below, large bright window behind, blurred background, realistic hands, daylight photograph.'),
}
if __name__=='__main__':
    d,o=sys.argv[1:3]; os.makedirs(o,exist_ok=True); torch.set_num_threads(4); t=time.time(); names=sys.argv[3:] or list(Q)
    p=StableDiffusionXLPipeline.from_pretrained(d,variant='fp16',torch_dtype=torch.bfloat16); p.vae.to(torch.float32); p.vae.enable_tiling(); p.set_progress_bar_config(disable=True)
    p.scheduler=DPMSolverMultistepScheduler.from_config(p.scheduler.config,algorithm_type='sde-dpmsolver++',use_karras_sigmas=True); print('loaded',round(time.time()-t),flush=True)
    for a in names:
        n,_,s=a.partition(':'); s=int(s or 1); f=f'{o}/{n}_{s}.png'
        if os.path.exists(f): continue
        w,h,q=Q[n]; t=time.time()
        with torch.no_grad():
            z=p(q,width=w,height=h,num_inference_steps=6,guidance_scale=1.0,generator=torch.Generator().manual_seed(s),output_type='latent').images
            im=p.vae.decode(z.float()/p.vae.config.scaling_factor).sample
        p.image_processor.postprocess(im)[0].save(f); print(n,s,round(time.time()-t),flush=True)
