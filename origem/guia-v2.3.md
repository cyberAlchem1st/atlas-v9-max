# Guia da V9 Max com painel H6C-2

> **Versão Markdown v2.3 — 19/12/2026.** Operação, configuração do painel, mecânica, bateria, autonomia, manutenção, legislação, alternativas de mercado e segurança no trânsito para a Nova V9 Max 1000 W 2026 em uso desbloqueado (~48 km/h), em Santo André/SP.
>
> **Edição independente.** Sem vínculo com Haytrix, V9 Max, vendedores ou marcas citadas. Recursos variam por lote e firmware; em divergência, prevalecem o manual da sua unidade e a assistência autorizada.
>
> **Base:** anúncio `meli.pdf` (Mercado Livre, consulta de 19/12/2026), tutoriais do H6C-2, Resolução CONTRAN 996/2023, CTB, fichas oficiais, fontes de mercado e relatos de proprietários/reviews/Reclame Aqui consultados em dezembro/2026. Preços, disponibilidade e autonomia mudam com o tempo.

<a id="resumo"></a>

## Resumo executivo

Se você só tem cinco minutos, comece por aqui. Cada item está detalhado nos capítulos seguintes — e o guia agora cobre a bike inteira, não só o display.

1.  **Ligar com NFC:** encoste um dos cartões na área do leitor, no painel. A bike acende e já está destravada.
2.  **Ligar com senha:** pressione **Power**, digite a senha de 4 dígitos (de fábrica 0000) e segure **Power** até liberar.
3.  **Entrar no menu:** segure **＋** e **−** ao mesmo tempo até aparecer **P01**.
4.  **Navegar e alterar:** **Power** passa de parâmetro; **＋** e **−** mudam o valor. Para sair, segure **＋** e **−** de novo.
5.  **P03 + senha 1111:** libera a velocidade (de 32 para ~48 km/h) e os 5 níveis de assistência. É reversível: volte para **0** para travar.
6.  **P05 / P06:** definem se o acelerador funciona parado e se a tração vem do pedal, do acelerador ou dos dois.
7.  **P08:** liga ou desliga o piloto automático. Nessa mesma tela, segurando **＋** e **Power**, você troca a senha da bike.
8.  **P07 / P09 / P10:** zerar odômetro, reset de fábrica (evite) e gerenciamento dos cartões NFC (contagem e limpeza).
9.  **A bike em números:** 15,6 Ah (748,8 Wh) na versão comum; 20 Ah (960 Wh) na versão de bateria única; **V9 Max S = 2 × 20 Ah (40 Ah, 1.920 Wh)**. Carga máxima 150 kg, pneus 20 × 4,0; peso 42 kg no anúncio, com relatos de revisores/proprietários em ~46 kg e ~48 kg com acessórios [VARIA].
10. **Autonomia e limites:** a 48 km/h, espere 25–32 km (15,6 Ah), 30–40 km (20 Ah) ou 64–83 km (V9 Max S, 2 × 20 Ah); a 32 km/h (PAS 2), 45–54 km com 15,6 Ah. Bateria maior, V9 Max S ou segunda bateria com troca é o próximo passo — e o P03 liberado muda a categoria legal da bike.

> **Perfil desta edição**
>
> **Bike:** Nova V9 Max 1000 W 2026, 32 km/h de fábrica, autonomia anunciada de 60 km, painel H6C-2 com NFC. **Uso:** desbloqueada (P03 = 1), até ~48 km/h, em Santo André/SP — relevo acidentado, subidas íngremes, asfalto ruim e trânsito intenso de dia e à noite. **Prioridades desta edição:** bateria única, autonomia real em subidas, freios hidráulicos e suspensão, segurança prática. Onde o comportamento muda entre “limitada” e “liberada”, o guia avisa — e os capítulos 9 a 22 foram escritos pensando no seu uso real, não no cenário de folheto.

> **Autonomia em uma frase**
>
> A 48 km/h, espere **25–32 km** (15,6 Ah), 30–40 km (20 Ah) ou 64–83 km (V9 Max S, 1.920 Wh). A 32 km/h, PAS 2 e pedalando, **45–54 km** (15,6 Ah), 58–69 km (20 Ah) ou ~116–138 km teóricos na S; para a S, fontes de mercado citam 100–120 km conservadores e 120–140 km declarados em uso moderado. O capítulo 14 explica como extrair cada quilômetro.

> **O que mudou na v2.3**
>
> - **Novo anexo — voz de proprietários:** relatos de donos, revisores e Reclame Aqui sobre o que incomoda de verdade: autonomia em uso real, peso, suspensão, pneus/freios, montagem e caixa de direção, chuva/painel/buzina, garantia/NF e velocidade legal.
> - **Contornos e bizus:** cada crítica recorrente virou verificação, contorno de baixo risco ou alerta de “pare e vá à oficina”, com checklist de entrega/primeiros 100 km e mapa de decisão.
> - **Método:** novo marcador `[RELATO]` separa fala de dono/usuário de teste controlado; os 22 capítulos, a TOC e as âncoras existentes foram preservados.
>
> **O que mudou na v2.2**
>
> - **Baterias corrigidas:** a V9 Max existe em 15,6 Ah (748,8 Wh) e em versão de bateria única de 20 Ah (960 Wh); a **V9 Max S usa duas baterias de 20 Ah (40 Ah, 1.920 Wh)**. A frase da v2.1 sobre “quadro modificado para pack único de 20 Ah” estava errada e foi retirada.
> - **Troca 15,6 → 20 Ah:** continua **[NÃO CONFIRMADO]**. Packs de 20 Ah de 5 pinos vendidos como compatíveis existem, mas encaixe, conector e BMS precisam ser verificados; não há relato público confiável de proprietário.
> - **Peso:** 42 kg no anúncio, ~46 kg em relato de proprietário; diferença tratada como variação de lote/versão [VARIA].
> - **Mercado revisado:** OUXI GT16, Amyet G60, HDJ G60, Konnan Thunder, Honeywhale MT4, GT73 Pro e Audax Furion+ com especificações declaradas, revisão crítica e marcação de incerteza.
> - **P09:** relatos divergem (reset de fábrica × tentativa de troca de senha que falhou); continuar **não mexendo**.
> - **Bateria e carga:** orientação alinhada ao Battery University BU-808 — descargas parciais, armazenamento em ~40% (faixa prática 40–50%), calor e 100% prolongado aceleram o envelhecimento.
> - **Legislação refinada:** o desbloqueio só leva a ciclomotor se a bike ficar em ≤4 kW e ≤50 km/h; acima disso é moto/motoneta/triciclo. Datas da Res. 996/2023 (vigência 03/07/2023; prazo de RENAVAM até 31/12/2025) explicitadas.

> **O que mudou na v2.0**
>
> - **Peso corrigido:** 42 kg com bateria no anúncio (o guia anterior citava um valor menor não confirmado, de versões antigas ou sem bateria).
> - **Legislação revisada:** a V9 Max com acelerador é autopropelido a 32 km/h (se couber nas medidas) e ciclomotor a 48 km/h — não “bicicleta elétrica” em nenhum dos casos.
> - **Autonomia com hardware:** bateria 20/30 Ah, segunda bateria com troca, riscos do paralelo e custo por km.
> - **Alternativas de mercado:** comparação com V20 Ultra, V20 Pro, Laf, Nado, Honeywhale e outras, com preços de dezembro/2026.

> **Como ler este guia**
>
> CONFIRMADO Informação sustentada pelo manual do display e por testes publicados em vídeo.   VARIA Pode mudar conforme o lote ou a versão de firmware.   CUIDADO Ajuste que pode travar, apagar dados ou comprometer a garantia.

<a id="sumario"></a>

## Sumário

- [Resumo executivo](#resumo)
- [Leitura crítica do PDF do Gemini](#critica)
- [1. O painel H6C-2 e a V9 Max](#cap1)
- [2. Conhecendo o display](#cap2)
- [3. Ligar, desligar e travar](#cap3)
- [4. Uso no dia a dia](#cap4)
- [5. O menu de configurações](#cap5)
- [6. Configurações, uma a uma](#cap6)
- [7. Senha: trocar e recuperar](#cap7)
- [8. Cartões NFC](#cap8)
- [9. A bicicleta por inteiro](#cap9)
- [10. Motor, controlador e sistema elétrico](#cap10)
- [11. Bateria e recarga](#cap11)
- [12. Ergonomia, passageiro e carga](#cap12)
- [13. Manutenção preventiva](#cap13)
- [14. Autonomia: como aumentar de verdade](#cap14)
- [15. Diagnóstico: códigos e sintomas](#cap15)
- [16. Ajustes recomendados](#cap16)
- [17. Alternativas à V9 Max e decisão de compra](#cap17)
- [18. Legislação e segurança](#cap18)
- [19. Perguntas frequentes](#cap19)
- [20. Glossário](#cap20)
- [21. Cartão de consulta rápida](#cap21)
- [22. Segurança no trânsito para deslocamento de trabalho](#cap22)
- [Anexo — Voz de proprietários: críticas comuns, contornos e bizus](#anexo-voz)
- [Fontes, notas e versão](#fontes)

### Consulta rápida por tarefa

| Se o assunto é... | Vá direto para |
|---|---|
| Ligar, desligar, NFC, senha | [3](#cap3) · [7.2](#s7-2) · [8.2](#s8-2) |
| Desbloquear ou limitar 48 ↔ 32 km/h | [6.2](#s6-2) · [18.2](#s18-2) |
| Mapa do menu e parâmetros P01–P10 | [5](#cap5) · [6](#cap6) · [21](#cap21) |
| Bateria, carga, vida útil e incêndio | [11.1](#s11-1) · [11.5](#s11-5) |
| Autonomia real e como aumentar | [14.1](#s14-1) · [14.7](#s14-7) |
| Troca 15,6 → 20 Ah e V9 Max S | [14.7](#s14-7) · [1](#cap1) · [19](#cap19) |
| Torques, manutenção, freios e pneus | [13.3](#s13-3) · [13](#cap13) |
| Diagnóstico e códigos E06–E11 | [15.1](#s15-1) · [15](#cap15) |
| Comprar alternativa (GT16, MT4 etc.) | [17.2.1](#s17-2-1) · [17](#cap17) |
| CNH, placa, ciclomotor e IPVA | [18.2](#s18-2) · [18](#cap18) |
| Segurança no trajeto casa ↔ trabalho | [22](#cap22) |
| Voz de proprietários (críticas, contornos e bizus) | [Anexo](#anexo-voz) |

### Marcadores de confiança

| Marcador | Significado |
|---|---|
| `[VERIFICADO]` | texto legal oficial, manual/página consultada ou cálculo direto a partir de tensão × Ah |
| `[DECLARADO]` | especificação do fabricante/vendedor ou relato de tutorial; não é teste independente |
| `[RELATO]` | fala de proprietário/usuário em fórum, comentário ou vídeo; anedótico e dependente de lote, peso e uso — não é teste controlado |
| `[NÃO CONFIRMADO]` | não há evidência pública suficiente; confirme na sua unidade ou com a assistência |
| `[ESTIMATIVA]` | conta ou faixa calculada; depende de peso, relevo, pressão e ritmo |

> **Nota de escopo da v2.3:** este Markdown mantém a edição HTML v2.1 intacta e acrescenta o anexo de voz de proprietários; a ordem dos 22 capítulos e as âncoras existentes foram preservadas.


<a id="critica"></a>

## Leitura crítica do PDF do Gemini — o que acerta e onde erra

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

### O que vale aproveitar do PDF

- **A explicação do sensor de cadência** — é a chave para entender por que a pedalada parece leve em velocidade.
- **Marcha alta + PAS baixo** — é o caminho certo para deixar a pedalada mais pesada sem trocar peça.
- **Ler o VOL em vez de confiar só nas barras** — tensão sob carga é o melhor “combustível” disponível.
- **Acelerador gasta mais que pedalar** — verdade, especialmente nas arrancadas.
- **A matemática da relação 14→11 dentes** e o ajuste dos parafusos H/L do câmbio — mecânica de bike que se aplica.

### O que descartar

- **P11, P12 e P14** — não existem no menu da V9 Max.
- **P03 = 48 V** — P03 é o desbloqueio, não a tensão.
- **P08 = limite de velocidade** — P08 é o cruise.
- **P10 = modo de tração** — P10 apaga cartões NFC.
- **P05 = 9 níveis** — P05 é a partida; os níveis vêm do P03.
- **P04 + ＋/− para a senha** — a senha abre no P03, com ＋, e confirma com Power.
- **Calibrar roda, ímãs ou protocolo pelo menu** — esses parâmetros não estão expostos.

**Conclusão:** o PDF é uma boa explicação conceitual, mas um mapa de menu errado. Ele serve para entender *por que* a pedalada é leve e *por que* o acelerador gasta mais; não serve para dizer *qual tecla apertar*. O mapa correto está no capítulo 5, e o detalhamento de cada tela no capítulo 6.


---


<a id="cap1"></a>

## 1. O painel H6C-2 e a V9 Max

O H6C-2 é o display que equipa a V9 Max 2026 (e também a V20 Pro e a V29). Ele reúne velocímetro, controle de assistência, leitura de bateria, farol, piloto automático e — o que mais chama atenção — **ignição por cartão NFC e senha**.

### 1.1 O que é o H6C-2

O H6C-2 é um painel LCD colorido fabricado pela Haytrix, com comunicação **UART2** e conector de 5 pinos. Na V9 Max, ele aparece em uma versão personalizada: além das funções de um ciclocomputador comum, recebeu leitor NFC, senha de ignição e um menu de 10 parâmetros adaptado ao controlador da bike.

É importante separar três coisas que os vídeos e vendedores às vezes misturam:

- **O display** — a tela em si, responsável por mostrar dados e enviar comandos ao controlador.
- **O controlador** — a “central” que fica no quadro, liga o motor e obedece ao display.
- **O sistema de ignição** — leitor NFC + senha, integrado ao conjunto display/controlador.

Por isso, trocar só a tela por um modelo igual nem sempre preserva senha e cartões: esses dados ficam no conjunto e podem precisar ser cadastrados de novo.

### 1.2 Ficha técnica do painel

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

### 1.3 Compatibilidade

O H6C-2 é usado em várias bikes de origem chinesa com controlador UART2. A própria Haytrix lista como aplicações típicas a **V20/V20 Pro**, a **V29** (Tamobyke), a **GT20**, a **TTGo C3** e a **Inow BK/V9**. Na prática, o que manda não é a marca, e sim o conjunto:

- controlador com protocolo **UART2**;
- conector de **5 pinos** compatível;
- tensão do sistema dentro da faixa do display (24–60 V).

> **Atenção**
>
> Um display H6C-2 de outra marca pode até acender, mas mostrar **E10** ou não responder aos comandos se o protocolo do controlador for diferente. Potência do motor (500 W, 1000 W, 3000 W) não define compatibilidade: o que define é o protocolo e o conector.

### 1.4 A V9 Max em números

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

### 1.5 O que muda entre lotes

A V9 Max é um nome de linha/white-label: o anúncio de referência cita estrutura da HONEYWHALE e o campo de marca vem malformado em alguns listings. O peso varia (42 kg no anúncio, ~46 kg em relato de proprietário) e as versões diferem em bateria, acessórios e firmware. Confira o que chega na caixa e a nota fiscal antes de comparar preço. No painel, as variações mais comuns são:

- **H6C “antigo” (2025):** menu com P09 e P10 diferentes; P10 costuma ser a calibração de velocidade (100–150%).
- **H6C-2 (2026):** menu com senha de ignição, NFC e o P10 dedicado aos cartões — é o foco deste guia.
- **Versões com Bluetooth:** existem H6C-2 com BLE e app (iRiding / AI Qixing), mas não é o padrão documentado da V9 Max.

> **Varia por lote**
>
> Se o seu menu mostrar números diferentes dos descritos aqui, pare e observe antes de alterar. O princípio é sempre o mesmo — **Power** navega, **＋/−** alteram —, mas a numeração pode mudar de um firmware para outro.


---


<a id="cap2"></a>

## 2. Conhecendo o display

Antes de mexer em parâmetro, vale entender o que a tela mostra e onde ficam os controles. O H6C-2 não é touch: tudo é feito pelos três botões.

### 2.1 A tela

> **Figura 1.** As oito áreas que você vai usar: (1) velocidade, (2) nível de assistência, (3) bateria, (4) leitura multifunção (ODO/TRIP/VOL/CUR), (5) farol, (6) piloto automático, (7) área NFC e (8) porta USB.


### 2.2 O que cada área mostra

| Elemento | Significado | Observação |
|----|----|----|
| **Velocidade** | Velocidade instantânea em km/h (ou mph, se P01 = 1) | Calculada pela rotação do motor e pelo perímetro da roda |
| **PAS** | Nível de assistência ao pedal (0 a 5) | Travada, a bike vai até o nível 3; liberada, até 5 |
| **Bateria** | Barra segmentada de carga | É uma estimativa por tensão; confira o VOL para precisão |
| **ODO** | Odômetro total da bike | Não zera sozinho; só com o P07 |
| **TRIP** | Distância parcial | Útil para medir um trajeto |
| **VOL** | Tensão da bateria em tempo real | 54,6 V cheia; ~42 V vazia (48 V, 13 células) |
| **CUR** | Corrente instantânea | Sobe muito em arrancadas e subidas |
| **Farol** | Ícone de luz acesa | Indica o circuito do farol ligado |
| **Cruise** | Ícone de piloto automático ativo | Aparece após alguns segundos em velocidade constante |
| **Freio** | Ícone de freio acionado | O controlador corta o motor enquanto o freio está pressionado |
| **Walk** | Modo caminhada (6 km/h) | Previsto no manual do display; pode não estar ativo na V9 Max |
| **Erro** | Código E06–E11 | Veja a tabela de diagnóstico no capítulo 15 |

Leituras e ícones do H6C-2 na V9 Max.

### 2.3 Os três botões

O display tem três comandos: **＋**, **−** e **Power**. Na V9 Max, eles ficam em um bloco junto ao punho esquerdo; a tela central é só o visor. A lógica é simples:

＋ − ⏻

| Comando | O que faz |
|----|----|
| **＋ (toque)** | Sobe um nível de PAS |
| **− (toque)** | Desce um nível de PAS |
| **Power (toque)** | Troca a leitura inferior: ODO → TRIP → VOL → CUR |
| **Power (segurar)** | Desliga o painel (e o sistema) |
| **＋ e − (segurar)** | Entra no menu de parâmetros (P01…) |
| **＋ e − (segurar de novo)** | Salva e sai do menu |
| **＋ e Power (segurar)** | Abre a troca de senha, quando disponível (na tela P08) |

Comandos básicos com a bike ligada.

> **Dica de memorização**
>
> **Power = “próximo”** (próxima leitura, próximo parâmetro). **＋/− = “valor”**. E o par **＋ + −** é a “porta” do menu: entra e sai.

### 2.4 Área NFC e porta USB

#### Leitor NFC

Fica na região marcada com o símbolo de ondas, no canto do display. Não é necessário encostar com força: aproxime o cartão plano, a 1–2 cm, e mantenha por um instante até a tela acender.

**Não** deixe o cartão preso no painel nem dentro da capa do celular: ele pode ser lido sem querer e manter a bike destravada.

#### USB 5 V / 500 mA

Na parte de baixo do display há uma porta USB com tampa de borracha, para carregar o celular em emergência. A corrente é baixa (500 mA): espere carregamento lento e evite usar em chuva.

Feche bem a tampa depois do uso — é o ponto mais vulnerável à água.

### 2.5 Checklist antes da primeira pedalada

- Bateria carregada e bem encaixada no trilho, com a chave girada até o batente.
- Pneus entre **18 e 24 PSI**, conforme o terreno (20–24 no asfalto, 18–20 em terra); confira o limite na lateral do pneu.
- Freios hidráulicos firmes e sem vazamento; teste o corte de motor nas duas alavancas.
- Senha padrão trocada e os dois cartões NFC cadastrados.
- Unidade em km/h (P01 = 0) e modo de tração adequado (P06 = 2 para uso misto).
- Farol, lanterna, setas e buzina testados.
- Alarme testado com o controle remoto, sem ninguém em cima da bike.
- Espelhos e altura do selim ajustados; capacete colocado.


---


<a id="cap3"></a>

## 3. Ligar, desligar e travar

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

### 3.1 Ligar com o cartão NFC

1.  **Confira se a bateria está ligada.** A chave física da bateria precisa estar na posição de contato. Sem isso, o painel não recebe energia.
2.  **Aproxime o cartão do leitor.** Encoste o cartão plano na área de NFC do display (a região com o símbolo de ondas), a 1–2 cm, e mantenha por cerca de um segundo.
3.  **Aguarde o despertar.** A tela acende, faz a checagem inicial e mostra a tela de velocidade. A bike já está destravada e pronta para andar.
4.  **Escolha o PAS.** Use **＋** para subir e **−** para descer. O nível 0 desliga a assistência; o motor só responde ao acelerador se o P06 permitir.

> **Dica**
>
> Se o cartão não responder de primeira, tente de novo mais devagar, sem tirar o cartão do campo. Cartão torto, com capa metálica ou muito longe do leitor é a causa mais comum de “falha de leitura”.

### 3.2 Ligar com a senha

Sem o cartão, a bike pede a senha de ignição. A senha de fábrica é 0000.

1.  **Pressione Power** uma vez. A tela acende e mostra o campo de senha, com quatro dígitos.
2.  **Digite o primeiro dígito** com **＋** (aumenta) ou **−** (diminui).
3.  **Passe para o próximo dígito** com um toque em **Power**. Repita até os quatro dígitos estarem corretos.
4.  **Segure Power** até a bike liberar. Se a senha estiver certa, a tela entra no modo normal; se estiver errada, o campo volta a zero e você precisa começar de novo.

> **Figura 2.** Tela de senha: use ＋ e − para variar o dígito, Power para avançar e segure Power para confirmar. O mesmo esquema vale para a senha de serviço do P03.


### 3.3 Desligar

Com a bike parada, segure **Power** por cerca de dois segundos até a tela apagar. O sistema corta o motor e trava a ignição: para ligar de novo, só com cartão ou senha.

> **Boa prática**
>
> Desligue sempre pelo painel antes de retirar a bateria. Tirar a bateria com o sistema ligado pode gerar picos e apagar temporariamente configurações. Se for guardar a bike por semanas, desligue e retire a bateria.

### 3.4 Se você errar a senha

O painel volta ao primeiro dígito e você tenta de novo. Não há bloqueio permanente por tentativas erradas — mas, por segurança, não fique testando senhas aleatórias na rua. Se a senha foi trocada e você não lembra, use um cartão cadastrado para ligar e redefinir a senha no menu (capítulo 7).

### 3.5 Alarme e trava física

A V9 Max tem um alarme sonoro comandado por **controle remoto**, separado da ignição. Quando armado, qualquer vibração dispara a sirene e bloqueia a rotação do motor. Para andar: desarme com o controle, depois ligue com o cartão ou a senha.

- **Não é imobilizador silencioso:** o alarme faz barulho e trava o motor, mas não impede fisicamente que alguém levante a bike.
- **Trava da roda dianteira:** algumas unidades trazem uma trava física com chave, independente do alarme. Confirme na sua unidade.
- **Vibração × vento:** se o alarme disparar sozinho, desarme, afaste a bike de fontes de vibração e rearme. Não há ajuste de sensibilidade no painel.

> **Importante**
>
> O alarme **não** substitui o cadeado. Use um U-lock ou cadeado de ferradura prendendo o quadro a um ponto fixo. O alarme é um dissuasor; o cadeado é o que realmente impede a remoção.


---


<a id="cap4"></a>

## 4. Uso no dia a dia

Com a bike ligada, o painel vira sua central de informações. Aqui está o que cada comando faz na prática — e como usar as leituras a seu favor.

### 4.1 Níveis de assistência (PAS)

O PAS é o quanto o motor ajuda quando você pedala. Os níveis vão de 0 a 5, dependendo do P03:

| Situação | Níveis disponíveis | Velocidade máxima |
|----|----|----|
| **Limitada (P03 = 0)** | 0 a 3 | 32 km/h |
| **Liberada (P03 = 1)** | 0 a 5 | ~48 km/h (com bateria cheia e rodagem) |

Faixas de assistência conforme o limite de velocidade.

Use níveis baixos para economizar bateria e altos para subidas ou trânsito rápido. O nível 0 é útil para pedalar sem assistência e sentir o peso da bike — em uma fat bike de 42 kg, não espere milagres.

> **PAS 0 não é “bike desligada”**
>
> No PAS 0, a assistência ao pedal é desligada, mas o **acelerador pode continuar funcionando** se o P06 estiver em 1 ou 2. Se você quer consumo zero, mantenha o punho solto e pedale. Se quer economia com ajuda, use PAS 1–2 — não PAS 0 com o acelerador no fundo.

### 4.2 Acelerador de punho

O acelerador funciona de acordo com dois parâmetros:

- **P05 — partida:** com **0**, o acelerador responde com a bike parada; com **1**, ele só responde depois que a bike já está em movimento (partida assistida por pedal).
- **P06 — modo de tração:** **0** = só pedal assistido; **1** = só acelerador; **2** = os dois (padrão de fábrica).

Se o acelerador “morreu”, antes de pensar em defeito confira P05 e P06. É a causa mais comum — e a mais fácil de resolver.

> **O acelerador pode respeitar o teto do PAS**
>
> Em muitas unidades, o punho não passa da velocidade máxima do nível de PAS selecionado: no PAS 1, o acelerador leva até o teto do PAS 1; no PAS 5, até o teto do PAS 5. **Não é defeito nem falta de potência** — é a lógica do controlador. O P06 escolhe a fonte (pedal, punho ou ambos), mas não desvincula o teto. Para ir mais rápido sem pedalar, suba o PAS. Não há parâmetro no H6C-2 da V9 Max para desvincular isso; trocar controlador é possível, mas mexe em garantia, chicote e comportamento.

### 4.3 ODO, TRIP, VOL e CUR

Com a bike ligada, cada toque curto em **Power** troca a leitura inferior:

| Leitura | O que é | Como usar |
|----|----|----|
| **ODO** | Odômetro total | Acompanhar a quilometragem da bike e programar revisões |
| **TRIP** | Distância parcial | Medir o trajeto de ida ou uma volta; costuma ser a leitura mais útil no dia a dia |
| **VOL** | Tensão da bateria | Saber a carga real e detectar queda de tensão em subidas |
| **CUR** | Corrente instantânea | Ver o esforço do motor; em arrancadas e subidas, a corrente dispara |

As quatro leituras e para que servem.

> **Dica de leitura**
>
> As barras de bateria são uma estimativa. Para saber se dá para voltar para casa, use o **VOL**: acima de 46 V há folga confortável; perto de 42 V, a bike está no fim e vai perder potência. Veja a tabela completa no capítulo 11.

### 4.4 Farol, luz alta, setas e buzina

Esses comandos ficam no bloco do guidão, não no display. O painel apenas indica o farol aceso.

- **Farol:** acende o farol de LED dianteiro e a lanterna traseira. Em muitas unidades há posições de luz baixa e alta; use a alta só em vias sem iluminação e sem tráfego em sentido contrário.
- **Setas:** o interruptor lateral aciona as setas dianteiras (integradas ao farol) e traseiras. **O painel não mostra indicador de seta** — confie no pisca e no som do relé, se houver.
- **Buzina:** botão no bloco esquerdo. Use toques curtos; em situação de emergência, não substitua o freio pela buzina.

> **Atenção**
>
> Em algumas versões, o manual do H6C-2 prevê ligar o farol com pressão longa no **＋**. Na V9 Max, o mais comum é o comando no guidão. Se o seu painel não responder ao ＋, use o interruptor — não force o botão.

### 4.5 Piloto automático (cruise)

O cruise mantém a velocidade sem você segurar o acelerador. Para ativar:

1.  **Confirme que o P08 está em 0** (piloto automático ligado). Em 1, a função fica desativada.
2.  **Acelere até a velocidade desejada** e mantenha o acelerador estável.
3.  **Espere de 5 a 10 segundos.** O ícone de cruise aparece no painel e você pode soltar o acelerador; a bike mantém o ritmo.
4.  **Para cancelar:** toque no freio ou dê uma pequena acelerada. O cruise desarma na hora.

> **Use com critério**
>
> O piloto automático é confortável em retas longas e vias vazias, mas é perigoso em trânsito, chuva, curvas ou piso irregular. Mantenha os dedos no freio e cancele ao menor sinal de mudança. Nunca ative com garupa em pé ou carga mal presa.

### 4.6 Modo caminhada (6 km/h)

O manual do H6C-2 descreve um modo caminhada: com a bike parada, segurar **−** faz o motor girar devagar (cerca de 6 km/h) para ajudar a empurrar a bike em rampas ou calçadas. VARIA

Na V9 Max, essa função pode não estar habilitada no firmware. Teste com a bike no cavalete, a roda livre, e o corpo fora da trajetória. Se não acontecer nada, não insista: use o acelerador com cuidado ou empurre.

### 4.7 Porta USB

A porta USB de 5 V / 500 mA serve para emergências. Na prática:

- carrega devagar (500 mA é menos que um carregador de parede);
- não carrega tablets ou notebooks;
- use cabo curto e mantenha a tampa fechada em dias de chuva;
- não deixe o celular solto no guidão: use suporte e prenda o cabo.

### 4.8 Hábitos que aumentam a autonomia

- **Pressão dos pneus:** 20–24 PSI no asfalto, 18–20 em terra. Pneu murcho é o maior ladrão de autonomia em fat bikes.
- **PAS 1–2** em trechos planos; reserve o PAS 5 para subidas.
- **Aceleradas suaves:** arrancar com o punho torcido ao máximo derruba a tensão e consome mais.
- **Velocidade constante:** 25–30 km/h consome bem menos que 45–48 km/h.
- **Peso:** cada 10 kg extras (garupa, mochila, compras) aparecem no consumo.
- **Frio:** abaixo de 10 °C, a bateria de lítio entrega menos; guarde-a em local aquecido antes de sair.
- **Calibragem e freios:** freio arrastando ou pneu desalinhado consomem energia sem você perceber.

### 4.9 Pedalada mais pesada: o que realmente funciona

**Por que a pedalada parece leve?** A V9 Max usa sensor de cadência: o motor detecta que o pedal está girando e entrega potência, sem medir a força que você faz. Em velocidade alta e PAS alto, o motor faz a maior parte do trabalho — e vem a sensação de “pedalar no vazio”. Isso é característica do sistema, não defeito.

| Medida | Efeito | Observação |
|----|----|----|
| **Subir para a 7ª marcha** | Deixa cada pedalada mais pesada e reduz a cadência | O ajuste mais rápido e reversível; use o pinhão menor |
| **Baixar o PAS (1 ou 0)** | Reduz a ajuda do motor; você faz mais força | No PAS 0, o acelerador ainda pode funcionar se o P06 permitir |
| **Andar mais rápido** | Aumenta o arrasto e a resistência do ar | Não é economia: é esforço; a autonomia cai |
| **Catraca com pinhão de 11 dentes** | Relação ~27% mais longa que a de 14 dentes | Confirme freewheel de rosca, comprimento da corrente e capacidade do câmbio |
| **Coroa maior (ex.: 52 dentes)** | Deixa todas as marchas mais longas | Pode não caber; verifique folga do quadro e linha da corrente |

Medidas que aumentam a resistência percebida — da mais simples à mais invasiva.

> **Antes de trocar peças**
>
> A troca de catraca/coroa não aumenta a potência nem a velocidade final — só muda a cadência para uma mesma velocidade. Ela também pode afetar a garantia e a regulagem do câmbio. Se a 1ª ou a 7ª marcha não engata, o problema costuma ser ajuste (parafusos H/L e tensão do cabo), não a relação.

#### Ajuste rápido do câmbio (1ª e 7ª)

1.  **Coloque a bike no cavalete** ou com a roda traseira suspensa. Desligue o painel ou deixe o PAS em 0.
2.  **7ª marcha (pinhão menor):** gire o parafuso **H** em meia volta e pedale com a mão até a corrente alinhar no menor pinhão.
3.  **1ª marcha (pinhão maior):** gire o parafuso **L** em meia volta até a corrente subir no maior pinhão sem tocar nos raios.
4.  **Tensão do cabo:** ajuste o barrilete no câmbio/passador até cada clique trocar de marcha sem ruído.

Se depois disso a corrente ainda cair para fora ou não engatar, procure um mecânico: pode ser gancheira torta, cabo travado ou corrente com comprimento errado.


---


<a id="cap5"></a>

## 5. O menu de configurações

O menu da V9 Max tem oito telas visíveis (P01, P03, P05, P06, P07, P08, P09 e P10). Entender a lógica de navegação vale mais do que decorar números.

### 5.1 Entrar e sair

1.  **Ligue a bike** com o cartão ou a senha. O menu não abre com o sistema desligado.
2.  **Segure ＋ e − juntos** por cerca de dois segundos, até a tela trocar para **P01**.
3.  **Navegue com Power** e altere com **＋ / −**.
4.  **Salve e saia** segurando **＋ e −** novamente. Se você não fizer nada por cerca de 8 segundos, o painel também sai e salva sozinho.

> **Regra de ouro**
>
> O menu é um laço: depois do P10, um novo toque em Power volta ao P01. Não existe “voltar” com o −. Para sair de qualquer ponto, segure **＋ e −**.

### 5.2 Navegar, alterar e salvar

| Botão | Função |
|----|----|
| **Power (toque)** | Avança para o próximo parâmetro (salva o anterior) |
| **＋ / −** | Aumenta ou diminui o valor do parâmetro atual |
| **Power (segurar)** | Confirma a senha, quando o parâmetro pede senha |
| **＋ e − (segurar)** | Salva tudo e volta à tela normal |
| **＋ e Power (segurar)** | Abre a troca de senha na tela P08 |

Comandos dentro do menu.

### 5.3 O mapa do menu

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

### 5.4 Tabela-resumo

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

### 5.5 Variações de firmware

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

### 5.6 As três regras para não fazer besteira

1.  **Anote o valor antes de mudar.** Uma foto da tela resolve. Se algo der errado, você volta ao original.
2.  **Mude um parâmetro por vez.** Teste a bike antes de passar para o próximo.
3.  **Não mexa em P09 sem orientação.** É o único que pode apagar configurações e cartões de uma vez.


---


<a id="cap6"></a>

## 6. Configurações, uma a uma

Este é o coração do guia. Para cada tela do menu: o que ela faz, quais valores aceita, o passo a passo e o que evitar. Leia a introdução do capítulo 5 antes de começar.

### 6.1 P01 — Unidade de velocidade

**Para que serve:** escolhe se o painel mostra km/h ou mph. Muda apenas a exibição; não altera o limite nem a potência.

| Valor | Resultado                                      |
|-------|------------------------------------------------|
| **0** | Quilômetros por hora (km/h) — padrão no Brasil |
| **1** | Milhas por hora (mph)                          |

1.  Ligue a bike e segure **＋ e −** até aparecer **P01**.
2.  Use **＋** ou **−** para escolher **0**.
3.  Toque em **Power** para ir ao próximo parâmetro ou segure **＋ e −** para salvar e sair.

**Quando usar mph:** praticamente nunca no Brasil. Se você trocar sem querer, a velocidade e o odômetro passam a ser exibidos em milhas e parecem “menores” — não é ganho de desempenho, é só conversão.

<a id="s6-2"></a>

### 6.2 P03 — Desbloqueio de velocidade CUIDADO

**Para que serve:** libera o limite de fábrica. Na prática, é o ajuste mais procurado e o que mais gera confusão — porque “desbloquear” aqui não tem nada a ver com a senha de ignição.

| Valor | Assistência | Velocidade       | Situação                           |
|-------|-------------|------------------|------------------------------------|
| **0** | PAS 0–3     | corta em 32 km/h | Limitada — configuração de fábrica |
| **1** | PAS 0–5     | até ~48 km/h     | Liberada — uso particular/off-road |

O que muda com o P03.

A senha do P03 é **1111** (senha de serviço, fixa). Ela não é a senha de ignição da bike.

#### Passo a passo para liberar

1.  **Ligue a bike** com o cartão ou a senha de ignição.
2.  **Segure ＋ e −** até entrar no menu (P01).
3.  **Toque em Power uma vez** para chegar ao **P03**.
4.  **Toque em ＋** para tentar mudar o valor. O painel vai pedir a senha.
5.  **Digite 1111:** use ＋ para colocar o dígito 1, Power para avançar, e repita nos quatro campos.
6.  **Segure Power** até o painel liberar a edição.
7.  **Mude o valor de 0 para 1** com ＋.
8.  **Segure ＋ e −** para salvar e sair. A tela volta ao modo normal.

#### Como testar com segurança

Com a bike no cavalete, roda traseira livre, selecione PAS 5 e acelere. O painel deve passar dos 32 km/h e chegar perto de 48 km/h. Na rua, a velocidade real depende de peso, bateria, vento e inclinação — com bateria baixa, a bike não sustaina o topo.

#### Para voltar a limitar

Repita o processo e deixe o valor em **0**. A bike volta a cortar em 32 km/h e a assistência volta a três níveis. É reversível quantas vezes quiser.

> **Antes de liberar, saiba**
>
> **Legalidade:** o limite de 32 km/h é o que mantém a bike enquadrada como bicicleta elétrica pela Resolução CONTRAN 996/2023. Acima disso, ela pode ser tratada como outra categoria de veículo, com exigências de habilitação, emplacamento e seguro. A responsabilidade é de quem altera.
>
> **Autonomia:** andar a 48 km/h consome muito mais. Espere perder de 25% a 35% da autonomia.
>
> **Calor e desgaste:** motor e controlador trabalham mais quentes; freios e pneus sofrem mais. Inspecione com frequência.
>
> **Garantia:** alterar o limite pode ser considerado uso fora do especificado pelo fabricante. Guarde isso em mente.

> **Se a senha 1111 não funcionar**
>
> Alguns lotes usam outra senha de serviço ou bloqueiam o P03 de fábrica. Não fique tentando combinações: isso pode travar o menu. Consulte o vendedor ou a assistência e informe o modelo do painel e o número do firmware, se aparecer na tela de boot.

### 6.3 P05 — Partida do acelerador

**Para que serve:** define se o acelerador funciona com a bike parada ou só depois que ela já está em movimento.

| Valor | Comportamento | Indicado para |
|----|----|----|
| **0** | O acelerador responde com a bike parada (partida do zero) | Uso urbano, arrancadas em semáforo, quem está acostumado |
| **1** | O acelerador só responde depois que a bike já está andando | Mais segurança, evitar partida acidental, iniciantes |

1.  Entre no menu e navegue com **Power** até **P05**.
2.  Escolha **0** ou **1** com **＋ / −**.
3.  Segure **＋ e −** para salvar e sair.

**Observação:** se o P06 estiver em **0** (só pedal), o P05 não tem efeito prático — o acelerador está desativado de qualquer forma.

### 6.4 P06 — Modo de tração

**Para que serve:** escolhe de onde vem a força: do pedal assistido, do acelerador de punho ou dos dois.

| Valor | Modo | O que acontece | Quando usar |
|----|----|----|----|
| **0** | Só pedal | O motor só ajuda quando você pedala; o acelerador não funciona | Pedaladas esportivas, economia, uso mais “bike” |
| **1** | Só acelerador | O motor responde ao punho; pedalar não adiciona assistência | Deslocamentos sem esforço, terreno plano |
| **2** | Pedal + acelerador | Os dois funcionam ao mesmo tempo | Padrão de fábrica; uso misto |

1.  Entre no menu e vá até **P06**.
2.  Escolha **0**, **1** ou **2**.
3.  Salve e saia com **＋ e −**.

> **Escolha consciente**
>
> O modo **1** (só acelerador) transforma a bike em um veículo movido a punho, sem pedal. Além de gastar mais bateria, isso pode mudar o enquadramento legal do veículo. Para uso em via pública, o modo **2** ou **0** é o mais coerente com a proposta de bicicleta elétrica.

### 6.5 P07 — Zerar o odômetro

**Para que serve:** zera o **ODO**, a quilometragem total da bike. Não é o TRIP; é o contador permanente.

1.  Entre no menu e vá até **P07**.
2.  **Segure ＋** por alguns segundos, até os números piscarem e zerarem.
3.  Solte e saia do menu com **＋ e −**.

> **Irreversível**
>
> Não há como recuperar o valor depois de zerar. Se você usa o ODO para controlar revisões, troca de pastilhas ou garantia, anote a quilometragem antes. Não zere para “esconder” uso na venda: isso prejudica o comprador e não é uma boa prática.

### 6.6 P08 — Piloto automático e troca de senha

**Para que serve:** liga ou desliga o cruise. Nesta mesma tela, uma combinação de botões abre o cadastro de nova senha de ignição.

| Valor | Resultado                              |
|-------|----------------------------------------|
| **0** | Piloto automático **ativado** (padrão) |
| **1** | Piloto automático **desativado**       |

#### Ligar ou desligar o cruise

1.  Vá até **P08**.
2.  Escolha **0** (ligado) ou **1** (desligado).
3.  Salve e saia com **＋ e −**.

#### Abrir a troca de senha

1.  Na tela **P08**, segure **＋ e Power** ao mesmo tempo por cerca de três segundos.
2.  O painel abre a tela de nova senha, com quatro dígitos.
3.  Digite a senha nova (＋/− alteram; Power avança).
4.  Segure **＋ e Power** de novo para salvar. O painel volta ao P08.
5.  Segure **＋ e −** para sair e teste desligando e ligando a bike.

> **Se não abrir na P08**
>
> Há relato de tutorial que trata o **P09** como atalho para a troca de senha, mas outro proprietário tentou esse caminho e **falhou**. Os relatos são divergentes e não há confirmação oficial. **Não conte com o P09 para trocar senha.** Se a combinação do P08 não abrir, mantenha os cartões NFC em local seguro, use um cartão para ligar e fale com o vendedor ou assistência.

### 6.7 P09 — Reset de fábrica NÃO MEXA

**Para que serve:** segundo relatos de proprietários, restaura os parâmetros de fábrica. O efeito exato varia com o firmware: pode zerar ajustes, apagar a senha personalizada e até desvincular cartões.

> **Por que evitar**
>
> Não há documentação oficial sobre o que o P09 apaga na V9 Max, e os relatos são contraditórios: um tutorial descreve reset de fábrica; outro proprietário tentou usar o P09 para trocar a senha e não conseguiu. Um reset pode deixar a bike em um estado que você não sabe reconstruir — e, se os cartões forem desvinculados sem você ter a senha, o acesso pode ficar complicado. Só use com orientação do fabricante ou da assistência.

**P09 não é a saída garantida para “esqueci a senha”.** Para chegar ao P09 você precisa estar com o menu aberto — e, para abrir o menu, precisa ligar a bike. Se você tem um cartão, tente o P08 para trocar a senha; se não abrir ou se não tiver cartão, veja o capítulo 7. Não insista no P09 como rota alternativa.

### 6.8 P10 — Cartões NFC

**Para que serve:** mostra quantos cartões estão vinculados à bike e permite apagar todos para cadastrar novos. É a tela de “gerenciamento” do NFC.

| O que aparece | Significado |
|----|----|
| **0** | Nenhum cartão vinculado — a bike só liga com senha |
| **1** | Um cartão vinculado |
| **2** | Dois cartões vinculados (padrão de fábrica) |
| **100–150** | Você está em outro firmware: isso é calibração de velocidade, não NFC. Saia sem alterar |

#### Limpar todos os cartões

1.  Vá até **P10** e confirme a contagem atual.
2.  **Segure ＋** até a contagem zerar. O painel desvincula todos os cartões e sai do menu.
3.  Desligue e religue a bike. Ela vai pedir a senha de ignição.

#### Cadastrar cartões novos

1.  Com a contagem em **0**, desligue a bike e ligue de novo.
2.  Digite a senha de ignição e segure **Power** para liberar.
3.  Aproxime o primeiro cartão do leitor e mantenha por um instante. O contador deve ir para **1**.
4.  Aproxime o segundo cartão. O contador vai para **2**.
5.  Desligue, ligue com o cartão e confirme que ele funciona. Repita com o outro.

O passo a passo completo, com os cuidados e os casos de perda, está no capítulo 8.


---


<a id="cap7"></a>

## 7. Senha: trocar e recuperar

Existem duas senhas diferentes no sistema. Confundi-las é o erro mais comum de quem assiste aos tutoriais na internet.

### 7.1 As duas senhas

| Senha | Padrão | Para que serve | Pode trocar? |
|----|----|----|----|
| **Senha de ignição** | 0000 | Ligar a bike sem o cartão NFC | Sim, no P08 (＋ + Power) |
| **Senha de serviço** | 1111 | Liberar o P03 (limite de velocidade) | Não pelo usuário |

Comparação entre a senha do dia a dia e a senha de serviço.

> **A confusão clássica**
>
> “Digitei 1111 na tela de ligar e não funcionou.” É claro: **1111** é a senha do menu de desbloqueio, não a senha de ignição. Na tela inicial, a senha é a de quatro dígitos — de fábrica, **0000**.

<a id="s7-2"></a>

### 7.2 Trocar a senha de ignição

1.  **Ligue a bike** com o cartão ou com a senha atual.
2.  **Segure ＋ e −** até entrar no menu (P01).
3.  **Toque em Power** até chegar à tela **P08**.
4.  **Segure ＋ e Power** por cerca de três segundos. Abre a tela de nova senha.
5.  **Digite a senha nova** de quatro dígitos: ＋/− alteram o dígito; Power passa para o próximo.
6.  **Segure ＋ e Power** para salvar. O painel volta ao P08.
7.  **Segure ＋ e −** para sair. Desligue, ligue e teste a senha nova.

> **Escolha uma senha que você não esqueça**
>
> Evite 1234, 0000, 1111 e a data de nascimento. Como a senha é de apenas quatro dígitos, o objetivo é dificultar o oportunista — não resistir a um ataque sofisticado. Anote em local seguro (não no compartimento da bike).

### 7.3 Esqueci a senha. E agora?

| Situação | O que fazer |
|----|----|
| **Tenho um cartão NFC que funciona** | Ligue com o cartão, entre no menu e troque a senha no P08. Você não precisa da senha antiga. |
| **Não tenho cartão, mas nunca troquei a senha** | Tente 0000. É o padrão de fábrica. |
| **Não tenho cartão e a senha foi trocada** | Não há recuperação pelo painel. O P09 exige menu aberto, e o menu exige bike ligada. Procure o vendedor ou a assistência; pode ser necessário substituir o display/controlador. |
| **Tenho um cartão, mas ele não é reconhecido** | Limpe o leitor, tente o outro cartão e verifique se o cartão não foi desmagnetizado/danificado. Se nenhum funcionar, o leitor pode ter falhado. |

Caminhos conforme o que você tem em mãos.

> **Segurança**
>
> Quem tem um cartão cadastrado pode trocar a senha — inclusive sem saber a senha antiga. Trate os cartões como chaves: não empreste, não deixe preso na bike e, se perder um, apague e cadastre novamente os que restaram.

### 7.4 Perdi os cartões

1.  Se você ainda sabe a senha, ligue a bike por ela.
2.  Entre no menu, vá ao **P10** e segure **＋** para apagar os cartões antigos (contagem → 0).
3.  Desligue e ligue; digite a senha; cadastre os cartões novos, um a um.
4.  Se você não sabe a senha e perdeu os dois cartões, a bike fica inacessível. Nesse caso, resta a assistência técnica.

### 7.5 Vai vender a bike?

Antes de entregar, faça uma “limpeza de segurança”:

- apague os cartões no **P10** (contagem 0);
- volte a senha para **0000** no **P08** ou combine uma senha nova com o comprador;
- entregue os dois cartões e o controle do alarme;
- mostre ao comprador como cadastrar os cartões dele;
- anote no recibo a quilometragem e o estado da bateria.


---


<a id="cap8"></a>

## 8. Cartões NFC

O NFC é o cartão de aproximação que liga a bike sem senha. É rápido e prático — e também o ponto mais delicado do sistema, porque um cartão perdido é uma chave perdida.

### 8.1 Como funciona

O display tem um leitor por indução (13,56 MHz, típico de cartões Mifare). O cartão não tem bateria: ele é alimentado pelo campo do leitor. Por isso, a aproximação precisa ser curta e plana, sem obstáculos metálicos.

- **Alcance:** cerca de 1–2 cm. Não precisa encostar.
- **Posição:** na área marcada com o símbolo de ondas, no canto do display.
- **Cartões inclusos:** dois, normalmente já cadastrados de fábrica.
- **Função:** ligar e destravar a ignição. Não é carteira de dinheiro nem chave de alarme.

<a id="s8-2"></a>

### 8.2 Cadastrar cartões novos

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

### 8.3 Limpar os cartões

O processo é o mesmo do P10: segurar **＋** até zerar. Use quando:

- você perdeu um cartão e quer invalidar o antigo;
- vai vender a bike;
- um cartão foi danificado e você quer substituí-lo;
- a bike está apresentando leituras acidentais.

> **Antes de limpar**
>
> Confirme que você sabe a senha de ignição. Sem cartões e sem senha, a bike não liga. Se a senha ainda é a de fábrica (0000), ótimo; se você trocou e não lembra, resolva a senha antes de apagar os cartões.

### 8.4 Dúvidas comuns sobre NFC

| Pergunta | Resposta |
|----|----|
| **Posso usar o NFC do celular?** | Não é confiável. O sistema espera um cartão físico compatível; a emulação de cartão do celular raramente funciona e não é suportada. |
| **Posso comprar cartões avulsos?** | Sim, desde que sejam do mesmo tipo (13,56 MHz, Mifare). O cadastro é feito pelo P10, não pelo cartão. |
| **Quantos cartões cabem?** | O padrão é dois. O contador mostra a quantidade vinculada; não há documentação de um limite maior. |
| **O cartão funciona molhado?** | Sim, mas o leitor pode ficar menos sensível com água na superfície. Seque o painel. |
| **O cartão desmagnetiza?** | NFC não é magnético como um cartão de tarja. Ele pode ser danificado por dobra, calor ou campo intenso, mas não “desmagnetiza” no sentido tradicional. |
| **Posso deixar o cartão no painel?** | Não. Ele pode ligar a bike sem querer e mantê-la destravada. Guarde no bolso ou na carteira. |
| **O alarme usa o mesmo cartão?** | Não. O alarme é comandado por um controle remoto separado. |

### 8.5 Se o leitor falhar

Sintomas: o cartão não acende a tela, mas a senha funciona; ou o painel liga sozinho quando o cartão se aproxima sem intenção.

- limpe a região do leitor com pano seco;
- teste o outro cartão;
- verifique se a tampa/adesivo sobre o display não tem metal;
- desligue e religue a bike;
- se nada resolver, use a senha e procure a assistência — o leitor é integrado ao display.


---


<a id="cap9"></a>

## 9. A bicicleta por inteiro

O painel é a interface; a bike é o resto. Este capítulo desce do display para o quadro, as rodas, os freios, a transmissão e a suspensão — o que você precisa saber para usar, ajustar e manter a V9 Max sem depender de achismo.

### 9.1 Ficha técnica real

Os números abaixo vêm do anúncio de referência desta edição e de fichas de versões equivalentes. Onde o lote muda, está marcado com VARIA. Confira sempre a etiqueta da sua unidade e a lateral do pneu.

| Item | Especificação |
|----|----|
| **Motor** | 1000 W nominais, 48 V, motor de cubo (hub) na roda traseira |
| **Bateria** | 48 V · 15,6 Ah (748,8 Wh) ou 20 Ah (960 Wh) em bateria única, removível com chave; a V9 Max S sai com 2 × 20 Ah (40 Ah, 1.920 Wh) |
| **Velocidade** | 32 km/h de fábrica; ~48 km/h com o P03 liberado |
| **Autonomia anunciada** | 60 km em cenário ideal; na prática, 25–32 km a 48 km/h com 15,6 Ah |
| **Peso** | 42 kg (anúncio); ~46 kg em relato de proprietário VARIA |
| **Carga máxima** | 150 kg (piloto + garupa + carga) |
| **Quadro** | Tipo fat bike, não dobrável; material anunciado como alumínio nas versões similares VARIA |
| **Rodas e pneus** | Aro 20 · pneus 20 × 4,0 (fat tire) |
| **Freios** | Disco hidráulico, dianteiro e traseiro |
| **Transmissão** | Shimano, 7 marchas; coroa 52T e catraca 14–28T (confirme na sua) |
| **Suspensão** | Traseira dupla (dois amortecedores); confira se o seu lote tem garfo dianteiro suspenso |
| **Iluminação** | Farol de LED com setas; confirme luz de freio no seu lote |
| **Equipamentos** | Alarme, ignição NFC, espelho esquerdo, pedal de apoio para o garupa, USB 5 V / 500 mA |
| **Carregador** | 54,6 V / 2 A; carga completa em ~8–9 h (15,6 Ah) ou ~10–11 h (20 Ah) por bateria. Na V9 Max S, duas baterias = duas recargas (~20–22 h no total) |
| **Dimensões** | ≈ 163 × 108 × 68,5 cm (L × A × P) em versões similares VARIA |

V9 Max 1000 W 2026 — especificações de referência. Fontes: anúncio Mercado Livre (dez/2026) e fichas de versões similares.

> **O peso não é detalhe**
>
> **42 kg** é o peso anunciado da V9 Max com bateria; um proprietário relatou **~46 kg** na unidade recebida [VARIA]. Isso muda tudo: não dá para levantar sozinho com facilidade, a bike precisa de rampa para subir em carro, o cavalete sofre e a distância de frenagem aumenta. Trate-a como um veículo, não como uma bicicleta comum. Meça na balança se o peso importar para transporte.

### 9.2 Quadro, geometria e centro de gravidade

O quadro é do tipo **fat bike**, com vãos largos para os pneus de 4 polegadas e posição de pilotagem ereta. A bateria fica no tubo diagonal ou atrás do tubo do selim, dependendo do lote — sempre baixa e centralizada, o que ajuda a estabilidade em reta e prejudica um pouco a agilidade em manobras lentas.

- **Entre-eixos longo:** estabilidade em velocidade, raio de giro maior. Planeje as curvas com antecedência.
- **Peso alto e centro baixo:** a bike “deita” fácil quando perde apoio em piso inclinado. Evite parar em valetas e guias molhadas.
- **Não é quadro de trilha:** a suspensão traseira é para conforto urbano e buracos, não para saltos. Não use a V9 Max como mountain bike.
- **Capacidade de 150 kg:** vale para o conjunto todo. Bagageiro, mochila e compras entram na conta.

> **Como levantar sem machucar**
>
> Não erga a bike pelo guidão nem pelo selim. Segure pelo quadro, perto do centro, e use as pernas. Para colocar no carro, use rampa ou peça ajuda: 42 kg em movimento errado torce punho e coluna. Para transporte deitada, remova a bateria e proteja o display e o câmbio.

### 9.3 Rodas, pneus e pressão

Os pneus **20 × 4,0** são o componente que mais define o comportamento da V9 Max: muito conforto, muita área de contato e muita resistência de rolagem se estiverem murchos. A pressão certa é o ajuste mais barato de autonomia e segurança que existe.

| Terreno / uso | Pressão | Efeito |
|----|----|----|
| **Asfalto, piloto sozinho** | 20–24 PSI | Menor resistência de rolagem, boa velocidade |
| **Asfalto com garupa ou carga** | 24–28 PSI | Menos deformação, mais proteção contra pneu de flanco |
| **Terra batida, cascalho fino** | 18–20 PSI | Mais conforto e tração; rolagem pior |
| **Areia, lama, pedra solta** | 14–18 PSI | Máxima área de contato; risco de mordida de aro |
| **Bike parada por semanas** | 20–24 PSI | Evita deformar o pneu e perder o bead |

Pressão de referência para pneu 20 × 4,0. Nunca ultrapasse o máximo gravado na lateral do pneu.

- **Calibre semanalmente.** Pneu de fat bike perde pressão mais rápido que pneu fino; 5 PSI a menos já aparece no consumo.
- **Use bomba com manômetro.** “No olho” não funciona com 4 polegadas de volume.
- **Válvula Schrader** na maioria dos lotes; confira antes de comprar adaptador.
- **Não rode com pressão de carro.** 40 PSI em pneu de fat deixa a bike dura e sem aderência; o limite costuma ser 30 PSI.
- **Pneu com corte lateral** não tem conserto confiável: troque. Leve câmara de reserva e espátulas no kit.

> **Quer rolar mais no asfalto?**
>
> Pneu de fat com desenho mais liso e pressão no topo da faixa (24 PSI) reduz o ruído e o consumo. Pneu mais fino (20 × 3,0) só é seguro se o aro e o quadro permitirem — consulte a compatibilidade antes. O ganho aerodinâmico e de rolagem existe, mas não transforma a V9 Max em bike de estrada.

### 9.4 Freios: o componente mais importante a 48 km/h

A V9 Max usa **freios a disco hidráulicos** nas duas rodas. São bons freios para a categoria, mas a energia cinética cresce com o quadrado da velocidade: a 48 km/h, a bike carrega **2,25 vezes** mais energia do que a 32 km/h. Freio mal ajustado não é incômodo — é risco.

- **Pastilhas:** confira a espessura a cada 300–500 km. Quando o material estiver perto do metal, troque o par. Pastilha gasta no molhado e em descida.
- **Discos:** não podem ter óleo, graxa ou pasta de alumínio. Limpe com álcool isopropílico e pano que não solte fiapos.
- **Assentamento:** freio novo precisa de 10–20 frenagens moderadas para transferir material ao disco. Não desça serra com freio recém-instalado.
- **Fluido:** use o especificado pelo fabricante do freio (óleo mineral na maioria dos modelos de bike; DOT só se o reservatório indicar). Não misture.
- **Manete:** não deve encostar no guidão mesmo com força. Se encostar, há ar no sistema ou fluido baixo — sangria ou assistência.
- **Freio traseiro** é o principal em piso escorregadio; use os dois juntos e module, não trave a roda.

> **Nunca teste freio “na rua”**
>
> Depois de trocar pastilha, sangrar ou remover a roda, teste em local plano e vazio, a 10–15 km/h, antes de entrar no trânsito. Um freio que falha na primeira frenagem forte não dá segunda chance.

### 9.5 Transmissão: 7 marchas e a cadência certa

A relação típica é **coroa 52T** com **catraca 14–28T** de 7 velocidades. É uma transmissão de bike urbana, não de subida de serra. A marcha não muda a potência do motor; ela muda a sua cadência e o quanto você consegue ajudar.

| Marcha | Coroa/catraca | Relação | Velocidade a 80 rpm           |
|--------|---------------|---------|-------------------------------|
| **1ª** | 52 / 28       | 1,86    | ~20 km/h — subida íngreme     |
| **2ª** | 52 / 24       | 2,17    | ~23 km/h                      |
| **3ª** | 52 / 22       | 2,36    | ~25 km/h                      |
| **4ª** | 52 / 20       | 2,60    | ~28 km/h                      |
| **5ª** | 52 / 18       | 2,89    | ~31 km/h                      |
| **6ª** | 52 / 16       | 3,25    | ~35 km/h                      |
| **7ª** | 52 / 14       | 3,71    | ~40 km/h — a 48 km/h, ~97 rpm |

Relação aproximada e velocidade teórica a 80 rpm, com circunferência de roda de ~2,23 m. Valores arredondados.

- **Cadência de conforto:** 70–90 rpm. Abaixo de 60, você força o joelho; acima de 100, quica no selim.
- **No plano,** use 5ª–7ª e PAS 1–2. Em subida, caia para 3ª–1ª antes de perder o embalo; o motor agradece e a corrente sofre menos.
- **Não troque de marcha sob torque máximo.** Alivie o pedal por meio segundo, troque e volte a pedalar. Isso vale para corrente e catraca.
- **Corrente:** limpe e lubrifique a cada 150–200 km (ou depois de chuva). Use lubrificante para corrente, não óleo de motor.
- **Desgaste:** medidor de corrente em 0,75% indica troca; com 1,0% você já está destruindo catraca e coroa.
- **Câmbio:** os parafusos H e L limitam o curso. Se a corrente cair para fora ou não subir na maior, ajuste — ou leve a uma oficina.

### 9.6 Suspensão traseira e conforto

A V9 Max usa **dois amortecedores traseiros** para absorver buracos e reduzir o impacto no quadro. Não é suspensão de downhill: o curso é curto e o ajuste é básico.

- **Pré-carga:** com piloto sozinho, a mola deve afundar 20–30% do curso quando você senta. Com garupa, aumente a pré-carga (ou use a regulagem existente no seu lote).
- **Limpeza:** hastes e molas acumulam lama. Limpe com pano úmido e evite jato direto nos retentores.
- **Vazamento:** óleo na haste indica retentor ruim; a suspensão perde amortecimento. Procure assistência.
- **Garfo dianteiro:** se o seu lote tiver, vale a mesma regra: limpe, confira folga e não use jato de alta pressão.
- **Não substitua por amortecedor “mais macio” sem orientação:** curso e taxa errados podem fazer o pneu raspar no quadro.

### 9.7 Kit de bordo que faz sentido

#### Essencial

- Câmara de ar 20 × 4,0 (ou kit de reparo)
- Espátulas de pneu e bomba com manômetro
- Chave Allen 4/5/6 mm e chave de roda
- Trava de qualidade e cabo
- Capacete e luvas

#### Útil

- Multímetro pequeno (testar bateria e fusível)
- Fusível reserva (confira o valor no seu lote)
- Panos de microfibra e álcool isopropílico
- Capa de chuva e saco para o selim
- Suporte de celular e power bank


---


<a id="cap10"></a>

## 10. Motor, controlador e sistema elétrico

A parte elétrica da V9 Max é simples e robusta: bateria, fusível, controlador, motor e um punhado de sensores. Entender o caminho da energia explica quase todo sintoma — e evita mexer no lugar errado.

### 10.1 O caminho da energia

```mermaid
flowchart LR
    B["Bateria 48 V"] --> F["Fusível"] --> C["Controlador"]
    C --> M["Motor 1000 W (cubo traseiro)"]
    S["Sensores: PAS, Hall, corte de freio"] --> C
    T["Acelerador"] --> C
    C <-->|"UART2 · 5 pinos"| D["Display H6C-2"]
```

O display não “manda potência” no motor: ele conversa com o controlador por UART2 e mostra o que o controlador informa. Quem decide quanta corrente vai para o motor é o controlador, a partir do nível de PAS, da posição do acelerador e do corte de freio.

### 10.2 Motor de cubo de 1000 W

- **Tipo:** motor de cubo (hub) na roda traseira, sem transmissão para as marchas. A catraca gira junto com a roda; o motor não usa o câmbio.
- **Potência:** 1000 W nominais; picos de 1200–1500 W em arrancadas e subidas, dependendo do controlador e da carga.
- **Calor:** subidas longas e PAS 5 esquentam o cubo. Se a carcaça estiver desconfortável ao toque, pare e deixe esfriar.
- **Ruído:** um zumbido elétrico suave é normal. Estalos metálicos, raspagem ou silêncio total sob carga são sinal de problema.
- **Água:** o motor é vedado, mas não é submersível. Não atravesse enchentes nem lave com jato direto no eixo.
- **Manutenção:** rolamentos e engrenagens internas (quando existem) são lubrificados de fábrica. Não abra o motor sem ferramenta e procedimento.

### 10.3 Controlador

O controlador fica integrado ao quadro, à base da bateria ou atrás de uma tampa plástica — a posição varia por lote. Ele é o componente que mais sofre com calor, umidade e curto.

- **Corrente típica:** 25–30 A de pico, compatível com 1000 W em 48 V VARIA.
- **Proteções:** corte por subtensão, sobrecorrente, temperatura e curto. Quando uma delas age, o motor corta ou o display mostra erro.
- **Ventilação:** mantenha a tampa e as aletas limpas. Não cubra o controlador com capa em uso.
- **Não ajustável:** o usuário não altera limite de corrente, rampa de arrancada ou potência pelo H6C-2. O que existe é o P03 (velocidade) e o P06 (fonte de tração).
- **Substituição:** só com unidade de mesma tensão, mesma pinagem e corrente compatível. Controlador “mais forte” sem motor e bateria dimensionados queima o conjunto.

> **Cheiro de queimado**
>
> Se aparecer cheiro de plástico queimado perto do controlador, desligue a chave da bateria e não ligue de novo. Curto em controlador pode evoluir para incêndio na bateria. Diagnóstico é com assistência, não com “tentar mais uma vez”.

### 10.4 Sensores: PAS, Hall e corte de freio

| Sensor | O que faz | Sintoma quando falha |
|----|----|----|
| **PAS (cadência)** | Detecta que o pedal está girando e manda assistência | Pedal não assiste, assistência intermitente ou motor liga sozinho ao girar o pedal |
| **Hall (motor)** | Informa posição e velocidade do rotor | Motor trepida, não parte, perde força ou mostra E07 |
| **Corte de freio** | Desliga o motor quando o manete é acionado | Motor não corta ao frear (perigoso) ou corta sem frear |
| **Acelerador (Hall)** | Lê a posição do punho | Sem resposta, resposta brusca ou E08 |

O PAS da V9 Max é de **cadência**, não de torque: ele mede o giro do pedal, não a força que você faz. Por isso a assistência vem mesmo com pouco esforço e a pedalada parece leve em marcha alta. Não há ajuste de sensibilidade do PAS no menu desta bike.

### 10.5 Alarme, NFC, luzes e USB

- **Alarme:** aciona com vibração e tem controle remoto. Sensibilidade alta dispara com vento e caminhão passando; ajuste ou desarme ao transportar.
- **NFC:** leitor por indução no painel. O cartão não tem bateria e não deve ser perfurado, dobrado nem guardado junto de ímã forte.
- **Farol e setas:** alimentados pela bateria principal. O farol consome pouco, mas deixá-lo ligado horas parado pode baixar a bateria.
- **USB 5 V / 500 mA:** serve para emergência e carregamento lento de celular. Não espere carregar tablet nem celular grande em tempo razoável.
- **Espelho esquerdo:** obrigatório para bicicleta elétrica pela Resolução 996/2023; ajuste antes de sair, não durante.

### 10.6 Diagnóstico elétrico sem abrir nada

1.  **Meça a bateria no conector de carga** com o multímetro: 54,6 V em 100%, ~42 V em vazio. Se não houver tensão, o BMS desarmou ou o fusível abriu.
2.  **Confira o fusível** (quando acessível): continuidade com o multímetro. Substitua por outro de mesmo valor — nunca por arame ou fusível maior.
3.  **Inspecione o conector de 5 pinos** do display: encaixe firme, pinos retos, sem verde de oxidação. Desligue a bateria antes de mexer.
4.  **Teste o corte de freio:** com a bike ligada e a roda livre, acione cada manete e veja se o motor corta. Se não cortar, procure assistência antes de rodar.
5.  **Observe o display:** código de erro, tensão e corrente. E10/E11 apontam comunicação; E06, bateria; E07, motor; E08, acelerador; E09, controlador.

> **Não abra a bateria**
>
> Bateria de lítio de 48 V entrega corrente suficiente para soldar metal e provocar incêndio. Não abra o pack, não “faça jumper” no BMS e não carregue uma bateria que inchar. Diagnóstico interno é para profissional com equipamento adequado.

### 10.7 Upgrades elétricos: o que faz sentido

| Upgrade | Vale? | Por quê |
|----|----|----|
| **Farol/LED auxiliar** | SIM | Melhora visibilidade à noite sem mexer no sistema. Ligue em circuito próprio com fusível. |
| **Buzina mais forte** | SIM | Segurança urbana. Use 12 V com relé e fusível, não direto na fiação do display. |
| **Alarme com rastreador** | DEPENDE | Útil em cidade grande; consome bateria e exige plano de dados. Instalação profissional. |
| **Display maior/colorido** | NÃO | Só se for UART2 e pinagem idêntica; risco de perder NFC, senha e funções. |
| **Controlador “mais forte”** | NÃO | Aumenta corrente, calor e risco de queimar motor/bateria. Não aumenta autonomia. |
| **Bateria de 52 V ou 60 V** | NÃO | Motor, controlador e display são de 48 V. Sobretensão pode destruir o conjunto e anular a garantia. |


---


<a id="cap11"></a>

## 11. Bateria e recarga

A bateria é o componente mais caro, o que mais limita a autonomia e o que exige mais cuidado. Tratada bem, dura centenas de ciclos; tratada mal, vira peso morto — ou risco.

<a id="s11-1"></a>

### 11.1 O que significa “48 V 15,6 Ah”

A bateria é formada por células de lítio em série e paralelo. A configuração típica da V9 Max é **13S6P**: 13 células em série (para chegar a 48 V nominais) e 6 grupos em paralelo (para somar capacidade). São 78 células de ~2,6 Ah.

| Bateria | Configuração | Células | Energia | Situação na V9 Max |
|----|----|----|----|----|
| **48 V 15,6 Ah** | 13S6P | 78 | 748,8 Wh | Versão comum de uma bateria |
| **48 V 20 Ah** | 13S8P | 104 | 960 Wh | Versão de uma bateria (ex.: linha Navy Blue) |
| **V9 Max S: 2 × 20 Ah** | 2 × (13S8P) | 208 | **1.920 Wh** | Duas baterias de 20 Ah, 40 Ah no total |
| **48 V 30 Ah** | 13S12P | 156 | 1.440 Wh | **Não é versão oficial confirmada da V9 Max**; tratada como hipótese |

```mermaid
flowchart LR
    V["V9 Max"] --> A["Uma bateria: 48 V 15,6 Ah (748,8 Wh)"]
    V --> B["Uma bateria: 48 V 20 Ah (960 Wh)"]
    S["V9 Max S"] --> C["Duas baterias: 2 × 20 Ah = 40 Ah (1.920 Wh)"]
    X["48 V 30 Ah (1.440 Wh)"] -.->|"não confirmada"| D["Hipótese de upgrade"]
```

**Wh** é a unidade que importa para autonomia: tensão × amperes-hora. Uma bateria de 48 V 20 Ah tem 28% mais energia que a de 15,6 Ah; a V9 Max S, com 1.920 Wh, tem 2,27 vezes a energia da 15,6 Ah. O anúncio pode arredondar capacidade — confie no Wh calculado e no peso da bateria. Só trate “30 Ah” como real se o vendedor comprovar configuração, BMS e encaixe.

### 11.2 BMS: o guardião invisível

O **BMS** (*Battery Management System*) fica dentro do pack e protege as células contra sobrecarga, descarga profunda, curto, sobrecorrente e temperatura alta. Ele também faz o balanceamento entre os grupos em série — mas não faz milagre: células desiguais envelhecem juntas e limitam o conjunto.

- **Corrente típica:** 30 A contínuos na 15,6 Ah; confirme o BMS antes de trocar por bateria maior VARIA.
- **Corte por subtensão:** evita descarregar abaixo de ~39–40 V. Se a bike corta e “volta” depois de descansar, o BMS está protegendo.
- **Balanceamento:** acontece no fim da carga. Carregar até 100% periodicamente (e deixar mais 30–60 min no carregador) ajuda a alinhar os grupos; para uso diário, porém, cargas parciais e 80–90% preservam mais a vida útil (BU-808).
- **BMS não é carregador:** o carregador controla tensão e corrente; o BMS é a última barreira. Os dois precisam estar bons.

### 11.3 Tensão × carga: a tabela de bolso

As barras do display são uma estimativa. A tensão (**VOL**) é mais precisa, desde que lida com a bike parada e sem carga. Para bateria de 13 células em série:

| Tensão (VOL) | Carga aproximada | O que esperar                              |
|--------------|------------------|--------------------------------------------|
| **54,6 V**   | 100%             | Bateria cheia; potência máxima disponível  |
| **53,5 V**   | ~90%             | Ótima resposta                             |
| **52,0 V**   | ~80%             | Uso normal                                 |
| **50,5 V**   | ~70%             | Uso normal                                 |
| **49,0 V**   | ~60%             | Começa a perder um pouco de fôlego         |
| **47,5 V**   | ~50%             | Metade do caminho; planeje a recarga       |
| **46,0 V**   | ~40%             | Economia recomendada                       |
| **44,5 V**   | ~30%             | Potência reduzida em subidas               |
| **43,0 V**   | ~20%             | Risco de corte; evite acelerar forte       |
| **41,5 V**   | ~10%             | Reserva; procure carregador                |
| **40,0 V**   | 0–5%             | Controlador corta para proteger as células |

Aproximação para lítio 48 V (13S), sem carga. Valores arredondados; a curva real varia com a célula e a temperatura.

> **Por que o VOL oscila**
>
> Em uma arrancada forte, a tensão pode cair 2–4 V por alguns segundos e voltar. Isso é normal. O problema é quando a queda é permanente ou a bike corta com a bateria “ainda pela metade”: aí pode haver célula desbalanceada, BMS desarmando ou bateria no fim da vida.

### 11.4 Carregador: 54,6 V / 2 A

- **Tensão de saída:** 54,6 V (13S × 4,2 V). Carregador de 48 V nominal com saída diferente não serve.
- **Corrente:** 2 A. Tempo teórico: 15,6 Ah ÷ 2 A ≈ 7,8 h; na prática, 8–9 h por causa da fase final. Para 20 Ah, 10–11 h. Na V9 Max S são duas baterias: conte com dois ciclos de recarga (~20–22 h no total) com um carregador de 2 A.
- **LED:** vermelho = carregando; verde = carga completa (ou bateria desconectada). Não confie só no LED: meça a tensão se tiver dúvida.
- **Fase final:** o carregador entra em tensão constante e a corrente cai. Deixar mais 30–60 minutos após o verde ajuda o balanceamento.
- **Não use carregador de outra química** (chumbo, LiFePO4 com tensão diferente) nem de maior tensão. Incêndio não é exagero.
- **Carregador de 4 A** só se a bateria, o BMS e o conector suportarem. Carrega mais rápido, esquenta mais e não é necessário para uso diário.

<a id="s11-5"></a>

### 11.5 Hábitos que preservam a vida da bateria

1.  **Prefira descargas parciais.** Para bateria de lítio, ciclos rasos (ex.: 80% → 40%) desgastam menos que descargas profundas repetidas. Não deixe chegar ao zero.
2.  **Para o dia a dia, carregue até 80–90%** se a autonomia do turno permitir; 100% só antes de um longão.
3.  **Não descarregue abaixo de ~20% com frequência.** Abaixo disso, procure tomada; descarga profunda repetida encurta a vida.
4.  **Guarde em ~40% de carga (faixa prática 40–50%).** Se for ficar semanas parada, deixe nessa faixa, em local seco e fresco, e recarregue a cada 2–3 meses para não cair a tensão.
5.  **Evite calor.** Não carregue sob sol, não guarde no porta-malas quente e não deixe a bike no sol por horas. Bateria quente envelhece mais rápido.
6.  **Evite ficar muito tempo em 100%, sobretudo carregando.** Tensão alta por período longo acelera a degradação. Se o carregador permitir, use carga de manutenção; em temporada de guarda, carregue só até a faixa de armazenamento.
7.  **Deixe esfriar antes de carregar.** Depois de um longão, espere 20–30 minutos.
8.  **Carregue em local ventilado,** longe de cortina, colchão, papel e material inflamável. Não carregue dormindo sem supervisão, se puder evitar.
9.  **Use sempre o carregador original** e tomada aterrada. Extensão fraca e “benjamim” podem aquecer e derreter.
10. **Limitar a tensão final mais baixa ajuda** (ex.: carregar a 80–90% em vez de 100%), mas faça uma carga completa ocasional para o BMS balancear as células.

> **Base:** Battery University, BU-808 — “How to Prolong Lithium-based Batteries”. A recomendação central é evitar tempo prolongado em 100%, calor e descargas profundas; a faixa de armazenamento recomendada costuma ser ~40–50%.

### 11.6 Vida útil, sinais de fim e substituição

Uma bateria de lítio bem tratada entrega **500–800 ciclos** com perda gradual de capacidade. Isso pode significar 2–4 anos de uso urbano, dependendo da profundidade de descarga e da temperatura.

| Sinal | O que significa |
|----|----|
| **Autonomia caiu 30%+ sem mudar o uso** | Envelhecimento normal das células ou grupos desbalanceados |
| **Tensão cheia não passa de 52–53 V** | Uma ou mais células não estão carregando; BMS ou célula ruim |
| **Corta cedo e “volta” depois de descansar** | Queda de tensão sob carga; bateria com resistência interna alta |
| **Esquenta muito na carga** | Risco; pare de usar e procure assistência |
| **Inchaço, cheiro doce, fumaça** | Falha grave; afaste de material inflamável e procure descarte especializado |

Para substituir, você precisa de: **mesma tensão (48 V)**, **conector compatível** (ou adaptador bem feito), **BMS com corrente ≥30 A**, **dimensões que caibam no berço** e **carregador adequado**. Baterias de 20 Ah costumam ser mais largas; meça o compartimento antes de comprar. Guarde a bateria antiga para referência de conector e fixação.

**Evidência específica da V9 Max:** a V9 Max de bateria única de 20 Ah existe de fábrica, e a V9 Max S usa **duas** baterias de 20 Ah (40 Ah, 1.920 Wh). A troca 15,6 → 20 Ah em uma V9 Max comum é **[NÃO CONFIRMADO]**: não há relato público confiável de proprietário; packs de 20 Ah de 5 pinos vendidos como compatíveis declaram encaixe, mas conector, berço e BMS precisam ser verificados. Só considere com conferência de vendedor/oficina e ciente do impacto na garantia (detalhes em 14.7).

### 11.7 Segunda bateria: troca é segura, paralelo não é trivial

Há dois caminhos para dobrar a autonomia com uma segunda bateria, e eles não têm o mesmo nível de risco.

#### Troca (swap) — recomendado

- Você carrega a segunda bateria na mochila ou no bagageiro e troca quando a primeira acaba.
- Nunca conecta as duas ao mesmo tempo: não há risco de corrente entre packs.
- Precisa de duas baterias iguais em tensão e conector, e de um lugar seguro para transportar.
- Ganho real: +100% de autonomia, com o peso extra da bateria transportada.

#### Paralelo — só com projeto

- As duas baterias alimentam o controlador ao mesmo tempo.
- Se estiverem com tensões diferentes, a mais cheia empurra corrente na mais vazia: calor, dano e risco de incêndio.
- BMS não conversa entre packs; uma pode desarmar e a outra assumir sozinha.
- Só é seguro com packs idênticos, cabos dimensionados, fusíveis individuais e, de preferência, um isolador/diodo próprio para dual battery.

> **Regra prática**
>
> Se você não sabe explicar por que duas baterias em paralelo precisam estar no mesmo estado de carga e por que cada uma precisa de fusível, não faça paralelo. Use troca. A economia de tempo não vale o risco de perder a bike — ou a casa.

### 11.8 Segurança contra incêndio

- Carregue sobre superfície não inflamável, em local ventilado e com detector de fumaça por perto, se possível.
- Não carregue bateria danificada, inchada ou molhada. Não tente “reviver” pack com BMS desarmado.
- Se houver fumaça ou chamas, não jogue água: afaste-se, chame o bombeiro e, se for seguro, use extintor de pó químico ou CO₂.
- Descarte bateria velha em ponto de coleta de eletrônicos; nunca no lixo comum.
- Guarde a bike e a bateria longe de saída de emergência e de material combustível.


---


<a id="cap12"></a>

## 12. Ergonomia, passageiro e carga

A V9 Max é uma bike alta, pesada e com posição ereta. Ajustar o corpo à bike vale mais que qualquer peça de upgrade: rende conforto, controle e menos dor no joelho e no punho.

### 12.1 Altura do selim

O método clássico funciona: sentado no selim, com o calcanhar no pedal na posição mais baixa, a perna deve ficar **quase esticada**, com uma leve flexão. Quando você calça a bota e usa a ponta do pé para pedalar, sobra o ângulo certo de joelho (25–35°).

- **Não suba além da marca de inserção** do canote. Quadro alto com canote curto é receita para quebrar o tubo.
- **Com acelerador,** é tentador andar com o selim baixo para apoiar o pé. Se fizer isso, aceite a cadência ruim e faça pausas; joelho não perdoa.
- **Joelho à frente do pé?** Ajuste o selim para frente/trás (se o trilho permitir) até o joelho ficar sobre o eixo do pedal.
- **Dor no punho:** incline o guidão ou troque o selim por um modelo com mais apoio; posição ereta joga peso no punho em trajetos longos.

### 12.2 Guidão, manetes e espelho

- **Manetes:** alinhados com o braço, sem forçar o punho para cima. A alavanca deve ser alcançada com um dedo sem soltar o guidão.
- **Acelerador:** o punho precisa voltar sozinho ao soltar. Se ficar preso, é falha de segurança — não rode.
- **Espelho esquerdo:** ajuste com a bike parada. Ele é obrigatório para bicicleta elétrica; use de verdade, não só para passar na fiscalização.
- **Campainha:** ao alcance do polegar, sem tirar a mão do guidão.
- **Suporte de celular:** firme e fora do campo de visão do farol; vibração excessiva mata a câmera do celular.

### 12.3 Pressão, suspensão e conforto

Conforto na V9 Max é uma combinação de pneu, pressão e pré-carga da suspensão. Não existe ajuste único: piso liso pede 22–24 PSI; paralelepípedo pede 18–20 PSI; com garupa, 24–28 PSI.

> **Ajuste fino**
>
> Se a bike “quica” atrás em buracos, reduza a pré-carga (ou a pressão do pneu em 1–2 PSI). Se raspa o pneu no quadro em curva ou com garupa, aumente a pressão e a pré-carga. Se o guidão treme em alta velocidade, verifique pneu, roda empenada e folga de direção — não compense com pressão.

### 12.4 Garupa: o que muda

A V9 Max tem pedal de apoio e capacidade total de **150 kg**. Isso não significa que qualquer combinação seja confortável ou segura: o limite inclui piloto, passageiro, mochila e compras.

- **Pressão:** 24–28 PSI com passageiro. Pneu murcho com 150 kg é receita para mordida de aro e pneu destruído.
- **PAS:** reduza um nível. O motor aquece mais e a frenagem piora com peso; ande mais devagar.
- **Entrada e saída:** o passageiro monta depois que você estabiliza a bike, com os pés nos pedais de apoio. Nunca monte com a bike em movimento.
- **Postura:** o passageiro deve segurar em você ou na alça, inclinar junto nas curvas e não colocar os pés no chão em movimento.
- **Frenagem:** a distância aumenta. Comece a frear antes e use os dois freios juntos.
- **Crianças:** só com assento e apoio adequados, e nunca em pé no banco ou no colo.

> **150 kg é limite, não meta**
>
> Rodar no limite máximo acelera o desgaste de pneu, freio, raios e amortecedores. Se você transporta passageiro todos os dias, inspecione a bike com mais frequência e considere um modelo com quadro e rodas dimensionados para carga.

### 12.5 Carga e bagageiro

- **Bagageiro traseiro:** respeite o limite do fabricante (muitos suportam 25 kg; confirme o seu). Prenda a carga o mais baixo e centrado possível.
- **Alforjes:** melhores que mochila nas costas para trajetos longos; mantenha peso equilibrado dos dois lados.
- **Cesto dianteiro:** peso no guidão muda a direção e pode cobrir o farol. Prefira carga leve e bem presa.
- **Nunca pendure sacola no manete** nem no guidão: ela pode prender o freio ou o acelerador.
- **Carga alta:** sobe o centro de gravidade e piora a estabilidade. Em curva, reduza a velocidade.

### 12.6 Visibilidade e postura no trânsito

- **Posicione-se na faixa** como um veículo, não colado ao meio-fio. Porta abrindo e bueiro são os dois maiores riscos urbanos.
- **Farol ligado de dia** em trecho de sombra e à noite sempre. Setas e gesto com a mão aumentam a previsibilidade.
- **Ponto cego:** não fique ao lado de ônibus e caminhão. Se não vê o espelho do motorista, ele não vê você.
- **Chuva:** reduza 20–30% da velocidade, aumente a distância e evite faixa pintada, tampa de bueiro e folha molhada.
- **Roupas:** cores claras e refletivos à noite. Capacete e luvas não são enfeite.

### 12.7 Acessórios que valem o dinheiro

| Item | Por quê |
|----|----|
| **Capacete** | Obrigatório para ciclomotor; indispensável em qualquer caso. Prefira certificado e bom ajuste. |
| **Luvas** | Protegem na queda e reduzem dormência no guidão. |
| **Trava U-lock + cabo** | Trava o quadro e a roda a um ponto fixo. Cabo sozinho é convite. |
| **Bomba com manômetro** | Pressão certa é autonomia e segurança; sem medidor você está adivinhando. |
| **Kit de reparo** | Câmara, espátulas e remendo evitam caminhada longa com 42 kg. |
| **Capa impermeável** | Protege selim e display na chuva; não cubra o controlador em uso. |


---


<a id="cap13"></a>

## 13. Manutenção preventiva

Manutenção em e-bike é menos sobre “consertar” e mais sobre olhar antes de quebrar. A maior parte dos problemas caros começa em corrente seca, pneu murcho, parafuso solto ou conector com umidade.

### 13.1 Cronograma essencial

| Quando | O que conferir |
|----|----|
| **Antes de cada saída** | Pressão dos pneus, freios, acelerador voltando, luzes, parafusos do guidão e do selim, carga da bateria |
| **A cada 100 km** | Corrente limpa e lubrificada; pastilhas; raios; pressão; conector do display |
| **A cada 300–500 km** | Desgaste de pneu e pastilha; folga de direção; parafusos do quadro; limpeza do controlador |
| **A cada 1.000 km** | Revisão de freio (sangria se necessário); roda empenada; cubo do motor (folga/ruído); suspensão |
| **A cada 2.000 km ou 1 ano** | Revisão geral em oficina; troca de fluido de freio; verificação de bateria e fiação |

Intervalos de referência para uso urbano. Poeira, chuva e garupa exigem intervalos menores.

### 13.2 Ferramentas e consumíveis

#### Ferramentas

- Chaves Allen 3/4/5/6 mm e Torx, se o seu lote usar
- Chave de boca/estria para eixos
- Torquímetro de 2–20 Nm (ideal) ou mão calibrada
- Bomba com manômetro e espátulas
- Multímetro e chave de fenda pequena

#### Consumíveis

- Lubrificante de corrente (seco no verão, úmido no inverno)
- Pastilhas de freio reserva
- Câmara 20 × 4,0 e remendos
- Fusível de mesmo valor
- Pano de microfibra e álcool isopropílico

<a id="s13-3"></a>

### 13.3 Torques e fixações

Não existe um valor único para toda a bike. Use o torque gravado na peça ou no manual da sua unidade; quando não houver, os valores abaixo são referências genéricas de bike (Park Tool), **não** especificação da V9 Max.

| Peça | Torque de referência (Park Tool) | Observação |
|----|----|----|
| **Eixo de roda com porca (solid axle)** | 29,4–44 Nm | Confirme o diâmetro do eixo e a porca; não confunda com thru-axle |
| **Parafusos M5 do disco de freio** | 2–6 Nm | Varia por marca do freio; siga o manual do freio |
| **Parafusos do guidão/mesa** | Variável | Alguns mesas pedem 5–7 Nm; outros menos; aperte em cruz e respeite o gravado |
| **Abraçadeira do selim** | Baixo torque | Aperte até travar o tubo sem amassar; verifique gravado na peça |
| **Bagageiro e acessórios** | 5–8 Nm típico | Confirme o parafuso e o material da peça |

> **Aperto não é “até parar”**
>
> Parafuso de alumínio espanado não tem conserto fácil. Aperte em cruz, em etapas, e pare no torque. Se não tiver torquímetro, aperte com firmeza de punho, sem usar o corpo inteiro como alavanca. Em freio hidráulico, **não abra o sistema** para “ajustar” nem complete fluido sem saber qual DOT/mineral o fabricante usa: misturar tipos pode inutilizar o freio.

### 13.4 Corrente e transmissão

- **Limpeza:** pano seco após uso na chuva; escova macia e desengraxante quando estiver grossa. Não use jato de alta pressão.
- **Lubrificação:** uma gota por elo, girar a manivela, deixar penetrar e remover o excesso. Lubrificante demais atrai sujeira.
- **Desgaste:** medidor em 0,75% → troque a corrente. Se esperar 1,0%, catraca e coroa também vão embora.
- **Câmbio:** ajuste H e L apenas se a corrente cair ou não subir. Marque a posição original antes de girar o parafuso.
- **Catraca/cassete:** dentes “de tubarão” indicam troca. A V9 Max usa catraca de rosca na maioria dos lotes; confirme antes de comprar cassette.

### 13.5 Freios

- **Pastilha:** troque quando o material tiver menos de 1 mm. Não espere o metal riscar o disco.
- **Disco:** limpe com álcool isopropílico; troque se estiver abaixo da espessura mínima ou empenado.
- **Sangria:** manete esponjoso ou que encosta no guidão pede sangria. Use o fluido especificado.
- **Ruído:** chiado leve em piso molhado é normal; raspagem metálica constante é pastilha no metal ou disco empenado.
- **Assentamento:** após trocar pastilha, faça frenagens moderadas em local seguro antes de usar no trânsito.

### 13.6 Rodas e pneus

- **Raios:** aperte com chave de raio e em padrão cruzado; se muitos estiverem frouxos, leve à oficina. Roda “balançando” é perigosa em 48 km/h.
- **Empeno:** suba a roda, gire e observe a folga no freio. Correção pequena é de oficina; não force o aro.
- **Pneu:** confira cortes, pedras e desgaste. Pneu quadrado perde curva e aderência.
- **Câmara:** ao remontar, confira o sentido do pneu (se houver seta) e não prenda a câmara entre aro e pneu.
- **Pressão:** veja a tabela do capítulo 9. Calibre semanalmente, não só quando “parece murcho”.

### 13.7 Suspensão

- Limpe as hastes com pano úmido após poeira; seque.
- Não use jato direto nos retentores nem lubrificante em spray na haste.
- Verifique folga: com a bike parada, segure o quadro e balance a roda; batida seca indica bucha/rolamento gasto.
- Vazamento de óleo ou curso muito mole pede revisão.

### 13.8 Limpeza, chuva, calor e armazenamento

- **Lavagem:** pano macio úmido e sabão neutro. Nunca jato de alta pressão no display, nos botões, no conector, no leitor NFC ou no motor.
- **Produtos:** evite álcool comum, thinner, querosene e abrasivos no acrílico e na carcaça.
- **Chuva:** pode rodar, com a tampa do USB fechada e o conector bem encaixado. Ao chegar, seque o conector e a área do NFC.
- **Calor:** não deixe o display sob sol direto por horas; não cubra com capa plástica no sol.
- **Armazenamento:** local seco, bateria entre 50% e 60%, pneus calibrados, corrente lubrificada. Recarregue a bateria a cada 2–3 meses.

### 13.9 Checklist antes de sair (A–E)

1.  **A — Ar:** pressão dos pneus e ausência de corte. Calibre com manômetro.
2.  **B — Brakes (freios):** manete firme, pastilha presente, disco limpo, teste a 10 km/h.
3.  **C — Chain (corrente):** limpa, lubrificada, sem elo travado; marcha engatada.
4.  **D — Display e bateria:** carga suficiente, conector firme, sem código de erro, luzes funcionando.
5.  **E — Eixos e parafusos:** rodas presas, guidão e selim sem folga, bagageiro firme.

### 13.10 Quando procurar assistência

- erro que aparece com bateria carregada e some e volta sozinho;
- motor corta em subida leve, mesmo com carga;
- painel reinicia ou apaga em movimento;
- cheiro de queimado perto do controlador;
- bateria esquenta muito durante a carga;
- E07/E09 repetidos;
- folga no cubo do motor, raio quebrado recorrente ou quadro com trinca.

Não abra a bateria nem o controlador sem experiência: ambos trabalham com energia capaz de causar acidentes graves.


---


<a id="cap14"></a>

## 14. Autonomia: como aumentar de verdade

Autonomia não é um número mágico do anúncio: é energia dividida por consumo. Você pode aumentar a energia (bateria maior) ou reduzir o consumo (velocidade, pressão, peso, rota). A segunda opção é gratuita e quase sempre subestimada.

<a id="s14-1"></a>

### 14.1 A conta que importa: Wh por quilômetro

Uma bateria de 48 V 15,6 Ah tem **748,8 Wh**. Se a bike consome 25 Wh/km, a autonomia teórica é 748,8 ÷ 25 ≈ **30 km**. Se consome 15 Wh/km, sobe para ~50 km. Tudo o mais é consequência disso.

| Cenário | Consumo | 15,6 Ah (749 Wh) | 20 Ah (960 Wh) | 30 Ah (1.440 Wh) |
|----|----|----|----|----|
| **25 km/h · PAS 1 · pedalando** | 12–15 Wh/km | 50–62 km | 64–80 km | 96–120 km* |
| **32 km/h · PAS 2 · pedalando** | 14–16,5 Wh/km | 45–54 km | 58–69 km | 87–103 km |
| **32 km/h · acelerador** | 18–22 Wh/km | 34–42 km | 44–53 km | 65–80 km |
| **40 km/h · misto** | 20–26 Wh/km | 29–37 km | 37–48 km | 55–72 km |
| **48 km/h · misto** | 23–30 Wh/km | 25–32 km | 30–40 km | 48–63 km* |
| **Com garupa** | +25–35% | −25–35% | −25–35% | −25–35% |

Consumo típico e autonomia estimada para piloto de 70–80 kg, plano, pneus calibrados. Valores arredondados; vento, subida e temperatura mudam o resultado. *Coluna 30 Ah: cenário hipotético, pois 30 Ah não é versão oficial confirmada da V9 Max. Para a V9 Max S (2 × 20 Ah, 1.920 Wh), use 2 × os valores da coluna de 960 Wh: ~116–138 km a 32 km/h/PAS 2, teóricos; a 48 km/h, pela conta direta de 23–30 Wh/km, ~64–83 km.

> **Versões de fábrica confirmadas:** bateria única de 15,6 Ah (748,8 Wh), bateria única de 20 Ah (960 Wh) e V9 Max S com 2 × 20 Ah (40 Ah, 1.920 Wh). O pack de 30 Ah (1.440 Wh) é hipótese de upgrade, não versão oficial confirmada.

```mermaid
flowchart TD
    A["Quero mais autonomia"] --> B{"Qual caminho?"}
    B -->|"Custo zero"| C["Reduzir consumo: PAS 1–2, 25–32 km/h, pneus calibrados"]
    B -->|"Mais energia"| D{"Aceita segunda bateria?"}
    D -->|"Não"| E["Bateria única de 20 Ah de fábrica ou pack compatível confirmado"]
    D -->|"Sim"| F["Segunda bateria com troca (não em paralelo)"]
    B -->|"Trocar de bike"| G["V9 Max S (2 × 20 Ah) ou alternativa ≥960 Wh"]
```

> **Por que 48 km/h castiga tanto**
>
> O arrasto aerodinâmico cresce com o quadrado da velocidade. De 32 para 48 km/h, a resistência do ar aumenta cerca de **2,25 vezes**. O motor paga essa conta com corrente; a bateria paga com autonomia. Não é defeito da V9 Max — é física.

### 14.2 Meça a sua autonomia real

Não confie em “achismo de painel”. Faça um teste simples e repetível:

1.  **Carregue até 100%** e deixe a bateria estabilizar por 30 minutos.
2.  **Escolha um trajeto plano de 5–10 km,** sem semáforos demais, e anote a temperatura e o vento.
3.  **Zere o TRIP** e mantenha PAS e velocidade constantes (ex.: PAS 2, 30 km/h).
4.  **No fim,** anote km rodados e a queda percentual da bateria (ou a tensão inicial e final).
5.  **Calcule:** Wh/km ≈ (Wh totais × % consumida) ÷ km rodados.
6.  **Repita 3 vezes** em dias parecidos. A média é a sua linha de base; qualquer mudança de peça ou hábito pode ser comparada a ela.

> **Exemplo prático**
>
> Bateria de 748,8 Wh, 10 km rodados, 20% consumidos → 748,8 × 0,20 = 149,8 Wh ÷ 10 km = **15 Wh/km**. Nesse ritmo, a autonomia total seria ~50 km. Se o mesmo trajeto consumir 30%, o consumo subiu para 22,5 Wh/km e a autonomia caiu para ~33 km.

### 14.3 As 13 alavancas da autonomia

Em ordem de impacto real. As três primeiras valem mais que todas as outras juntas.

1.  **Velocidade.** É a alavanca nº 1. O arrasto cresce com o quadrado da velocidade: 48 km/h exige ~2,25× mais força que 32 km/h. Se você quer autonomia, ande 25–32 km/h mesmo com a bike liberada.
2.  **Nível de PAS.** PAS 1–2 no plano; 3 em fluxo; 4–5 só em subida ou ultrapassagem. O PAS é o “quanto” de motor; a velocidade é o “quanto” de vento.
3.  **Pedalar de verdade.** O sensor é de cadência: pedalar em PAS baixo reduz a corrente do motor. Girar o pedal sem força ajuda menos que pedalar com ritmo.
4.  **Arrancar com as pernas.** Os primeiros metros são o pior momento de consumo — pico de corrente. Saia pedalando, engate a 7ª e só depois abra o punho.
5.  **Pressão dos pneus.** 20–24 PSI no asfalto; 18–20 em terra. Pneu murcho é o maior ladrão silencioso. Nunca ultrapasse o limite da lateral.
6.  **Peso total.** Cada 10 kg extras custam. Garupa, mochila, compras e bagageiro entram na conta.
7.  **Rota.** Menos semáforos, menos arrancadas, menos ladeiras. Um caminho plano e liso pode valer 10–15%.
8.  **Temperatura.** Bateria de lítio rende mais entre 20–25 °C. No frio, guarde dentro de casa e saia com ela aquecida.
9.  **Freios e rolamentos.** Roda girando livre, pastilha sem arrasto. Um freio encostado rouba mais que qualquer ajuste de painel.
10. **Corrente e relação.** Corrente limpa e lubrificada; marcha correta. A 7ª no plano reduz a cadência e ajuda a manter o ritmo.
11. **Carga da bateria.** 100% antes de longão; 80–90% no dia a dia; não deixe abaixo de 20% com frequência. Para guardar, ~40–50%.
12. **Piloto automático.** Só em reta longa e vazia. Em trânsito, ele mantém velocidade alta e gasta mais; cancele no freio.
13. **Disciplina no desbloqueio.** A 48 km/h você está no pior cenário de consumo. Use o modo liberado para ultrapassagens e trechos curtos; para o longão, abaixe o ritmo.

### 14.4 Protocolo de máxima autonomia

Para um trajeto longo na sua V9 Max desbloqueada, siga esta sequência:

1.  **Prepare a bike:** 22 PSI no asfalto, corrente limpa, freios sem arrasto, rodas girando livres.
2.  **Carregue a 100%** e deixe a bateria à temperatura ambiente. Evite sair com a bateria gelada.
3.  **Zere o TRIP** e planeje a rota com menos subidas e semáforos.
4.  **Comece no PAS 1, 7ª marcha, pedalando.** O motor entra como apoio, não como tração.
5.  **Mantenha 25–32 km/h.** Em subida, PAS 2; no plano, volte a 1. Use o punho só para manter o embalo, não para arrancar.
6.  **Monitore o VOL:** 48–49 V é metade; 43 V é reserva; abaixo de 42 V, volte.
7.  **Registre km, temperatura e ritmo.** Em três ou quatro ciclos você terá a sua própria tabela de autonomia.
8.  **Recarregue** até 80–90% se for usar no dia seguinte; 100% só antes de um longão.

### 14.5 Mitos de autonomia

| Mito | Realidade |
|----|----|
| **“PAS 0 + acelerador economiza.”** | Falso. O acelerador faz o motor trabalhar sozinho; o consumo por km sobe. PAS 0 com o punho solto e pedalando é consumo zero, mas aí você é o motor. |
| **“Cruise control economiza.”** | Só em reta longa e constante. Em trânsito, ele mantém velocidade alta e gasta mais. |
| **“Pneu no máximo economiza.”** | Rola melhor, mas perde aderência e conforto. Em fat bike, 20–24 PSI é o equilíbrio para asfalto. |
| **“Desbloquear aumenta a autonomia.”** | Falso. Aumenta a velocidade e o consumo. A autonomia cai 25–35% no uso a 48 km/h. |
| **“Pedalar na 7ª a 48 km/h faz o motor gastar menos.”** | O motor ainda faz a maior parte do trabalho; a economia é pequena. O ganho grande está em baixar a velocidade. |
| **“O painel recalibra a bateria.”** | Não existe essa função no H6C-2 da V9 Max. Use o VOL e as barras como estimativa. |
| **“Tem freio regenerativo.”** | A V9 Max não tem regeneração. Não conte com energia de volta nas descidas. |
| **“20 Ah faz 60 km a 48 km/h.”** | Dificilmente. A 48 km/h, o realista é 30–40 km com 20 Ah e 25–32 km com 15,6 Ah. |
| **“Bateria maior é só encaixar.”** | Não. Precisa caber no berço, ter o mesmo conector, BMS compatível e carregador adequado. Meça antes. |
| **“Duas baterias em paralelo dobram a autonomia sem risco.”** | Dobram a energia, mas exigem mesmo estado de carga, fusíveis e projeto. Leigo deve usar troca, não paralelo. |

### 14.6 Aumentar autonomia com hardware: o que realmente funciona

| Mudança | Ganho | Custo | Risco / observação |
|----|----|----|----|
| **Andar 25–32 km/h** | +40–70% | R\$ 0 | Nenhum. Melhor relação custo-benefício que existe. |
| **Calibrar pneus e limpar corrente** | +3–8% | R\$ 0 | Nenhum. Faça semanalmente. |
| **Bateria 20 Ah** | +28% | R\$ 1.400–1.700 | Existe versão de fábrica de 20 Ah; troca na 15,6 Ah é [NÃO CONFIRMADO]. Confirme berço, conector e BMS. |
| **Bateria 30 Ah** | +92% | R\$ 2.000–2.500 | **Hipotética:** não é versão oficial confirmada. Só com berço, BMS e garantia verificados. |
| **2ª bateria com troca** | +100% | R\$ 1.400–2.500 | É o arranjo da V9 Max S (2 × 20 Ah); transporte seguro e troca; não conecta as duas juntas. |
| **2ª bateria em paralelo** | +100% | \+ cabos/isolador | Risco elétrico real; só com projeto e fusíveis. |
| **Pneu mais liso/estreito** | +5–10% | R\$ 200–400 | Perde conforto/aderência; confirme compatibilidade do aro. |
| **Postura mais aerodinâmica** | +3–8% | R\$ 0 | Menos conforto; não compensa em cidade. |
| **Reduzir 10 kg de carga** | +1–3% | R\$ 0 | Marginal, mas soma com o resto. |
| **Controlador “mais forte”** | 0% (ou menos) | R\$ 300–600 | Aumenta consumo e calor; não aumenta energia disponível. |
| **Painel solar portátil** | ~0% | R\$ 800+ | Painel grande demais para a bike; inviável no dia a dia. |

Ganho estimado e risco. Custos de dezembro/2026, variáveis por loja e região.

<a id="s14-7"></a>

### 14.7 Bateria maior: o que cabe e o que muda

Antes de comprar 20 Ah ou 30 Ah, responda a cinco perguntas:

1.  **Espaço:** meça o berço (comprimento × largura × altura) e compare com as dimensões da bateria nova. Células 21700 deixam o pack mais largo.
2.  **Tensão:** tem de ser 48 V (13S). 52 V ou 60 V não são compatíveis com motor/controlador/display de fábrica.
3.  **Conector:** mesmo plugue (XLR, Anderson, lâmina etc.) ou adaptador soldado com isolamento e fusível. Conexão frouxa derrete.
4.  **BMS:** corrente contínua ≥30 A para 1000 W; idealmente com balanceamento e proteção térmica.
5.  **Carregador:** o original de 54,6 V/2 A serve, mas leva 10–11 h para 20 Ah e ~15 h para 30 Ah. Carregador mais forte só se o pack suportar.

**O que a pesquisa mostra sobre a troca 15,6 → 20 Ah:** é **[NÃO CONFIRMADO]**. Existe V9 Max de fábrica com uma bateria de 20 Ah (960 Wh) e a V9 Max S usa duas de 20 Ah; não há relato público confiável de proprietário que tenha trocado 15,6 → 20 Ah numa V9 Max comum. Packs de 20 Ah de 5 pinos vendidos no mercado declaram compatibilidade, mas encaixe no berço, conector, BMS e controle precisam ser verificados por vendedor/oficina. O caminho mais seguro é comprar a versão de 20 Ah de fábrica, uma V9 Max S ou usar segunda bateria com troca (14.8).

> **Garantia e seguro**
>
> Trocar a bateria por modelo não original pode anular a garantia da bike e do pack. Se a bike for financiada ou segurada, confirme as condições antes. Guarde nota fiscal e especificações da bateria nova — isso ajuda em caso de sinistro.

### 14.8 Duas baterias: troca versus paralelo

A forma mais segura de dobrar a autonomia é **trocar** a bateria quando a primeira acaba. Você carrega a reserva na mochila ou no bagageiro, desliga a bike, desconecta a primeira e conecta a segunda. Não há corrente circulando entre packs.

O **paralelo** só faz sentido se as duas baterias forem idênticas (tensão, química, capacidade e idade), estiverem no mesmo estado de carga e cada uma tiver seu próprio fusível. Mesmo assim, uma pode desarmar antes da outra e o controlador passa a puxar tudo de um pack só. Um isolador/diodo de dupla bateria resolve parte do problema, mas adiciona queda de tensão e custo.

> **Nunca faça**
>
> Não conecte duas baterias em paralelo “só para testar”. Se uma estiver em 54 V e a outra em 46 V, a diferença de potencial empurra dezenas de amperes de uma para a outra — calor, derretimento de conector e risco de incêndio. Não misture chumbo com lítio, nem 48 V com 52 V.

### 14.9 Custo por quilômetro

Carregar a V9 Max é barato. Uma carga completa de 748,8 Wh consome ~0,75 kWh; a R\$ 0,90/kWh, dá cerca de **R\$ 0,67** por carga. Se a autonomia for 30 km, o custo de energia é ~R\$ 0,022/km.

| Item | Conta |
|----|----|
| **Energia por km** | ~R\$ 0,02 (a R\$ 0,90/kWh e 30 km por carga) |
| **Bateria por km** | Bateria de R\$ 1.500, 500 ciclos, 50 km/ciclo → ~R\$ 0,06/km |
| **Manutenção** | Corrente, pastilha, pneu e revisão: ~R\$ 0,03–0,08/km conforme o uso |
| **Total aproximado** | R\$ 0,10–0,15/km — bem abaixo de carro (R\$ 0,60–1,00/km) |

### 14.10 Quando não vale a pena

- **Você quer 60 km a 48 km/h.** Para isso, precisa de 30 Ah ou mais e ainda assim em cenário favorável. A conta não fecha com 15,6 Ah.
- **A garantia é prioridade.** Qualquer troca de bateria/controlador pode anular. Espere o fim da garantia ou aceite o risco.
- **Você não tem onde carregar com segurança.** Bateria maior não resolve falta de tomada adequada.
- **O peso já é problema.** 42–46 kg + bateria extra + carga pode passar do que você consegue manusear.
- **O uso é legal e urbano.** Se você roda a 32 km/h e recarrega em casa, o ganho de uma bateria enorme pode não pagar o custo.


---


<a id="cap15"></a>

## 15. Diagnóstico: códigos e sintomas

O painel é o melhor instrumento de diagnóstico que você tem à mão — desde que você saiba interpretar o que ele mostra. Comece pelo código, depois pelo sintoma, e só então abra a ferramenta.

<a id="s15-1"></a>

### 15.1 Códigos de erro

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

### 15.2 Tabela de sintomas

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

### 15.3 Triagem na rua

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

### 15.4 Pare de rodar quando…

- o freio não corta o motor ou a manete encosta no guidão;
- o acelerador não volta sozinho;
- há cheiro de queimado, fumaça ou calor anormal na bateria/controlador;
- a roda trava, o quadro trinca ou o eixo do motor tem folga;
- a bateria inchou ou o carregador não completa a carga;
- o display apaga em movimento repetidamente.

Nesses casos, o custo de parar é infinitamente menor que o de insistir. Chame reboque ou transporte a bike; não “volte devagar” com falha de freio ou bateria.


---


<a id="cap16"></a>

## 16. Ajustes recomendados

Não existe uma configuração “certa” para todo mundo. Existe a configuração certa para o seu uso — e a consciência das consequências de cada escolha.

### 16.1 Perfis prontos

| Perfil | P01 | P03 | P05 | P06 | P08 | Para quem |
|----|----|----|----|----|----|----|
| **Urbano legal** | 0 | 0 | 0 | 2 | 0 | Uso diário em via pública, dentro do limite de 32 km/h |
| **Econômico** | 0 | 0 | 1 | 0 | 1 | Pedalar mais, gastar menos, trajetos longos |
| **Iniciante** | 0 | 0 | 1 | 2 | 1 | Quem está aprendendo e quer evitar arrancadas bruscas |
| **Chuva / piso escorregadio** | 0 | 0 | 1 | 2 | 1 | Menos potência, sem cruise, partida assistida |
| **Off-road particular** | 0 | 1 | 0 | 2 | 0 | Trilhas e terrenos fechados, fora do trânsito |

Combinações sugeridas. Ajuste o P03 apenas se for rodar em área privada.

> **Leia antes de copiar**
>
> O perfil “off-road particular” libera a velocidade. Ele não deve ser usado em vias públicas do Brasil. A escolha e a responsabilidade são do condutor; este guia não incentiva o descumprimento da legislação.

### 16.2 Configuração de fábrica

Se você se perdeu nos ajustes, estes são os valores de referência da V9 Max:

| Parâmetro            | Padrão de fábrica      |
|----------------------|------------------------|
| **P01**              | 0 (km/h)               |
| **P03**              | 0 (limitada a 32 km/h) |
| **P05**              | 0 (partida do zero)    |
| **P06**              | 2 (pedal + acelerador) |
| **P08**              | 0 (cruise ligado)      |
| **Senha de ignição** | 0000                   |
| **Cartões NFC**      | 2 vinculados           |

### 16.3 Depois de qualquer mudança

1.  **Desligue e religue** a bike para confirmar que o valor foi salvo.
2.  **Teste com a roda livre** antes de sair: PAS, acelerador, corte de freio.
3.  **Faça um trecho curto** em local seguro e sinta a resposta.
4.  **Confira as leituras:** velocidade, VOL e ausência de erro.
5.  **Anote** o que mudou, para poder voltar atrás.


---


<a id="cap17"></a>

## 17. Alternativas à V9 Max e decisão de compra

A V9 Max não é a única 1000 W do mercado brasileiro — e, em dezembro de 2026, também não é a mais barata. Este capítulo organiza o que existe na mesma faixa, o que muda de verdade e como decidir sem cair em número de folheto.

### 17.1 O que a V9 Max entrega

Ela se posiciona como uma **fat bike elétrica urbana de 1000 W**, com bateria removível, freios hidráulicos, alarme, NFC e uma estética de “moto elétrica sem placa”. Os pontos fortes são a suspensão traseira dupla, o conforto dos pneus 20 × 4,0 e o pacote de segurança (alarme + NFC + trava). Os pontos fracos são o peso (42 kg), a autonomia real a 48 km/h (25–32 km) e o fato de o acelerador a tirar da categoria “bicicleta elétrica” aos olhos da norma.

### 17.2 Mercado na mesma faixa (dezembro/2026)

| Modelo | Motor / bateria | Autonomia anunciada | Preço aprox. | Observação |
|----|----|----|----|----|
| **V9 Max 1000 W** | 1000 W · 48 V 15,6 Ah (748,8 Wh) ou 20 Ah (960 Wh) | 60 km (ideal) | R\$ 6.929–7.999 | Referência; 42 kg no anúncio (~46 kg em relato); hidráulico; NFC/alarme |
| **Gowind / Ouxi V20 Ultra** | 1000 W · 48 V 30 Ah (1.440 Wh) | ~70–80 km | R\$ 8.649 | Quase o dobro de energia; melhor para longão; mais pesada |
| **V20 Pro** | 1000 W · 48 V 15,6 Ah | ~60 km (ideal) | R\$ 6.500–7.500 | Pacote parecido com a V9 Max; confira suspensão e freio |
| **Laf Scooter 1000 W** | 1000 W · 48 V 18 Ah | 60 km | R\$ 7.299 | Estilo scooter; confira pedal e posição de pilotagem |
| **Nado K3** | 750 W · 48 V 20 Ah | ~50–60 km | R\$ 5.498 | Mais barata; menos potência; aro 20 |
| **Honeywhale K6S** | 1000 W · 48 V | 65 km | R\$ 6.498 | Concorrente direta; confira capacidade real da bateria |
| **Amyet V8 Max** | 48 V · 1000 W (versão) | ~60 km | R\$ 6.500 | Freios a disco duplos; confira bateria e garantia |
| **Street S 1000 W** | 1000 W · duas baterias | ~80–100 km | R\$ 7.907 | Proposta de longa distância; confirme se as duas vêm inclusas |
| **GT73 Pro** | 3000 W de pico · 60 V 18 Ah dupla (2.160 Wh) | 140 km punho / até 270 km PAS ideal [DECLARADO] | R\$ 12.599 | Moto elétrica off-road; acima de ciclomotor (fora do limite de 50 km/h); velocidade máxima [NÃO CONFIRMADO] |

Preços e especificações consultados em 19/12/2026 em anúncios do Mercado Livre, páginas oficiais e comparativos independentes. Variam por cupom, região e disponibilidade; `[DECLARADO]` = informado pelo vendedor/fabricante, não medido. Confira antes de comprar.

> **Número de folheto não é teste**
>
> “60 km”, “65 km”, “80 km” são cenários de laboratório ou de PAS baixo. Compare pelo **Wh** da bateria e pelo **peso** da bike; depois desconte 25–40% para uso real a 32–48 km/h. Uma 30 Ah (1.440 Wh) tem quase o dobro de energia de uma 15,6 Ah (749 Wh) — isso é fato; a autonomia exata depende do uso.

<a id="s17-2-1"></a>

### 17.2.1 Upgrades no estilo V9 Max: bateria única, subida e qualidade

Para o seu objetivo — manter o estilo *fat/dirt*, mais autonomia e força em subidas íngremes, freios hidráulicos e suspensão de qualidade —, o levantamento de mercado de dezembro/2026 destaca as opções abaixo. Marcadores: `[DECLARADO]` = especificação de vendedor/fabricante; `[NÃO CONFIRMADO]` = divergência ou ausência de fonte confiável. Preços e disponibilidade podem ter mudado; confirme antes de comprar.

| Modelo | Bateria / motor | Freio e suspensão | Leitura crítica |
|----|----|----|----|
| **OUXI GT16** | 48 V 20 Ah (960 Wh) · 1000 W; 46 kg [DECLARADO] | Hidráulico, disco 200 mm · suspensão completa; quadro de aço | **Melhor equilíbrio geral** no perfil: +28% de energia, freio robusto e suspensão dupla. Divergência de pneu em listagens (16 × 3,0 vs 20 × 3,0); declarado 32 km/h e 110 km em PAS / 70–85 km no elétrico; preço citado R\$ 9.210. Não está claro se substitui a V9 Max a 48 km/h sem desbloqueio. |
| **Amyet G60** | 960 Wh · pico 1500 W [DECLARADO] | Hidráulico · suspensão dupla | Boa alternativa direta; pico de potência ajuda em arrancada e subida, mas o consumo sobe. Confirme a versão e o BMS. |
| **HDJ G60** | 48 V 15 Ah (720 Wh) oficial [VERIFICADO]; algumas listagens de 20 Ah [DECLARADO] | Hidráulico · suspensão dupla | **Não presuma 960 Wh:** a ficha oficial consultada indica 15 Ah/720 Wh. Alguns anúncios dizem 20 Ah; peça a especificação da versão vendida. |
| **Konnan Thunder** | 48 V 18,2 Ah (873,6 Wh) · 1000 W [DECLARADO] | Hidráulico, disco 160 mm · suspensão dianteira e traseira | Força em subidas por motor de cubo e pneus 20 × 4,0. Autonomia declarada de 40–60 km; carregador 54,6 V/2 A, 9–10 h; 32 km/h e 25° de ordem. Teste em aclive real. |
| **Honeywhale MT4** | 48 V 20,8 Ah (998,4 Wh) · motor central 2000 W [DECLARADO] | Hidráulico · suspensão dupla; 51 kg; IPX4 | Tração central e inclinação declarada de 30°; autonomia declarada ~50 km. **Excede os limites legais:** 55 km/h e 2000 W passam de bicicleta/autopropelido e do teto de 50 km/h do ciclomotor; 51 kg e carga máxima 120 kg são trade-offs. |
| **GT73 Pro** | 60 V 18 Ah dupla (2.160 Wh) · pico 3000 W [DECLARADO] | Hidráulico · suspensão completa | Maior energia declarada do grupo, mas é **bateria dupla**, moto elétrica off-road. Velocidade máxima [NÃO CONFIRMADO] (anúncio internacional cita ~50 mph); acima de 50 km/h não é ciclomotor. Sai do critério de bateria única. |
| **Audax Furion+** | 1.170 Wh = Shimano 630 Wh + extensor 540 Wh [DECLARADO] | Carbono, suspensão completa, aro 29" · Shimano EP6 pico 500 W / EP8 pico 600 W; 85 Nm | Maior capacidade do nicho com extensor e assistência de fábrica; proposta mais MTB/estrada e menos *fat* urbana. Verifique autonomia real com extensor e suporte. |
| **Caloi E-Vibe Lift/Peak · Trek Rail+** | Conferir Wh por versão | Conjuntos de fábrica | Qualidade, suporte e assistência superiores; proposta menos “fat bike” e autonomia declarada menor. Entram se garantia pesar mais que autonomia. |

Alternativas no perfil “estilo V9 Max com bateria única” e upgrades adjacentes. Autonomia declarada não é teste; desconfie de números ideais.

> **Antes de pagar por qualquer upgrade**
>
> Peça ao vendedor a **capacidade real (Wh) e o tipo de célula**, a **corrente do BMS**, o **pico do controlador**, a **marca do freio** e se a suspensão é regulável. Teste numa ladeira íngreme: motor de cubo forte e motor central se comportam diferente. “Faz 150 km” sem Wh, PAS e velocidade é folheto. Confira a classificação legal: 55 km/h ou 2000 W já não são ciclomotor.

### 17.3 Como comparar sem se enganar

| Critério | O que olhar |
|----|----|
| **Energia (Wh)** | Tensão × Ah. É o que define autonomia; “Ah” sozinho engana quando a tensão muda. |
| **Potência (W)** | 1000 W é o teto para autopropelido/bicicleta elétrica. Acima disso, só pode ser ciclomotor se o motor for ≤4 kW e a velocidade ≤50 km/h; acima disso, é moto/motoneta/triciclo. |
| **Peso** | 42 kg já é difícil de levantar. Acima de 45 kg, transporte e garagem viram problema. |
| **Freios** | Disco hidráulico \> disco mecânico \> V-brake. A 48 km/h, hidráulico não é luxo. |
| **Suspensão** | Dupla traseira ajuda em buraco; garfo suspenso ajuda no pulso. Confira curso e regulagem. |
| **Bateria removível** | Essencial para carregar em apartamento. Confira chave, conector e disponibilidade de reposição. |
| **Torque em subida** | Não olhe só W nominais: pico do controlador, motor de cubo vs central e as marchas definem a subida. Teste numa ladeira real; bateria maior não compensa motor fraco. |
| **Pneus** | 20 × 4,0 é confortável e pesado; 20 × 3,0 rola mais e sofre mais com buraco. Confira oferta de reposição. |
| **NFC/alarme** | Útil, mas não substitui trava física. Confira se o alarme tem controle e sensibilidade ajustável. |
| **Garantia e peças** | Quem conserta? Tem bateria de reposição no Brasil? Assistência na sua cidade? |

### 17.4 Checklist de compra (nova)

1.  **Meça a bateria:** confirme tensão (48 V), capacidade real (Ah/Wh), BMS e se é removível.
2.  **Pese a bike** ou confirme o peso com bateria. 42 kg é o número do anúncio e ~46 kg foi relatado por proprietário; desconfie de “25 kg” em anúncio de fat 1000 W.
3.  **Teste os freios** a 10–15 km/h: manete firme, sem ruído metálico, sem encostar no guidão.
4.  **Teste o acelerador:** tem de voltar sozinho e cortar ao frear.
5.  **Confira o display:** sem código de erro, VOL coerente, NFC funcionando, senha padrão documentada.
6.  **Verifique o quadro:** soldas, trincas, pintura bolhada, parafusos espanados.
7.  **Peça nota fiscal e garantia por escrito;** confirme quem é o importador e onde há assistência.
8.  **Confirme as medidas legais:** largura ≤70 cm e entre-eixos ≤130 cm se você quer autopropelido; caso contrário, pode ser ciclomotor.

### 17.5 Usado: o que evitar

- **Bateria sem histórico:** peça a tensão em 100% e o tempo de autonomia atual. Bateria velha é o maior custo escondido.
- **Bike com menos de 1 ano e “pouco uso”,** mas pneus quadrados e corrente seca: sinal de uso intenso ou abandono.
- **Quadro com trinca, solda refeita ou amassado:** não compre. Alumínio não perdoa.
- **Motor com folga ou ruído de raspagem:** pode ser rolamento ou engrenagem; conserto caro.
- **Fiação cortada, fita isolante por todo lado, fusível “de arame”:** risco de incêndio.
- **Sem nota fiscal/numero de série:** dificulta seguro, peça e prova de origem.
- **Preço muito abaixo do mercado:** bateria no fim da vida ou bike de leilão/roubo. Confira procedência.

### 17.6 Upgrade ou trocar de bike?

| Sua necessidade | Melhor caminho |
|----|----|
| **Mais autonomia, mesma bike** | Segunda bateria com troca dobra a energia sem risco de paralelo (é o arranjo da V9 Max S). Bateria única de 20 Ah de fábrica existe; a troca 15,6 → 20 Ah é [NÃO CONFIRMADO] — confirme berço, conector e BMS. 30 Ah é hipótese não confirmada. |
| **Mais velocidade (acima de 48 km/h)** | Trocar de veículo e assumir categoria ciclomotor/moto. A V9 Max não foi projetada para isso. |
| **Menos peso para transporte** | Trocar por bike mais leve (aro 26, quadro rígido, bateria menor). A V9 Max é pesada por projeto. |
| **Conforto em buraco** | Pressão certa + suspensão regulada. Se ainda doer, bike com mais curso. |
| **Conformidade legal** | Manter 32 km/h e medir largura/entre-eixos; ou registrar como ciclomotor se optar por 48 km/h (≤4 kW e ≤50 km/h). |
| **Uso com garupa frequente** | Bike com quadro/rodas para carga; a V9 Max aguenta 150 kg, mas sofre. |

### 17.7 Veredito para o seu perfil

Perfil considerado: V9 Max desbloqueada a até 48 km/h, uso urbano em Santo André/SP com subidas íngremes de volta para casa, preferência por **bateria única**, valorizando freios hidráulicos, suspensão e qualidade geral — e sem trocar de estilo *fat/dirt*. Todos os dados são declarados por vendedores/fabricantes em dez/2026; confirme preço, versão e assistência.

- **Upgrade mais equilibrado no estilo:** **OUXI GT16** — 960 Wh em bateria única, freio hidráulico com disco de 200 mm, suspensão completa e quadro de aço (46 kg declarados). É o pacote que mais atende “mais autonomia + subida + qualidade” sem partir para bateria dupla; verifique a divergência de pneu 16 × 3,0 vs 20 × 3,0 e a velocidade real (declarada 32 km/h).
- **Alternativa direta:** **Amyet G60** (960 Wh, pico 1500 W declarado, suspensão dupla). Para **força de subida**, **Konnan Thunder** (873,6 Wh, 1000 W, disco 160 mm) e **Honeywhale MT4** (motor central 2000 W, 998,4 Wh, inclinação declarada de 30°, ~50 km de autonomia) são as candidatas; a MT4, porém, está fora do limite de 50 km/h e do teto de potência de ciclomotor.
- **Cuidado com fichas:** **HDJ G60** aparece como 960 Wh em algumas listagens, mas a ficha oficial consultada indica 48 V 15 Ah (720 Wh). Só compare se a versão vendida for 20 Ah.
- **GT73 Pro:** maior energia do grupo (~2.160 Wh, bateria dupla, pico 3000 W), mas foge da preferência de bateria única, é moto off-road e a velocidade máxima não está confirmada. **V20 Ultra 30 Ah** (~R\$ 8.649) segue como comparação de maior alcance.
- **Audax Furion+:** 1.170 Wh com Shimano 630 Wh + extensor 540 Wh, EP6/EP8 e 85 Nm; é MTB de carbono, não *fat* urbana. Entra se qualidade e assistência valerem mais que o formato.
- **Trocar a bateria da V9 Max para 20 Ah:** [NÃO CONFIRMADO]. Existe versão de fábrica com uma 20 Ah; a V9 Max S usa duas 20 Ah (40 Ah). Não há relato público confiável de troca 15,6 → 20 Ah na V9 Max comum. Para mais autonomia com segurança, a **segunda bateria com troca** (14.8) é mais previsível; ou comprar a versão de fábrica adequada.
- **Se o foco é chegar aos 60 km de autonomia:** a V9 Max comum chega perto a 25–32 km/h com PAS 1–2 e pedalando; a versão de 20 Ah e a V9 Max S prolongam a faixa, mas a 48 km/h nenhuma 15,6 Ah entrega 60 km.
- **Antes de qualquer compra:** confirme preço, disponibilidade, assistência na Grande ABC, nota/garantia e teste em ladeira real. Especificações do levantamento são declaradas pelos vendedores.

---


<a id="cap18"></a>

## 18. Legislação e segurança

A V9 Max sai de fábrica a 32 km/h, mas tem acelerador de punho. Isso a coloca em uma categoria específica da Resolução CONTRAN 996/2023 — e a mudança para 48 km/h muda a categoria de novo. Entender a regra evita surpresa na fiscalização.

### 18.1 As três categorias da Resolução 996/2023

```mermaid
flowchart TD
    A["V9 Max com acelerador"] --> B{"Velocidade e medidas"}
    B -->|"≤32 km/h e medidas ok"| C["Autopropelido: sem placa; equipamentos do art. 3º"]
    B -->|"32–50 km/h"| D["Ciclomotor, se ≤4 kW e ≤50 km/h"]
    B -->|"Medidas fora do limite"| D
    D --> E["Registro, placa, licenciamento e CNH"]
    A -.->|"Sem acelerador, só pedal"| G["Bicicleta elétrica"]
```

| Categoria | Requisitos | Consequência |
|----|----|----|
| **Bicicleta elétrica** | 2 rodas; motor auxiliar ≤1000 W; **só pedal assistido**; **sem acelerador** ou variação manual; ≤32 km/h | Equiparada a bicicleta; sem registro/placa; equipamentos do art. 4º |
| **Autopropelido** | 1+ rodas; ≤1000 W; ≤32 km/h; largura ≤70 cm; entre-eixos ≤130 cm | Sem registro/placa; equipamentos do art. 3º; passageiro permitido se semelhante a bike com acelerador (§5º) |
| **Ciclomotor** | 2–3 rodas; motor elétrico ≤4 kW; ≤50 km/h | Registro, licenciamento, placa, CNH; equipamentos do CTB |

Resumo do art. 2º da Resolução CONTRAN nº 996/2023. Consulte o texto integral para interpretação oficial.

O ponto crítico: **acelerador sem pedal** não é bicicleta elétrica. Se a bike anda sem você pedalar, ela só continua dispensando placa se couber na definição de autopropelido — inclusive nas medidas. Acima de 32 km/h, **se o motor for ≤4 kW e a velocidade máxima ≤50 km/h**, pode ser enquadrada como ciclomotor (art. 2º, §6º); acima de 4 kW ou 50 km/h, sai do ciclomotor e entra em categoria de moto/motoneta/triciclo. A Res. 996/2023 entrou em vigor em 03/07/2023 (art. 22) e deu prazo até 31/12/2025 para inclusão no RENAVAM dos ciclomotores existentes sem CAT (art. 14).

<a id="s18-2"></a>

### 18.2 Onde a V9 Max se encaixa

| Configuração | Categoria provável | O que verificar |
|----|----|----|
| **De fábrica (32 km/h, com acelerador)** | Autopropelido, se as medidas couberem | Largura total ≤70 cm e entre-eixos ≤130 cm. Meça a sua unidade; fichas similares citam ~68,5 cm de largura. |
| **Desbloqueada (~48 km/h)** | Ciclomotor se ≤4 kW e ≤50 km/h | Acima de 32 km/h, exige registro, placa, licenciamento e CNH (categoria A ou ACC, conforme o caso). Acima de 4 kW/50 km/h, categoria superior (moto/motoneta/triciclo). |
| **Fora das medidas, mesmo a 32 km/h** | Ciclomotor | Se largura \>70 cm ou entre-eixos \>130 cm, não é autopropelido. |

> **Consequência prática**
>
> Pela definição literal da norma, a V9 Max com acelerador não é “bicicleta elétrica”. A 32 km/h, pode ser **autopropelido** se couber nas medidas (largura ≤70 cm, entre-eixos ≤130 cm). A ~48 km/h, sai do enquadramento de autopropelido e passa a **ciclomotor** — desde que o motor seja ≤4 kW e a velocidade máxima não passe de 50 km/h —, o que implica CNH (A ou ACC, conforme o caso), placa, licenciamento e IPVA. O anúncio que diz “não precisa de CNH” refere-se à configuração de fábrica. IPVA depende da legislação estadual; confirme em Sefaz-SP.

### 18.3 Equipamentos obrigatórios

- **Autopropelido (art. 3º):** indicador e/ou limitador eletrônico de velocidade; campainha; sinalização noturna dianteira, traseira e lateral.
- **Bicicleta elétrica (art. 4º):** os itens acima + espelho retrovisor esquerdo + pneus em condições mínimas + sinalização noturna nos pedais.
- **Ciclomotor:** equipamentos do CTB e regulamentação específica (farol, lanterna, setas, buzina, espelhos, pneus, freios etc.).

A V9 Max já traz farol de LED, setas e espelho esquerdo. Confirme a **campainha**: se o seu lote não tiver, instale — é exigência simples e barata. O limitador de velocidade existe (P03); manter o valor de fábrica é o que sustenta a categoria.

### 18.4 O que muda ao liberar o P03

| Aspecto | Limitada (32 km/h) | Liberada (~48 km/h) |
|----|----|----|
| **Categoria** | Autopropelido (se medidas ok) | Ciclomotor |
| **CNH** | Não exigida | Exigida (A ou ACC, conforme o caso); CNH B não habilita ciclomotor |
| **Placa / licenciamento** | Não exigidos | Exigidos |
| **IPVA** | Não incide | Conforme legislação estadual [NÃO CONFIRMADO para SP]; verifique na Sefaz-SP |
| **Capacete** | Recomendado | Obrigatório capacete de motociclista com viseira ou óculos de proteção; produto certificado pelo INMETRO é recomendável |
| **Autonomia** | Referência | 25–35% menor |
| **Garantia** | Preservada | Pode ser questionada |

### 18.5 Onde pode circular

- **Ciclovias, ciclofaixas e ciclorrotas:** respeite a velocidade máxima regulamentada pelo órgão de trânsito (art. 7º).
- **Autopropelido:** pode ser autorizado em áreas de pedestres a até 6 km/h, em ciclovias e em vias com limite de até 40 km/h (art. 9º). A autorização é do órgão com circunscrição sobre a via.
- **Vias de maior velocidade:** em rodovia ou via de 60 km/h+, a diferença de velocidade frente aos carros aumenta o risco; se optar por rodar desbloqueado, prefira vias locais, ciclorrotas e horários de menor fluxo.
- **Calçada:** não é via de circulação de bike; desmonte ou use ciclovia. Atravessar na faixa de pedestre, sim.

### 18.6 Cuidados de equipamento no dia a dia

Para posicionamento na via, cruzamentos, chuva, noite e o trajeto casa ↔ trabalho, veja o [capítulo 22](#cap22).

- **Capacete:** use sempre. O CTB (art. 54) exige capacete de motociclista com viseira ou óculos de proteção (e óculos para condutor e passageiro em motocicleta, motoneta, ciclomotor e triciclo); para 48 km/h, prefira modelo com proteção de queixo e certificação adequada (INMETRO é recomendável).
- **Freios:** disco hidráulico; teste antes de sair e troque pastilha antes do metal.
- **Pneus:** 20–24 PSI no asfalto, 18–20 em terra; pneu muito cheio perde conforto, muito vazio perde estabilidade e autonomia.
- **Garupa:** limite total de 150 kg (piloto + passageiro + carga). Ajuste a pressão e reduza o PAS com passageiro.
- **Carga:** prenda bem; peso alto no guidão compromete a direção.
- **Chuva:** reduza a velocidade, aumente a distância e evite faixas pintadas e tampas metálicas.
- **Noite:** farol ligado, roupas claras e refletores. As setas ajudam, mas não substituem o gesto.
- **Nunca** transporte crianças no colo ou em pé no banco.

### 18.7 Recarga segura

- Carregue em local ventilado, longe de cortinas, colchões e materiais inflamáveis.
- Não deixe carregando durante a madrugada sem supervisão, se puder evitar.
- Use o carregador original e tomada com aterramento.
- Desconecte quando o carregador indicar carga completa; não deixe “eternamente” na tomada.
- Se a bateria ou o carregador esquentarem demais, pare imediatamente.

### 18.8 Seguro, responsabilidade e fiscalização

- **Bicicleta elétrica e autopropelido:** não têm seguro obrigatório. A responsabilidade civil por dano a terceiros é sua; vale verificar cobertura em seguro residencial ou contratar seguro específico.
- **Ciclomotor:** entra no regime de veículo registrado; seguro e licenciamento seguem as regras estaduais.
- **Fiscalização:** a categoria é conferida por potência, velocidade, estrutura e presença de acelerador. A Res. 996/2023 entrou em vigor em 03/07/2023 (art. 22) e, para ciclomotores existentes sem CAT, o prazo de inclusão no RENAVAM foi até 31/12/2025 (art. 14); depois disso, circular sem regularização fica sujeito às sanções (art. 19). Bike desbloqueada pode ser autuada por falta de registro/emplacamento e recolhida.
- **Resumo informativo** da norma; para o caso concreto, consulte o órgão de trânsito com circunscrição sobre a via ou um advogado.


---


<a id="cap19"></a>

## 19. Perguntas frequentes

### O H6C-2 da V9 Max é o mesmo da V20 Pro?

O modelo de display é o mesmo, e o menu é muito parecido. Isso não significa firmware idêntico: cada lote pode ter pequenas diferenças de numeração e de funções habilitadas. Use este guia como referência, mas confirme na tela antes de alterar.

### Posso instalar o H6C-2 em outra bike?

Só se o controlador for UART2, o conector for de 5 pinos compatível e a tensão estiver entre 24 e 60 V. As funções de NFC e senha dependem do conjunto display/controlador; em outra bike, podem não existir.

### Qual é a diferença entre H6C e H6C-2?

O H6C é a geração anterior; o H6C-2 é a atual, com interface colorida e, na V9 Max, menu com senha e NFC. O P10 muda de função entre os dois: calibração de velocidade no H6C, cartões NFC no H6C-2.

### A senha 1111 é a senha da bike?

Não. 1111 é a senha de serviço que libera o P03 (limite de velocidade). A senha da bike é de quatro dígitos e vem 0000.

### Dá para ligar a bike pelo celular?

Na configuração padrão da V9 Max, não. Existem variantes do H6C-2 com Bluetooth e app, mas não é o caso documentado deste conjunto. O caminho oficial é cartão NFC ou senha.

### Quantos cartões posso cadastrar?

O kit traz dois. O contador do P10 mostra a quantidade vinculada; não há documentação de um limite maior. Para trocar, limpe todos e cadastre os novos.

### O painel mostra as setas?

Não. As setas são acionadas pelo bloco do guidão e não têm indicador no display da V9 Max. Confie no pisca e na sinalização da via.

### O que são VOL e CUR?

**VOL** é a tensão da bateria em volts; **CUR** é a corrente instantânea em amperes. O primeiro ajuda a medir a carga; o segundo mostra o esforço do motor.

### Por que a autonomia cai no frio?

Baterias de lítio perdem capacidade aparente em baixas temperaturas. Guarde a bateria em local aquecido antes de sair e evite acelerar forte nos primeiros minutos.

### Posso lavar a bike com mangueira?

Pode, com cuidado e sem jato direto no display, nos botões, no conector e na área do NFC. Nada de alta pressão. Seque bem depois.

### A bike ficou “bloqueada”. O que faço?

Primeiro descubra qual bloqueio é: se a tela não liga, é ignição — use cartão ou senha. Se liga mas corta em 32 km/h e o PAS vai só até 3, é o P03 — reabra o menu e ajuste. Veja o capítulo 3.

### Desbloquear a velocidade estraga a bike?

Não “estraga” por si só, mas aumenta o esforço de motor, controlador, freios e pneus, e reduz a autonomia. Se você optar por liberar, faça manutenção mais frequente e não use em via pública.

### O display é à prova d’água?

O fabricante declara IP67, mas isso não significa mergulhar nem lavar com jato. Trate como resistente à chuva, não como submersível.

### Como saber se a bateria está cheia?

Pelo VOL: 54,6 V é 100%; 42 V é praticamente vazio. As barras são uma estimativa e podem oscilar sob carga.

### Por que o acelerador não passa da velocidade do PAS?

Porque, em muitas unidades, o controlador limita o punho ao teto do nível de PAS selecionado. No PAS 1, o acelerador vai até o teto do PAS 1; no PAS 5, até o teto do PAS 5. Não é defeito. Para ir mais rápido sem pedalar, suba o PAS. O P06 escolhe a fonte (pedal, punho ou ambos), mas não desvincula o teto.

### A V9 Max desbloqueada faz os 60 km do anúncio?

Dificilmente. Os 60 km são cenário ideal (25 km/h, PAS baixo, plano). A 48 km/h, espere 25–32 km com 15,6 Ah e 30–40 km com 20 Ah; a V9 Max S (1.920 Wh) fica em ~64–83 km teóricos. Para chegar perto dos 60 km com 15,6 Ah, ande 25–32 km/h com PAS 1–2 e pedalando.

### PAS 0 com acelerador economiza?

Não. O PAS 0 desliga a assistência ao pedal, mas o acelerador pode continuar funcionando e faz o motor trabalhar sozinho — o consumo por km sobe. Para economizar, use PAS 1–2 e pedale; para consumo zero, PAS 0 sem punho.

### O PDF do Gemini serve como manual do painel?

Não. Ele acerta a parte conceitual (sensor de cadência, autonomia, voltagem), mas erra o mapa de menu da V9 Max: manda mexer em P10 achando que é modo de tração e em P08 achando que é limite de velocidade. Use a leitura crítica e o mapa deste guia.

### A V9 Max é bicicleta elétrica, autopropelido ou ciclomotor?

Depende da configuração. De fábrica (32 km/h) e com acelerador, ela não é “bicicleta elétrica” pela definição literal — é autopropelido, se a largura for ≤70 cm e o entre-eixos ≤130 cm. Com o P03 liberado (~48 km/h), sai do autopropelido e passa a ciclomotor, **se o motor for ≤4 kW e a velocidade máxima ≤50 km/h**, o que exige CNH, placa e licenciamento. Veja o capítulo 18.

### Posso instalar bateria de 20 Ah ou 30 Ah?

Existe V9 Max de fábrica com uma bateria de 20 Ah (960 Wh), e a V9 Max S usa duas de 20 Ah (40 Ah, 1.920 Wh). A troca 15,6 → 20 Ah numa V9 Max comum é **[NÃO CONFIRMADO]**: packs de 20 Ah de 5 pinos são anunciados como compatíveis, mas berço, conector e BMS precisam ser verificados. A bateria precisa ser 48 V, ter conector correto, BMS de pelo menos 30 A e caber no berço; o carregador original é 54,6 V. A garantia pode ser afetada. 20 Ah = +28%; 30 Ah (+92%) é hipótese não confirmada. Veja 14.7.

### Já tem relato de alguém que trocou a 15,6 Ah pela 20 Ah da V9 Max S?

Não foram localizados relatos públicos confiáveis de proprietários que tenham feito especificamente essa troca. A ausência de relatos e a existência de versões de fábrica diferentes (uma 20 Ah e a S com 2 × 20 Ah) exigem cautela: confirme berço, conector, BMS e controlador com vendedor ou oficina especializada antes de comprar. Para mais autonomia com segurança, a segunda bateria com troca é o caminho mais previsível.

### Vale trocar a V9 Max por uma OUXI GT16 ou similar para subir melhor?

Para o seu perfil (bateria única, subidas íngremes, freios hidráulicos e suspensão de qualidade), o levantamento destaca **OUXI GT16** (960 Wh, disco 200 mm, suspensão completa, 46 kg declarados), **Amyet G60** (960 Wh, pico 1500 W declarado) e, para torque em subida, **Konnan Thunder** (873,6 Wh, 1000 W, disco 160 mm) e **Honeywhale MT4** (motor central 2000 W, 998,4 Wh, mas 55 km/h e fora do limite de ciclomotor). O **HDJ G60** aparece como 960 Wh em listagens, porém a ficha oficial consultada indica 15 Ah/720 Wh. Confirme versão, preço, disponibilidade e assistência. Veja 17.2.1 e 17.7.

### Posso ligar duas baterias em paralelo?

Só com projeto: packs idênticos, mesmo estado de carga, fusíveis individuais e, idealmente, isolador para dupla bateria. Para uso comum, a troca de bateria é mais segura e dá o mesmo ganho de autonomia. Veja o capítulo 11.7.

### Quanto pesa a V9 Max?

O anúncio de referência informa 42 kg com bateria; um relato de proprietário cita ~46 kg. Há divergência entre lotes/versões [VARIA]; meça a sua se o peso importar para transporte. A carga máxima é 150 kg.

### Qual a pressão dos pneus?

20–24 PSI no asfalto, 18–20 PSI em terra e 24–28 PSI com garupa. Nunca ultrapasse o máximo da lateral do pneu. Calibre semanalmente.

### Preciso de CNH e placa?

Na configuração de fábrica (32 km/h, autopropelido), não. Desbloqueada (~48 km/h), sim, **desde que a bike permaneça em ≤4 kW e ≤50 km/h**: ela sai do autopropelido e pode ser enquadrada como ciclomotor, com registro, placa, licenciamento e CNH (A ou ACC; CNH B não habilita). O anúncio “sem CNH” vale para 32 km/h.

### Quanto custa carregar?

Uma carga completa de 748,8 Wh consome ~0,75 kWh. A R\$ 0,90/kWh, dá cerca de R\$ 0,67 por carga — ~R\$ 0,02/km se você faz 30 km. O custo dominante é a bateria e a manutenção, não a energia.

### Vale trocar a V9 Max por uma V20 Ultra?

Só se você precisa de autonomia muito maior ou quer uma 30 Ah (1.440 Wh, hipotética na V9 Max) sem mexer na bike. Para o uso a 48 km/h, uma bateria única de 20 Ah, a V9 Max S (2 × 20 Ah) ou uma segunda bateria com troca resolvem por menos. Veja o capítulo 17.

### Posso trocar o pneu 20 × 4,0 por um mais fino?

Só se o aro e o quadro permitirem. Pneu mais fino rola melhor no asfalto, mas perde conforto e proteção contra buraco. Confirme a compatibilidade do aro e recalibre o velocímetro se o perímetro mudar.

### O que fazer se a bateria inchar?

Pare de usar e de carregar imediatamente. Afaste a bateria de material inflamável, não tente abrir nem “reviver” e procure descarte/assistência especializada. Bateria inchada é risco de incêndio.

### O que fazer se o painel não liga de jeito nenhum?

Confira a chave da bateria, a carga, o conector de 5 pinos e o fusível (se houver). Se a bateria estiver cheia e o conector firme, procure assistência — não abra o display.


---


<a id="cap20"></a>

## 20. Glossário

| Termo | Significado |
|----|----|
| **PAS** | *Pedal Assist System*: assistência ao pedal, em níveis (0–5) |
| **ODO** | Odômetro total da bike |
| **TRIP** | Distância parcial de um trajeto |
| **VOL** | Tensão da bateria (volts) |
| **CUR** | Corrente instantânea (amperes) |
| **NFC** | *Near Field Communication*: tecnologia de aproximação usada no cartão de ignição |
| **UART2** | Protocolo serial de comunicação entre display e controlador |
| **Controlador** | Central eletrônica que aciona o motor e interpreta o display |
| **BMS** | *Battery Management System*: protege as células da bateria |
| **Sensor Hall** | Sensor no motor que informa posição e velocidade |
| **Corte de motor** | Desligamento automático do motor ao acionar o freio |
| **Cruise** | Piloto automático que mantém a velocidade |
| **IP67** | Proteção contra poeira e jatos de água; não é submersível |
| **Wh** | Watt-hora: energia da bateria (48 V × 15,6 Ah ≈ 748,8 Wh) |
| **Sag** | Queda momentânea de tensão sob carga |
| **Wh/km** | Consumo de energia por quilômetro; é o número que define autonomia |
| **13S6P** | Bateria com 13 células em série e 6 grupos em paralelo |
| **Motor hub** | Motor elétrico embutido no cubo da roda |
| **Cadência** | Rotações do pedal por minuto (rpm); o PAS lê o giro, não a força |
| **Torque** | Força de giro; a V9 Max não tem sensor de torque no pedal |
| **Rotor** | Disco de freio; não pode ter óleo nem graxa |
| **Pastilha** | Material de atrito que aperta o rotor; troca antes do metal |
| **Câmara de ar** | Bexiga interna do pneu; leve uma reserva 20 × 4,0 |
| **Catraca** | Conjunto de coroas traseiras; na V9 Max costuma ser de rosca |
| **Cassete** | Conjunto de coroas que desliza no freehub; não confundir com catraca |
| **Entre-eixos** | Distância entre os centros das rodas; limite legal de 130 cm no autopropelido |
| **Autopropelido** | Equipamento com motor ≤1000 W, ≤32 km/h, largura ≤70 cm e entre-eixos ≤130 cm |
| **Ciclomotor** | Veículo de 2–3 rodas, motor elétrico ≤4 kW e ≤50 km/h; exige registro e CNH |
| **CAT** | Certificado de Adequação à Legislação de Trânsito, exigido para registrar ciclomotor |
| **Renavam** | Registro Nacional de Veículos Automotores; base do licenciamento de ciclomotores |
| **IPVA** | Imposto sobre veículo automotor; pode incidir sobre ciclomotor conforme o estado, não sobre autopropelido |


---


<a id="cap21"></a>

## 21. Cartão de consulta rápida

A última página para imprimir e deixar na garagem. Só o essencial.

### Comandos

＋−→**entrar/sair do menu** (segurar)

⏻→**próxima leitura / parâmetro**

＋−→**alterar valor / PAS**

＋⏻→**trocar senha** (no P08, segurar)

⏻→**ligar/desligar** (segurar)

### Senhas e padrões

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

### A bike em 5 números

- **Peso:** 42 kg (anúncio) · ~46 kg (relato) [VARIA]
- **Carga:** 150 kg no total
- **Pneus:** 20 × 4,0 · 20–24 PSI
- **Baterias:** 15,6 Ah (748,8 Wh) · 20 Ah (960 Wh) · V9 Max S: 2 × 20 Ah (1.920 Wh)
- **A 48 km/h:** 25–32 km (15,6 Ah) · 30–40 km (20 Ah) · ~64–83 km (S)

### Antes de sair

- **Ar:** pressão com manômetro
- **Freio:** manete firme, teste a 10 km/h
- **Corrente:** limpa e lubrificada
- **Bateria:** carga e conector firme
- **Eixos:** rodas, guidão e selim presos
- **No trânsito:** farol ligado, 1,5–2 m de margem

### Erros

- **E06** bateria fraca
- **E07** motor
- **E08** acelerador
- **E09** controlador
- **E10/E11** comunicação

### Emergência

- **Não liga:** cartão → senha 0000 → chave da bateria → conector
- **Não anda:** P05/P06 → freio → PAS → erro na tela
- **Acelerador limitado:** suba o PAS (o punho respeita o teto do nível)
- **Sem NFC:** P10 limpa e recadastra
- **Esqueci a senha:** cartão → P08 → nova senha


---


<a id="cap22"></a>

## 22. Segurança no trânsito para deslocamento de trabalho

Santo André tem relevo acidentado, ruas estreitas, asfalto ruim e trânsito intenso de dia e à noite. Uma V9 Max desbloqueada a 48 km/h é rápida para o trânsito local — e invisível para quem não espera algo dessa velocidade entre carros. Este capítulo é prático: posicionamento, cruzamentos, chuva, noite e subidas, pensados para voltar inteiro do trabalho todos os dias.

### 22.1 Três princípios que substituem “decorar regra”

Ver

ser visto antes de precisar

Farol ligado, roupa clara ou refletiva à noite, seta antes da manobra e posição onde o motorista enxerga você pelo espelho. A regra é simples: **se você não vê o espelho do carro, o motorista não vê você**. Ponto cego é um quarto de porta fechada.

Prever

ser previsível, não educado demais

Ande em linha, sem zigue-zague, e sinalize toda mudança. Não “dê passagem” acenando quando está em ponto cego: o carro atrás pode achar que você continua. Previsibilidade vale mais que gentileza.

Margem

sempre um lugar para onde escapar

Mantenha 1,5–2 m de distância dos carros parados, uma faixa ou espaço ao lado e velocidade compatível com o trecho. A margem é o que transforma um susto em freada — em vez de queda.

> **A régua da distância**
>
> Distância de frenagem cresce com o quadrado da velocidade: a 48 km/h você precisa de mais que o dobro do espaço de uma bike a 32 km/h, e a V9 Max pesa 42–46 kg [VARIA]. **48 km/h não é “o dobro de 24 km/h”** em energia — é quase o quádruplo. Por isso, a velocidade que você usa é um contrato com a sua margem, não com a pressa.

### 22.2 Posicionamento por tipo de via

| Tipo de via | Onde se posicionar | O que vigiar |
|----|----|----|
| **Rua estreita sem ciclovia** | Ocupa o centro da faixa (ou a parte direita, mas fora do alcance das portas). Não vá colado à guia: caçamba, bueiro aberto e pedestre surpresa são piores que o carro atrás. | Carro parado em fila, porta abrindo, moto cortando pelo corredor, caminhão que não consegue fazer a curva sem invadir seu espaço. |
| **Avenida multi-faixa** | Escolha a faixa mais à direita que você consegue manter com constância. Troque de faixa cedo, com seta e olhada para trás — não na hora do cruzamento. | Ponto cego do carro na faixa vizinha, carro acelerando para “fechar” a vaga, ônibus saindo do ponto. |
| **Ciclovia / ciclofaixa** | Use no sentido correto, à velocidade compatível com o espaço. A 48 km/h você é o mais rápido da ciclovia: reduza perto de ciclistas lentos e pedestres. | Pedestre invadindo, carro atravessando a faixa para entrar em garagem, pedestre com fone, bueiro e rachadura no piso. |
| **Faixa compartilhada / calçadão** | Velocidade de caminhada ou quase isso (até ~6 km/h em área de pedestre). Pedestre tem prioridade absoluta — desmonte se o espaço estiver cheio. | Cones, placas, comércio com mercadoria na calçada, criança correndo. |
| **Vias largas de 50–60 km/h** | Se precisar passar por elas, fique à direita e visível. Preferencialmente, escolha um trajeto alternativo por vias locais ou ciclorrotas — a diferença de velocidade é o maior risco. | Ultrapassagem rente, caminhão e ônibus, saída de posto e garagem sem visibilidade. |

Comportamento prático conforme o tipo de pista. Onde não há ciclovia, a bike circula na pista, à direita, respeitando a preferência.

### 22.3 Cruzamentos, rotatórias, conversões e ultrapassagens

| Situação | O que costuma dar errado | Como agir |
|----|----|----|
| **Cruzamento com semáforo** | Avançar nos últimos segundos do amarelo; carro que sai tarde do verde ou do vermelho; conversão à sua direita cortando sua frente. | Chegue com velocidade já reduzida, olhe os dois lados mesmo com farol a seu favor e cruze em linha reta. Semáforo é juiz do fluxo, não garantia de que todos obedecem. |
| **Rotatória** | Entrar sem ceder; ficar entre duas faixas; sair do círculo cortando a frente de quem continua. | **Quem já está no círculo tem preferência.** Rotatória funciona como relógio: quem já está no minuto espera o próximo; quem chega aguarda. Entre pela faixa mais à direita, mantenha-a e sinalize a saída. |
| **Conversão à esquerda** | Cruzar na diagonal por várias faixas e ser atropelado de frente ou por quem vem atrás. | Faça em dois tempos: siga reto até o canto, pare na posição de pedestre, aguarde sinal ou fluxo livre e só então atravesse. Duas paradas seguras valem mais que uma curva contínua. |
| **Ultrapassar carro parado ou lento** | Porta abrindo, carro saindo da vaga, carro que decide mudar de faixa sem seta. | Passe com ~1,5 m de folga e velocidade baixa; observe rodas e luz de seta antes. Se o carro está à direita, não passe pelo corredor entre ele e a guia — espere o fluxo. |
| **Carro convertendo à direita (gancho)** | O motorista te ultrapassa e vira à direita na sua frente, fechando a faixa (“gancho à direita”). | Não dispute: reduza e deixe terminar a curva. Se possível, posicione-se ao centro da faixa na aproximação para não estar ao alcance de uma conversão que ele planeja fazer. |
| **Ultrapassagem por trás** | Caminhão ou ônibus passando a 20 cm, efeito do deslocamento de ar e da largura. | Mantenha a linha, não acene nem desvie de repente; use um ponto de fuga (vaga, entrada, canteiro) se o veículo estiver muito próximo. Em via de 60 km/h+, prefira não estar ali. |

Cenários de maior acidente e a decisão certa em cada um. Analogias ajudam a lembrar a regra no calor do momento.

### 22.4 No meio dos carros

- **Trânsito parado:** fique atrás do último carro da fila, visível pelo retrovisor. Se for filtrar entre filas, o faça a passo de caminhada, com os dois dedos no freio. Corredor entre carros é uma porta de armário entreaberta: a qualquer momento alguém abre e decide mudar de faixa.
- **Trânsito lento e fila que anda:** não fique alternando entre corredor e faixa. Escolha uma linha e mantenha; quando a fila arrancar, os carros aceleram na diagonal e você é o mais vulnerável.
- **Ponto cego:** blind spot existe em carro, ônibus e caminhão. Regra do espelho: **se você não vê o rosto do motorista pelo espelho, ele não vê você**. Nunca rode ao lado da cabine de um caminhão em conversão — a frente varre a curva e o para-choque traseiro fecha a saída.
- **Portas abrindo:** a “zona da porta” são ~3 m de cada lado dos carros estacionados. Passe fora dela; se não houver espaço, vá devagar e olhe para dentro dos carros (motorista olhando para o retrovisor, luz acesa, passageiro levantando).
- **Ônibus:** um ônibus é um armário de parede que respira. Nunca fique entre ele e a guia num ponto de parada. Passe inteiro, de uma vez, ou espere atrás; cuidado com passageiro saltando à frente do ônibus e com o ônibus que volta à faixa sem enxergar você.
- **Motociclistas:** eles também filtram entre carros e aparecem rápido pelo ponto cego. Antes de qualquer mudança de faixa, olhe uma vez para o espelho e outra por cima do ombro.
- **Carros grandes em curva:** caminhão e ônibus precisam de mais espaço do que o espaço que ocupam. Em cruzamento, fique atrás da linha da roda dianteira; não tente atravessar a frente.

### 22.5 Subidas e descidas de Santo André

Um ganho de 41 m de elevação na volta para casa é o ponto onde a bateria e o freio mais sofrem — e onde o trânsito é mais lento e imprevisível. Trate o relevo como parte da rota.

#### Subida íngreme

- **Reduza a marcha antes** de perder o embalo. A 7 marchas existe para isso: uso de marcha baixa alivia o motor e o joelho e evita que a bike pare no meio da ladeira.
- **Pedale os primeiros 2–3 metros** antes de abrir o acelerador. Arrancar com punho no zero em subida puxa corrente alta, esquenta o controlador e gasta mais Wh.
- **Mantenha linha reta e previsível.** Zig-zague em subida estreita joga você no corredor do carro. Se precisar parar, pare encostado à direita, não no centro.
- **Consumo maior:** espere 20–30% mais Wh/km em subidas longas; a autonomia de plano não vale aqui. Planeje a volta pensando nisso.
- **Não deixe a bike esfriar:** motor e controlador trabalham mais em aclive prolongado. Se a subida for muito longa, alterne PAS e pedalada e monitore a temperatura do pack no painel.

#### Descida longa

- **Freie antes da curva, não dentro dela.** A 42–46 kg mais piloto, a inércia é alta: a bike continua ganhando velocidade. Chegue devagar.
- **Use os dois freios, com o dianteiro em dose progressiva.** Só o traseiro derrapa; só o dianteiro, em piso ruim, pula a roda.
- **Evite arrastar o freio continuamente.** Em descida longa, alterne frenagens curtas e solte para o disco resfriar. Descida é panela no fogo: se ficar no fogo direto, ferve.
- **Reduza a velocidade a 30–35 km/h** mesmo com a bike liberada. Acima disso, o tempo de reação não cobre um carro saindo de garagem.
- **Cuidado com folhas molhadas, faixa branca, tampa de bueiro e junta de dilatação** — em descida, cada um é uma placa de gelo. Passe reto e sem frear em cima deles.
- **Confira as pastilhas** antes de temporada de chuva: descida longa com pastilha gasta é metal com metal e perda de frenagem.

### 22.6 Chuva, neblina, calor e noite

| Condição | O que muda | Providência |
|----|----|----|
| **Chuva e piso molhado** | Pneu 20 × 4,0 tem boa aderência, mas a frenagem dobra de distância e as listras brancas, tampas metálicas e faixas pintadas viram gelo. A visibilidade de ambos os lados cai. | Reduza 30–40%; aumente a distância de seguimento para o dobro; freie antes e mais suave; acenda farol e use roupa refletiva; evite puddle que esconde buraco; ao chegar, seque o conector e a área do NFC. |
| **Neblina** | Você ouve o carro antes de vê-lo e o motorista vê ainda menos um veículo estreito. | Farol aceso, colete refletivo, reduza a ponto de conseguir parar no que enxerga. Não siga colado à lanterna do da frente — ande no centro da faixa e longe dos veículos. |
| **Calor forte** | Pneu aumenta de pressão, bateria e controlador aquecem mais, esforço físico e desidratação diminuem a atenção. | Calibre os pneus a frio; não carregue a bateria imediatamente após uso intenso (espere esfriar); leve água; reduza PAS em subida quente e monitore a temperatura. |
| **Noite** | O farol LED ilumina pouco alcance para 48 km/h; ofuscamento de farol alto; piso irregular invisível; bueiro aberto é um buraco negro. | Use roupas claras e refletivas, farol sempre ligado, setas e gesto com o braço. Reduza a velocidade para dentro do alcance do farol. Evite trechos sem iluminação por onde não passaria a 32 km/h. |
| **Reflexos (sol baixo ou piso espelhado)** | Motorista não enxerga; você também não. A luz rasante esconde pedestre e buraco. | Reduza, amplie a distância, olhe para a borda da via e não confie em que o carro à frente te vê. Em descida, priorize o freio e a linha reta. |

Mudanças práticas por condição. O objetivo é simples: menos velocidade, mais distância, mais visibilidade e frenagem antecipada.

### 22.7 Pedestres, garupa e carga

- **Pedestre tem preferência.** Chegue devagar à faixa, com o carro parado ao lado (se houver), e sinalize. Criança, idoso e pessoa com fone se comportam de modo imprevisível: reduza antes, não buze depois. Buzina só para avisar, nunca para intimidar.
- **Calçada não é atalho.** Desmonte se o percurso de trabalho obrigar a passar por ela, ou escolha uma rota paralela na pista. Isso também evita multa e reclamação.
- **A pé e de bike:** ao atravessar a faixa, caminhe a bike ao lado (não montado). A 48 km/h, nenhum carro espera uma bike na faixa.
- **Com garupa:** avise antes de frear, acelerar e contornar; a garupa deve acompanhar o corpo do piloto e manter os pés no pedal de apoio. Calibre 24–28 PSI, reduza PAS e aumente a distância — a frenagem fica mais longa com 150 kg no total. Subida e descida com garupa pedem marcha mais baixa e velocidade menor.
- **Com carga:** peso baixo e concentrado, preso ao bagageiro ou à mochila firme. Nada pendendo de um lado, nada cobrindo farol, seta ou lanterna. Confira o limite de 150 kg (piloto + garupa + carga) antes de sair.

### 22.8 Se algo der errado

1.  **Pare em local seguro** (fora da faixa, se possível) e sinalize. Se houver ferido, priorize o atendimento e chame **SAMU 192**; para ocorrência de trânsito, **Polícia Militar 190**.
2.  **Não mova a bike** se houver vítima ou disputa sobre o local, salvo se estiver criando risco secundário.
3.  **Fotografe e anote:** posição das rodas, danos, placa do outro veículo, testemunhas e horário. Guarde o número do boletim.
4.  **Falha elétrica ou incêndio na bateria:** afaste as pessoas, não jogue água em bateria de lítio em chamas, isole o veículo e chame o **Corpo de Bombeiros 193**. Em fumaça ou cheiro doce vindo do pacote, desligue e não recarregue.
5.  **Após tombo:** troque o capacete se bateu a cabeça — mesmo sem rachadura visível, o EPS perdeu capacidade; verifique guidão, manetes, freios e alinhamento da roda dianteira antes de voltar a andar.

> **Capacete**
>
> Para 48 km/h, use capacete certificado e preso pelo queixo. Um capacete solto ou de bike comum protege pouco em impacto a essa velocidade. Substitua após qualquer impacto direto.

### 22.9 Check do trajeto casa ↔ trabalho

- **Antes de virar rotina:** faça o trajeto num domingo de manhã e depois no horário em que você realmente vai sair. Anote os 3 piores pontos (buraco, cruzamento sem visada, trecho de descida) e o desvio de cada um.
- **De noite, repita o trajeto:** iluminação mudada ou trecho sem lampião exige outra rota e velocidade menor.
- **Deixe um plano B:** onde há ponto de ônibus, posto de gasolina, padaria aberta e estação de trem; onde você pode encostar e trocar câmara.
- **Avise destino e horário** a alguém de confiança quando mudar de rota, especialmente à noite.
- **Deixe bateria de reserva no trabalho** se o trajeto tiver duas subidas e você trabalhar por perto. Carregue no local ventilado, com o carregador original, e não até 100% se for guardar no calor.
- **Fim do turno:** teste os freios a 10 km/h antes de sair do estacionamento; farol e setas acesos; luzes confirmadas; capacete preso.

### 22.10 Resumo em 10 linhas

- **1.** Faça-se ver: farol, roupa clara/refletiva e posição visível pelo espelho.
- **2.** Seja previsível: linha reta e seta antes de toda manobra.
- **3.** Mantenha margem: 1,5–2 m dos carros e um fuga sempre à vista.
- **4.** Em rua estreita, ocupe a faixa fora da zona das portas.
- **5.** Na rotatória, quem já está no círculo passa; na esquerda, faça em dois tempos.
- **6.** Ponto cego é quarto fechado: se não vê o espelho, o motorista não vê você.
- **7.** Corredor entre carros é porta entreaberta: filtre só a passo de caminhada.
- **8.** Subida: marcha baixa e pedal antes do punho; descida: os dois freios e 30–35 km/h.
- **9.** Chuva, neblina e noite: menos velocidade, mais distância, frenagem antecipada.
- **10.** Garupa e carga seguem o limite de 150 kg e pedem mais espaço e mais cedo no freio.


---

<a id="anexo-voz"></a>

## Anexo — Voz de proprietários: críticas comuns, contornos e bizus

> **O que é este anexo.** Compilação de reclamações recorrentes e soluções práticas relatadas por donos, revisores e consumidores entre setembro e dezembro de 2026 (consulta em 19/12/2026): threads do Reddit, comentários do YouTube, reviews independentes/afiliados e Reclame Aqui. O foco é o que costuma dar errado no uso real — não a ficha técnica.
>
> **Como ler.** `[RELATO]` é fala de proprietário/usuário em fórum ou comentário; não é teste controlado, e lote, peso, terreno, pneu e firmware mudam o resultado. `[DECLARADO]` é informação de review, afiliado ou vendedor. `[NÃO CONFIRMADO]` é indício sem verificação. Use este anexo como **roteiro de perguntas e checklist**, não como laudo da sua unidade.
>
> **Resumo em uma linha.** Motor forte e custo-benefício são elogiados; as queixas se concentram em **autonomia real menor que o anúncio, peso, suspensão dura, pneus que furam fácil, montagem/caixa de direção, chuva/painel/buzina e suporte/nota fiscal**. Quase tudo tem contorno barato — mas folga na direção, freio falhando, solda trincada e bateria danificada pedem **parada imediata e oficina**.

### A.1 O que proprietários e revisores elogiam (para calibrar a crítica)

- **Motor e subidas:** donos de modelos 1000 W semelhantes e revisores descrevem força de arrancada e subida mesmo carregado; um proprietário de bike parecida com 1.100 km relata 26 km/dia com subida de ponte e garupa, recarregando uma vez por dia. Na V9 Max, revisores confirmam que o motor sobe bem, mas lembram que torque cai com bateria baixa. `[RELATO]` `[DECLARADO]`
- **Conforto e capacidade:** banco longo para duas pessoas, limite de 150 kg para condutor + garupa + carga, suspensão dupla e pneus largos são elogiados em piso irregular. Revisor de 1,84 m e 76 kg relata levar passageira de 49 kg na boa. `[RELATO]` `[DECLARADO]`
- **Rotina real funciona com método:** dono de V9 Max (85 kg, 1,69 m) faz 23 km por trecho, usando pedal assistido e recarregando duas vezes ao dia; depois de 400 km relatou **nenhum furo** usando liner (“couro de bode”) + selante nos pneus. `[RELATO]`
- **Custo-benefício:** donos e revisores citam preço menor que o de modelos com bateria um pouco maior; elogio frequente à bateria removível, freios hidráulicos, câmbio de 7 marchas e pacote de acessórios (NFC, farol, setas, alarme). `[DECLARADO]`
- **Contraponto:** elogio ao conjunto não anula os pontos abaixo — suspensão é considerada “de entrada” por revisores, e parte dos donos a chama de dura; “comfortável” e “pula-pula” aparecem na mesma base de relatos, dependendo de peso, pneu e expectativa. `[RELATO]` `[DECLARADO]`

### A.2 Autonomia real, bateria e potência

- **Uso intenso derruba o número:** dono de V9 Max 20 Ah relata **no máximo ~30 km** de autonomia real em uso intenso, elogiando o resto (`oLam4E2pHhc`, comentário de `suri.v2`). `[RELATO]`
- **46 km/dia é possível, mas com disciplina:** o dono de 85 kg citado em A.1 gasta ~50% da carga em cada trecho pedalando junto, recarrega no trabalho e em casa, espera a bateria esfriar ~1 h antes de carregar, evita chuva e usa pneu com liner + selante. Esse é o cenário que chega perto do limite melhor-case, não o de acelerador o tempo todo (`dXfsojGhLC0`, `fabiodibernardo77`). `[RELATO]`
- **Garupa consome mais:** estimativa de revisor para uso com garupa é ~35 km com a versão de 15,6 Ah, contra 40–50 km sozinho em modo moderado (`yQq3F0oING0`, resposta de `vitalemobilidade`); outro revisor estima no máximo ~30 km com garupa em 130–150 kg em trânsito urbano, sem ter testado a autonomia específica da V9 Max (`ed99xCRJ00M`, `Roger-BIKES`). São estimativas, não medições controladas. `[DECLARADO]`
- **Peso e bateria explicam parte da dispersão:** proprietário de modelo irmão V8 Pro S (96 kg, iFood) relata 42 km com dois packs antes da troca de baterias e 75 km depois da troca na loja. Não é V9 Max S, mas mostra que **estado da bateria e lotes pesam tanto quanto o anúncio** (`zSaTkAFutgQ`, `Mario-tt4nh`). `[RELATO — modelo irmão]`
- **Bateria baixa muda o comportamento:** dono relata velocidade final mantida, mas **torque bem menor** com carga baixa; com garupa, isso piora em subida (`1uxyzz6`, `Traditional_Ask_8235`, modelo 1000 W semelhante). Na prática: carregue antes de encarar ladeira forte ou sair com passageiro; não avalie “fraqueza” com 47 V no painel. `[RELATO]` · ver [14.2](#cap14), [14.4](#cap14), [11.1](#s11-1).
- **“Reserva” de 20–30% é regra de segurança:** a autonomia anunciada de 60 km usa cenário favorável (leve, plano, PAS baixo, pedalando). Planeje 60–70% do melhor número da sua bateria e tenha plano B de recarga. `[ESTIMATIVA]` · ver [14.1](#s14-1).
- **Cuidado com “versão” e lote:** o nome V9 Max cobre 15,6 Ah, lote de 20 Ah e V9 Max S 2×20 Ah. Revisor afirmou que uma remessa da S poderia sair com packs de 15,6 Ah conforme estoque (`_a2Pkj8hYqs`, Inova Leo) — não localizei confirmação em anúncio oficial; **peca por escrito a capacidade dos dois packs e confira a etiqueta antes de usar**. `[NÃO CONFIRMADO]` · ver [14.7](#s14-7).
- **Carregador:** carregador morno é comum; pare e não use se estiver quente a ponto de não segurar, com cheiro forte, fumaça ou conector derretido. Carregue em local ventilado, sem tapete/colchão, com carregador original; não cubra o pack e não adapte tomada. Bateria inchada, úmida ou com cheiro doce = não carregar, isolar de material inflamável e acionar assistência. `[CUIDADO]` · ver [11.5](#s11-5), [11.1](#s11-1).
- **Vida útil:** cargas parciais, evitar descarga total e armazenar em ~40–50% quando for guardar; calor e 100% prolongado aceleram envelhecimento (BU-808). `[VERIFICADO]` · ver [11.1](#s11-1).

### A.3 Peso, altura, suspensão e garupa

- **Peso:** 42 kg no anúncio; revisor aponta **46 kg** na V9 Max S (`_a2Pkj8hYqs`), e review de dono da versão completa com acessórios cita **~48 kg** (`topsuperofertas`). Trate como `[VARIA]` por lote/acessórios. Na prática: não é bike para subir escadas no braço nem para porta-malas; garagem/elevador é essencial. `[DECLARADO]` `[RELATO]`
- **Altura e banco:** no vídeo de medidas (`dXfsojGhLC0`), o banco fica a ~85,5 cm do chão e o guidão a ~1,20 m; o apresentador (1,73 m) diz estar no limite; recomenda versões mini para <1,70 m e bike com aro maior/quadro diferente para >1,85 m. O banco **não tem regulagem de altura** na unidade avaliada — só regulagem de mola; o guidão permite alguma troca/ajuste. Teste sentado antes de pagar. `[RELATO]` `[DECLARADO]`
- **Suspensão dura:** o mesmo vídeo e comentários de donos descrevem a bike como “pula-pula” e os amortecedores como duros; revisores do canal E-Bikeflix dizem que a suspensão de todas as bikes dessa faixa é dura, com exceção de modelos premium, e que V9 Max e V40 Pro usam conjunto semelhante. Outro revisor chama a suspensão e os freios de “conjunto de entrada”. `[RELATO]` `[DECLARADO]`
- **Pressão de pneu é ajuste, não solução universal:** um dono de 85 kg usa 16 psi para conforto, abaixo dos 20 psi que ele diz estar no manual (`dXfsojGhLC0`, `fabiodibernardo77`). **Não copie de olhos fechados:** pressão baixa demais aumenta risco de pinçamento da câmara, piora estabilidade e pode afetar garantia. Confira o limite mínimo na lateral do pneu, use medidor e teste em baixa velocidade. `[CUIDADO]` · ver [13.6](#cap13), [13.7](#cap13).
- **Garupa:** o limite de 150 kg é para **condutor + passageiro + carga**. Dono de bike bloqueada achou o conjunto **fraco com garupa** (`oLam4E2pHhc`, `FabioSoares`); revisor lembra que peso extra reduz autonomia e que, em subidas fortes, passageiro exige mais do motor. Com garupa: mais distância, frenagem mais cedo, arranque suave, pés do passageiro nos apoios e teste em via calma antes de enfrentar trânsito. `[RELATO]` `[DECLARADO]` · ver [12](#cap12).
- **Upgrade de suspensão:** revisores dizem ser possível trocar por amortecedor/suspensão de moto (relato de <R$ 200 na peça + <R$ 300 de mão de obra, `yQq3F0oING0`), mas isso depende de medida, curso, fixação, freio, geometria e garantia — **não é plug-and-play garantido**; use oficina que assuma a modificação. `[DECLARADO / verificar]`

### A.4 Direção, montagem, ruídos e parafusos

- **Caixa de direção folgada é queixa real:** dono de V9 Max S relata que a bike “veio parecendo que ia desmontar” e que o problema era a caixa de direção; outro dono de V9 Max normal diz que apertar resolveu “minimamente” e que ainda parece frágil (`1x3ho19`). Mecânicos na thread descrevem **precarga errada**, alertam que garfo de coroa dupla é mais complexo e que apertar demais ou de menos ovaliza/danifica a caixa. `[RELATO]`
  - **Ação:** não rode com batida, estalo ou jogo na direção. Primeiro, **parar**; depois, oficina verificar mesa/avanço, rolamento, arruela e precarga. Ajuste provisório em casa só se você tiver torquímetro, entender a ordem de aperto e a coroa dupla; na dúvida, não improvise. · ver [13.3](#s13-3), [15.2](#cap15).
- **Ruído de “lata batendo” na subida:** dono de V9 Max 2026 relata barulho na traseira só em subidas, sem ruído em retas com asfalto ruim (`ed99xCRJ00M`, `RSLage`). Pode ser paralamas/suporte, corrente batendo, amortecedor ou freio — não é diagnóstico. **Ação:** interromper uso se houver peça solta, folga ou perda de controle; inspecionar fixações e corrente; oficina se repetir. `[RELATO]`
- **Parafusos e entrega:** relatos de montagem trabalhosa, parafuso dianteiro travado e peças que precisam de conferência (`dXfsojGhLC0`). Mesmo quem monta “fácil” deve revisar apertos: mesa, guidão, rodas, eixos, freios, suspensão, paralamas, pedaleiras e banco. Faça a revisão dos primeiros 100 km e depois de pancada forte ou transporte. `[RELATO]`
- **Retrovisores e acessórios vibram:** dono/revisor chama o retrovisor original de feio e vibrante na irregularidade (`dXfsojGhLC0`); outro dono considera o “espelhinho” terrível (`oLam4E2pHhc`, `suri.v2`). Troque por retrovisores de fixação firme e confira ângulo; não fique sem espelho. `[RELATO]`

### A.5 Pneus, freios e desgaste

- **Pneu fura fácil:** é a crítica mais repetida. Donos relatam pneus que furam ao passar por pequenas pedras/vidro; a solução caseira mais citada é **liner (“couro de bode”) + selante** antes de usar, com relato de 400 km sem furo (`dXfsojGhLC0`, `fabiodibernardo77`; `1uxyzz6`). `[RELATO]`
- **Pneus variam por lote:** revisores mostram unidade com pneu mais slick e outra com pneu com mais cravos, além de marcas diferentes de pneu; comentários citam pneus Innova e Kenda entre lotes/modelos (`ed99xCRJ00M`; `yQq3F0oING0`). Se o tipo de pneu importa para seu uso, pergunte ao vendedor qual lote/versão está na unidade. `[DECLARADO]`
- **Pneu de moto:** um dono de Inow V35 (modelo diferente, não V9 Max) relata troca por pneu de moto, ~3 kg extras, menos furos, mais firmeza no molhado e perda de arrancada; a expectativa de ~25.000 km é dele, não medição independente (`zSaTkAFutgQ`, `Adriano6317`). **Ressalva:** medida/folga, peso, velocidade, freio, garantia e comportamento em curva e molhado mudam; “não furar nunca” é expectativa excessiva. Faça adaptação com bicicletaria experiente e teste em baixa velocidade. `[RELATO / VERIFICAR]`
- **Selante e câmara:** o selante ajuda em furos pequenos, não fecha rasgo lateral, corte grande ou pneu abaixo da pressão; se o pneu murchar de novo, tire, inspecione o objeto que causou o furo e verifique borda, câmara e fita do aro. `[CUIDADO]`
- **Freios hidráulicos são bons, mas são de entrada:** revisores elogiam frenagem firme com discos de 180 mm e corte de motor; Reclame Aqui tem relato de problema recorrente em pneu/freio elétrico (`ra_pneus_freio`). Comentários afirmam que pastilhas gastam rápido em uso intenso; não há medição pública robusta para uma vida útil fixa. `[RELATO]` `[DECLARADO]`
  - **Ação:** conferir pastilhas, disco, vazamento e alavanca a cada revisão (ou a cada 300–500 km em uso pesado/molhado); sangrar quando esponjoso; trocar pastilha antes de chegar ao metal; rotor riscado/fino, vazamento ou freio falhando = parar. · ver [13.5](#cap13).
- **Espaçamento de pastilhas e barulho:** após retirar a roda, não aperte o freio sem o disco ou use um separador; contaminação com óleo deixa freio fraco e precisa de limpeza/substituição de pastilhas. `[CUIDADO]`

### A.6 Chuva, painel, buzina e para-lama

- **Chuva forte e alagamento não são o cenário dela:** revisores e donos são unânimes em evitar chuva forte, poça e enchente; o painel tem botões e conectores expostos, a bateria fica em região baixa e a bike não tem vedação de veículo anfíbio. Painel pode apresentar mal contato após chuva; há relato de estranhos acionamentos que melhoraram depois de dias secando (`1uxyzz6`, dono de outra e-bike; lição vale para o H6C-2). `[RELATO]` `[DECLARADO]`
  - **Ação:** capa de chuva para o painel/bateria, secar com pano úmido e depois pano seco, não usar jato de alta pressão, não deixar a bike em garagem/varanda tomando chuva por horas; se entrar água, **não ligar** nem colocar em carga e procurar assistência. · ver [13.8](#cap13), [11.5](#s11-5).
- **Para-lama traseiro curto:** o para-lama não cobre toda a roda; revisores e donos relatam água jogada nas costas e até na mochila (`yQq3F0oING0`; `ed99xCRJ00M`, `ederson9966` e `rdxz`, que ajustaram o para-lama para trás e melhorou mas não resolveu). **Ação:** extensor/alongador de para-lama traseiro para uso diário; verifique folga para não raspar o pneu. `[RELATO]` `[DECLARADO]`
- **Painel no sol e setas:** revisores relatam dificuldade de ler o H6C-2 sob sol forte e, em determinados lotes/painéis, **a seta não aparece indicada na tela**; a seta física acende, mas sem feedback visual você pode deixá-la ligada. Dono criou viseira quebra-sol impressa em 3D e capa articulada para chuva, dizendo melhorar o dia a dia (`oLam4E2pHhc`, `NerdMarcos`; `vitalemobilidade`). `[RELATO]` `[DECLARADO]`
  - **Ação:** confirmar no seu painel se há indicador de seta; instalar viseira simples se atrapalhar; capa protetora para chuva; não cobrir luz/antena NFC nem obstruir o display. `[CUIDADO]` · ver [19](#cap19).
- **Buzina fraca:** é reclamação quase unânime — som sai do alto-falante do farol, é baixo e estranho (`oLam4E2pHhc`: “muito ruim”; `yQq3F0oING0`: “buzina de Santana”; `oLam4E2pHhc`, “espelhinho é terrível”). `[RELATO]` `[DECLARADO]`
  - **Ação:** instalar buzina elétrica externa, com CHAVE e fusível próprios em linha da bateria, em local seco e protegido; não dependa da buzina original para alertar pedestre/carro — use farol, seta, posição defensiva e contato visual. `[CUIDADO]` (alteração elétrica: preferir bicicletaria/oficina; pode afetar garantia).
- **Adesivo/etiqueta NFC:** revisor relata que o adesivo NFC no painel atrapalha a leitura de informações (`ed99xCRJ00M`). Não remova a antena; reposicione somente se repetir no seu lote e sem cobrir tela. `[RELATO]`
- **Segunda bateria da V9 Max S:** comentaristas levantam preocupação com a bateria inferior exposta a respingo do pneu traseiro em garoa (`zSaTkAFutgQ`, `wendersonmaxwel2792`; `shredder`, `slbrummelo`). É preocupação de posicionamento, **não defeito comprovado**; conferir tampa/vedação, evitar alagamento e considerar capa/melhoria de para-lama. `[RELATO / NÃO CONFIRMADO]`

### A.7 Assistência, garantia, peças e nota fiscal

- **Sem marca e com múltiplos vendedores:** a V9 Max é vendida por vários nomes e sellers (Urbikes, Inow, Exxotico, UFO Fast VL20/LAF Street etc.); a ficha da oferta analisada pela Vitale descreve **produto sem marca identificada**, e a própria Vitale recomenda confirmar quem emite NF, quem responde pela garantia e onde há assistência (`vitalemobilidade`). Relato de problema de pós-venda de uma marca não comprova o suporte de outra. `[DECLARADO]`
- **Garantia de 3 meses e prazo de reparo:** há reclamação pública em que a empresa alega expiração da garantia de três meses depois de o produto ter passado parte do período aguardando peça/reparo, com pedido de reembolso/troca não atendido (`ra_pneus_freio`). Reclame Aqui da Inow no período 01/06–30/11/2026: conceito **Regular**, 52 reclamações, 100% respondidas, **67,7% resolvidas**, **54,8%** voltariam a fazer negócio, média 5,84 e tempo médio de resposta ~9 dias (`reclameaqui_inow`). São números da marca/empresa fornecida, não de cada vendedor da V9 Max. `[RELATO]` `[VERIFICADO na página]`
  - **Ação:** antes de pagar, peça por escrito: prazo de garantia, quem repara, endereço/telefone, prazo de envio de peça, se bateria e controlador têm garantia separada. Guarde anúncio, conversa, NF e protocolos; se não houver resposta, abra reclamação no consumidor.gov/Procon e pede por escrito. `[CUIDADO]`
- **NF sem número de chassi:** há reclamação de compra de V9 Max cuja nota fiscal não traz número do chassi, impedindo o seguro (`ra_nf_chassi`). **Ação:** antes de sair da loja/aceitar a entrega, confira o número gravado no quadro contra a NF; peça NF com chassi e descrição correta; consulte a seguradora antes de contar com seguro. `[RELATO]`
- **Peças e controlador:** proprietário pergunta qual controlador de 48 V e qual amperagem vem na V9 Max; na thread, a resposta diz que não há identificação pública simples e que existem controladores genéricos baratos (citados a R$ 40–50) de 1.000–1.500 W **sem a saída serial para o painel**, enquanto os modelos com os sinais certos usam conectores específicos (`1tq9p6b`). Não compre controlador “compatível” antes de conferir conector, protocolo do display, BMS, freio de corte e garantia; trocar pode custar mais que a economia. `[RELATO]`
- **Peças de desgaste:** pastilha, pneu, câmara e corrente são itens de consumo; bateria, controlador e painel são itens caros e menos disponíveis. Pergunte ao vendedor por peças sobressalentes antes da compra, e não conte com “qualquer bicicletaria” para a parte elétrica. `[DECLARADO]`
- **Preço oscila:** reviews registram variação de ~R$ 5.900 a R$ 9.500 no mesmo modelo em poucos dias (`topsuperofertas`; `reviewduasrodas` fala R$ 6.899–10.725). Se o preço não for urgente, acompanhe; desconfie de anúncio com bateria/acessórios trocados. `[DECLARADO]`

### A.8 Legislação, velocidade e seguro no uso real

- **48 km/h muda a categoria:** a versão liberada (~48 km/h) passa a **ciclomotor** pela Res. 996/2023 (se ≤4 kW e ≤50 km/h), exigindo habilitação A ou ACC, capacete de moto, registro/placa e equipamentos; a 32 km/h, dentro das medidas e características de autopropelido, dispensa CNH/placa, mas ainda exige respeitar equipamentos e regras de circulação (`eletricosurbanos`). O anúncio “sem CNH” não vale para o uso desbloqueado. `[VERIFICADO na norma / alerta de revisor]` · ver [18.2](#s18-2), [18.4](#cap18).
- **Velocímetro otimista:** testes com GPS registram diferença de ~1–5 km/h entre painel e GPS; em um teste, painel 48 km/h ≈ 43 km/h GPS em descida (`ed99xCRJ00M`, `Roger-BIKES`). Não use o painel como prova de limite legal nem de velocidade real; a aferição é `[DECLARADO]`, não calibrada. `[CUIDADO]`
- **Corte do freio:** o sistema corta o motor ao acionar o freio (revisores confirmam o funcionamento; um dono perguntou se o desligamento do motor ao frear é normal). É função de segurança, não defeito. `[RELATO]` `[DECLARADO]`
- **Seguro e rastreio:** V9 Max pesa 42–48 kg, é visada para furto e não dobra; alarme é só sonoro e a trava dianteira não substitui U-lock/ corrente em estrutura fixa. Considere seguro com cobertura para bike elétrica, rastreador e registro de NF; guarde foto do número do quadro. `[RELATO]` `[CUIDADO]` · ver [18.8](#cap18).
- **Não recomendo juridicamente:** este guia é técnico; para autuação, indenização ou acidente, procure advogado/Defensoria ou órgão de trânsito. `[CUIDADO]`

### A.9 Mapa de contorno: da queixa à ação

```mermaid
flowchart TD
    Q1["Autonomia menor que a prometida"] --> D1["Medir rota, peso, velocidade e PAS (14.2)"]
    D1 --> C1["PAS 2, 28–32 km/h, pneu calibrado e carga antes da subida"]

    Q2["Suspensão dura / garupa pula"] --> D2["Conferir pressão, regulagem e peso total"]
    D2 --> C2["Ajuste gradual; upgrade só em oficina e sem promessa"]

    Q3["Pneu fura fácil"] --> D3["Inspecionar pneu, câmara, aro e pressão"]
    D3 --> C3["Liner + selante; pneu mais forte só se medida e folga baterem"]

    Q4["Caixa de direção folgada ou barulho em subida"] --> D4["Parar e conferir jogo, mesa, fixações e corrente"]
    D4 --> C4["Oficina: precarga correta; nada de improviso com coroa dupla"]

    Q5["Chuva, painel no sol ou buzina fraca"] --> D5["Identificar entrada de água, visibilidade e uso"]
    D5 --> C5["Capa, para-lama estendido, viseira e buzina externa"]

    Q6["Garantia, peça ou NF sem chassi"] --> D6["Reunir anúncio, NF, número do quadro e protocolos"]
    D6 --> C6["Cobrar por escrito; Procon/consumidor.gov se falhar"]
```

### A.10 Checklist de entrega e primeiros 100 km (o que os relatos ensinam)

- [ ] **Documento confere:** número do quadro gravado = NF; descrição da NF tem modelo, cor, 48 V e capacidade **Ah** correta; guarde anúncio e conversa.
- [ ] **Bateria certa:** etiqueta do pack e quantidade de packs batem com a oferta (15,6 Ah, 20 Ah ou 2×20 Ah na S); carregador original com tensão correta.
- [ ] **Direção e montagem:** guidão reto, mesa firme, **sem jogo/batida na caixa de direção**; rodas verdadeiras, eixos firmes, nada solto; um mecânico confere se você não tem torquímetro.
- [ ] **Freios:** alavanca firme, sem vazamento, pastilha com material e disco limpo; corta o motor ao frear; teste a 10–15 km/h em via calma antes de sair.
- [ ] **Pneus:** pressão conferida com medidor, conforme lateral/manual e seu peso; sem corte/bolha; selante/liner se decidir usar.
- [ ] **Transmissão:** trocas 1–7 sem pular; corrente limpa e lubrificada; protetor de corrente firme.
- [ ] **Suspensão:** amortecedores sem vazamento e parafusos firmes; regulagem anotada; confira após os primeiros km.
- [ ] **Luzes/sinalização:** farol, lanternas, setas dianteira/traseira, buzina e alarme; confirme se o painel indica seta.
- [ ] **Para-lama e extras:** para-lama traseiro firme e, para chuva, extensor instalado; retrovisores firmes; NFC funcionando.
- [ ] **Primeiros 100 km:** reaperte parafusos de direção/mesa, rodas, freios, paralamas e pedaleiras; reavalie após buraco, queda ou transporte.
- [ ] **Histórico:** fotografe a bike e anote data de compra, número do quadro, versão de bateria, defeitos e protocolos de atendimento.

> **PARE e procure oficina (não teste na rua):** direção com folga ou estalando; freio esponjoso, vazando ou raspando metal; solda/quadro trincado; parafuso de eixo solto; roda empenada ou pneu murchando repetidamente; bateria inchada, quente demais, com cheiro forte ou fumaça; painel acendendo sozinho após chuva; forte impacto em buraco (inspecionar garfo, rodas, caixa de direção e freios). `[CUIDADO]`

### A.11 Bizus de manutenção e direção segura (para o seu perfil)

| Área | Rotina que funciona | Quando parar |
|---|---|---|
| Pneus | Conferir pressão semanalmente com medidor; selante/liner conforme uso; remove objeto antes de rodar; troca quando banda/corte/bolha | Corte grande, bolha, pneu murchando repetidamente, pressão não segura |
| Freios | Inspeção visual de pastilha/disco e alavanca; limpar contaminação; sangrar quando esponjoso; trocar pastilha antes do metal | Vazamento, alavanca levando ao guidão, disco riscando metal, freio travando/enuando |
| Direção | Revisar caixa de direção nos primeiros 100 km e após pancada; torquímetro/manual | Jogo, batida, estalada, guidão torto ou roda puxando para um lado |
| Corrente/transmissão | Limpar e lubrificar com lubrificante de corrente adequado; revisar após chuva; conferir troca de marchas e alongamento | Corrente seca, pulando, travando ou caindo; dente de coroa/catraca gasto |
| Suspensão | Limpar hastes, conferir parafusos e vazamento; ajustar regulagem de forma incremental | Vazamento de óleo, batente muito frequente, amortecedor solto/trincado |
| Bateria | Cargas parciais; armazenar ~40–50%; recarregar após esfriar; não deixar 100% no calor; guardar carregador seco | Inchar, cheiro forte/doce, conector derretido, queda abrupta de tensão anormal |
| Painel/elétrica | Secar após chuva; evitar jato; proteger com capa; não abrir conectores energizados | Tela apaga/liga sozinha, tecla travada, queimado, cheiro de queimado |
| Fixações | Conferir mesa, guidão, eixos, apoios de pé, paralamas e pedaleiras; usar torque de referência (Park Tool) com bom senso | Peça solta, perda de parafuso, rachadura ou deformação |

**Direção segura com esse peso e potência**

- **48 km/h não é velocidade de trajeto inteiro:** em ciclovia compartilhada, cruzamento, calçada de concreto, paralelepípedo, piso molhado ou junto de pedestre, reduza muito; a distância de frenagem de uma bike de ~45–50 kg com garupa é maior que a de bike comum.
- **Freie os dois freios progressivamente**, com mais peso no traseiro em descida/curva; nunca agarre o freio dianteiro com tudo em piso molhado/solta.
- **Garupa:** só até 150 kg totais; comece em PAS baixo, acelere suave, testa a frenagem antes de sair; passageiro com pés nos pedais/apio e peso centrado. Em subida forte, com bateria baixa, use pedal e marcha baixa e não force o motor.
- **Chuva:** evite canaleta, tinta de faixa, tampas e paralelepípedo molhado (ainda mais com pneu slick/CST); aumente distância, anticipe frenagem e troque a rota. Chuva forte = carro/ônibus/espera; não é frescura.
- **Buzina é alerta, não escudo:** buzina original é fraca; posicione-se longe de portas e pontos cegos, use luz/seta, faça contato visual e não conte com o som para o carro te ouvir.
- **Noite e furto:** farol + lanternas + roupa/refletivo; U-lock em paraciclo fixo no quadro/roda, não só a trava dianteira; alarme é dissuasão e seguro é complementar.

### A.12 Fontes deste anexo e limites

- **Reddit (relatos):** [r/autopropelidosBR — V9 Max vale a pena?](https://www.reddit.com/r/autopropelidosBR/comments/1uxyzz6/bike_el%C3%A9trica_v9_max_vale_a_pena/); [r/autopropelidosBR — autonomia real e manutenção](https://www.reddit.com/r/autopropelidosBR/comments/1vsmfyi/v9_max_1000w_autonomia_real_e_manuten%C3%A7%C3%A3o_s%C3%A3o_o/); [r/autopropelidosBR — V9 Max S com defeito](https://www.reddit.com/r/autopropelidosBR/comments/1x3ho19/minha_v9_max_s_veio_com_defeito/); [r/eletronica — controlador da V9 Max](https://www.reddit.com/r/eletronica/comments/1tq9p6b/qual_controlador_da_v9_max_exatamente/). `[RELATO]`
- **YouTube (vídeos e comentários):** [A Verdade sobre a V9 MAX](https://www.youtube.com/watch?v=dXfsojGhLC0); [V9 MAX 2026 — Experiência real](https://www.youtube.com/watch?v=ed99xCRJ00M); [V9 Max S — NÃO COMPRE Antes de Saber Disso](https://www.youtube.com/watch?v=_a2Pkj8hYqs); [V9 Max S — duas baterias](https://www.youtube.com/watch?v=zSaTkAFutgQ); [V9 Max — teste real](https://www.youtube.com/watch?v=oLam4E2pHhc); [V9 Max — ficha técnica e detalhes](https://www.youtube.com/watch?v=yQq3F0oING0); [V9 Max — review sincero](https://www.youtube.com/watch?v=yLY1MhXmOzc). `[DECLARADO]` `[RELATO]`
- **Reclame Aqui:** [reclamação de defeitos recorrentes em pneus/freio e garantia](https://www.reclameaqui.com.br/inow-bicicletas-eletricas/bicicleta-eletrica-v9-max-com-defeito-recorrente-em-pneus-e-freio-solicitando-reembolso_xydak4FLR-c51V_y/); [NF sem número de chassi](https://www.reclameaqui.com.br/exxotico/nf-sem-numero-de-chassi-da-bicicleta-eletrica-v9-max-1000w-impede-seguro-e-gera-transtornos-ao-consumidor_UTP9-jTGXptUwc4H/); [assistência e atendimento](https://www.reclameaqui.com.br/inow-bicicletas-eletricas/assistencia-tecnica-e-atendimento-muito-ruins_EvUDezem0HLZWxBC/); [página da empresa Inow](https://www.reclameaqui.com.br/empresa/inow-bicicletas-eletricas/). `[RELATO]`
- **Reviews:** [Vitale Mobilidade — V9 Max vale a pena?](https://vitalemobilidade.com/conteudos/v9-max-vale-a-pena-o-que-conferir-antes-de-comprar); [TopSuperOfertas — Urbikes V9 Max 1000 W](https://topsuperofertas.com/v9-max-1000w-vale-a-pena/); [Eletricos Urbanos — review 2026](https://eletricosurbanos.com.br/bike-eletrica-v9-max-review/); [Emove Brasil — V9 Max](https://emovebrasil.com.br/bike-eletrica-v9-max-1000w-review/); [Inova Leo — review](https://inovaleo.com/2026/09/03/v9-max-vale-a-pena-review-da-bicicleta-eletrica-de-1000w/). `[DECLARADO / afiliado em parte]`
- **Limites:** relatos são anedóticos; anúncios e reviews mudam; capacidade de bateria, lote de pneu, versão do H6C-2 e montagem variam. O bikedefato.com.br bloqueou acesso automatizado na consulta (403); não foi usado como fonte direta. Valores de peso/autonomia de reviews divergem (37, 42, 46, ~48 kg; 30–120 km) porque medem versões, acessórios e métodos diferentes — confie na unidade e no teste da sua rota. `[CUIDADO]`

---

<a id="fontes"></a>

## Fontes, notas e versão

Última verificação de dados e URLs: **19/12/2026**. O guia é independente e sem vínculo com Haytrix, V9 Max, vendedores ou marcas citadas. Como firmware, lote e regulamentação mudam, trate `[VARIA]` e `[NÃO CONFIRMADO]` como pontos a conferir na sua unidade e na fonte oficial.

### Fontes primárias e documentos oficiais

- **Anúncio Mercado Livre — Nova V9 Max 1000 W 2026 32 km/h 60 km** (snapshot `meli.pdf`, consulta 19/12/2026): 42 kg, bateria 15,6 Ah, carga máxima 150 kg, velocidade liberada ~48 km/h, estrutura HONEYWHALE, campo de marca malformado. `[VERIFICADO no PDF]`
- **Resolução CONTRAN nº 996/2023** — texto integral (Aliança Bike): <https://aliancabike.org.br/resolucao-996-ebikes/>. Definições (art. 2º), equipamentos (arts. 3º–4º), vigência em 03/07/2023 (art. 22), prazo de RENAVAM até 31/12/2025 para ciclomotores existentes sem CAT (art. 14), sanções (art. 19). `[VERIFICADO]`
- **Código de Trânsito Brasileiro (Lei 9.503/1997)** — texto compilado no Planalto: <https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm>. Art. 54 (capacete/óculos), art. 55, art. 162 (penalidades), habilitação para ciclomotor (ACC) e categoria A. `[VERIFICADO]`
- **Battery University — BU-808: How to Prolong Lithium-based Batteries**: <https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries>. Descargas parciais, armazenamento em ~40% (faixa prática 40–50%), calor e tensão/carga alta prolongada aceleram o envelhecimento; carga final mais baixa estende ciclos. `[VERIFICADO em consulta anterior]`
- **Park Tool — Torque Specifications and Concepts**: <https://www.parktool.com/en-us/blog/repair-help/torque-specifications-and-concepts>. Referências genéricas de eixo com porca, disco M5, mesa e selim. `[VERIFICADO em consulta anterior]`

### Display H6C-2, V9 Max e documentação de apoio

- **Haytrix — manual H6C-2 / H6C (Manuals+):** pinagem, códigos E06–E11, dimensões, IP67, USB 5 V/500 mA, parâmetros P01–P20 (inclui os que não aparecem na V9 Max).
- **Haytrix — página do H6C com NFC:** dois cartões inclusos, leitor NFC, IP67.
- **E-Bikeflix — “V9 MAX: Tutorial COMPLETO do Painel H6C-2” (2026):** mapa P01–P10, NFC, desbloqueio e senha.
- **WILL E-BIKE — “Tutorial completo do painel H6C-2” (2026):** senha 0000, troca de senha, USB, teste de velocidade.
- **Exxotico — “Alterar a senha padrão da V9 Max” (2026):** passo a passo da troca de senha.
- **New Brasil — “Tutorial completo do painel H6C-2” (2026):** funções e cadastro de NFC.
- **Vídeos tutoriais de proprietários sobre P09:** relatos divergentes — um descreve reset de fábrica; outro tentou usar P09 para trocar senha e falhou. `[DECLARADO / divergente]`
- **PDF “Pedalada V9 Max Mais Pesada” (conversa com Gemini, 2026):** analisado criticamente na seção [Leitura crítica](#critica); erra o mapa do menu ao mandar mexer em P09/P10/P11/P12/P14.

### Versões de bateria, peso e autonomia

- **Vitale Mobilidade — “V9 Max: qual versão escolher entre uma ou duas baterias”**: <https://vitalemobilidade.com/conteudos/v9-max-qual-versao-escolher-entre-uma-ou-duas-baterias>. Versões de 15,6 Ah (748,8 Wh), 20 Ah (960 Wh) e V9 Max S com 2 × 20 Ah (40 Ah, 1.920 Wh). `[VERIFICADO]`
- **Vitale Mobilidade — análise da V9 Max:** <https://vitalemobilidade.com/radar/v9_max>
- **Vitale Mobilidade — V9 Max 20 Ah:** <https://vitalemobilidade.com/radar/v9_max_20ah>
- **Urbikes — V9 Max S:** <https://urbikes.com.br/produto/v9-max-s>. Ficha da versão de duas baterias de 20 Ah.
- **Peso:** anúncio Mercado Livre informa 42 kg; relato de proprietário (vídeo/tutorial) aponta ~46 kg na unidade recebida. `[NÃO CONFIRMADO qual lote]`
- **Troca 15,6 → 20 Ah:** não foi localizado relato público confiável de proprietário. Packs de 20 Ah de 5 pinos vendidos como compatíveis declaram encaixe, mas conector, berço, BMS e garantia precisam ser confirmados. `[NÃO CONFIRMADO]`
- **Pack de 30 Ah (1.440 Wh):** não é versão oficial confirmada da V9 Max; tratado como hipótese de upgrade. `[NÃO CONFIRMADO]`

### Voz de proprietários, reviews e Reclame Aqui (consulta 19/12/2026)

- **Reddit:** r/autopropelidosBR — V9 Max vale a pena? (`1uxyzz6`), autonomia real e manutenção (`1vsmfyi`), V9 Max S com defeito (`1x3ho19`), dúvidas de modelos (`1x239ux`), motinha (`1wryg1j`), ciclovias Brasília (`1wk64bz`), primeira bike (`1uwsv8p`); r/BicicletasBrasil (`1uxz0k5`); r/eletronica — controlador (`1tq9p6b`). Relatos de donos, não medições controladas.
- **YouTube:** Will E-Bike — A Verdade sobre a V9 MAX (`dXfsojGhLC0`); E-Bikeflix — V9 MAX 2026 (`ed99xCRJ00M`); Inova Leo — V9 Max S (`_a2Pkj8hYqs`); Vinicio — V9 Max S 2 baterias (`zSaTkAFutgQ`); Vitale Mobilidade — V9 Max 6 km em 11 min (`oLam4E2pHhc`) e Ficha Técnica (`yQq3F0oING0`). Comentários de proprietários consultados em 19/12/2026.
- **Reclame Aqui:** [página da Inow Bicicletas Elétricas](https://www.reclameaqui.com.br/empresa/inow-bicicletas-eletricas/); reclamações sobre [defeito recorrente em pneus/freio e garantia](https://www.reclameaqui.com.br/inow-bicicletas-eletricas/bicicleta-eletrica-v9-max-com-defeito-recorrente-em-pneus-e-freio-solicitando-reembolso_xydak4FLR-c51V_y/), [NF sem chassi](https://www.reclameaqui.com.br/exxotico/nf-sem-numero-de-chassi-da-bicicleta-eletrica-v9-max-1000w-impede-seguro-e-gera-transtornos-ao-consumidor_UTP9-jTGXptUwc4H/) e [assistência/atendimento](https://www.reclameaqui.com.br/inow-bicicletas-eletricas/assistencia-tecnica-e-atendimento-muito-ruins_EvUDezem0HLZWxBC/). Métricas da página consultada em 19/12/2026: Regular, 52 reclamações, 100% respondidas, 67,7% resolvidas, 54,8% voltariam a fazer negócio, média 5,84; período 01/06–30/11/2026.
- **Reviews:** [Vitale — V9 Max vale a pena?](https://vitalemobilidade.com/conteudos/v9-max-vale-a-pena-o-que-conferir-antes-de-comprar); [TopSuperOfertas — review de dono, 600 km](https://topsuperofertas.com/v9-max-1000w-vale-a-pena/); [Eletricos Urbanos — review 2026](https://eletricosurbanos.com.br/bike-eletrica-v9-max-review/); [Emove Brasil — review](https://emovebrasil.com.br/bike-eletrica-v9-max-1000w-review/); [Inova Leo — review](https://inovaleo.com/2026/09/03/v9-max-vale-a-pena-review-da-bicicleta-eletrica-de-1000w/). Vários têm links de afiliado; divergências de peso/autonomia estão marcadas no [anexo](#anexo-voz).

### Mercado — anúncios e páginas oficiais (consulta 19/12/2026)

- **OUXI GT16:** <https://ouxiebikes.com.br/products/gt16-moto-de-trilha-eletrica-1000w-48v-20ah>. 1000 W, 48 V 20 Ah (960 Wh), 46 kg, quadro de aço, hidráulico com disco 200 mm, suspensão completa, 32 km/h declarados, 110 km PAS / 70–85 km elétrico, R\$ 9.210; divergência de pneu em listagens (16 × 3,0 vs 20 × 3,0). `[DECLARADO]`
- **Amyet G60:** 960 Wh, pico 1500 W declarado. `[DECLARADO]`
- **HDJ G60:** ficha oficial consultada indica 48 V 15 Ah (720 Wh); algumas listagens indicam 20 Ah. `[VERIFICADO na ficha oficial; variação de versão]`
- **Konnan Thunder:** <https://www.condorbike.com.br/bicicleta-eletrica-konnan-thunder-1000w-48v-182ah-fat-aro-20>. 48 V 18,2 Ah (873,6 Wh), 1000 W, 20 × 4,0, hidráulico 160 mm, suspensão dianteira/traseira, 40–60 km declarados, carregador 54,6 V/2 A, 9–10 h, 32 km/h. `[DECLARADO]`
- **Honeywhale MT4:** <https://www.honeywhale.com.br/produto/mt4-bicicleta-eletrica-2000w-fat-bike/>. Motor central 2000 W, 48 V 20,8 Ah (998,4 Wh), 55 km/h, ~50 km, 51 kg, carga máxima 120 kg, inclinação declarada 30°, hidráulico, suspensão dupla, IPX4. Excede bicicleta/autopropelido e o teto de 50 km/h do ciclomotor. `[DECLARADO]`
- **GT73 Pro:** pico 3000 W, bateria dupla 60 V 18 Ah (2.160 Wh); velocidade máxima não confirmada (anúncio internacional cita ~50 mph). Moto elétrica off-road; acima de ciclomotor. `[DECLARADO / NÃO CONFIRMADO]`
- **Audax Furion+:** <https://audaxbike.com/ver-materia/nova-e-bike-audax-furion-com-1170-wh-a-maior-autonomia-do-brasil>. 1.170 Wh = Shimano 630 Wh + extensor 540 Wh; EP6 pico 500 W / EP8 pico 600 W; 85 Nm; carbono, suspensão completa, aro 29". `[DECLARADO]`
- **Gowind / Ouxi V20 Ultra, V20 Pro, Laf Scooter, Nado K3, Honeywhale K6S, Amyet V8 Max, Street S:** anúncios e comparativos de dezembro/2026; especificações declaradas pelos vendedores. Preços e disponibilidade variam.

### Limitações e perguntas abertas

- **Peso exato da V9 Max:** 42 kg no anúncio e ~46 kg em relato de proprietário; não foi possível confirmar qual lote/versão corresponde a cada valor.
- **Troca 15,6 → 20 Ah:** ausência de relato público confiável; após-market afirma compatibilidade de 5 pinos, mas encaixe, BMS e garantia não foram testados.
- **V9 Max S com packs de 15,6 Ah:** um review de setembro/2026 afirmou que a S poderia sair com baterias de 15,6 Ah conforme estoque; não há confirmação em anúncio oficial. Exija por escrito qual capacidade acompanha a unidade. `[NÃO CONFIRMADO]`
- **Marca, NF e assistência da V9 Max:** a oferta analisada é descrita como sem marca identificada e vendida por vários vendedores/nomes; confirme quem emite a NF, o número do chassi na nota, a garantia e o responsável técnico. `[DECLARADO / confirmar por escrito]`
- **Pack de 30 Ah:** sem confirmação de versão oficial nem de compatibilidade física/elétrica.
- **Velocidade máxima real da GT73 Pro:** anúncios divergem; não confirmada em teste independente.
- **OUXI GT16:** divergência entre pneu 16 × 3,0 e 20 × 3,0 em páginas/listagens; confirmar aro e velocidade real antes de comprar.
- **IPVA de ciclomotor em SP:** tratamento depende da legislação estadual; confirmar na Sefaz-SP.
- **Capacete:** exigência de capacete de motociclista com viseira/óculos (art. 54 CTB); certificação INMETRO é recomendável, não foi verificada como exigência detalhada para ciclomotor na regulamentação local.
- **Largura e entre-eixos exatos da V9 Max:** a ficha de versões similares cita ~68,5 cm de largura e dimensões totais ~163 × 108 × 68,5 cm; não são medidas independentes da unidade. Meça a sua para confirmar o enquadramento como autopropelido.

### Registro de versões

> **v2.3 — 19/12/2026.** Acrescentado o anexo “Voz de proprietários: críticas comuns, contornos e bizus” — relatos de donos, revisores e Reclame Aqui sobre autonomia real, peso, suspensão, pneus/freios, montagem/caixa de direção, chuva/painel/buzina, garantia/NF e velocidade legal; checklist de entrega/primeiros 100 km, mapa Mermaid de contorno e fontes consultadas. Novo marcador `[RELATO]`. Nota sobre possível V9 Max S com packs de 15,6 Ah e sobre marca/NF/assistência adicionada às limitações; 22 capítulos e âncoras preservados.
>
> **v2.2 — 19/12/2026.** Correções factuais principais: (1) baterias — 15,6 Ah (748,8 Wh), 20 Ah de bateria única (960 Wh) e V9 Max S = 2 × 20 Ah (40 Ah, 1.920 Wh); retirada a afirmação errada de “quadro modificado para pack único de 20 Ah”; (2) troca 15,6 → 20 Ah mantida como [NÃO CONFIRMADO], com packs de 5 pinos como declaração de vendedor; (3) peso 42 kg (anúncio) × ~46 kg (relato); (4) P09 com relatos divergentes e aviso para não usar como atalho de senha; (5) orientação de carga alinhada ao BU-808 (~40–50% em armazenamento, descargas parciais); (6) tabela de torques Park Tool identificada como referência genérica; (7) alternativas de mercado revisadas (OUXI GT16, Amyet G60, HDJ G60, Konnan Thunder, Honeywhale MT4, GT73 Pro, Audax Furion+); (8) legislação refinada: desbloqueio só vira ciclomotor se ≤4 kW e ≤50 km/h; datas da Res. 996/2023 explicitadas; CNH B não cobre ciclomotor; (9) 7 diagramas Mermaid adicionados (partida, menu, energia, baterias, decisão de autonomia, triagem, classificação legal).
>
> **v2.1 — dezembro/2026.** 22 capítulos e apêndice de fontes; capítulo 22 de segurança no trânsito; upgrades de mercado; números de autonomia harmonizados. Continha a afirmação incorreta de que a V9 Max S usava quadro modificado para um pack único de 20 Ah, retificada na v2.2.
>
> **v2.0 — dezembro/2026.** Peso 42 kg, tempos de carga 8–11 h, categorias da Res. 996/2023 e autonomia de 25–32 km a 48 km/h com 15,6 Ah.

Guia da V9 Max · Painel H6C-2 Edição 2026 · v2.3 · 19/12/2026
