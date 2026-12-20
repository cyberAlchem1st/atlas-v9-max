---
title: "Manual genérico do H6C-2 vs. V9 Max — o que confere e o que muda"
nav_title: "Manual genérico vs. V9 Max"
description: "Comparação ponto a ponto entre o manual genérico do display H6C-2 e o firmware da V9 Max: quais parâmetros existem, quais mudam e por que não seguir mapas genéricos sem conferir."
order: 3
---
<a id="critica"></a>


Muitos tutoriais e resumos de internet sobre o display **H6C-2** misturam o **manual genérico do controlador (P01–P20)** com o **firmware específico da V9 Max**, que expõe apenas oito telas. Seguir um mapa genérico sem conferir pode apagar cartões NFC ou alterar a função errada. Esta é a verificação ponto a ponto.

> **Em uma frase**
>
> As regras físicas sobre pedalada, cadência e consumo valem para a V9 Max, mas o **mapa do menu é diferente**. Onde manuais genéricos citam P04, P08, P10, P11, P12 ou P14, na V9 Max os ajustes reais estão em **P03** (velocidade), **P06** (tração), **P08** (cruise/senha) e **P10** (NFC).

> **Aviso antes de alterar parâmetros**
>
> Manuais genéricos do H6C-2 costumam atribuir **P10** ao “modo de tração” e **P08** ao “limite de velocidade”. Na V9 Max, **P10 apaga cartões NFC** e **P08 é o piloto automático**. Seguir o mapa genérico pode desvincular seus cartões e deixar a bike sem acesso. Use sempre o mapa específico da V9 Max deste guia.

| O que o manual genérico / tutoriais comuns dizem | Veredito | O que é correto na V9 Max |
|----|----|----|
| “A V9 Max usa sensor de cadência, não de torque.” | CERTO | É a explicação para a sensação de pedalar no vazio: o motor mede o **giro** do pedal, não a força aplicada. Em marcha alta e PAS alto, ele empurra junto e os pedais ficam leves. |
| “Segure ＋ e − para abrir P01 a P20.” | PARCIAL | Abre o menu, mas a V9 Max mostra só **oito telas**: P01, P03, P05, P06, P07, P08, P09 e P10. P11–P20 pertencem ao manual genérico do H6C-2 e não aparecem neste firmware. |
| “P11 ajusta a sensibilidade do PAS (1–24).” | ERRADO | **P11 não existe** no menu da V9 Max. Não há ajuste de sensibilidade do sensor de pedal pelo painel. Se o seu menu não mostra P11, não é defeito: é o firmware da bike. |
| “P05 é o modo de marchas do PAS; coloque 9 níveis.” | ERRADO | P05 é a **partida do acelerador**: 0 = responde parado; 1 = só depois que a bike anda. O número de níveis de PAS é consequência do P03: 3 níveis com a bike limitada, 5 com a liberada. Não há 9 níveis. |
| “P12 ajusta a intensidade de partida; P14 limita a corrente.” | ERRADO | Nenhum dos dois aparece no menu da V9 Max. O limite de corrente e a suavidade de arrancada são definidos pelo controlador e não são ajustáveis pelo usuário neste painel. |
| “Confira se P03 está em 48 (voltagem).” | ERRADO | P03 é o **desbloqueio de velocidade** (0 = 32 km/h; 1 = ~48 km/h), com senha 1111. A tensão do sistema não é ajustável na V9 Max. Tentar “colocar 48” no P03 só vai mexer no limite de velocidade. |
| “P08 é o limite de velocidade; 100 remove o bloqueio.” | ERRADO | P08 é o **piloto automático** (0 = ligado; 1 = desligado) e a porta para trocar a senha (＋ + Power). O limite de velocidade é o **P03**. |
| “P10 de fábrica é 2 (pedal + acelerador).” | ERRADO | P10 é a **contagem/reset dos cartões NFC**. Se você mexer nele achando que é modo de tração, pode apagar os cartões. O modo de tração é o **P06** (0 = pedal; 1 = punho; 2 = ambos). |
| “Vá até P04 (ou o último parâmetro), aperte ＋ e − e digite 1111.” | ERRADO | O painel pede a senha quando você tenta alterar o **P03 com ＋**. Aí é só digitar 1111 e segurar Power. ＋ e − juntos entram e saem do menu — não abrem a senha. |
| “P06 é diâmetro da roda; P07 ímãs do motor; P13 ímãs do PAS; P20 protocolo.” | ERRADO | Esses parâmetros são do manual genérico. Na V9 Max, P06 é modo de tração e P07 é zerar o odômetro; P13 e P20 nem aparecem. Não há calibração de roda/ímãs pelo menu. |
| “A linha inferior mostra ODO, TRIP, TIME e VOL.” | PARCIAL | Na V9 Max, os toques curtos em Power alternam **ODO → TRIP → VOL → CUR**. TIME não aparece. |
| “O acelerador é limitado pelo teto do PAS e não há ajuste.” | CERTO | É o comportamento típico do controlador: no PAS 1, o punho vai até o teto do PAS 1; no PAS 5, até o teto do PAS 5. O P06 escolhe a fonte, mas não desvincula o teto. Para ir mais rápido sem pedalar, suba o PAS. |
| “PAS 0 + acelerador gasta mais; PAS 1–2 + 7ª marcha + pedalar pode dar +20–40% de autonomia.” | CERTO | A lógica está correta. O percentual é uma estimativa e depende do ritmo: a 48 km/h o ganho é menor; a 25–32 km/h é onde ele aparece. E lembre: no PAS 0, o acelerador pode continuar funcionando — o que desliga é a assistência ao pedal. |
| “Catraca 11–28T/11–32T e coroa 52T deixam a pedalada mais pesada.” | PARCIAL | A matemática da relação está certa (14→11 dentes = +27% de relação), mas confirme se o cubo usa freewheel de rosca ou cassette, o comprimento da corrente, a capacidade do câmbio e a folga do quadro. Coroa 52T pode não caber. Isso não aumenta potência nem velocidade final: só muda a cadência. |
| “Não há alerta de ‘ajude no pedal’; use o VOL. Não dá para recalibrar a bateria.” | CERTO | O H6C-2 não lê esforço muscular nem tem medidor de potência. Use a tensão em tempo real como combustível e a queda de 3–4 V em subidas como sinal de que o motor está puxando demais. |

Verificação das principais divergências entre o manual genérico do H6C-2 e o firmware real da V9 Max.

## O que se aplica na prática

- **A lógica do sensor de cadência** — explica por que a pedalada parece leve em velocidade mais alta.
- **Marcha alta + PAS baixo** — é o caminho certo para deixar a pedalada mais pesada sem trocar peça.
- **Ler o VOL em vez de confiar só nas barras** — tensão sob carga é o melhor “combustível” disponível.
- **Acelerador gasta mais que pedalar** — verdade, especialmente nas arrancadas.
- **A matemática da relação 14→11 dentes** e o ajuste dos parafusos H/L do câmbio — mecânica de bike que se aplica.

## O que não existe ou muda na V9 Max

- **P11, P12 e P14** — não existem no menu da V9 Max.
- **P03 = 48 V** — na V9 Max, P03 é o desbloqueio de velocidade, não a tensão.
- **P08 = limite de velocidade** — na V9 Max, P08 é o piloto automático (cruise).
- **P10 = modo de tração** — na V9 Max, P10 gerencia e apaga cartões NFC.
- **P05 = 9 níveis** — na V9 Max, P05 é a partida do acelerador; os níveis vêm do P03.
- **P04 + ＋/− para a senha** — a senha abre no P03, com ＋, e confirma com Power.
- **Calibrar roda, ímãs ou protocolo pelo menu** — esses parâmetros não estão expostos no firmware da V9 Max.

**Conclusão:** use conceitos de mecânica e eficiência elétrica de guias genéricos para entender *por que* a pedalada é leve e *por que* o acelerador gasta mais, mas nunca use tabelas genéricas do H6C-2 para decidir *qual parâmetro alterar*. O mapa correto da V9 Max está no [capítulo 5](../painel/cap5-menu-configuracoes.md#cap5), e o detalhamento de cada tela no [capítulo 6](../painel/cap6a-config-p01-p05.md#cap6).
