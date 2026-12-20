---
title: "Leitura crítica do PDF do Gemini — o que acerta e onde erra"
nav_title: "Crítica do PDF do Gemini"
description: "O PDF anexado ( “Pedalada V9 Max Mais Pesada” ) é uma conversa com o Gemini sobre como deixar a pedalada mais pesada e melhorar a autonomia. Ele tem boas…"
order: 3
---
<a id="critica"></a>


O PDF anexado (*“Pedalada V9 Max Mais Pesada”*) é uma conversa com o Gemini sobre como deixar a pedalada mais pesada e melhorar a autonomia. Ele tem boas intuições de mecânica, mas mistura o manual genérico do H6C-2 com o firmware específico da V9 Max. Esta é a verificação ponto a ponto.

> **Em uma frase**
>
> O PDF explica bem o **comportamento** da bike, mas erra o **mapa do menu**. Onde ele manda mexer em P04, P08, P10, P11, P12 ou P14, na V9 Max você deve mexer em **P03** (velocidade), **P06** (tração), **P08** (cruise/senha) e **P10** (NFC).

> **Aviso antes de seguir o PDF**
>
> O PDF manda mexer em **P10** achando que é “modo de tração” e em **P08** achando que é “limite de velocidade”. Na V9 Max, **P10 apaga cartões NFC** e **P08 é o piloto automático**. Seguir esse mapa pode desvincular seus cartões e deixar a bike sem acesso. Use o mapa deste guia, não o do PDF.

| O que o PDF diz | Veredito | O que é correto na V9 Max |
|----|----|----|
| “A V9 Max usa sensor de cadência, não de torque.” | CERTO | É a explicação para a sensação de pedalar no vazio: o motor mede o **giro** do pedal, não a força que você faz. Em marcha alta e PAS alto, ele empurra junto e os pedais ficam leves. |
| “Segure ＋ e − para abrir P01 a P20.” | PARCIAL | Abre o menu, mas a V9 Max mostra só **oito telas**: P01, P03, P05, P06, P07, P08, P09 e P10. P11–P20 são do manual genérico do H6C-2 e não aparecem neste firmware. |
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

Verificação das principais afirmações do PDF contra o menu real da V9 Max 2026.

## O que vale aproveitar do PDF

- **A explicação do sensor de cadência** — é a chave para entender por que a pedalada parece leve em velocidade.
- **Marcha alta + PAS baixo** — é o caminho certo para deixar a pedalada mais pesada sem trocar peça.
- **Ler o VOL em vez de confiar só nas barras** — tensão sob carga é o melhor “combustível” disponível.
- **Acelerador gasta mais que pedalar** — verdade, especialmente nas arrancadas.
- **A matemática da relação 14→11 dentes** e o ajuste dos parafusos H/L do câmbio — mecânica de bike que se aplica.

## O que descartar

- **P11, P12 e P14** — não existem no menu da V9 Max.
- **P03 = 48 V** — P03 é o desbloqueio, não a tensão.
- **P08 = limite de velocidade** — P08 é o cruise.
- **P10 = modo de tração** — P10 apaga cartões NFC.
- **P05 = 9 níveis** — P05 é a partida; os níveis vêm do P03.
- **P04 + ＋/− para a senha** — a senha abre no P03, com ＋, e confirma com Power.
- **Calibrar roda, ímãs ou protocolo pelo menu** — esses parâmetros não estão expostos.

**Conclusão:** o PDF é uma boa explicação conceitual, mas um mapa de menu errado. Ele serve para entender *por que* a pedalada é leve e *por que* o acelerador gasta mais; não serve para dizer *qual tecla apertar*. O mapa correto está no capítulo 5, e o detalhamento de cada tela no capítulo 6.
