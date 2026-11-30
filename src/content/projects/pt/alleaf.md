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
order: 2
---

## Como funciona

O Alleaf é um projeto de hackathon que ficou em primeiro lugar geral no Hackalytics 2026. Um sensor de frequência cardíaca no pulso lê seus BPM. Quando eles começam a parecer de estresse, o app faz duas coisas ao mesmo tempo. Ele manda vibrações alternadas entre esquerda e direita, uma técnica emprestada da terapia EMDR. Ele também inicia um agente em LangChain, que faz uma conversa curta e escolhe um exercício de mindfulness de acordo com o seu nível de estresse.

Eu construí o modelo de estresse. Ele foi treinado com o [dataset público WESAD](https://ubi29.informatik.uni-siegen.de/usi/data_wesad.html). Cortei o ECG de peito de cada participante em janelas de 45 segundos, mantive as marcadas como repouso ou estresse e extraí de cada janela atributos de frequência cardíaca e de variabilidade da frequência cardíaca. Esses atributos alimentaram uma regressão logística, que testei com três participantes que o modelo nunca viu no treino.

No wearable, o app primeiro registra seus batimentos em repouso. Depois disso, o modelo recebe seus números atuais e o quanto eles se afastaram dos de repouso:

```python
hr_delta = current["mean_hr"] - baseline["mean_hr"]
rmssd_delta = current["rmssd"] - baseline["rmssd"]
```

Um salto na frequência cardíaca significa coisas diferentes para cada pessoa, então comparar você com você mesmo deixou o modelo bem mais útil do que só os números brutos.

## Onde está agora

|               |                                                  |
| ------------- | ------------------------------------------------ |
| Feito no      | Hackalytics 2026, em um fim de semana            |
| Resultado     | Primeiro lugar geral                             |
| Equipe        | 4 pessoas: frontend, backend, hardware e ML      |
| Minha parte   | O modelo de detecção de estresse                 |
