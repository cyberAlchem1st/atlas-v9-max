---
title: "15. Diagnóstico: códigos e sintomas"
nav_title: "15. Diagnóstico"
description: "O painel é o melhor instrumento de diagnóstico que você tem à mão — desde que você saiba interpretar o que ele mostra. Comece pelo código, depois pelo…"
order: 1
---
<a id="cap15"></a>


O painel é o melhor instrumento de diagnóstico que você tem à mão — desde que você saiba interpretar o que ele mostra. Comece pelo código, depois pelo sintoma, e só então abra a ferramenta.

<a id="s15-1"></a>

## 15.1 Códigos de erro

| Código | Significado | Causas prováveis | O que fazer |
|----|----|----|----|
| **E06** | Bateria com subtensão | Bateria descarregada; BMS desarmado; célula fraca; frio extremo | Carregue; deixe a bateria aquecer; se persistir com carga, teste a bateria |
| **E07** | Falha no motor | Cabo do motor rompido; conector solto; sensor Hall; motor danificado | Inspecione o cabo e o conector; se estiver ok, procure assistência |
| **E08** | Falha no acelerador | Punho travado; conector do acelerador; sensor fora de faixa | Verifique se o punho volta sozinho; reconecte; substitua o acelerador |
| **E09** | Falha no controlador | Sobrecarga; curto; superaquecimento; componente queimado | Desligue, deixe esfriar e tente de novo; persistindo, assistência |
| **E10** | Falha na recepção de dados | Conector de 5 pinos solto/molhado; protocolo incompatível; controlador com defeito | Seque e reencaixe o conector; teste outro display se possível |
| **E11** | Falha no envio de dados | Mesmas causas do E10, do lado do display | Mesma sequência; se o display foi trocado, confirme o protocolo UART2 |

Códigos E06–E11, causas prováveis e primeira ação.

> **E10 não é sempre defeito**
>
> O E10 aparece com frequência quando se instala um display de outra marca/protocolo no lugar do original. Se a bike é nova e nunca foi mexida, aí sim vale investigar conector e umidade.

## 15.2 Tabela de sintomas

| Sintoma | Causa provável | O que fazer |
|----|----|----|
| **Não liga com o cartão** | Cartão não cadastrado, longe do leitor, bateria desligada ou leitor com defeito | Confira a chave da bateria; aproxime devagar; teste o outro cartão; use a senha |
| **Pede senha mesmo com o cartão** | Cartão desvinculado após reset ou troca de display | Ligue com a senha e cadastre os cartões no P10 |
| **A senha 0000 não funciona** | A senha foi trocada | Use um cartão cadastrado e redefina no P08 |
| **1111 não funciona na tela inicial** | Confusão entre as duas senhas | 1111 é só do P03; a senha da bike é a de quatro dígitos |
| **Não passa de 32 km/h** | P03 em 0 (limitada) | Se for uso particular, libere no P03 com a senha 1111 |
| **PAS não passa de 3** | P03 em 0 | Mesma solução: liberar o P03 |
| **Acelerador não funciona parado** | P05 em 1 | Mude para 0 ou pedale primeiro |
| **Acelerador não funciona nunca** | P06 em 0; freio acionado; conector do acelerador | Coloque P06 em 2; solte o freio; verifique o conector |
| **Pedal não assiste** | P06 em 1; PAS em 0; sensor de pedal | Mude para 2; suba o PAS; verifique o sensor |
| **Cruise não ativa** | P08 em 1; velocidade instável; freio tocado | Coloque P08 em 0; mantenha o acelerador estável por 5–10 s |
| **ODO não zera** | Comando no lugar errado | É preciso segurar ＋ dentro do P07 |
| **P10 mostra 100** | Firmware antigo: calibração de velocidade | Não altere; saia do menu |
| **E10 depois da chuva** | Umidade no conector de 5 pinos | Desligue, seque, reencaixe e tente de novo |
| **Painel embaça por dentro** | Umidade interna após lavagem/chuva | Deixe secar em local ventilado; se persistir, assistência |
| **Velocidade marcada errada** | Calibração de roda/perímetro; display trocado | Confira o tamanho do pneu; se trocou o display, verifique a configuração |
| **USB não carrega** | Cabo ruim; porta de 500 mA; tampa obstruída | Teste outro cabo; espere carregamento lento; limpe a porta |
| **Alarme dispara sozinho** | Vibração, vento ou sensibilidade alta | Desarme, reposicione a bike e rearme |
| **Autonomia muito baixa** | Pneu murcho; PAS alto; frio; bateria velha; freio arrastando | Calibre, reduza o PAS, aqueça a bateria, revise freios |
| **Motor corta em subida** | Subtensão temporária; BMS; bateria fraca | Reduza o PAS, pedale junto; se persistir com carga, teste a bateria |
| **Tela apagada com bateria cheia** | Conector do display solto; fusível; chave da bateria | Verifique o encaixe do conector de 5 pinos, a chave da bateria e o fusível (se houver); se estiver tudo firme, procure assistência |

Encontre o sintoma, veja a causa mais provável e a primeira ação. Em 80% dos casos, o problema está em configuração, conector ou carga.

## 15.3 Triagem na rua

```mermaid
flowchart TD
    A["Problema na rua"] --> B{"A tela acende?"}
    B -->|"Não"| C["Bateria, fusível, conector de 5 pinos"]
    B -->|"Sim"| D{"Motor responde?"}
    D -->|"Não"| E["P05/P06, PAS, corte de freio, punho"]
    D -->|"Sim"| F{"Corta sob carga?"}
    F -->|"Sim"| G["Subtensão, calor ou BMS: pare, esfrie e recarregue"]
    F -->|"Não"| H{"Código na tela?"}
    H -->|"Sim"| I["Tabela E06–E11"]
    H -->|"Não"| J["Só limita a 32 km/h? Verifique P03"]
```

1.  **Potência:** a tela acende? Se não, meça a bateria e o fusível; verifique o conector de 5 pinos.
2.  **Comando:** a tela acende mas o motor não responde? Confira P05, P06, PAS, corte de freio e punho.
3.  **Limite:** anda mas não passa de 32 km/h? É P03. PAS só até 3? Também P03.
4.  **Proteção:** corta sob carga? Pode ser subtensão, BMS ou superaquecimento. Pare, esfrie, recarregue e teste de novo.
5.  **Comunicação:** erro E10/E11? Seque o conector, reencaixe e reinicie. Persistindo, assistência.

## 15.4 Pare de rodar quando…

- o freio não corta o motor ou a manete encosta no guidão;
- o acelerador não volta sozinho;
- há cheiro de queimado, fumaça ou calor anormal na bateria/controlador;
- a roda trava, o quadro trinca ou o eixo do motor tem folga;
- a bateria inchou ou o carregador não completa a carga;
- o display apaga em movimento repetidamente.

Nesses casos, o custo de parar é infinitamente menor que o de insistir. Chame reboque ou transporte a bike; não “volte devagar” com falha de freio ou bateria.
