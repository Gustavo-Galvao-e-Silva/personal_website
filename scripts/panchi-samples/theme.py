"""Site palette (src/styles/global.css) applied to panchi's Manim and Matplotlib output.

Call ``use(mode)`` with "seca" (light) or "chuva" (dark) before drawing.
"""
from __future__ import annotations

import importlib

PALETTES = {
    "seca": {
        "papel": "#f6efdf", "papel2": "#efe6d0", "tinta": "#2b2218", "tinta2": "#4a3d2e",
        "muted": "#6b5b45", "capim": "#cbb68a", "terra": "#a8452b", "mata": "#4a6b45",
        "ouro": "#d9902b", "ipe": "#f2c230",
    },
    "chuva": {
        "papel": "#14201a", "papel2": "#1b2a22", "tinta": "#efe6d2", "tinta2": "#d6ccb6",
        "muted": "#b3a88f", "capim": "#3b4a3e", "terra": "#e58e6c", "mata": "#9cc096",
        "ouro": "#d9902b", "ipe": "#f2c230",
    },
}

_MODULES = [
    "panchi.visualizations.backends.base",
    "panchi.visualizations.backends.manim_base",
    "panchi.visualizations.backends.manim_2d",
    "panchi.visualizations.backends.manim_3d",
    "panchi.visualizations.backends.matplotlib_base",
    "panchi.visualizations.backends.matplotlib_2d",
    "panchi.visualizations.backends.matplotlib_3d",
    "panchi.visualizations.animator",
]


def use(mode: str) -> dict[str, str]:
    c = PALETTES[mode]
    accents = [c["terra"], c["mata"], c["ouro"], c["muted"], c["tinta2"]]
    constants = {
        # panchi's own defaults (backends/base.py, manim_base.py, matplotlib_base.py)
        "DEFAULT_COLORS": accents,
        "ADDITION_COLORS": (c["terra"], c["mata"], c["ouro"]),
        "SCALING_COLORS": (c["terra"], c["ouro"]),
        "TRANSFORM_COLORS": (c["terra"], c["mata"]),
        "TRANSFORM_COLORS_3D": (c["terra"], c["mata"], c["ouro"]),
        "SPAN_COLOR": c["ouro"],
        "OVERLAY_COLORS": (c["terra"], c["mata"], c["ouro"], c["muted"]),
        "GAP_COLOR": c["tinta"],
        "MANIM_GAP_COLOR": c["tinta"],
        "AXIS_COLOR": c["tinta2"],
        "GUIDE_COLOR": c["capim"],
        "PARALLELOGRAM_COLOR": c["capim"],
        "MATRIX_HUD_COLOR": c["tinta"],
        "GRID_COLOR": c["capim"],
    }
    for name in _MODULES:
        mod = importlib.import_module(name)
        for k, v in constants.items():
            if hasattr(mod, k):
                setattr(mod, k, v)

    _manim(c)
    _matplotlib(c)
    return c


def _manim(c: dict[str, str]) -> None:
    import manim

    manim.config.background_color = c["papel"]
    for cls in (manim.MathTex, manim.Tex, manim.Text):
        cls.set_default(color=c["tinta"])
    manim.NumberLine.set_default(color=c["tinta2"])


def _matplotlib(c: dict[str, str]) -> None:
    import matplotlib as mpl

    mpl.rcParams.update({
        "figure.facecolor": c["papel"],
        "axes.facecolor": c["papel"],
        "savefig.facecolor": c["papel"],
        "axes.edgecolor": c["muted"],
        "axes.labelcolor": c["tinta2"],
        "axes.titlecolor": c["tinta"],
        "axes.prop_cycle": mpl.cycler(color=[c["terra"], c["mata"], c["ouro"], c["muted"]]),
        "text.color": c["tinta"],
        "xtick.color": c["muted"],
        "ytick.color": c["muted"],
        "grid.color": c["capim"],
        "legend.facecolor": c["papel"],
        "legend.edgecolor": c["capim"],
        "font.family": "monospace",
        "font.monospace": ["IBM Plex Mono", "DejaVu Sans Mono"],
    })


def ink_cmap(c: dict[str, str]):
    """Paper-to-ink colormap, so images sit on the page instead of in a black box."""
    from matplotlib.colors import LinearSegmentedColormap

    return LinearSegmentedColormap.from_list("papel_tinta", [c["tinta"], c["papel"]])
