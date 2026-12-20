---
title: "19. Perguntas frequentes — painel, bike e bateria"
nav_title: "19. FAQ — painel e uso"
description: "O H6C 2 da V9 Max é o mesmo da V20 Pro? O modelo de display é o mesmo, e o menu é muito parecido. Isso não significa firmware idêntico: cada lote pode ter…"
order: 1
---
<a id="cap19"></a>


## O H6C-2 da V9 Max é o mesmo da V20 Pro?

O modelo de display é o mesmo, e o menu é muito parecido. Isso não significa firmware idêntico: cada lote pode ter pequenas diferenças de numeração e de funções habilitadas. Use este guia como referência, mas confirme na tela antes de alterar.

## Posso instalar o H6C-2 em outra bike?

Só se o controlador for UART2, o conector for de 5 pinos compatível e a tensão estiver entre 24 e 60 V. As funções de NFC e senha dependem do conjunto display/controlador; em outra bike, podem não existir.

## Qual é a diferença entre H6C e H6C-2?

O H6C é a geração anterior; o H6C-2 é a atual, com interface colorida e, na V9 Max, menu com senha e NFC. O P10 muda de função entre os dois: calibração de velocidade no H6C, cartões NFC no H6C-2.

## A senha 1111 é a senha da bike?

Não. 1111 é a senha de serviço que libera o P03 (limite de velocidade). A senha da bike é de quatro dígitos e vem 0000.

## Dá para ligar a bike pelo celular?

Na configuração padrão da V9 Max, não. Existem variantes do H6C-2 com Bluetooth e app, mas não é o caso documentado deste conjunto. O caminho oficial é cartão NFC ou senha.

## Quantos cartões posso cadastrar?

O kit traz dois. O contador do P10 mostra a quantidade vinculada; não há documentação de um limite maior. Para trocar, limpe todos e cadastre os novos.

## O painel mostra as setas?

Não. As setas são acionadas pelo bloco do guidão e não têm indicador no display da V9 Max. Confie no pisca e na sinalização da via.

## O que são VOL e CUR?

**VOL** é a tensão da bateria em volts; **CUR** é a corrente instantânea em amperes. O primeiro ajuda a medir a carga; o segundo mostra o esforço do motor.

## Por que a autonomia cai no frio?

Baterias de lítio perdem capacidade aparente em baixas temperaturas. Guarde a bateria em local aquecido antes de sair e evite acelerar forte nos primeiros minutos.

## Posso lavar a bike com mangueira?

Pode, com cuidado e sem jato direto no display, nos botões, no conector e na área do NFC. Nada de alta pressão. Seque bem depois.

## A bike ficou “bloqueada”. O que faço?

Primeiro descubra qual bloqueio é: se a tela não liga, é ignição — use cartão ou senha. Se liga mas corta em 32 km/h e o PAS vai só até 3, é o P03 — reabra o menu e ajuste. Veja o capítulo 3.

## Desbloquear a velocidade estraga a bike?

Não “estraga” por si só, mas aumenta o esforço de motor, controlador, freios e pneus, e reduz a autonomia. Se você optar por liberar, faça manutenção mais frequente e não use em via pública.

## O display é à prova d’água?

O fabricante declara IP67, mas isso não significa mergulhar nem lavar com jato. Trate como resistente à chuva, não como submersível.

## Como saber se a bateria está cheia?

Pelo VOL: 54,6 V é 100%; 42 V é praticamente vazio. As barras são uma estimativa e podem oscilar sob carga.

## Por que o acelerador não passa da velocidade do PAS?

Porque, em muitas unidades, o controlador limita o punho ao teto do nível de PAS selecionado. No PAS 1, o acelerador vai até o teto do PAS 1; no PAS 5, até o teto do PAS 5. Não é defeito. Para ir mais rápido sem pedalar, suba o PAS. O P06 escolhe a fonte (pedal, punho ou ambos), mas não desvincula o teto.

## A V9 Max desbloqueada faz os 60 km do anúncio?

Dificilmente. Os 60 km são cenário ideal (25 km/h, PAS baixo, plano). A 48 km/h, espere 25–32 km com 15,6 Ah e 30–40 km com 20 Ah; a V9 Max S (1.920 Wh) fica em ~64–83 km teóricos. Para chegar perto dos 60 km com 15,6 Ah, ande 25–32 km/h com PAS 1–2 e pedalando.

## PAS 0 com acelerador economiza?

Não. O PAS 0 desliga a assistência ao pedal, mas o acelerador pode continuar funcionando e faz o motor trabalhar sozinho — o consumo por km sobe. Para economizar, use PAS 1–2 e pedale; para consumo zero, PAS 0 sem punho.

## O manual genérico do H6C-2 serve direto para a V9 Max?

Não. Os conceitos gerais sobre sensor de cadência, consumo e tensão se aplicam, mas o mapa de menu da V9 Max é diferente do manual genérico do H6C-2: parâmetros como P08 e P10 têm funções distintas (na V9 Max, P10 gerencia e apaga cartões NFC). Veja o comparativo [Manual genérico do H6C-2 vs. V9 Max](../inicio/leitura-critica.md#critica) e o mapa de parâmetros deste guia.
