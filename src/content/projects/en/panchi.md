---
name: Panchi
binomial: Pan linearis
animal: chimpanzee
illustration: chimp
icon: ../../../assets/panchi/icon.png
logo: ../../../assets/panchi/logo.png
iconDark: ../../../assets/panchi/icon-dark.png
logoDark: ../../../assets/panchi/logo-dark.png
summary: A Python linear algebra library for students, with exact symbolic numbers and animated visualizations.
status: active
habitat: [Python, manim, MkDocs]
range: 400+ students
date: 2026-08-28
links:
  - { label: PyPI, href: 'https://pypi.org/project/panchi/' }
order: 1
---


## How it works

Panchi gives you `Matrix` and `Vector` types that behave the way they do on a whiteboard. Values can stay exact: symbolic numbers such as `QuadraticNumber` keep a square root a square root, instead of collapsing it into a long decimal.

The visualization module draws what a matrix does to the plane. I use it to make the animations for the MATH 1554 PLUS sessions I lead at Georgia Tech:

```python
import panchi as pan
from panchi.visualizations import Animator2D

A = pan.Matrix([[1, -2], [2, -4]])
Animator2D(backend="manim", quality="high").animate_transform(
    A, name="transform_collapse"
)
```

That matrix has rank 1, so the animation shows the whole plane collapsing onto a single line.

Install it with `pip install "panchi[manim]"`, or plain `pip install panchi` without the animation backend.

## Where it is now

| | |
| --- | --- |
| Latest release | 1.4.1 (August 2026) |
| Tests | 1,083 passing |
| Outside contributors | 5 people, 7 merged pull requests |
| Next | SVD, built on the Jacobi eigenvalue method |
