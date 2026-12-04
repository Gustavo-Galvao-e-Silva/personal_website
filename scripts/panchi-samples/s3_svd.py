"""Sample 3: low-rank SVD approximations of the Panchi icon, in the site palette.

Usage: python s3_svd.py <seca|chuva> <out_png>
"""
import sys
from pathlib import Path

import theme

mode, out = sys.argv[1], Path(sys.argv[2])
c = theme.use(mode)

from PIL import Image

import panchi as pan
from panchi.visualizations import plot_compression

ICON = Path(__file__).resolve().parents[2] / "src/assets/panchi/icon.png"
W = 120

src = Image.open(ICON).convert("RGBA")
H = round(W * src.height / src.width)
flat = Image.new("RGBA", src.size, "white")
flat.alpha_composite(src)
img = flat.convert("L").resize((W, H), Image.LANCZOS)
pixels = [[img.getpixel((x, y)) / 255 for x in range(W)] for y in range(H)]

result = pan.svd(pan.Matrix(pixels))
plot_compression(result, [1, 5, 15, 40], cmap=theme.ink_cmap(c), save_path=out)
