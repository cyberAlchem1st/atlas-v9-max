---
title: "11. Bateria e recarga — tensão, BMS, carga e carregador"
nav_title: "11. Bateria — tensão e carga"
description: "A bateria é o componente mais caro, o que mais limita a autonomia e o que exige mais cuidado. Tratada bem, dura centenas de ciclos; tratada mal, vira peso…"
order: 4
---
<a id="cap11"></a>


A bateria é o componente mais caro, o que mais limita a autonomia e o que exige mais cuidado. Tratada bem, dura centenas de ciclos; tratada mal, vira peso morto — ou risco.

<a id="s11-1"></a>

## 11.1 O que significa “48 V 15,6 Ah”

A bateria é formada por células de lítio em série e paralelo. A configuração típica da V9 Max é **13S6P**: 13 células em série (para chegar a 48 V nominais) e 6 grupos em paralelo (para somar capacidade). São 78 células de ~2,6 Ah.

| Bateria | Configuração | Células | Energia | Situação na V9 Max |
|----|----|----|----|----|
| **48 V 15,6 Ah** | 13S6P | 78 | 748,8 Wh | Versão comum de uma bateria |
| **48 V 20 Ah** | 13S8P | 104 | 960 Wh | Versão de uma bateria (ex.: linha Navy Blue) |
| **V9 Max S: 2 × 20 Ah** | 2 × (13S8P) | 208 | **1.920 Wh** | Duas baterias de 20 Ah, 40 Ah no total |
| **48 V 30 Ah** | 13S12P | 156 | 1.440 Wh | **Não é versão oficial confirmada da V9 Max**; tratada como hipótese |

```mermaid
flowchart LR
    V["V9 Max"] --> A["Uma bateria: 48 V 15,6 Ah (748,8 Wh)"]
    V --> B["Uma bateria: 48 V 20 Ah (960 Wh)"]
    S["V9 Max S"] --> C["Duas baterias: 2 × 20 Ah = 40 Ah (1.920 Wh)"]
    X["48 V 30 Ah (1.440 Wh)"] -.->|"não confirmada"| D["Hipótese de upgrade"]
```

**Wh** é a unidade que importa para autonomia: tensão × amperes-hora. Uma bateria de 48 V 20 Ah tem 28% mais energia que a de 15,6 Ah; a V9 Max S, com 1.920 Wh, tem 2,27 vezes a energia da 15,6 Ah. O anúncio pode arredondar capacidade — confie no Wh calculado e no peso da bateria. Só trate “30 Ah” como real se o vendedor comprovar configuração, BMS e encaixe.

## 11.2 BMS: o guardião invisível

O **BMS** (*Battery Management System*) fica dentro do pack e protege as células contra sobrecarga, descarga profunda, curto, sobrecorrente e temperatura alta. Ele também faz o balanceamento entre os grupos em série — mas não faz milagre: células desiguais envelhecem juntas e limitam o conjunto.

- **Corrente típica:** 30 A contínuos na 15,6 Ah; confirme o BMS antes de trocar por bateria maior VARIA.
- **Corte por subtensão:** evita descarregar abaixo de ~39–40 V. Se a bike corta e “volta” depois de descansar, o BMS está protegendo.
- **Balanceamento:** acontece no fim da carga. Carregar até 100% periodicamente (e deixar mais 30–60 min no carregador) ajuda a alinhar os grupos; para uso diário, porém, cargas parciais e 80–90% preservam mais a vida útil (BU-808).
- **BMS não é carregador:** o carregador controla tensão e corrente; o BMS é a última barreira. Os dois precisam estar bons.

## 11.3 Tensão × carga: a tabela de bolso

As barras do display são uma estimativa. A tensão (**VOL**) é mais precisa, desde que lida com a bike parada e sem carga. Para bateria de 13 células em série:

| Tensão (VOL) | Carga aproximada | O que esperar                              |
|--------------|------------------|--------------------------------------------|
| **54,6 V**   | 100%             | Bateria cheia; potência máxima disponível  |
| **53,5 V**   | ~90%             | Ótima resposta                             |
| **52,0 V**   | ~80%             | Uso normal                                 |
| **50,5 V**   | ~70%             | Uso normal                                 |
| **49,0 V**   | ~60%             | Começa a perder um pouco de fôlego         |
| **47,5 V**   | ~50%             | Metade do caminho; planeje a recarga       |
| **46,0 V**   | ~40%             | Economia recomendada                       |
| **44,5 V**   | ~30%             | Potência reduzida em subidas               |
| **43,0 V**   | ~20%             | Risco de corte; evite acelerar forte       |
| **41,5 V**   | ~10%             | Reserva; procure carregador                |
| **40,0 V**   | 0–5%             | Controlador corta para proteger as células |

Aproximação para lítio 48 V (13S), sem carga. Valores arredondados; a curva real varia com a célula e a temperatura.

> **Por que o VOL oscila**
>
> Em uma arrancada forte, a tensão pode cair 2–4 V por alguns segundos e voltar. Isso é normal. O problema é quando a queda é permanente ou a bike corta com a bateria “ainda pela metade”: aí pode haver célula desbalanceada, BMS desarmando ou bateria no fim da vida.

## 11.4 Carregador: 54,6 V / 2 A

- **Tensão de saída:** 54,6 V (13S × 4,2 V). Carregador de 48 V nominal com saída diferente não serve.
- **Corrente:** 2 A. Tempo teórico: 15,6 Ah ÷ 2 A ≈ 7,8 h; na prática, 8–9 h por causa da fase final. Para 20 Ah, 10–11 h. Na V9 Max S são duas baterias: conte com dois ciclos de recarga (~20–22 h no total) com um carregador de 2 A.
- **LED:** vermelho = carregando; verde = carga completa (ou bateria desconectada). Não confie só no LED: meça a tensão se tiver dúvida.
- **Fase final:** o carregador entra em tensão constante e a corrente cai. Deixar mais 30–60 minutos após o verde ajuda o balanceamento.
- **Não use carregador de outra química** (chumbo, LiFePO4 com tensão diferente) nem de maior tensão. Incêndio não é exagero.
- **Carregador de 4 A** só se a bateria, o BMS e o conector suportarem. Carrega mais rápido, esquenta mais e não é necessário para uso diário.

<div data-widget="battery-calculator"></div>
