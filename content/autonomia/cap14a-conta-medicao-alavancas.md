---
title: "14. Autonomia — Wh/km, medição e alavancas"
nav_title: "14. Wh/km, medição e alavancas"
description: "Autonomia não é um número mágico do anúncio: é energia dividida por consumo. Você pode aumentar a energia (bateria maior) ou reduzir o consumo…"
order: 4
---
<a id="cap14"></a>


Autonomia não é um número mágico do anúncio: é energia dividida por consumo. Você pode aumentar a energia (bateria maior) ou reduzir o consumo (velocidade, pressão, peso, rota). A segunda opção é gratuita e quase sempre subestimada.

<a id="s14-1"></a>

## 14.1 A conta que importa: Wh por quilômetro

Uma bateria de 48 V 15,6 Ah tem **748,8 Wh**. Se a bike consome 25 Wh/km, a autonomia teórica é 748,8 ÷ 25 ≈ **30 km**. Se consome 15 Wh/km, sobe para ~50 km. Tudo o mais é consequência disso.

| Cenário | Consumo | 15,6 Ah (749 Wh) | 20 Ah (960 Wh) | 30 Ah (1.440 Wh) |
|----|----|----|----|----|
| **25 km/h · PAS 1 · pedalando** | 12–15 Wh/km | 50–62 km | 64–80 km | 96–120 km* |
| **32 km/h · PAS 2 · pedalando** | 14–16,5 Wh/km | 45–54 km | 58–69 km | 87–103 km |
| **32 km/h · acelerador** | 18–22 Wh/km | 34–42 km | 44–53 km | 65–80 km |
| **40 km/h · misto** | 20–26 Wh/km | 29–37 km | 37–48 km | 55–72 km |
| **48 km/h · misto** | 23–30 Wh/km | 25–32 km | 30–40 km | 48–63 km* |
| **Com garupa** | +25–35% | −25–35% | −25–35% | −25–35% |

Consumo típico e autonomia estimada para piloto de 70–80 kg, plano, pneus calibrados. Valores arredondados; vento, subida e temperatura mudam o resultado. *Coluna 30 Ah: cenário hipotético, pois 30 Ah não é versão oficial confirmada da V9 Max. Para a V9 Max S (2 × 20 Ah, 1.920 Wh), use 2 × os valores da coluna de 960 Wh: ~116–138 km a 32 km/h/PAS 2, teóricos; a 48 km/h, pela conta direta de 23–30 Wh/km, ~64–83 km.

> **Versões de fábrica confirmadas:** bateria única de 15,6 Ah (748,8 Wh), bateria única de 20 Ah (960 Wh) e V9 Max S com 2 × 20 Ah (40 Ah, 1.920 Wh). O pack de 30 Ah (1.440 Wh) é hipótese de upgrade, não versão oficial confirmada.

```mermaid
flowchart TD
    A["Quero mais autonomia"] --> B{"Qual caminho?"}
    B -->|"Custo zero"| C["Reduzir consumo: PAS 1–2, 25–32 km/h, pneus calibrados"]
    B -->|"Mais energia"| D{"Aceita segunda bateria?"}
    D -->|"Não"| E["Bateria única de 20 Ah de fábrica ou pack compatível confirmado"]
    D -->|"Sim"| F["Segunda bateria com troca (não em paralelo)"]
    B -->|"Trocar de bike"| G["V9 Max S (2 × 20 Ah) ou alternativa ≥960 Wh"]
```

> **Por que 48 km/h castiga tanto**
>
> O arrasto aerodinâmico cresce com o quadrado da velocidade. De 32 para 48 km/h, a resistência do ar aumenta cerca de **2,25 vezes**. O motor paga essa conta com corrente; a bateria paga com autonomia. Não é defeito da V9 Max — é física.

## 14.2 Meça a sua autonomia real

Não confie em “achismo de painel”. Faça um teste simples e repetível:

1.  **Carregue até 100%** e deixe a bateria estabilizar por 30 minutos.
2.  **Escolha um trajeto plano de 5–10 km,** sem semáforos demais, e anote a temperatura e o vento.
3.  **Zere o TRIP** e mantenha PAS e velocidade constantes (ex.: PAS 2, 30 km/h).
4.  **No fim,** anote km rodados e a queda percentual da bateria (ou a tensão inicial e final).
5.  **Calcule:** Wh/km ≈ (Wh totais × % consumida) ÷ km rodados.
6.  **Repita 3 vezes** em dias parecidos. A média é a sua linha de base; qualquer mudança de peça ou hábito pode ser comparada a ela.

> **Exemplo prático**
>
> Bateria de 748,8 Wh, 10 km rodados, 20% consumidos → 748,8 × 0,20 = 149,8 Wh ÷ 10 km = **15 Wh/km**. Nesse ritmo, a autonomia total seria ~50 km. Se o mesmo trajeto consumir 30%, o consumo subiu para 22,5 Wh/km e a autonomia caiu para ~33 km.

## 14.3 As 13 alavancas da autonomia

Em ordem de impacto real. As três primeiras valem mais que todas as outras juntas.

1.  **Velocidade.** É a alavanca nº 1. O arrasto cresce com o quadrado da velocidade: 48 km/h exige ~2,25× mais força que 32 km/h. Se você quer autonomia, ande 25–32 km/h mesmo com a bike liberada.
2.  **Nível de PAS.** PAS 1–2 no plano; 3 em fluxo; 4–5 só em subida ou ultrapassagem. O PAS é o “quanto” de motor; a velocidade é o “quanto” de vento.
3.  **Pedalar de verdade.** O sensor é de cadência: pedalar em PAS baixo reduz a corrente do motor. Girar o pedal sem força ajuda menos que pedalar com ritmo.
4.  **Arrancar com as pernas.** Os primeiros metros são o pior momento de consumo — pico de corrente. Saia pedalando, engate a 7ª e só depois abra o punho.
5.  **Pressão dos pneus.** 20–24 PSI no asfalto; 18–20 em terra. Pneu murcho é o maior ladrão silencioso. Nunca ultrapasse o limite da lateral.
6.  **Peso total.** Cada 10 kg extras custam. Garupa, mochila, compras e bagageiro entram na conta.
7.  **Rota.** Menos semáforos, menos arrancadas, menos ladeiras. Um caminho plano e liso pode valer 10–15%.
8.  **Temperatura.** Bateria de lítio rende mais entre 20–25 °C. No frio, guarde dentro de casa e saia com ela aquecida.
9.  **Freios e rolamentos.** Roda girando livre, pastilha sem arrasto. Um freio encostado rouba mais que qualquer ajuste de painel.
10. **Corrente e relação.** Corrente limpa e lubrificada; marcha correta. A 7ª no plano reduz a cadência e ajuda a manter o ritmo.
11. **Carga da bateria.** 100% antes de longão; 80–90% no dia a dia; não deixe abaixo de 20% com frequência. Para guardar, ~40–50%.
12. **Piloto automático.** Só em reta longa e vazia. Em trânsito, ele mantém velocidade alta e gasta mais; cancele no freio.
13. **Disciplina no desbloqueio.** A 48 km/h você está no pior cenário de consumo. Use o modo liberado para ultrapassagens e trechos curtos; para o longão, abaixe o ritmo.
