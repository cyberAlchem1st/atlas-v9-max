---
title: "11. Bateria e recarga — vida útil, segunda bateria e segurança"
nav_title: "11. Bateria — vida e segurança"
description: "11.5 Hábitos que preservam a vida da bateria 1. Prefira descargas parciais. Para bateria de lítio, ciclos rasos (ex.: 80% → 40%) desgastam menos que…"
order: 5
---
<a id="s11-5"></a>

## 11.5 Hábitos que preservam a vida da bateria

1.  **Prefira descargas parciais.** Para bateria de lítio, ciclos rasos (ex.: 80% → 40%) desgastam menos que descargas profundas repetidas. Não deixe chegar ao zero.
2.  **Para o dia a dia, carregue até 80–90%** se a autonomia do turno permitir; 100% só antes de um longão.
3.  **Não descarregue abaixo de ~20% com frequência.** Abaixo disso, procure tomada; descarga profunda repetida encurta a vida.
4.  **Guarde em ~40% de carga (faixa prática 40–50%).** Se for ficar semanas parada, deixe nessa faixa, em local seco e fresco, e recarregue a cada 2–3 meses para não cair a tensão.
5.  **Evite calor.** Não carregue sob sol, não guarde no porta-malas quente e não deixe a bike no sol por horas. Bateria quente envelhece mais rápido.
6.  **Evite ficar muito tempo em 100%, sobretudo carregando.** Tensão alta por período longo acelera a degradação. Se o carregador permitir, use carga de manutenção; em temporada de guarda, carregue só até a faixa de armazenamento.
7.  **Deixe esfriar antes de carregar.** Depois de um longão, espere 20–30 minutos.
8.  **Carregue em local ventilado,** longe de cortina, colchão, papel e material inflamável. Não carregue dormindo sem supervisão, se puder evitar.
9.  **Use sempre o carregador original** e tomada aterrada. Extensão fraca e “benjamim” podem aquecer e derreter.
10. **Limitar a tensão final mais baixa ajuda** (ex.: carregar a 80–90% em vez de 100%), mas faça uma carga completa ocasional para o BMS balancear as células.

> **Base:** Battery University, BU-808 — “How to Prolong Lithium-based Batteries”. A recomendação central é evitar tempo prolongado em 100%, calor e descargas profundas; a faixa de armazenamento recomendada costuma ser ~40–50%.

## 11.6 Vida útil, sinais de fim e substituição

Uma bateria de lítio bem tratada entrega **500–800 ciclos** com perda gradual de capacidade. Isso pode significar 2–4 anos de uso urbano, dependendo da profundidade de descarga e da temperatura.

| Sinal | O que significa |
|----|----|
| **Autonomia caiu 30%+ sem mudar o uso** | Envelhecimento normal das células ou grupos desbalanceados |
| **Tensão cheia não passa de 52–53 V** | Uma ou mais células não estão carregando; BMS ou célula ruim |
| **Corta cedo e “volta” depois de descansar** | Queda de tensão sob carga; bateria com resistência interna alta |
| **Esquenta muito na carga** | Risco; pare de usar e procure assistência |
| **Inchaço, cheiro doce, fumaça** | Falha grave; afaste de material inflamável e procure descarte especializado |

Para substituir, você precisa de: **mesma tensão (48 V)**, **conector compatível** (ou adaptador bem feito), **BMS com corrente ≥30 A**, **dimensões que caibam no berço** e **carregador adequado**. Baterias de 20 Ah costumam ser mais largas; meça o compartimento antes de comprar. Guarde a bateria antiga para referência de conector e fixação.

**Evidência específica da V9 Max:** a V9 Max de bateria única de 20 Ah existe de fábrica, e a V9 Max S usa **duas** baterias de 20 Ah (40 Ah, 1.920 Wh). A troca 15,6 → 20 Ah em uma V9 Max comum é **[NÃO CONFIRMADO]**: não há relato público confiável de proprietário; packs de 20 Ah de 5 pinos vendidos como compatíveis declaram encaixe, mas conector, berço e BMS precisam ser verificados. Só considere com conferência de vendedor/oficina e ciente do impacto na garantia (detalhes em 14.7).

## 11.7 Segunda bateria: troca é segura, paralelo não é trivial

Há dois caminhos para dobrar a autonomia com uma segunda bateria, e eles não têm o mesmo nível de risco.

### Troca (swap) — recomendado

- Você carrega a segunda bateria na mochila ou no bagageiro e troca quando a primeira acaba.
- Nunca conecta as duas ao mesmo tempo: não há risco de corrente entre packs.
- Precisa de duas baterias iguais em tensão e conector, e de um lugar seguro para transportar.
- Ganho real: +100% de autonomia, com o peso extra da bateria transportada.

### Paralelo — só com projeto

- As duas baterias alimentam o controlador ao mesmo tempo.
- Se estiverem com tensões diferentes, a mais cheia empurra corrente na mais vazia: calor, dano e risco de incêndio.
- BMS não conversa entre packs; uma pode desarmar e a outra assumir sozinha.
- Só é seguro com packs idênticos, cabos dimensionados, fusíveis individuais e, de preferência, um isolador/diodo próprio para dual battery.

> **Regra prática**
>
> Se você não sabe explicar por que duas baterias em paralelo precisam estar no mesmo estado de carga e por que cada uma precisa de fusível, não faça paralelo. Use troca. A economia de tempo não vale o risco de perder a bike — ou a casa.

## 11.8 Segurança contra incêndio

- Carregue sobre superfície não inflamável, em local ventilado e com detector de fumaça por perto, se possível.
- Não carregue bateria danificada, inchada ou molhada. Não tente “reviver” pack com BMS desarmado.
- Se houver fumaça ou chamas, não jogue água: afaste-se, chame o bombeiro e, se for seguro, use extintor de pó químico ou CO₂.
- Descarte bateria velha em ponto de coleta de eletrônicos; nunca no lixo comum.
- Guarde a bike e a bateria longe de saída de emergência e de material combustível.
