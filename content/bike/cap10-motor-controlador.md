---
title: "10. Motor, controlador e sistema elétrico"
nav_title: "10. Motor e sistema elétrico"
description: "A parte elétrica da V9 Max é simples e robusta: bateria, fusível, controlador, motor e um punhado de sensores. Entender o caminho da energia explica quase…"
order: 3
---
<a id="cap10"></a>


A parte elétrica da V9 Max é simples e robusta: bateria, fusível, controlador, motor e um punhado de sensores. Entender o caminho da energia explica quase todo sintoma — e evita mexer no lugar errado.

## 10.1 O caminho da energia

```mermaid
flowchart LR
    B["Bateria 48 V"] --> F["Fusível"] --> C["Controlador"]
    C --> M["Motor 1000 W (cubo traseiro)"]
    S["Sensores: PAS, Hall, corte de freio"] --> C
    T["Acelerador"] --> C
    C <-->|"UART2 · 5 pinos"| D["Display H6C-2"]
```

O display não “manda potência” no motor: ele conversa com o controlador por UART2 e mostra o que o controlador informa. Quem decide quanta corrente vai para o motor é o controlador, a partir do nível de PAS, da posição do acelerador e do corte de freio.

## 10.2 Motor de cubo de 1000 W

- **Tipo:** motor de cubo (hub) na roda traseira, sem transmissão para as marchas. A catraca gira junto com a roda; o motor não usa o câmbio.
- **Potência:** 1000 W nominais; picos de 1200–1500 W em arrancadas e subidas, dependendo do controlador e da carga.
- **Calor:** subidas longas e PAS 5 esquentam o cubo. Se a carcaça estiver desconfortável ao toque, pare e deixe esfriar.
- **Ruído:** um zumbido elétrico suave é normal. Estalos metálicos, raspagem ou silêncio total sob carga são sinal de problema.
- **Água:** o motor é vedado, mas não é submersível. Não atravesse enchentes nem lave com jato direto no eixo.
- **Manutenção:** rolamentos e engrenagens internas (quando existem) são lubrificados de fábrica. Não abra o motor sem ferramenta e procedimento.

## 10.3 Controlador

O controlador fica integrado ao quadro, à base da bateria ou atrás de uma tampa plástica — a posição varia por lote. Ele é o componente que mais sofre com calor, umidade e curto.

- **Corrente típica:** 25–30 A de pico, compatível com 1000 W em 48 V VARIA.
- **Proteções:** corte por subtensão, sobrecorrente, temperatura e curto. Quando uma delas age, o motor corta ou o display mostra erro.
- **Ventilação:** mantenha a tampa e as aletas limpas. Não cubra o controlador com capa em uso.
- **Não ajustável:** o usuário não altera limite de corrente, rampa de arrancada ou potência pelo H6C-2. O que existe é o P03 (velocidade) e o P06 (fonte de tração).
- **Substituição:** só com unidade de mesma tensão, mesma pinagem e corrente compatível. Controlador “mais forte” sem motor e bateria dimensionados queima o conjunto.

> **Cheiro de queimado**
>
> Se aparecer cheiro de plástico queimado perto do controlador, desligue a chave da bateria e não ligue de novo. Curto em controlador pode evoluir para incêndio na bateria. Diagnóstico é com assistência, não com “tentar mais uma vez”.

## 10.4 Sensores: PAS, Hall e corte de freio

| Sensor | O que faz | Sintoma quando falha |
|----|----|----|
| **PAS (cadência)** | Detecta que o pedal está girando e manda assistência | Pedal não assiste, assistência intermitente ou motor liga sozinho ao girar o pedal |
| **Hall (motor)** | Informa posição e velocidade do rotor | Motor trepida, não parte, perde força ou mostra E07 |
| **Corte de freio** | Desliga o motor quando o manete é acionado | Motor não corta ao frear (perigoso) ou corta sem frear |
| **Acelerador (Hall)** | Lê a posição do punho | Sem resposta, resposta brusca ou E08 |

O PAS da V9 Max é de **cadência**, não de torque: ele mede o giro do pedal, não a força que você faz. Por isso a assistência vem mesmo com pouco esforço e a pedalada parece leve em marcha alta. Não há ajuste de sensibilidade do PAS no menu desta bike.

## 10.5 Alarme, NFC, luzes e USB

- **Alarme:** aciona com vibração e tem controle remoto. Sensibilidade alta dispara com vento e caminhão passando; ajuste ou desarme ao transportar.
- **NFC:** leitor por indução no painel. O cartão não tem bateria e não deve ser perfurado, dobrado nem guardado junto de ímã forte.
- **Farol e setas:** alimentados pela bateria principal. O farol consome pouco, mas deixá-lo ligado horas parado pode baixar a bateria.
- **USB 5 V / 500 mA:** serve para emergência e carregamento lento de celular. Não espere carregar tablet nem celular grande em tempo razoável.
- **Espelho esquerdo:** obrigatório para bicicleta elétrica pela Resolução 996/2023; ajuste antes de sair, não durante.

## 10.6 Diagnóstico elétrico sem abrir nada

1.  **Meça a bateria no conector de carga** com o multímetro: 54,6 V em 100%, ~42 V em vazio. Se não houver tensão, o BMS desarmou ou o fusível abriu.
2.  **Confira o fusível** (quando acessível): continuidade com o multímetro. Substitua por outro de mesmo valor — nunca por arame ou fusível maior.
3.  **Inspecione o conector de 5 pinos** do display: encaixe firme, pinos retos, sem verde de oxidação. Desligue a bateria antes de mexer.
4.  **Teste o corte de freio:** com a bike ligada e a roda livre, acione cada manete e veja se o motor corta. Se não cortar, procure assistência antes de rodar.
5.  **Observe o display:** código de erro, tensão e corrente. E10/E11 apontam comunicação; E06, bateria; E07, motor; E08, acelerador; E09, controlador.

> **Não abra a bateria**
>
> Bateria de lítio de 48 V entrega corrente suficiente para soldar metal e provocar incêndio. Não abra o pack, não “faça jumper” no BMS e não carregue uma bateria que inchar. Diagnóstico interno é para profissional com equipamento adequado.

## 10.7 Upgrades elétricos: o que faz sentido

| Upgrade | Vale? | Por quê |
|----|----|----|
| **Farol/LED auxiliar** | SIM | Melhora visibilidade à noite sem mexer no sistema. Ligue em circuito próprio com fusível. |
| **Buzina mais forte** | SIM | Segurança urbana. Use 12 V com relé e fusível, não direto na fiação do display. |
| **Alarme com rastreador** | DEPENDE | Útil em cidade grande; consome bateria e exige plano de dados. Instalação profissional. |
| **Display maior/colorido** | NÃO | Só se for UART2 e pinagem idêntica; risco de perder NFC, senha e funções. |
| **Controlador “mais forte”** | NÃO | Aumenta corrente, calor e risco de queimar motor/bateria. Não aumenta autonomia. |
| **Bateria de 52 V ou 60 V** | NÃO | Motor, controlador e display são de 48 V. Sobretensão pode destruir o conjunto e anular a garantia. |
