"""Sample 1: the rank-1 collapse from the Panchi page, rendered in the site palette.

Usage: python s1_collapse.py <seca|chuva> <out_dir>
Writes <out_dir>/transform_collapse.mp4; render.sh encodes it for the web.
"""
import sys
from pathlib import Path

import theme

mode, out = sys.argv[1], Path(sys.argv[2])
theme.use(mode)

import panchi as pan
from panchi.visualizations import Animator2D

A = pan.Matrix([[1, -2], [2, -4]])
Animator2D(backend="manim", quality="high", save_path=out).animate_transform(
    A, name="transform_collapse"
)
