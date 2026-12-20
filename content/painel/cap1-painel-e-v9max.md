---
title: "1. O painel H6C-2 e a V9 Max"
nav_title: "1. Painel e V9 Max"
description: "O H6C 2 é o display que equipa a V9 Max 2026 (e também a V20 Pro e a V29). Ele reúne velocímetro, controle de assistência, leitura de bateria, farol…"
order: 1
---
<a id="cap1"></a>


O H6C-2 é o display que equipa a V9 Max 2026 (e também a V20 Pro e a V29). Ele reúne velocímetro, controle de assistência, leitura de bateria, farol, piloto automático e — o que mais chama atenção — **ignição por cartão NFC e senha**.

## 1.1 O que é o H6C-2

O H6C-2 é um painel LCD colorido fabricado pela Haytrix, com comunicação **UART2** e conector de 5 pinos. Na V9 Max, ele aparece em uma versão personalizada: além das funções de um ciclocomputador comum, recebeu leitor NFC, senha de ignição e um menu de 10 parâmetros adaptado ao controlador da bike.

É importante separar três coisas que os vídeos e vendedores às vezes misturam:

- **O display** — a tela em si, responsável por mostrar dados e enviar comandos ao controlador.
- **O controlador** — a “central” que fica no quadro, liga o motor e obedece ao display.
- **O sistema de ignição** — leitor NFC + senha, integrado ao conjunto display/controlador.

Por isso, trocar só a tela por um modelo igual nem sempre preserva senha e cartões: esses dados ficam no conjunto e podem precisar ser cadastrados de novo.

## 1.2 Ficha técnica do painel

| Item | Especificação |
|----|----|
| **Modelo** | H6C-2 (Haytrix) — variante com NFC |
| **Tela** | LCD colorido, janela em acrílico de alta dureza, carcaça em ABS |
| **Dimensões** | 116,1 × 71,3 × 22,8 mm (L × A × P) |
| **Tensão de trabalho** | 24 V / 36 V / 48 V / 60 V — na V9 Max: **48 V** |
| **Protocolo** | UART2 |
| **Conector** | 5 pinos, à prova d’água (VCC, K, GND, RX, TX) |
| **NFC** | Leitor por indução; 2 cartões inclusos |
| **USB** | 5 V / 500 mA (carregamento de emergência do celular) |
| **Proteção** | IP67 segundo o fabricante; não submergir nem lavar com jato |
| **Temperatura** | −20 °C a 60 °C |
| **Montagem** | Anéis para guidão de 22,2 / 25,4 / 28,6 / 31,8 mm |
| **Funções** | Velocidade, PAS, bateria, ODO/TRIP, voltagem, corrente, farol, cruise, walk, erros |

Especificações do H6C-2 (versão com NFC). Fontes: manual Haytrix e anúncio do fabricante.

## 1.3 Compatibilidade

O H6C-2 é usado em várias bikes de origem chinesa com controlador UART2. A própria Haytrix lista como aplicações típicas a **V20/V20 Pro**, a **V29** (Tamobyke), a **GT20**, a **TTGo C3** e a **Inow BK/V9**. Na prática, o que manda não é a marca, e sim o conjunto:

- controlador com protocolo **UART2**;
- conector de **5 pinos** compatível;
- tensão do sistema dentro da faixa do display (24–60 V).

> **Atenção**
>
> Um display H6C-2 de outra marca pode até acender, mas mostrar **E10** ou não responder aos comandos se o protocolo do controlador for diferente. Potência do motor (500 W, 1000 W, 3000 W) não define compatibilidade: o que define é o protocolo e o conector.

## 1.4 A V9 Max em números

Para contextualizar os ajustes do painel, vale ter a ficha da bike em mente. A V9 Max é uma *fat bike* elétrica com motor no cubo traseiro, bateria removível e vocação urbana/utilitária.

1000 W

motor no cubo traseiro

Torque forte em subidas; potência de pico limitada pelo controlador.

48 V

bateria de lítio

15,6 Ah (748,8 Wh) ou 20 Ah (960 Wh) em bateria única; a V9 Max S usa **duas** baterias de 20 Ah (40 Ah, 1.920 Wh).

32 km/h

limite de fábrica

Configuração de conformidade; o P03 libera até ~48 km/h.

| Item | Valor |
|----|----|
| **Motor** | 1000 W nominal, brushless, cubo traseiro |
| **Bateria** | 48 V · 15,6 Ah (748,8 Wh) ou 20 Ah (960 Wh) na versão de bateria única; V9 Max S: 2 × 20 Ah (40 Ah, 1.920 Wh) |
| **Autonomia anunciada** | 60 km (cenário ideal); na prática, 25–32 km a 48 km/h ou 45–54 km a 32 km/h (PAS 2) com 15,6 Ah |
| **Velocidade máxima** | 32 km/h de fábrica; ~48 km/h com P03 liberado |
| **Pneus** | 20 × 4,0 (fat tire) |
| **Freios** | Disco hidráulico, com corte de motor nas alavancas |
| **Transmissão** | 7 marchas (Shimano) |
| **Suspensão** | Traseira dupla |
| **Peso** | 42 kg com bateria (anúncio); ~46 kg em relato de proprietário VARIA |
| **Carga máxima** | 150 kg (piloto + garupa) |
| **Carregador** | 54,6 V / 2 A; carga completa em ~8–9 h (15,6 Ah) ou ~10–11 h (20 Ah) por bateria. Na V9 Max S, duas baterias = duas recargas (~20–22 h no total) |
| **Extras** | NFC, alarme com controle, farol de LED, setas, USB no painel |

Ficha resumida da V9 Max 2026 (versão de uma bateria). Valores aproximados; confirmar no manual da unidade.

## 1.5 O que muda entre lotes

A V9 Max é um nome de linha/white-label: o anúncio de referência cita estrutura da HONEYWHALE e o campo de marca vem malformado em alguns listings. O peso varia (42 kg no anúncio, ~46 kg em relato de proprietário) e as versões diferem em bateria, acessórios e firmware. Confira o que chega na caixa e a nota fiscal antes de comparar preço. No painel, as variações mais comuns são:

- **H6C “antigo” (2025):** menu com P09 e P10 diferentes; P10 costuma ser a calibração de velocidade (100–150%).
- **H6C-2 (2026):** menu com senha de ignição, NFC e o P10 dedicado aos cartões — é o foco deste guia.
- **Versões com Bluetooth:** existem H6C-2 com BLE e app (iRiding / AI Qixing), mas não é o padrão documentado da V9 Max.

> **Varia por lote**
>
> Se o seu menu mostrar números diferentes dos descritos aqui, pare e observe antes de alterar. O princípio é sempre o mesmo — **Power** navega, **＋/−** alteram —, mas a numeração pode mudar de um firmware para outro.
