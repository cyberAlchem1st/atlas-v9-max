---
title: "5. O menu de configurações"
nav_title: "5. O menu"
description: "O menu da V9 Max tem oito telas visíveis (P01, P03, P05, P06, P07, P08, P09 e P10). Entender a lógica de navegação vale mais do que decorar números. 5.1…"
order: 6
---
<a id="cap5"></a>


O menu da V9 Max tem oito telas visíveis (P01, P03, P05, P06, P07, P08, P09 e P10). Entender a lógica de navegação vale mais do que decorar números.

## 5.1 Entrar e sair

1.  **Ligue a bike** com o cartão ou a senha. O menu não abre com o sistema desligado.
2.  **Segure ＋ e − juntos** por cerca de dois segundos, até a tela trocar para **P01**.
3.  **Navegue com Power** e altere com **＋ / −**.
4.  **Salve e saia** segurando **＋ e −** novamente. Se você não fizer nada por cerca de 8 segundos, o painel também sai e salva sozinho.

> **Regra de ouro**
>
> O menu é um laço: depois do P10, um novo toque em Power volta ao P01. Não existe “voltar” com o −. Para sair de qualquer ponto, segure **＋ e −**.

## 5.2 Navegar, alterar e salvar

| Botão | Função |
|----|----|
| **Power (toque)** | Avança para o próximo parâmetro (salva o anterior) |
| **＋ / −** | Aumenta ou diminui o valor do parâmetro atual |
| **Power (segurar)** | Confirma a senha, quando o parâmetro pede senha |
| **＋ e − (segurar)** | Salva tudo e volta à tela normal |
| **＋ e Power (segurar)** | Abre a troca de senha na tela P08 |

Comandos dentro do menu.

## 5.3 O mapa do menu

```mermaid
flowchart LR
    P01["P01 Unidade km/h ↔ mph"] --> P03["P03 Desbloqueio (senha 1111)"]
    P03 --> P05["P05 Partida do acelerador"]
    P05 --> P06["P06 Modo de tração"]
    P06 --> P07["P07 Zerar odômetro"]
    P07 --> P08["P08 Cruise + troca de senha"]
    P08 --> P09["P09 Reset de fábrica (não mexer)"]
    P09 --> P10["P10 Cartões NFC"]
    P10 --> P01
```

**P02 e P04 não aparecem** no menu da V9 Max. Em outros displays da família H6C eles existem (unidade e tempo de dormência, por exemplo), mas o firmware da bike os oculta.

## 5.4 Tabela-resumo

| Tela | Função | Valores | Padrão / recomendação |
|----|----|----|----|
| **P01** | Unidade de velocidade | 0 = km/h · 1 = mph | **0** no Brasil |
| **P03** | Desbloqueio de velocidade | 0 = limitada · 1 = liberada | **0** para uso legal; 1 só em área privada |
| **P05** | Partida do acelerador | 0 = com a bike parada · 1 = só em movimento | **0** para uso urbano; 1 para mais segurança |
| **P06** | Modo de tração | 0 = pedal · 1 = acelerador · 2 = ambos | **2** (padrão) |
| **P07** | Zerar odômetro | segurar ＋ até zerar | Não mexer sem motivo |
| **P08** | Piloto automático | 0 = ligado · 1 = desligado | **0** para quem gosta; 1 para desativar |
| **P09** | Reset de fábrica | ação | **Não mexer** |
| **P10** | Cartões NFC | contagem / limpar | Só ao cadastrar ou trocar cartões |

Os oito parâmetros visíveis, com valores e recomendação.

## 5.5 Variações de firmware

Há pelo menos duas famílias de menu circulando na V9 Max. A diferença mais importante está no fim da lista:

| Tela | H6C-2 (2026) | H6C antigo (2025) |
|----|----|----|
| **P07** | Zerar ODO | Zerar ODO |
| **P08** | Cruise + troca de senha (＋ + Power) | Cruise |
| **P09** | Reset de fábrica (não confirmado em todos os lotes) | Reset de fábrica (provável) |
| **P10** | Cartões NFC (contagem / limpar) | Calibração de velocidade (100–150%) |

Comparação entre o H6C “antigo” e o H6C-2 da V9 Max 2026.

> **Se o seu P10 mostrar 100**
>
> Não é a contagem de cartões: é a calibração do velocímetro. **Não altere** esse valor para “ganhar velocidade” — ele só muda a leitura, não a potência. Em 150%, o painel pode marcar 70 km/h enquanto a bike continua a 46 km/h.

## 5.6 As três regras para não fazer besteira

1.  **Anote o valor antes de mudar.** Uma foto da tela resolve. Se algo der errado, você volta ao original.
2.  **Mude um parâmetro por vez.** Teste a bike antes de passar para o próximo.
3.  **Não mexa em P09 sem orientação.** É o único que pode apagar configurações e cartões de uma vez.
