"""CC0 photographs (PD12M) -> tools/remotion/public/pop176/<name>.webp. memes.py <dir with the downloaded files>
name: (file, centre x, centre y, zoom, vertical?)  centre in 0..1 of the photo; zoom 1 = the widest crop that fits"""
import sys, os
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None; R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); O = R + '/tools/remotion/public/pop176/'; os.makedirs(O, exist_ok=True)
P = {'cat-laptop': ('cats_2', .455, .5, 1), 'boxer': ('yawn_5', .47, .42, 1.12), 'lioness': ('yawn_9', .6, .5, 1), 'seal': ('seal_17', .52, .5, 1), 'desk-dog': ('dogs_4', .5, .5, 1), 'pug-fur': ('dogs_12', .52, .5, 1), 'husky': ('dogs_10', .66, .5, 1), 'bars': ('ape_8', .49, .5, 1), 'gorilla': ('ape_3', .52, .5, 1), 'capybara': ('rod_4', .42, .5, 1), 'owl': ('owl_9', .51, .44, 1.12), 'sloth': ('sloth_3', .5, .5, 1), 'side-eye': ('cats_14', .5, .5, 1), 'loaf': ('cats_18', .53, .5, 1.25)}
for n, (f, cx, cy, z) in P.items():
    q = ImageOps.exif_transpose(Image.open(f'{sys.argv[1]}/hits2{f}.img')).convert('RGB'); W, H = q.size
    for suf, ar, size in (('-v', 9 / 16, (1188, 2112)), ('', None, None)):
        if ar: h = H / z; w = h * ar; w, h = (w, h) if w <= W else (W, W / ar); x = min(W - w, max(0, cx * W - w / 2)); y = min(H - h, max(0, cy * H - h / 2)); r = q.crop((round(x), round(y), round(x + w), round(y + h))).resize(size, Image.LANCZOS)
        else: r = q.copy(); r.thumbnail((1500, 1500), Image.LANCZOS)
        r.save(O + n + suf + '.webp', quality=86, method=5)
