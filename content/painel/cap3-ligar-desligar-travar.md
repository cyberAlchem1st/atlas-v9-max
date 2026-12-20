---
title: "3. Ligar, desligar e travar"
nav_title: "3. Ligar e travar"
description: "A V9 Max tem duas formas de ignição: o cartão NFC (aproximação) e a senha de quatro dígitos. As duas convivem — o cartão é o caminho rápido; a senha é o…"
order: 3
---
<a id="cap3"></a>


A V9 Max tem duas formas de ignição: o cartão NFC (aproximação) e a senha de quatro dígitos. As duas convivem — o cartão é o caminho rápido; a senha é o plano B.


```mermaid
flowchart TD
    A["Bike desligada"] --> B{"Como ligar?"}
    B -->|"Cartão NFC"| C["Encoste o cartão no leitor do painel"]
    B -->|"Senha"| D["Pressione Power"]
    D --> E["Digite os 4 dígitos com ＋ e −"]
    E --> F["Segure Power para confirmar"]
    C --> G["Tela acende e ignição destrava"]
    F --> G
    G --> H["Escolha o PAS com ＋ e −"]
```

> **Não confunda os dois “bloqueios”**
>
> **1. Trava de ignição:** a bike está desligada e só liga com cartão ou senha. É proteção contra furto.
>
> **2. Limite de velocidade (P03):** a bike liga normalmente, mas o motor corta em 32 km/h e a assistência vai só até o nível 3. É o “bloqueio” de fábrica que os vídeos chamam de desbloqueio.
>
> Quando alguém diz “minha bike está bloqueada”, pode estar falando de qualquer um dos dois. Neste guia, “travada” = ignição; “limitada” = velocidade.

## 3.1 Ligar com o cartão NFC

1.  **Confira se a bateria está ligada.** A chave física da bateria precisa estar na posição de contato. Sem isso, o painel não recebe energia.
2.  **Aproxime o cartão do leitor.** Encoste o cartão plano na área de NFC do display (a região com o símbolo de ondas), a 1–2 cm, e mantenha por cerca de um segundo.
3.  **Aguarde o despertar.** A tela acende, faz a checagem inicial e mostra a tela de velocidade. A bike já está destravada e pronta para andar.
4.  **Escolha o PAS.** Use **＋** para subir e **−** para descer. O nível 0 desliga a assistência; o motor só responde ao acelerador se o P06 permitir.

> **Dica**
>
> Se o cartão não responder de primeira, tente de novo mais devagar, sem tirar o cartão do campo. Cartão torto, com capa metálica ou muito longe do leitor é a causa mais comum de “falha de leitura”.

## 3.2 Ligar com a senha

Sem o cartão, a bike pede a senha de ignição. A senha de fábrica é 0000.

1.  **Pressione Power** uma vez. A tela acende e mostra o campo de senha, com quatro dígitos.
2.  **Digite o primeiro dígito** com **＋** (aumenta) ou **−** (diminui).
3.  **Passe para o próximo dígito** com um toque em **Power**. Repita até os quatro dígitos estarem corretos.
4.  **Segure Power** até a bike liberar. Se a senha estiver certa, a tela entra no modo normal; se estiver errada, o campo volta a zero e você precisa começar de novo.

> **Figura 2.** Tela de senha: use ＋ e − para variar o dígito, Power para avançar e segure Power para confirmar. O mesmo esquema vale para a senha de serviço do P03.


## 3.3 Desligar

Com a bike parada, segure **Power** por cerca de dois segundos até a tela apagar. O sistema corta o motor e trava a ignição: para ligar de novo, só com cartão ou senha.

> **Boa prática**
>
> Desligue sempre pelo painel antes de retirar a bateria. Tirar a bateria com o sistema ligado pode gerar picos e apagar temporariamente configurações. Se for guardar a bike por semanas, desligue e retire a bateria.

## 3.4 Se você errar a senha

O painel volta ao primeiro dígito e você tenta de novo. Não há bloqueio permanente por tentativas erradas — mas, por segurança, não fique testando senhas aleatórias na rua. Se a senha foi trocada e você não lembra, use um cartão cadastrado para ligar e redefinir a senha no menu (capítulo 7).

## 3.5 Alarme e trava física

A V9 Max tem um alarme sonoro comandado por **controle remoto**, separado da ignição. Quando armado, qualquer vibração dispara a sirene e bloqueia a rotação do motor. Para andar: desarme com o controle, depois ligue com o cartão ou a senha.

- **Não é imobilizador silencioso:** o alarme faz barulho e trava o motor, mas não impede fisicamente que alguém levante a bike.
- **Trava da roda dianteira:** algumas unidades trazem uma trava física com chave, independente do alarme. Confirme na sua unidade.
- **Vibração × vento:** se o alarme disparar sozinho, desarme, afaste a bike de fontes de vibração e rearme. Não há ajuste de sensibilidade no painel.

> **Importante**
>
> O alarme **não** substitui o cadeado. Use um U-lock ou cadeado de ferradura prendendo o quadro a um ponto fixo. O alarme é um dissuasor; o cadeado é o que realmente impede a remoção.
