#!/usr/bin/env python3
"""Ikoner för Kolkretsen: en kolatom på appens platta. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

TEAL = (47, 110, 98)
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), TEAL)
    d = ImageDraw.Draw(im)
    cx, cy = S // 2, S // 2
    r = int(S * 0.21)
    # tre banor runt kärnan
    for a in (0.35, 1.4, 2.45):
        w = int(S * 0.085)
        bx, by = int(S * 0.36), int(S * 0.22)
        layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        dl = ImageDraw.Draw(layer)
        dl.ellipse([cx - bx, cy - by, cx + bx, cy + by], outline=PAPER + (255,), width=w)
        layer = layer.rotate(a * 57.3, center=(cx, cy), resample=Image.BICUBIC)
        im.paste(layer, (0, 0), layer)
    # kärnan
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    d.ellipse([cx - int(r * 0.45), cy - int(r * 0.45), cx + int(r * 0.45), cy + int(r * 0.45)], fill=TEAL)
    if not maskable:
        rq = int(S * 0.07)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), TEAL)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    # favicon.svg i husets stil: rundad platta med motivet
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Kolkretsen">
<rect width="64" height="64" rx="14" fill="#2F6E62"/>
<g fill="none" stroke="#FBF7EF" stroke-width="3.4">
<ellipse cx="32" cy="32" rx="21" ry="12" transform="rotate(20 32 32)"/>
<ellipse cx="32" cy="32" rx="21" ry="12" transform="rotate(80 32 32)"/>
<ellipse cx="32" cy="32" rx="21" ry="12" transform="rotate(140 32 32)"/>
</g>
<circle cx="32" cy="32" r="7" fill="#FBF7EF"/>
<circle cx="32" cy="32" r="3" fill="#2F6E62"/>
<circle cx="52" cy="12" r="4" fill="#E8B94A"/>
</svg>
'''
    open(os.path.join(PUB, "favicon.svg"), "w", encoding="utf-8").write(svg)
    print("ikoner klara")


main()
