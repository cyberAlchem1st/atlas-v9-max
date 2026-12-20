---
title: "Simulador de autonomia por rota"
nav_title: "Simulador de autonomia"
description: "Calcule autonomia real, energia e tempo a partir de links do Google Maps, com subidas e descidas do trajeto. V9 Max como padrão ou qualquer veículo personalizado. Roda no navegador."
order: 1
---

<div class="simulator-intro">
  <p>Cole um link de rota do Google Maps (ou informe origem e destino), ajuste a bike e veja <strong>energia necessária, autonomia restante e tempo corrigido</strong> para cada trajeto. Tudo roda no seu navegador; nenhum dado seu passa por servidor do Atlas.</p>
</div>

<div data-widget="simulator"></div>

## Como usar

1. **Rota:** cole a URL completa do Google Maps no formato `google.com/maps/dir/ORIGEM/DESTINO/...` ou preencha origem e destino com coordenadas (`-23.6295,-46.5163`) ou endereço. Links curtos `maps.app.goo.gl` não abrem no navegador — abra no Google Maps e copie a URL completa.
2. **Várias rotas:** clique em **Adicionar rota** para somar ida, volta ou trajetos diferentes na mesma conta. O resultado mostra cada rota e o total.
3. **Tempo do Google Maps:** se quiser, informe o tempo que o Google mostra no **modo bicicleta convencional**. O simulador usa esse tempo para calibrar o tempo da e-bike; sem ele, mostra a estimativa do modelo.
4. **Bike:** comece pelo preset da V9 Max e ajuste bateria (V × Ah × quantidade), potência, velocidade máxima, marchas, PAS/pedalada, terreno, aro, pesos e paradas. Use **Avançado** para vento, temperatura, saúde da bateria, reserva e calibração.
5. **Calcular rotas:** o simulador busca a rota de bicicleta, as elevações e devolve energia, subida/descida, perfil de elevação, tempo e saldo de bateria.

## O que o modelo faz

- **Rota:** usa o roteador público de bicicleta do OpenStreetMap (FOSSGIS/OSRM) com a geometria real das ruas.
- **Relevo:** amostra até 80 pontos da rota e busca a elevação no Open-Meteo (DEM ~90 m). Calcula subida e descida acumuladas e a inclinação de cada trecho.
- **Energia:** aplica física por segmento — resistência de rolagem (terreno, aro, piso molhado), gravidade na inclinação, arrasto aerodinâmico (velocidade + vento) — contra a potência do motor e do pedal. Soma a energia das paradas urbanas e a calibração escolhida.
- **Tempo:** modela a velocidade em cada trecho (limitada pela potência na subida, velocidade máxima e terreno). Se você informar o tempo do Google Maps no modo bicicleta, o modelo calcula o tempo de uma bike convencional e aplica o mesmo fator de correção na e-bike.
- **Autonomia:** `Wh da bateria × saúde × fator de temperatura`; a reserva escolhida (padrão 15%) fica separada do total para você planejar.

## Presets e valores de referência

| Preset | Bateria | Energia | Uso típico |
|---|---|---|---|
| V9 Max 15,6 Ah | 48 V × 15,6 Ah | 748,8 Wh | Padrão de fábrica |
| V9 Max 20 Ah | 48 V × 20 Ah | 960 Wh | Bateria única maior |
| V9 Max S | 48 V × 20 Ah × 2 | 1.920 Wh | Duas baterias de fábrica |
| Personalizado | V × Ah × N | calculado | Outras bikes ou packs |

O padrão usa ciclista de 75 kg, bike de 46 kg, asfalto, 20″, 1000 W, 48 km/h e PAS + pedal médio. Troque pelos seus números para comparar com a realidade.

## Limites e cuidados

- **É estimativa, não homologação.** DEM de 90 m suaviza relevo curto; trânsito, semáforos, vento real, postura e calibragem dos pneus mudam o consumo. Trate a reserva como margem de segurança, não como promessa.
- **Calibre com sua medição:** rode um trajeto conhecido, anote km e % de bateria e compare com o resultado; use o ajuste de consumo (%) para aproximar o modelo da sua unidade.
- **Tempo sem Google:** a estimativa é de fluxo relativamente livre; em cidade congestionada, informe o tempo do Google Maps (modo bicicleta) ou aumente as paradas por km.
- **Serviços públicos:** OpenStreetMap/Photon/Nominatim, FOSSGIS/OSRM e Open-Meteo têm limites de uso e disponibilidade. Se um serviço falhar, tente novamente em alguns segundos ou informe origem e destino por coordenadas (`lat,lon`).
- **Privacidade:** os endereços/coordenadas são enviados diretamente do seu navegador para esses serviços públicos; o Atlas não recebe nem armazena rotas.
- **Links do Google:** o simulador lê coordenadas e endereços da URL; o Google pode mudar o formato. `maps.app.goo.gl` exige expansão manual.
- **Segurança:** 48 km/h não é velocidade de trajeto inteiro. O simulador não substitui freios, pneus, capacete, luva e direção defensiva — veja [Segurança no trânsito](../lei-rua/cap22a-transito-principios-vias.md) e [Legislação](../lei-rua/cap18-legislacao.md).

## Continue lendo

- [Como melhorar a autonomia pelo painel H6C-2](melhorar-painel.md)
- [Como melhorar a autonomia: direção e dicas](melhorar-direcao.md)
- [Autonomia — Wh/km, medição e alavancas](../autonomia/cap14a-conta-medicao-alavancas.md)
- [Autonomia — bateria maior e custo](../autonomia/cap14c-bateria-maior-custo.md)
- [Bateria — tensão, BMS, carga e carregador](../bike/cap11a-bateria-tensao-carga.md)

<p class="fineprint">Roteamento: OpenStreetMap contributors / FOSSGIS OSRM. Elevação: Open-Meteo. Geocodificação: Photon (Komoot) e Nominatim (OpenStreetMap). Dados do guia: V9 Max com painel H6C-2, versão 2.3 (19/12/2026).</p>
