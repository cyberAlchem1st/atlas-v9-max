---
title: "4. Uso no dia a dia — controles e leituras"
nav_title: "4. Uso — controles"
description: "Com a bike ligada, o painel vira sua central de informações. Aqui está o que cada comando faz na prática — e como usar as leituras a seu favor. 4.1 Níveis…"
order: 4
---
<a id="cap4"></a>


Com a bike ligada, o painel vira sua central de informações. Aqui está o que cada comando faz na prática — e como usar as leituras a seu favor.

## 4.1 Níveis de assistência (PAS)

O PAS é o quanto o motor ajuda quando você pedala. Os níveis vão de 0 a 5, dependendo do P03:

| Situação | Níveis disponíveis | Velocidade máxima |
|----|----|----|
| **Limitada (P03 = 0)** | 0 a 3 | 32 km/h |
| **Liberada (P03 = 1)** | 0 a 5 | ~48 km/h (com bateria cheia e rodagem) |

Faixas de assistência conforme o limite de velocidade.

Use níveis baixos para economizar bateria e altos para subidas ou trânsito rápido. O nível 0 é útil para pedalar sem assistência e sentir o peso da bike — em uma fat bike de 42 kg, não espere milagres.

> **PAS 0 não é “bike desligada”**
>
> No PAS 0, a assistência ao pedal é desligada, mas o **acelerador pode continuar funcionando** se o P06 estiver em 1 ou 2. Se você quer consumo zero, mantenha o punho solto e pedale. Se quer economia com ajuda, use PAS 1–2 — não PAS 0 com o acelerador no fundo.

## 4.2 Acelerador de punho

O acelerador funciona de acordo com dois parâmetros:

- **P05 — partida:** com **0**, o acelerador responde com a bike parada; com **1**, ele só responde depois que a bike já está em movimento (partida assistida por pedal).
- **P06 — modo de tração:** **0** = só pedal assistido; **1** = só acelerador; **2** = os dois (padrão de fábrica).

Se o acelerador “morreu”, antes de pensar em defeito confira P05 e P06. É a causa mais comum — e a mais fácil de resolver.

> **O acelerador pode respeitar o teto do PAS**
>
> Em muitas unidades, o punho não passa da velocidade máxima do nível de PAS selecionado: no PAS 1, o acelerador leva até o teto do PAS 1; no PAS 5, até o teto do PAS 5. **Não é defeito nem falta de potência** — é a lógica do controlador. O P06 escolhe a fonte (pedal, punho ou ambos), mas não desvincula o teto. Para ir mais rápido sem pedalar, suba o PAS. Não há parâmetro no H6C-2 da V9 Max para desvincular isso; trocar controlador é possível, mas mexe em garantia, chicote e comportamento.

## 4.3 ODO, TRIP, VOL e CUR

Com a bike ligada, cada toque curto em **Power** troca a leitura inferior:

| Leitura | O que é | Como usar |
|----|----|----|
| **ODO** | Odômetro total | Acompanhar a quilometragem da bike e programar revisões |
| **TRIP** | Distância parcial | Medir o trajeto de ida ou uma volta; costuma ser a leitura mais útil no dia a dia |
| **VOL** | Tensão da bateria | Saber a carga real e detectar queda de tensão em subidas |
| **CUR** | Corrente instantânea | Ver o esforço do motor; em arrancadas e subidas, a corrente dispara |

As quatro leituras e para que servem.

> **Dica de leitura**
>
> As barras de bateria são uma estimativa. Para saber se dá para voltar para casa, use o **VOL**: acima de 46 V há folga confortável; perto de 42 V, a bike está no fim e vai perder potência. Veja a tabela completa no capítulo 11.

## 4.4 Farol, luz alta, setas e buzina

Esses comandos ficam no bloco do guidão, não no display. O painel apenas indica o farol aceso.

- **Farol:** acende o farol de LED dianteiro e a lanterna traseira. Em muitas unidades há posições de luz baixa e alta; use a alta só em vias sem iluminação e sem tráfego em sentido contrário.
- **Setas:** o interruptor lateral aciona as setas dianteiras (integradas ao farol) e traseiras. **O painel não mostra indicador de seta** — confie no pisca e no som do relé, se houver.
- **Buzina:** botão no bloco esquerdo. Use toques curtos; em situação de emergência, não substitua o freio pela buzina.

> **Atenção**
>
> Em algumas versões, o manual do H6C-2 prevê ligar o farol com pressão longa no **＋**. Na V9 Max, o mais comum é o comando no guidão. Se o seu painel não responder ao ＋, use o interruptor — não force o botão.

## 4.5 Piloto automático (cruise)

O cruise mantém a velocidade sem você segurar o acelerador. Para ativar:

1.  **Confirme que o P08 está em 0** (piloto automático ligado). Em 1, a função fica desativada.
2.  **Acelere até a velocidade desejada** e mantenha o acelerador estável.
3.  **Espere de 5 a 10 segundos.** O ícone de cruise aparece no painel e você pode soltar o acelerador; a bike mantém o ritmo.
4.  **Para cancelar:** toque no freio ou dê uma pequena acelerada. O cruise desarma na hora.

> **Use com critério**
>
> O piloto automático é confortável em retas longas e vias vazias, mas é perigoso em trânsito, chuva, curvas ou piso irregular. Mantenha os dedos no freio e cancele ao menor sinal de mudança. Nunca ative com garupa em pé ou carga mal presa.

## 4.6 Modo caminhada (6 km/h)

O manual do H6C-2 descreve um modo caminhada: com a bike parada, segurar **−** faz o motor girar devagar (cerca de 6 km/h) para ajudar a empurrar a bike em rampas ou calçadas. VARIA

Na V9 Max, essa função pode não estar habilitada no firmware. Teste com a bike no cavalete, a roda livre, e o corpo fora da trajetória. Se não acontecer nada, não insista: use o acelerador com cuidado ou empurre.

## 4.7 Porta USB

A porta USB de 5 V / 500 mA serve para emergências. Na prática:

- carrega devagar (500 mA é menos que um carregador de parede);
- não carrega tablets ou notebooks;
- use cabo curto e mantenha a tampa fechada em dias de chuva;
- não deixe o celular solto no guidão: use suporte e prenda o cabo.
