"""
Turns the profile photo into GTA-style "loading screen" character art:
a painterly, cel-shaded portrait graded through a Vice City sunset palette
with ink outlines.

    python3 scripts/stylize-portrait.py

Requires Pillow + numpy. Writes src/assets/images/art/andrew-portrait.jpg
"""
import os

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'src/assets/images/profile.jpeg')
OUT = os.path.join(ROOT, 'src/assets/images/art/andrew-portrait.jpg')
SIZE = 800
GRADE_MIX = 0.62  # 1.0 = pure gradient map, 0.0 = posterized original colors
INK = (0x12, 0x06, 0x2b)

SUNSET = [
    (0.00, '#12062b'),
    (0.22, '#3d1470'),
    (0.42, '#a3207f'),
    (0.60, '#f0457a'),
    (0.78, '#ff9152'),
    (0.92, '#ffd27e'),
    (1.00, '#fff4dc'),
]


def hex_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def gradient_map(t, stops):
    out = np.zeros(t.shape + (3,), dtype=np.float32)
    for (p0, c0), (p1, c1) in zip(stops[:-1], stops[1:]):
        m = (t >= p0) & (t <= p1)
        f = ((t - p0) / max(p1 - p0, 1e-6))[m][:, None]
        out[m] = np.array(hex_rgb(c0)) * (1 - f) + np.array(hex_rgb(c1)) * f
    return out


def main():
    im = Image.open(SRC).convert('RGB').resize((SIZE, SIZE), Image.LANCZOS)

    # Painterly base: flatten detail, then punch up contrast and color.
    base = im.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MedianFilter(5))
    base = ImageEnhance.Contrast(base).enhance(1.25)
    base = ImageEnhance.Color(base).enhance(1.35)

    # Ink lines from the edges of a softened luminance channel.
    gray = ImageOps.grayscale(im.filter(ImageFilter.GaussianBlur(1.6)))
    edges = np.asarray(gray.filter(ImageFilter.FIND_EDGES)).astype(np.float32) / 255.0
    edges = np.clip((edges - 0.07) * 6.0, 0, 1)
    ink = Image.fromarray((edges * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    ink = np.asarray(ink).astype(np.float32)[..., None] / 255.0 * 0.92

    # Sunset gradient map over luminance.
    lum = np.asarray(ImageOps.grayscale(base)).astype(np.float32) / 255.0
    lum = np.clip((lum - 0.04) / 0.92, 0, 1) ** 0.95
    graded = gradient_map(lum, SUNSET)

    # Cel-shaded color: flat posterized regions, no dithering.
    cel = base.quantize(colors=14, method=Image.MEDIANCUT, dither=Image.NONE).convert('RGB')
    cel = np.asarray(cel).astype(np.float32)

    out = graded * GRADE_MIX + cel * (1 - GRADE_MIX)
    out = out * (1 - ink) + np.array(INK) * ink

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(
        OUT, quality=88, optimize=True, progressive=True)
    print('wrote', os.path.relpath(OUT, ROOT))


if __name__ == '__main__':
    main()
