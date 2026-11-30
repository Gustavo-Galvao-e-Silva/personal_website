---
name: panchi
binomial: Macaca linearis
animal: macaco-japonês
icon: ../../../assets/panchi/icon.png
logo: ../../../assets/panchi/logo.png
iconDark: ../../../assets/panchi/icon-dark.png
logoDark: ../../../assets/panchi/logo-dark.png
summary: Uma biblioteca de álgebra linear em Python para estudantes, com números simbólicos exatos e visualizações animadas.
status: active
habitat: [Python, Manim, Matplotlib]
range: mais de 400 estudantes
date: 2026-11-24
links:
  - { label: PyPI, href: "https://pypi.org/project/panchi/" }
  - { label: GitHub, href: "https://github.com/Gustavo-Galvao-e-Silva/panchi" }
  - { label: Docs, href: "https://gustavo-galvao-e-silva.github.io/panchi/" }
order: 1
---

## Como funciona

O panchi oferece os tipos `Matrix` e `Vector`, que se comportam como no quadro. Os valores podem continuar exatos: números simbólicos como `QuadraticNumber` mantêm uma raiz quadrada como raiz quadrada, em vez de virar um decimal comprido.

O módulo de visualização desenha o que uma matriz faz com o plano. Eu uso para fazer as animações das sessões PLUS de MATH 1554 que conduzo na Georgia Tech:

```python
import panchi as pan
from panchi.visualizations import Animator2D

A = pan.Matrix([[1, -2], [2, -4]])
Animator2D(backend="manim", quality="high").animate_transform(
    A, name="transform_collapse"
)
```

Essa matriz tem posto 1, então a animação mostra o plano inteiro colapsando sobre uma única reta.

Instale com `pip install "panchi[manim]"`, ou só `pip install panchi`, sem o backend de animação do Manim.

## Onde está agora

|                         |                                                  |
| ----------------------- | ------------------------------------------------ |
| Última versão           | 3.3.0 (novembro de 2026)                         |
| Testes                  | 1.329 passando                                   |
| Contribuidores externos | 9 pessoas, 14 pull requests aceitos              |
| Próximo passo           | SVD, com base no método de autovalores de Jacobi |
