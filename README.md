# Atlas V9 Max

Site estático do guia técnico da **Nova V9 Max com painel H6C-2** e bicicletas elétricas urbanas de 1000 W. Reúne operação do painel, bateria, manutenção, autonomia real, legislação, segurança no trânsito e um **simulador de autonomia por rota** que calcula subidas e descidas reais.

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
content/                 páginas Markdown organizadas em 8 tópicos temáticos
  _meta.json             título e ordem de cada tópico
  index.md               página inicial
assets/
  style.css              tema escuro (preto + rosa) e claro (branco + preto), fonte neutra do sistema
  app.js                 roteador hash SPA, sidebar colapsável, Marked, Mermaid + visor zoom/pan, busca
  simulator-core.js      física do simulador (funções puras, testáveis em Node)
  simulator.js           interface do simulador (OSRM + Open-Meteo + Photon/Nominatim)
  widgets.js             mapa do guia, calculadora de bateria, classificador legal e impacto de velocidade
  vendor/                marked.min.js e mermaid.min.js
  generated/             site-data.js e search-index.json (gerados no build)
scripts/
  build.py               compila _site/ e valida links internos, âncoras e rotas SPA
tests/
  simulator-core.test.js testes unitários do núcleo físico do simulador
.github/workflows/
  pages.yml              build + deploy automático no GitHub Pages
```

## Como adicionar ou editar páginas

1. Edite qualquer `.md` em `content/` ou crie um arquivo novo com frontmatter:

```yaml
---
title: "Título da página"
nav_title: "Título curto na barra lateral"
description: "Resumo exibido no cabeçalho e na busca."
order: 10
---
```

2. Para criar um tópico novo, crie uma pasta dentro de `content/` com `_meta.json`:

```json
{"title": "Nome do tópico", "order": 9}
```

3. Rode `python3 scripts/build.py` (valida links `.md`, `#âncora` e rotas `#/...` e atualiza a busca) e faça commit + push na `main`.

## Testes

```bash
python3 scripts/build.py --check
node --check assets/app.js assets/simulator-core.js assets/simulator.js assets/widgets.js
node tests/simulator-core.test.js
```

## Créditos e licença

MIT © 2026 **Richard F**. Consulte `LICENSE`. Fontes técnicas e referências oficiais listadas em `content/fontes/`.
