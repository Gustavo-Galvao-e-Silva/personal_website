---
name: Panchi
binomial: Pan linearis
animal: chimpanzé
illustration: chimp
icon: ../../../assets/panchi/icon.png
logo: ../../../assets/panchi/logo.png
iconDark: ../../../assets/panchi/icon-dark.png
logoDark: ../../../assets/panchi/logo-dark.png
summary: Uma biblioteca de álgebra linear em Python para estudantes, com números simbólicos exatos e visualizações animadas.
status: active
habitat: [Python, manim, MkDocs]
range: mais de 400 estudantes
date: 2026-08-28
links:
  - { label: PyPI, href: 'https://pypi.org/project/panchi/' }
order: 1
---


## Como funciona

O Panchi oferece os tipos `Matrix` e `Vector`, que se comportam como no quadro. Os valores podem continuar exatos: números simbólicos como `QuadraticNumber` mantêm uma raiz quadrada como raiz quadrada, em vez de virar um decimal comprido.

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

Instale com `pip install "panchi[manim]"`, ou só `pip install panchi`, sem o backend de animação.

## Onde está agora

| | |
| --- | --- |
| Última versão | 1.4.1 (agosto de 2026) |
| Testes | 1.083 passando |
| Contribuidores externos | 5 pessoas, 7 pull requests aceitos |
| Próximo passo | SVD, com base no método de autovalores de Jacobi |
