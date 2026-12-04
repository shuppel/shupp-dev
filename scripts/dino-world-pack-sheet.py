# Repack a loose sprite sheet (one animation per row, frames spaced unevenly)
# into the brief's uniform grid: 192 x 256 cells, pivot (96, 248), feet-anchored.
# Also drops the faint red background-removal halo (alpha < 96).
#   python3 scripts/dino-world-pack-sheet.py <in.png> <out.png> <preview.png>
import sys
from PIL import Image
import numpy as np
src, out, preview = sys.argv[1:4]
im = np.array(Image.open(src).convert('RGBA'))
a = im[..., 3]
# Background-removal haze: faint red/brown fringe below alpha 96. Drop it.
im[a < 96] = 0
a = im[..., 3]
def runs(mask, minlen=1):
    out=[];s=None
    for i,v in enumerate(list(mask)+[False]):
        if v and s is None: s=i
        if not v and s is not None:
            if i-s>=minlen: out.append((s,i))
            s=None
    return out
COLS, ROWS, CW, CH, PX, PY = 8, 9, 192, 256, 96, 248
sheet = np.zeros((ROWS*CH, COLS*CW, 4), np.uint8)
counts=[]
for r,(y0,y1) in enumerate(runs((a>0).sum(1)>2, 20)):
    band = a[y0:y1]
    cols = runs((band>0).sum(0)>2, 15)
    counts.append(len(cols))
    for c,(x0,x1) in enumerate(cols):
        sub = im[y0:y1, x0:x1]
        sa = sub[...,3]
        ys = np.where(sa.any(1))[0]; top, bot = ys[0], ys[-1]
        sub = sub[top:bot+1]; sa = sub[...,3]
        h, w = sa.shape
        # anchor on the feet: centre of the bottom 25% of the figure
        feet = sa[int(h*0.75):]
        fx = np.where(feet.any(0))[0]
        cx = (fx[0]+fx[-1])/2
        ox = int(round(c*CW + PX - cx)); oy = r*CH + PY - h
        assert ox >= c*CW and ox+w <= (c+1)*CW and oy >= r*CH, (r,c,w,h)
        sheet[oy:oy+h, ox:ox+w] = sub
print('frames per row', counts)
Image.fromarray(sheet).save(out, optimize=True)
p = Image.new('RGBA', (COLS*CW, ROWS*CH), (230,240,250,255)); p.alpha_composite(Image.fromarray(sheet))
p.convert('RGB').resize((COLS*CW//2, ROWS*CH//2)).save(preview)
