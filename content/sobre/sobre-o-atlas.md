---
title: "Sobre o Atlas V9 Max"
nav_title: "Sobre, créditos e licença"
description: "Nome, propósito, créditos a Richard F, licença MIT, como o site foi gerado e como editar ou recompilar. Edição independente do guia V9 Max v2.3."
order: 1
---

**Atlas V9 Max** é a edição web estática do guia de campo da Nova V9 Max com painel H6C-2. Reúne o texto da versão Markdown **v2.3 (19/12/2026)** em páginas curtas, com busca, tema claro/escuro, diagramas Mermaid com visor de zoom e um simulador de autonomia por rota.

## Créditos

- **Créditos especiais a Richard F** — idealização, direção e revisão deste projeto.
- **Conteúdo:** guia independente V9 Max + H6C-2, edição v2.3. Sem vínculo com Haytrix, V9 Max, vendedores ou marcas citadas.
- **Fontes e bases:** anúncio `meli.pdf` (Mercado Livre, consulta 19/12/2026), tutoriais do H6C-2, Resolução CONTRAN 996/2023, CTB, fichas oficiais, fontes de mercado e relatos de proprietários/reviews/Reclame Aqui consultados em dezembro/2026. Veja [Fontes oficiais e apoio](../fontes/fontes-oficiais-e-apoio.md).
- **Tecnologia:** [Marked](https://marked.js.org/) (Markdown), [Mermaid](https://mermaid.js.org/) (diagramas), [Courier Prime](https://fonts.google.com/specimen/Courier+Prime) (fonte, OFL), [Photon](https://photon.komoot.io/), [Nominatim/OpenStreetMap](https://www.openstreetmap.org/copyright), [FOSSGIS/OSRM](https://routing.openstreetmap.de/), [Open-Meteo](https://open-meteo.com/) (elevação e geocodificação auxiliar).
- **Código:** licença [MIT](https://github.com/cyberAlchem1st/atlas-v9-max/blob/main/LICENSE). Você pode usar, copiar, modificar e distribuir mantendo o aviso de copyright.

## Edição importada

> **Versão Markdown v2.3 — 19/12/2026.** Operação, configuração do painel, mecânica, bateria, autonomia, manutenção, legislação, alternativas de mercado e segurança no trânsito para a Nova V9 Max 1000 W 2026 em uso desbloqueado (~48 km/h), em Santo André/SP.
>
> **Edição independente.** Sem vínculo com Haytrix, V9 Max, vendedores ou marcas citadas. Recursos variam por lote e firmware; em divergência, prevalecem o manual da sua unidade e a assistência autorizada.
>
> **Base:** anúncio `meli.pdf` (Mercado Livre, consulta de 19/12/2026), tutoriais do H6C-2, Resolução CONTRAN 996/2023, CTB, fichas oficiais, fontes de mercado e relatos de proprietários/reviews/Reclame Aqui consultados em dezembro/2026. Preços, disponibilidade e autonomia mudam com o tempo.

## Como o site funciona

- **SPA estática, sem backend:** o conteúdo fica em `content/**/*.md`; o navegador busca o Markdown, renderiza com Marked e transforma blocos `mermaid` em SVG.
- **Busca client-side:** `assets/generated/search-index.json` é gerado no build a partir de cada seção; a busca roda inteira no navegador.
- **Tema:** claro (papel branco + tinta preta) e escuro (preto + rosa), alternável e persistido em `localStorage`.
- **Diagramas:** clique em qualquer Mermaid para abrir o visor com zoom, arrastar, ajustar, minimizar e fechar.
- **Simulador:** funções puras em `assets/simulator-core.js`; chamadas de rota/elevação feitas direto do navegador para APIs públicas.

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

Crie uma pasta nova com `_meta.json` (`{"title": "...", "order": 13}`) para um grupo novo. O build valida links internos (`#âncora` e `../pasta/pagina.md`), gera a árvore lateral, o índice de busca e copia tudo para `_site/`. O workflow `.github/workflows/pages.yml` publica `_site/` no GitHub Pages a cada push na `main`.

O importador `scripts/import_guide.py` reconstrói a árvore a partir de `origem/guia-v2.3.md`; edite os arquivos em `content/` para mudanças normais, sem rodar o importador de novo.

## Licença

MIT © 2026 Richard F. Consulte o arquivo `LICENSE` no repositório.

## Aviso

O conteúdo é informativo e independente. Não é manual oficial, laudo ou homologação. Ajustes elétricos, baterias, freios, suspensão, pneus e alterações de velocidade envolvem risco e podem afetar garantia e enquadramento legal. Em divergência, prevalecem o manual da sua unidade, a legislação vigente e a assistência autorizada.
