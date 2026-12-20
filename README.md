# Atlas V9 Max

Site estático do guia de campo da **Nova V9 Max com painel H6C-2** — versão Markdown **2.3 (19/12/2026)**. Reúne operação do painel, bateria, manutenção, autonomia real, legislação, segurança no trânsito e um **simulador de autonomia por rota** que lê subidas e descidas do trajeto.

- Site: <https://cyberalchem1st.github.io/atlas-v9-max/>
- Repositório: <https://github.com/cyberAlchem1st/atlas-v9-max>
- Créditos: **Richard F** · Licença: **MIT** (`LICENSE`)
- Edição independente; sem vínculo com Haytrix, V9 Max, vendedores ou marcas citadas.

## Como rodar localmente

```bash
python3 scripts/build.py            # gera assets/generated/ e _site/
python3 scripts/build.py --serve    # serve _site/ em http://127.0.0.1:8000
PORT=9393 python3 scripts/build.py --serve  # porta personalizada
```

Não precisa de Node, npm ou backend. O build usa apenas Python 3 stdlib.

## Estrutura

```
content/                 páginas Markdown (fonte de verdade), agrupadas por pasta
  _meta.json             título e ordem de cada grupo
  index.md               home
  painel/ bike/ ...      capítulos importados do guia
assets/
  style.css              tema escuro (preto + rosa) e claro (branco + preto)
  app.js                 SPA hash router, Markdown, busca, tema, Mermaid, viewer
  simulator-core.js      física, Google Maps, OSRM/Photon/Open-Meteo (também Node)
  simulator.js           interface do simulador
  widgets.js             mapa do guia, calculadora de bateria, classificador legal, impacto de velocidade
  vendor/                marked 15.0.7 + mermaid (locais, sem CDN)
  fonts/                 Courier Prime (OFL)
  generated/             site-data.js + search-index.json (gerados; não editar)
origem/guia-v2.3.md      cópia de proveniência do guia final
scripts/
  import_guide.py        reconstrói content/ a partir de origem/guia-v2.3.md
  build.py               valida links, gera navegação/busca e monta _site/
tests/                   testes Node do núcleo do simulador
```

## Como adicionar ou editar conteúdo

1. Edite um `.md` existente em `content/` (frontmatter `title`, `nav_title`, `description`, `order`).
2. Para uma página nova, crie o `.md` na pasta do grupo; para um grupo novo, crie a pasta com `_meta.json`:

```json
{ "title": "Meu grupo", "order": 13 }
```

3. Rode `python3 scripts/build.py`. O build falha se houver link `.md` ou âncora `#...` quebrada — corrija antes de publicar.
4. Links entre páginas usam caminho relativo (`../bike/cap11a-bateria-tensao-carga.md#s11-1`); âncoras da mesma página usam `#nome-da-ancora`. O app converte ambos para rotas SPA `#/pagina#ancora`.

## Simulador de autonomia

Roda 100% no navegador e usa APIs públicas sem chave:

- **Geocodificação:** Photon (Komoot) com fallback Nominatim (OpenStreetMap)
- **Rota de bicicleta:** FOSSGIS/OSRM `routed-bike` (OpenStreetMap)
- **Elevação:** Open-Meteo (DEM ~90 m, até 80 amostras)
- **Google Maps:** aceita URL completa `google.com/maps/dir/...` (lê coordenadas, endereços e waypoints). Links curtos `maps.app.goo.gl` precisam ser abertos e copiados por extenso.

O modelo aplica por segmento rolagem + gravidade + arrasto aerodinâmico contra a potência do motor e do pedal; converte bateria→roda com eficiência de 75%; soma paradas urbanas; e, se você informar o tempo do Google Maps no modo bicicleta, calibra o tempo da e-bike pelo fator do tempo de uma bike convencional. Presets: V9 Max 15,6 Ah (48/32 km/h), 20 Ah, V9 Max S 2×20 Ah e personalizado.

> É estimativa, não homologação. DEM de 90 m suaviza relevo curto; trânsito, vento, postura e calibragem mudam o consumo. Use a reserva como margem de segurança.

## Deploy

O workflow `.github/workflows/pages.yml` roda `python3 scripts/build.py` e publica `_site/` no GitHub Pages a cada push na `main` (ou manualmente em **Actions → Run workflow**). O repositório precisa ser público para o Pages gratuito.

## Testes

```bash
node tests/simulator-core.test.js
node --check assets/app.js assets/simulator.js assets/widgets.js assets/simulator-core.js
```

## Licença e créditos

MIT © 2026 **Richard F**. Consulte `LICENSE`. Fontes e bases citadas no guia: anúncio `meli.pdf` (Mercado Livre, consulta 19/12/2026), tutoriais do H6C-2, Resolução CONTRAN 996/2023, CTB, fichas oficiais, fontes de mercado e relatos de proprietários/reviews/Reclame Aqui consultados em dezembro/2026. Em divergência, prevalecem o manual da sua unidade, a legislação vigente e a assistência autorizada.
