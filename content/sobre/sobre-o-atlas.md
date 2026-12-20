---
title: "Sobre o Atlas V9 Max"
nav_title: "Sobre, créditos e licença"
description: "Propósito do projeto, créditos a Richard F, licença MIT, arquitetura do site e como contribuir ou recompilar."
order: 8
---

**Atlas V9 Max** é um guia técnico independente em formato web dedicado à **Nova V9 Max** (com painel **H6C-2**) e bicicletas elétricas urbanas de 1000 W. Reúne operação do display, mecânica, bateria, manutenção, autonomia real, legislação brasileira, segurança no trânsito e um simulador de autonomia por rota com leitura de relevo.

## Créditos

- **Créditos especiais a Richard F** — idealização, direção e revisão deste projeto.
- **Conteúdo:** guia independente focado na V9 Max, painel H6C-2 e bikes elétricas urbanas. Sem vínculo com Haytrix, V9 Max, vendedores ou marcas citadas.
- **Fontes e bases:** fichas técnicas de mercado, manuais e tutoriais do H6C-2, Resolução CONTRAN 996/2023, Código de Trânsito Brasileiro (CTB), literatura técnica de baterias e torque, além de relatos de proprietários e comparativos. Veja [Fontes oficiais e apoio](../fontes/fontes-oficiais-e-apoio.md).
- **Tecnologia:** [Marked](https://marked.js.org/) (Markdown), [Mermaid](https://mermaid.js.org/) (diagramas), [Photon](https://photon.komoot.io/), [Nominatim/OpenStreetMap](https://www.openstreetmap.org/copyright), [FOSSGIS/OSRM](https://routing.openstreetmap.de/) e [Open-Meteo](https://open-meteo.com/) (roteamento, elevação e geocodificação).
- **Código:** licença [MIT](https://github.com/cyberAlchem1st/atlas-v9-max/blob/main/LICENSE). Você pode usar, copiar, modificar e distribuir mantendo o aviso de copyright.

## Como o site funciona

- **SPA estática, sem backend:** o conteúdo fica em `content/**/*.md`; o navegador busca o Markdown, renderiza com Marked e transforma blocos `mermaid` em SVG.
- **Busca client-side:** `assets/generated/search-index.json` é gerado no build a partir de cada seção; a busca roda inteira no navegador.
- **Tema:** escuro (preto + rosa) e claro (branco + preto), alternável e persistido em `localStorage`.
- **Diagramas:** clique em qualquer fluxograma Mermaid para abrir o visor com zoom, arraste, ajuste automático, minimizar e fechar.
- **Simulador:** funções puras em `assets/simulator-core.js`; chamadas de rota e elevação feitas direto do navegador para APIs públicas.

## Como editar e recompilar

```bash
# na raiz do repositório
python3 scripts/build.py          # gera assets/generated/ e _site/
python3 scripts/build.py --serve  # compila e serve em http://127.0.0.1:8000
```

Para adicionar uma página, crie um `.md` em uma pasta de `content/` com frontmatter:

```yaml
---
title: "Título da página"
nav_title: "Título curto na navegação"
description: "Resumo exibido no cabeçalho e na busca."
order: 10
---
```

Crie uma pasta nova com `_meta.json` (`{"title": "...", "order": 9}`) para um tópico novo. O build valida links internos (`#âncora`, `../pasta/pagina.md` e rotas `#/...`), gera a navegação lateral, o índice de busca e copia os arquivos públicos para `_site/`. O workflow `.github/workflows/pages.yml` publica `_site/` no GitHub Pages a cada push na `main`.

## Licença

MIT © 2026 Richard F. Consulte o arquivo `LICENSE` no repositório.

## Aviso

O conteúdo é informativo e independente. Não é manual oficial, laudo ou homologação. Ajustes elétricos, baterias, freios, suspensão, pneus e alterações de velocidade envolvem risco e podem afetar garantia e enquadramento legal. Em divergência, prevalecem o manual da sua unidade, a legislação vigente e a assistência autorizada.
