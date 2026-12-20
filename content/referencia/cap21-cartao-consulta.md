---
title: "21. Cartão de consulta rápida"
nav_title: "21. Cartão de consulta"
description: "A última página para imprimir e deixar na garagem. Só o essencial. Comandos ＋−→ entrar/sair do menu (segurar) ⏻→ próxima leitura / parâmetro ＋−→ alterar…"
order: 4
---
<a id="cap21"></a>


A última página para imprimir e deixar na garagem. Só o essencial.

## Comandos

＋−→**entrar/sair do menu** (segurar)

⏻→**próxima leitura / parâmetro**

＋−→**alterar valor / PAS**

＋⏻→**trocar senha** (no P08, segurar)

⏻→**ligar/desligar** (segurar)

## Senhas e padrões

- **Senha da bike:** 0000
- **Senha do P03:** 1111
- **P01:** 0 = km/h
- **P03:** 0 = 32 km/h · 1 = ~48 km/h
- **P05:** 0 = parte parado · 1 = só andando
- **P06:** 0 = pedal · 1 = punho · 2 = ambos
- **P08:** 0 = cruise ligado · 1 = desligado
- **P10:** contagem de cartões NFC

| Tela | Função | Valores |
|----|----|----|
| **P01** | Unidade | 0 km/h · 1 mph |
| **P03** | Limite de velocidade | 0 limitada · 1 liberada (senha 1111) |
| **P05** | Partida | 0 do zero · 1 só em movimento |
| **P06** | Tração | 0 pedal · 1 acelerador · 2 ambos |
| **P07** | Zerar ODO | segurar ＋ |
| **P08** | Cruise / senha | 0 ligado · 1 desligado; ＋ + Power troca senha |
| **P09** | Reset de fábrica | não mexer |
| **P10** | Cartões NFC | contagem; segurar ＋ limpa |

Menu completo em uma olhada.

> **Autonomia em 3 regras**
>
> **1.** Ande a 25–32 km/h. **2.** Fique no PAS 1–2. **3.** Arranque no pedal, não no punho. A 48 km/h, espere 25–32 km (15,6 Ah), 30–40 km (20 Ah) ou ~64–83 km (S). O acelerador respeita o teto do PAS: para ir mais rápido sem pedalar, suba o PAS.

## A bike em 5 números

- **Peso:** 42 kg (anúncio) · ~46 kg (relato) [VARIA]
- **Carga:** 150 kg no total
- **Pneus:** 20 × 4,0 · 20–24 PSI
- **Baterias:** 15,6 Ah (748,8 Wh) · 20 Ah (960 Wh) · V9 Max S: 2 × 20 Ah (1.920 Wh)
- **A 48 km/h:** 25–32 km (15,6 Ah) · 30–40 km (20 Ah) · ~64–83 km (S)

## Antes de sair

- **Ar:** pressão com manômetro
- **Freio:** manete firme, teste a 10 km/h
- **Corrente:** limpa e lubrificada
- **Bateria:** carga e conector firme
- **Eixos:** rodas, guidão e selim presos
- **No trânsito:** farol ligado, 1,5–2 m de margem

## Erros

- **E06** bateria fraca
- **E07** motor
- **E08** acelerador
- **E09** controlador
- **E10/E11** comunicação

## Emergência

- **Não liga:** cartão → senha 0000 → chave da bateria → conector
- **Não anda:** P05/P06 → freio → PAS → erro na tela
- **Acelerador limitado:** suba o PAS (o punho respeita o teto do nível)
- **Sem NFC:** P10 limpa e recadastra
- **Esqueci a senha:** cartão → P08 → nova senha
