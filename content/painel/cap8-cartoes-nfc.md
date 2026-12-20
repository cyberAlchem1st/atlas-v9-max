---
title: "8. Cartões NFC"
nav_title: "8. Cartões NFC"
description: "O NFC é o cartão de aproximação que liga a bike sem senha. É rápido e prático — e também o ponto mais delicado do sistema, porque um cartão perdido é uma…"
order: 10
---
<a id="cap8"></a>


O NFC é o cartão de aproximação que liga a bike sem senha. É rápido e prático — e também o ponto mais delicado do sistema, porque um cartão perdido é uma chave perdida.

## 8.1 Como funciona

O display tem um leitor por indução (13,56 MHz, típico de cartões Mifare). O cartão não tem bateria: ele é alimentado pelo campo do leitor. Por isso, a aproximação precisa ser curta e plana, sem obstáculos metálicos.

- **Alcance:** cerca de 1–2 cm. Não precisa encostar.
- **Posição:** na área marcada com o símbolo de ondas, no canto do display.
- **Cartões inclusos:** dois, normalmente já cadastrados de fábrica.
- **Função:** ligar e destravar a ignição. Não é carteira de dinheiro nem chave de alarme.

<a id="s8-2"></a>

## 8.2 Cadastrar cartões novos

O cadastro só é possível depois de limpar os cartões antigos no P10. Não há um “modo adicionar” separado: o painel volta ao estado de pareamento quando a contagem está em zero.

1.  **Ligue a bike** (cartão ou senha) e entre no menu.
2.  **Vá até o P10** e observe a contagem. Ela deve mostrar quantos cartões estão ativos.
3.  **Segure ＋** até a contagem ir para **0**. Todos os cartões são desvinculados e o painel sai do menu.
4.  **Desligue a bike** e ligue de novo. Ela vai pedir a senha.
5.  **Digite a senha** e segure Power para liberar.
6.  **Aproxime o primeiro cartão** do leitor e mantenha por um instante. A tela deve mostrar **1**.
7.  **Aproxime o segundo cartão.** A tela deve mostrar **2**.
8.  **Teste os dois:** desligue a bike, aproxime cada cartão e confirme que ela liga.

> **Se a contagem não mudar**
>
> Repita a limpeza do P10 e o ciclo de desligar/ligar. Às vezes o painel precisa de um ciclo completo para entrar no modo de pareamento. Se ainda assim não funcionar, teste outro cartão — o problema pode ser o cartão, não o leitor.

## 8.3 Limpar os cartões

O processo é o mesmo do P10: segurar **＋** até zerar. Use quando:

- você perdeu um cartão e quer invalidar o antigo;
- vai vender a bike;
- um cartão foi danificado e você quer substituí-lo;
- a bike está apresentando leituras acidentais.

> **Antes de limpar**
>
> Confirme que você sabe a senha de ignição. Sem cartões e sem senha, a bike não liga. Se a senha ainda é a de fábrica (0000), ótimo; se você trocou e não lembra, resolva a senha antes de apagar os cartões.

## 8.4 Dúvidas comuns sobre NFC

| Pergunta | Resposta |
|----|----|
| **Posso usar o NFC do celular?** | Não é confiável. O sistema espera um cartão físico compatível; a emulação de cartão do celular raramente funciona e não é suportada. |
| **Posso comprar cartões avulsos?** | Sim, desde que sejam do mesmo tipo (13,56 MHz, Mifare). O cadastro é feito pelo P10, não pelo cartão. |
| **Quantos cartões cabem?** | O padrão é dois. O contador mostra a quantidade vinculada; não há documentação de um limite maior. |
| **O cartão funciona molhado?** | Sim, mas o leitor pode ficar menos sensível com água na superfície. Seque o painel. |
| **O cartão desmagnetiza?** | NFC não é magnético como um cartão de tarja. Ele pode ser danificado por dobra, calor ou campo intenso, mas não “desmagnetiza” no sentido tradicional. |
| **Posso deixar o cartão no painel?** | Não. Ele pode ligar a bike sem querer e mantê-la destravada. Guarde no bolso ou na carteira. |
| **O alarme usa o mesmo cartão?** | Não. O alarme é comandado por um controle remoto separado. |

## 8.5 Se o leitor falhar

Sintomas: o cartão não acende a tela, mas a senha funciona; ou o painel liga sozinho quando o cartão se aproxima sem intenção.

- limpe a região do leitor com pano seco;
- teste o outro cartão;
- verifique se a tampa/adesivo sobre o display não tem metal;
- desligue e religue a bike;
- se nada resolver, use a senha e procure a assistência — o leitor é integrado ao display.
