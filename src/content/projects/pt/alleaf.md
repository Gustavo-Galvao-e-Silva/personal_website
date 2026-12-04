---
name: Alleaf
binomial: Trachypithecus tranquillus
illustration: langur
animal: langur-escuro
summary: Um wearable que percebe quando você está ficando estressado e responde com vibrações calmantes e uma conversa guiada por IA.
status: shipped
habitat: [Python, scikit-learn, LangChain, Flask, Next.js]
firstCommit: 2026-02-20
date: 2026-02-22
links:
  - { label: GitHub, href: "https://github.com/Gustavo-Galvao-e-Silva/Alleaf" }
  - { label: Devpost, href: "https://devpost.com/software/alleaf" }
order: 2
---

## Como funciona

O Alleaf foi um projeto de hackathon que levou o primeiro lugar geral no Hackalytics 2026. Um sensor no pulso mede seus batimentos. Quando eles começam a indicar estresse, o app faz duas coisas ao mesmo tempo: manda vibrações alternadas entre esquerda e direita, uma técnica emprestada da terapia EMDR, e chama um agente em LangChain que puxa uma conversa curta e escolhe um exercício de mindfulness de acordo com o seu nível de estresse.

Minha parte foi o modelo de estresse, treinado com o [dataset público WESAD](https://ubi29.informatik.uni-siegen.de/usi/data_wesad.html). Cortei o ECG de peito de cada participante em janelas de 45 segundos, fiquei só com as marcadas como repouso ou estresse e tirei de cada uma atributos de frequência cardíaca e de variabilidade da frequência cardíaca. Com isso treinei uma regressão logística, que testei em três participantes que o modelo nunca tinha visto.

No wearable, o app primeiro grava seus batimentos em repouso. A partir daí, o modelo recebe os números atuais e o quanto eles se afastaram do repouso:

```python
hr_delta = current["mean_hr"] - baseline["mean_hr"]
rmssd_delta = current["rmssd"] - baseline["rmssd"]
```

O mesmo salto nos batimentos quer dizer coisas diferentes pra cada pessoa, então comparar você com você mesmo deixou o modelo bem mais útil do que olhar só os números brutos.

## Onde está agora

|               |                                                  |
| ------------- | ------------------------------------------------ |
| Feito em      | Um fim de semana, no Hackalytics 2026            |
| Resultado     | Primeiro lugar geral                             |
| Equipe        | 4 pessoas: frontend, backend, hardware e ML      |
| Minha parte   | O modelo de detecção de estresse                 |
