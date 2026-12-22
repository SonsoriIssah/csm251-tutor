import sys, os
sys.path.insert(0, sys.argv[1])
import pymupdf as fitz
from PIL import Image, ImageFilter
pdf, out = sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
# name: (page, x0, y0, x1, y1) as fractions of the slide
BOX = {
 "r-supply-blocks": (5, .08, .20, .885, .85),
 "r-hw-circuit":    (7, .08, .25, .90, .83),
 "r-hw-pos":        (8, .03, .24, .94, .71),
 "r-hw-neg":        (9, .085, .215, .925, .61),
 "r-hw-output":     (9, .513, .63, .93, .935),
 "r-piv-curve":     (11, .16, .23, .84, .82),
 "r-ct-circuit":    (14, .25, .19, .78, .815),
 "r-ct-pos":        (15, .07, .225, .925, .785),
 "r-ct-neg":        (16, .065, .24, .90, .79),
 "r-bridge-circuit":(17, .16, .225, .805, .815),
 "r-bridge-pos":    (18, .025, .25, .96, .74),
 "r-bridge-neg":    (19, .005, .19, .955, .675),
 "r-bridge-output": (19, .165, .685, .84, .95),
 "r-bridge-floyd":  (20, .115, .18, .875, .975),
 "r-bridge-dc":     (21, .19, .305, .765, .79),
 "r-cap-charge":    (24, .045, .32, .925, .71),
 "r-cap-discharge": (25, .04, .285, .915, .71),
 "r-cap-recharge":  (26, .04, .285, .93, .70),
 "r-hw-filter":     (27, .0, .0, 1.0, 1.0),
 "r-bridge-filter": (28, .165, .11, .82, .975),
 "r-need-reg":      (30, .075, .17, .885, .945),
 "r-zener-iv":      (31, .17, .29, .81, .855),
 "r-zener-reg":     (32, .0, .0, 1.0, 1.0),
 "r-78xx":          (34, .045, .285, .98, .79),
 "r-lm317":         (35, .0, .0, 1.0, 1.0),
 "r-zener-supply":  (36, .14, .265, .845, .815),
 "r-ic-supply":     (37, .06, .295, .95, .815),
 "r-fault":         (38, .005, .37, .96, .695),
}
doc = fitz.open(pdf)
tot = 0
for name, (p, x0, y0, x1, y1) in BOX.items():
    pg = doc[p-1]; r = pg.rect
    clip = fitz.Rect(r.x0 + r.width*x0, r.y0 + r.height*y0, r.x0 + r.width*x1, r.y0 + r.height*y1)
    pix = pg.get_pixmap(dpi=170, clip=clip)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    if im.width > 1000: im = im.resize((1000, round(im.height*1000/im.width)), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    fn = os.path.join(out, name + ".jpg"); im.save(fn, "JPEG", quality=66, optimize=True, progressive=True)
    tot += os.path.getsize(fn); print(name, im.size, os.path.getsize(fn)//1024, "KB")
print("total", tot//1024, "KB")
