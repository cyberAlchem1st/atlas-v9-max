---
title: "6. Configurações, uma a uma — P01, P03 e P05"
nav_title: "6. Config — P01 a P05"
description: "Este é o coração do guia. Para cada tela do menu: o que ela faz, quais valores aceita, o passo a passo e o que evitar. Leia a introdução do capítulo 5…"
order: 7
---
<a id="cap6"></a>


Este é o coração do guia. Para cada tela do menu: o que ela faz, quais valores aceita, o passo a passo e o que evitar. Leia a introdução do capítulo 5 antes de começar.

## 6.1 P01 — Unidade de velocidade

**Para que serve:** escolhe se o painel mostra km/h ou mph. Muda apenas a exibição; não altera o limite nem a potência.

| Valor | Resultado                                      |
|-------|------------------------------------------------|
| **0** | Quilômetros por hora (km/h) — padrão no Brasil |
| **1** | Milhas por hora (mph)                          |

1.  Ligue a bike e segure **＋ e −** até aparecer **P01**.
2.  Use **＋** ou **−** para escolher **0**.
3.  Toque em **Power** para ir ao próximo parâmetro ou segure **＋ e −** para salvar e sair.

**Quando usar mph:** praticamente nunca no Brasil. Se você trocar sem querer, a velocidade e o odômetro passam a ser exibidos em milhas e parecem “menores” — não é ganho de desempenho, é só conversão.

<a id="s6-2"></a>

## 6.2 P03 — Desbloqueio de velocidade CUIDADO

**Para que serve:** libera o limite de fábrica. Na prática, é o ajuste mais procurado e o que mais gera confusão — porque “desbloquear” aqui não tem nada a ver com a senha de ignição.

| Valor | Assistência | Velocidade       | Situação                           |
|-------|-------------|------------------|------------------------------------|
| **0** | PAS 0–3     | corta em 32 km/h | Limitada — configuração de fábrica |
| **1** | PAS 0–5     | até ~48 km/h     | Liberada — uso particular/off-road |

O que muda com o P03.

A senha do P03 é **1111** (senha de serviço, fixa). Ela não é a senha de ignição da bike.

### Passo a passo para liberar

1.  **Ligue a bike** com o cartão ou a senha de ignição.
2.  **Segure ＋ e −** até entrar no menu (P01).
3.  **Toque em Power uma vez** para chegar ao **P03**.
4.  **Toque em ＋** para tentar mudar o valor. O painel vai pedir a senha.
5.  **Digite 1111:** use ＋ para colocar o dígito 1, Power para avançar, e repita nos quatro campos.
6.  **Segure Power** até o painel liberar a edição.
7.  **Mude o valor de 0 para 1** com ＋.
8.  **Segure ＋ e −** para salvar e sair. A tela volta ao modo normal.

### Como testar com segurança

Com a bike no cavalete, roda traseira livre, selecione PAS 5 e acelere. O painel deve passar dos 32 km/h e chegar perto de 48 km/h. Na rua, a velocidade real depende de peso, bateria, vento e inclinação — com bateria baixa, a bike não sustaina o topo.

### Para voltar a limitar

Repita o processo e deixe o valor em **0**. A bike volta a cortar em 32 km/h e a assistência volta a três níveis. É reversível quantas vezes quiser.

> **Antes de liberar, saiba**
>
> **Legalidade:** o limite de 32 km/h é o que mantém a bike enquadrada como bicicleta elétrica pela Resolução CONTRAN 996/2023. Acima disso, ela pode ser tratada como outra categoria de veículo, com exigências de habilitação, emplacamento e seguro. A responsabilidade é de quem altera.
>
> **Autonomia:** andar a 48 km/h consome muito mais. Espere perder de 25% a 35% da autonomia.
>
> **Calor e desgaste:** motor e controlador trabalham mais quentes; freios e pneus sofrem mais. Inspecione com frequência.
>
> **Garantia:** alterar o limite pode ser considerado uso fora do especificado pelo fabricante. Guarde isso em mente.

> **Se a senha 1111 não funcionar**
>
> Alguns lotes usam outra senha de serviço ou bloqueiam o P03 de fábrica. Não fique tentando combinações: isso pode travar o menu. Consulte o vendedor ou a assistência e informe o modelo do painel e o número do firmware, se aparecer na tela de boot.

## 6.3 P05 — Partida do acelerador

**Para que serve:** define se o acelerador funciona com a bike parada ou só depois que ela já está em movimento.

| Valor | Comportamento | Indicado para |
|----|----|----|
| **0** | O acelerador responde com a bike parada (partida do zero) | Uso urbano, arrancadas em semáforo, quem está acostumado |
| **1** | O acelerador só responde depois que a bike já está andando | Mais segurança, evitar partida acidental, iniciantes |

1.  Entre no menu e navegue com **Power** até **P05**.
2.  Escolha **0** ou **1** com **＋ / −**.
3.  Segure **＋ e −** para salvar e sair.

**Observação:** se o P06 estiver em **0** (só pedal), o P05 não tem efeito prático — o acelerador está desativado de qualquer forma.
