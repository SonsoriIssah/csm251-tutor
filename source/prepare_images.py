"""Crop the circuit diagrams and page images out of the 300 dpi page renders.

Usage: python -I prepare_images.py <folder with p02.png..p20.png rendered at 300 dpi> <this source folder>
Box coordinates are in 110 dpi units (as measured on a 935x1210 page render).
"""
import sys, os
from PIL import Image, ImageOps, ImageFilter
src, here = sys.argv[1], sys.argv[2]
k = 300 / 110
BOXES = {
 "fig1-energy-band":      (3,  (250,125,670,356)),
 "fig2-diode-bias":       (5,  (110,662,730,862)),
 "fig3-thevenin":         (6,  (160,188,352,512)),
 "fig4-two-diodes":       (6,  (160,666,362,1022)),
 "fig5-two-diodes":       (7,  (158,300,352,692)),
 "fig6-diode-470":        (8,  (118,238,352,432)),
 "eq1-diode-equation":    (8,  (128,948,830,1092)),
 "q56-pnp-measured":      (12, (122,438,448,788)),
 "q58-pnp-430k":          (13, (162,178,498,462)),
 "q59-pnp-200k":          (13, (112,656,472,934)),
 "q60-pnp-grounded-base": (14, (125,158,372,482)),
 "q64-npn-base-bias":     (15, (102,102,412,432)),
 "q68-npn-cutoff":        (16, (192,92,408,412)),
 "q69-npn-vbb":           (16, (122,612,568,872)),
 "q70-npn-switch":        (17, (152,102,478,388)),
 "q71-npn-grounded-base": (17, (332,618,502,952)),
 "q74-npn-rb-design":     (18, (332,552,508,848)),
 "fig-bridge-zener":      (19, (178,118,772,388)),
 "q79-waveforms":         (20, (212,128,692,322)),
 "q80-waveforms":         (20, (222,418,702,615)),
}
def clean(im):
    im = ImageOps.autocontrast(im.convert("L"), cutoff=(2, 8))
    return im.filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=3))
for name, (p, (x0, y0, x1, y1)) in BOXES.items():
    im = Image.open(os.path.join(src, f"p{p:02d}.png"))
    c = clean(im.crop((int(x0*k), int(y0*k), int(x1*k), int(y1*k))))
    if c.width > 1100:
        c = c.resize((1100, round(c.height * 1100 / c.width)), Image.LANCZOS)
    c.save(os.path.join(here, "diagrams", name + ".jpg"), quality=84, optimize=True)
for p in range(2, 21):
    im = Image.open(os.path.join(src, f"p{p:02d}.png"))
    im = ImageOps.autocontrast(im.convert("L"), cutoff=(1, 4))
    im = im.resize((1100, round(im.height * 1100 / im.width)), Image.LANCZOS)
    im.save(os.path.join(here, "pages", f"p{p:02d}.jpg"), quality=68, optimize=True)
print("done")
