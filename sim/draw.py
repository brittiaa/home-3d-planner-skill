"""Draws a scene's footprints from above (fp_<scene>.json produced by mock2.js) → top_<scene>.png.
Usage: python3 draw.py future [plan.png]   (the plan image is optional)"""
import json, sys
from PIL import Image, ImageDraw
K = 83.4; OX = 800; OY = 590; S = 60  # px per metre in the drawing
st = sys.argv[1]
fp = json.load(open(f'fp_{st}.json'))
fp = [it for it in fp if it.get('grp') in ('furn','fixed') and all(q is not None for p in it['pts'] for q in p)]
xs = [p[0] for it in fp for p in it['pts']]; zs = [p[1] for it in fp for p in it['pts']]
x0, x1, z0, z1 = min(xs) - 0.5, max(xs) + 0.5, min(zs) - 0.5, max(zs) + 0.5
W, H = int((x1 - x0) * S), int((z1 - z0) * S)
im = Image.new('RGB', (W, H), 'white')
if len(sys.argv) > 2:  # plan underneath, in floor-plan px coordinates (K, OX, OY)
    pl = Image.open(sys.argv[2]).convert('RGB')
    box = (int(x0 * K + OX), int(z0 * K + OY), int(x1 * K + OX), int(z1 * K + OY))
    im = Image.blend(pl.crop(box).resize((W, H)), im, 0.35)
d = ImageDraw.Draw(im, 'RGBA')
P = lambda x, z: ((x - x0) * S, (z - z0) * S)
for it in sorted(fp, key=lambda i: i['top']):
    if it.get('grp') not in ('furn', 'fixed'): continue
    top = it['top']
    if it['grp'] == 'fixed':
        if top < 0.3: continue
        col = (255, 120, 0, 90) if not it['mat'] else (0, 150, 255, 40)
    elif top < 0.05: col = (120, 200, 120, 60)
    elif top < 1.0: col = (40, 90, 220, 70)
    elif top < 1.6: col = (150, 60, 200, 70)
    else: col = (220, 40, 40, 70)
    d.polygon([P(*p) for p in it['pts']], fill=col, outline=col[:3] + (200,))
im.save(f'top_{st}.png'); print('ok', f'top_{st}.png', im.size)
