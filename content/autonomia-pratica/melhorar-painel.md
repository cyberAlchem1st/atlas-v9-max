---
title: "Como melhorar a autonomia pelo painel H6C-2"
nav_title: "Melhorar pelo painel H6C-2"
description: "Ajustes no menu do autopropelido — P03, P05, P06, P08, PAS e perfis — que reduzem consumo de bateria, com limites legais e o que não mexer."
order: 2
---

Autonomia é energia dividida por consumo. O painel não cria energia: ele muda **quanta potência o motor entrega** e **em que velocidade**. Feito com critério, rende quilômetros sem gastar um centavo. Feito no impulso, só muda o consumo e, em alguns casos, a categoria legal da bike.

> **Antes de qualquer ajuste:** o P03 = 0 (32 km/h) é o ajuste de fábrica e o único compatível com uso em via pública como autopropelido, se a bike couber nas medidas da Resolução 996/2023. O P03 = 1 (~48 km/h) existe para área privada e muda o enquadramento legal. Veja [Legislação e segurança](../lei-rua/cap18-legislacao.md) antes de decidir.

## 1. O que mais rende no painel (em ordem)

| Alavanca | Ajuste | Por que rende | Cuidado |
|---|---|---|---|
| **Velocidade máxima** | P03 = 0 (32 km/h) em uso público; no privado, abaixe o ritmo para 25–32 km/h | O arrasto do ar cresce com o quadrado da velocidade: 48 km/h exige ~2,25× mais força que 32 km/h | P03 = 1 muda categoria legal e reduz autonomia |
| **Nível de PAS** | PAS 1–2 no plano; 3 no fluxo; 4–5 só em subida ou ultrapassagem | PAS é o “quanto” de motor; PAS alto com punho aberto só castiga a bateria | Em subida longa, PAS alto + pouca velocidade esquenta o motor |
| **Modo de tração** | P06 = 0 (só pedal) ou 2 (pedal + acelerador) | P06 = 1 (só acelerador) gasta mais e tira a pedalada da equação | P06 = 0 desativa o acelerador; combine com PAS |
| **Partida** | P05 = 1 (acelerador só depois de andar) | Evita arrancada acidental e pico de corrente; saia pedalando | P05 não tem efeito se P06 = 0 |
| **Piloto automático** | P08 = 1 (desativado) em trânsito; P08 = 0 (ativado) só em reta longa e vazia | Cruise mantém velocidade alta e consome mais perto de semáforo | Cancele no freio; nunca use em cruzamento, chuva ou trânsito |
| **Unidade** | P01 = 0 (km/h) | Evita confundir mph com km/h ao medir consumo | — |
| **Medição** | Use o TRIP para medir cada trajeto (não use P07, que zera o ODO permanente) | Sem medir, não dá para saber se o ajuste rendeu | Anote km e queda de bateria antes/depois |

## 2. Perfis prontos

Combinações do capítulo 16 para copiar com consciência. Ajuste o P03 apenas se for rodar em área privada.

| Perfil | P01 | P03 | P05 | P06 | P08 | Para quem |
|---|---|---|---|---|---|---|
| **Urbano legal** | 0 | 0 | 0 | 2 | 0 | Uso diário em via pública, dentro de 32 km/h |
| **Econômico** | 0 | 0 | 1 | 0 | 1 | Pedalar mais, gastar menos, trajetos longos |
| **Iniciante** | 0 | 0 | 1 | 2 | 1 | Evitar arrancadas bruscas |
| **Chuva / piso escorregadio** | 0 | 0 | 1 | 2 | 1 | Menos potência, sem cruise, partida assistida |
| **Off-road particular** | 0 | 1 | 0 | 2 | 0 | Trilhas e terrenos fechados, fora do trânsito |

> **Leia antes de copiar:** o perfil “off-road particular” libera a velocidade. Ele não deve ser usado em vias públicas do Brasil. A escolha e a responsabilidade são do condutor; este guia não incentiva descumprimento da legislação.

## 3. Impacto de velocidade e pedalada

Ajuste os controles e veja como o consumo e a autonomia mudam no modelo físico do simulador. Os valores usam a V9 Max padrão (48 V, 15,6 Ah, 1000 W, 46 kg + ciclista de 75 kg, asfalto, pneus calibrados). É ilustração: o seu trajeto real tem subidas e paradas.

<div data-widget="speed-impact"></div>

## 4. Receita para um trajeto longo

1. **Planeje a rota** no [Simulador de autonomia](simulador.md): menos ladeira e menos semáforo valem mais que qualquer botão.
2. **No painel:** P03 = 0 (ou ritmo de 25–32 km/h), PAS 1–2 no plano, P05 = 1, P06 = 2 e P08 = 1 (cruise desligado) em trânsito.
3. **Na saída:** pneus na pressão certa (20–24 PSI no asfalto, 18–20 em terra; nunca acima da lateral) e saia pedalando.
4. **No caminho:** velocidade constante, pedalada com força na 7ª marcha no plano, PAS 3–5 só na subida. Cancele o cruise antes de qualquer curva ou cruzamento.
5. **Na volta:** confira o TRIP e a queda de bateria; registre o consumo em Wh/km para calibrar o simulador.

## 5. O que não fazer

- **Não mexa no P09.** Os relatos divergem (reset de fábrica × tentativa de senha que falhou); não use como recuperação de senha.
- **Não use P03 = 1 em via pública** esperando “só um trecho”. Além do risco legal, é o pior cenário de consumo.
- **Não confie em P05 como freio de segurança.** Ele só atrasa a resposta do acelerador; o corte de freio e os freios hidráulicos continuam sendo os responsáveis por parar.
- **Não abra bateria, não troque controlador nem ligue packs em paralelo** para “ganhar autonomia”. Veja [Bateria — vida e segurança](../bike/cap11b-bateria-vida-seguranca.md) e [Autonomia — bateria maior e custo](../autonomia/cap14c-bateria-maior-custo.md).
- **Não use o PAS como único indicador de economia:** em subida, PAS baixo com marcha errada pode exigir mais corrente e esquentar o motor.

## 6. Depois de mudar qualquer parâmetro

1. Desligue e religue a bike para confirmar que o valor foi salvo.
2. Teste com a roda livre: PAS, acelerador e corte de freio.
3. Faça um trecho curto em local seguro e sinta a resposta.
4. Confira velocidade, VOL e ausência de erro no display.
5. Anote o que mudou para poder voltar atrás.

## Continue lendo

- [Uso no dia a dia — controles e leituras](../painel/cap4a-uso-controles.md)
- [Configurações — P01 a P05](../painel/cap6a-config-p01-p05.md) e [P06 a P10](../painel/cap6b-config-p06-p10.md)
- [Ajustes recomendados](../diagnostico/cap16-ajustes-recomendados.md)
- [Melhorar autonomia: direção e dicas](melhorar-direcao.md)
- [Simulador de autonomia por rota](simulador.md)
