#!/usr/bin/env python3
"""Importa o guia Markdown v2.3 (fonte em origem/guia-v2.3.md) para a árvore content/.

Uso (a partir da raiz do repositório):
    python3 scripts/import_guide.py

O importador preserva o texto e as âncoras do guia, remove o H2 de capítulo (que
vira o título da página) e sobe um nível nos demais headings. Capítulos longos
são divididos por faixas de seções H3, listadas em PAGES.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "origem" / "guia-v2.3.md"
CONTENT = ROOT / "content"

GROUPS = {
    "inicio": ("Início", 1),
    "painel": ("Painel H6C-2", 2),
    "bike": ("Bicicleta & manutenção", 3),
    "autonomia-pratica": ("Autonomia na prática", 4),
    "autonomia": ("Autonomia a fundo", 5),
    "diagnostico": ("Diagnóstico & ajustes", 6),
    "compra": ("Compra & mercado", 7),
    "lei-rua": ("Legislação & rua", 8),
    "referencia": ("Consulta rápida", 9),
    "donos": ("Voz dos donos", 10),
    "fontes": ("Fontes & versão", 11),
    "sobre": ("Sobre", 12),
}

# (arquivo, título, H2 de origem, seções H3 incluídas ou None, grupo, ordem, nav_title, append)
PAGES = [
    # Início
    (
        "inicio/resumo-executivo",
        "Resumo executivo",
        "Resumo executivo",
        None,
        "inicio",
        1,
        "Resumo executivo",
        "",
    ),
    (
        "inicio/mapa-do-guia",
        "Mapa do guia",
        "Sumário",
        None,
        "inicio",
        2,
        "Mapa do guia",
        '<div data-widget="site-map"></div>\n\n',
    ),
    (
        "inicio/leitura-critica",
        "Leitura crítica do PDF do Gemini — o que acerta e onde erra",
        "Leitura crítica do PDF do Gemini — o que acerta e onde erra",
        None,
        "inicio",
        3,
        "Crítica do PDF do Gemini",
        "",
    ),
    # Painel H6C-2
    (
        "painel/cap1-painel-e-v9max",
        "1. O painel H6C-2 e a V9 Max",
        "1. O painel H6C-2 e a V9 Max",
        None,
        "painel",
        1,
        "1. Painel e V9 Max",
        "",
    ),
    (
        "painel/cap2-conhecendo-display",
        "2. Conhecendo o display",
        "2. Conhecendo o display",
        None,
        "painel",
        2,
        "2. O display",
        "",
    ),
    (
        "painel/cap3-ligar-desligar-travar",
        "3. Ligar, desligar e travar",
        "3. Ligar, desligar e travar",
        None,
        "painel",
        3,
        "3. Ligar e travar",
        "",
    ),
    (
        "painel/cap4a-uso-controles",
        "4. Uso no dia a dia — controles e leituras",
        "4. Uso no dia a dia",
        ["4.1 ", "4.2 ", "4.3 ", "4.4 ", "4.5 ", "4.6 ", "4.7 "],
        "painel",
        4,
        "4. Uso — controles",
        "",
    ),
    (
        "painel/cap4b-uso-habitos-pedalada",
        "4. Uso no dia a dia — hábitos e pedalada",
        "4. Uso no dia a dia",
        ["4.8 ", "4.9 "],
        "painel",
        5,
        "4. Uso — hábitos e pedalada",
        "",
    ),
    (
        "painel/cap5-menu-configuracoes",
        "5. O menu de configurações",
        "5. O menu de configurações",
        None,
        "painel",
        6,
        "5. O menu",
        "",
    ),
    (
        "painel/cap6a-config-p01-p05",
        "6. Configurações, uma a uma — P01, P03 e P05",
        "6. Configurações, uma a uma",
        ["6.1 ", "6.2 ", "6.3 "],
        "painel",
        7,
        "6. Config — P01 a P05",
        "",
    ),
    (
        "painel/cap6b-config-p06-p10",
        "6. Configurações, uma a uma — P06 a P10",
        "6. Configurações, uma a uma",
        ["6.4 ", "6.5 ", "6.6 ", "6.7 ", "6.8 "],
        "painel",
        8,
        "6. Config — P06 a P10",
        "",
    ),
    (
        "painel/cap7-senha",
        "7. Senha: trocar e recuperar",
        "7. Senha: trocar e recuperar",
        None,
        "painel",
        9,
        "7. Senha",
        "",
    ),
    (
        "painel/cap8-cartoes-nfc",
        "8. Cartões NFC",
        "8. Cartões NFC",
        None,
        "painel",
        10,
        "8. Cartões NFC",
        "",
    ),
    # Bicicleta & manutenção
    (
        "bike/cap9a-ficha-quadro-rodas",
        "9. A bicicleta — ficha, quadro, rodas e pneus",
        "9. A bicicleta por inteiro",
        ["9.1 ", "9.2 ", "9.3 "],
        "bike",
        1,
        "9. Ficha, quadro e rodas",
        "",
    ),
    (
        "bike/cap9b-freios-transmissao-suspensao",
        "9. A bicicleta — freios, transmissão e suspensão",
        "9. A bicicleta por inteiro",
        ["9.4 ", "9.5 ", "9.6 ", "9.7 "],
        "bike",
        2,
        "9. Freios, câmbio e suspensão",
        "",
    ),
    (
        "bike/cap10-motor-controlador",
        "10. Motor, controlador e sistema elétrico",
        "10. Motor, controlador e sistema elétrico",
        None,
        "bike",
        3,
        "10. Motor e sistema elétrico",
        "",
    ),
    (
        "bike/cap11a-bateria-tensao-carga",
        "11. Bateria e recarga — tensão, BMS, carga e carregador",
        "11. Bateria e recarga",
        ["11.1 ", "11.2 ", "11.3 ", "11.4 "],
        "bike",
        4,
        "11. Bateria — tensão e carga",
        "",
    ),
    (
        "bike/cap11b-bateria-vida-seguranca",
        "11. Bateria e recarga — vida útil, segunda bateria e segurança",
        "11. Bateria e recarga",
        ["11.5 ", "11.6 ", "11.7 ", "11.8 "],
        "bike",
        5,
        "11. Bateria — vida e segurança",
        "",
    ),
    (
        "bike/cap12-ergonomia-garupa-carga",
        "12. Ergonomia, passageiro e carga",
        "12. Ergonomia, passageiro e carga",
        None,
        "bike",
        6,
        "12. Ergonomia e garupa",
        "",
    ),
    (
        "bike/cap13-manutencao-preventiva",
        "13. Manutenção preventiva",
        "13. Manutenção preventiva",
        None,
        "bike",
        7,
        "13. Manutenção",
        "",
    ),
    # Autonomia a fundo
    (
        "autonomia/cap14a-conta-medicao-alavancas",
        "14. Autonomia — Wh/km, medição e alavancas",
        "14. Autonomia: como aumentar de verdade",
        ["14.1 ", "14.2 ", "14.3 "],
        "autonomia",
        1,
        "14. Wh/km, medição e alavancas",
        "",
    ),
    (
        "autonomia/cap14b-protocolo-mitos-hardware",
        "14. Autonomia — protocolo, mitos e hardware",
        "14. Autonomia: como aumentar de verdade",
        ["14.4 ", "14.5 ", "14.6 "],
        "autonomia",
        2,
        "14. Protocolo, mitos e hardware",
        "",
    ),
    (
        "autonomia/cap14c-bateria-maior-custo",
        "14. Autonomia — bateria maior, duas baterias e custo",
        "14. Autonomia: como aumentar de verdade",
        ["14.7 ", "14.8 ", "14.9 ", "14.10 "],
        "autonomia",
        3,
        "14. Bateria maior e custo",
        "",
    ),
    # Diagnóstico
    (
        "diagnostico/cap15-diagnostico-codigos",
        "15. Diagnóstico: códigos e sintomas",
        "15. Diagnóstico: códigos e sintomas",
        None,
        "diagnostico",
        1,
        "15. Diagnóstico",
        "",
    ),
    (
        "diagnostico/cap16-ajustes-recomendados",
        "16. Ajustes recomendados",
        "16. Ajustes recomendados",
        None,
        "diagnostico",
        2,
        "16. Ajustes recomendados",
        "",
    ),
    # Compra
    (
        "compra/cap17a-mercado-ofertas",
        "17. Mercado — o que a V9 Max entrega e as alternativas",
        "17. Alternativas à V9 Max e decisão de compra",
        ["17.1 ", "17.2 ", "17.2.1 "],
        "compra",
        1,
        "17. Mercado e alternativas",
        "",
    ),
    (
        "compra/cap17b-decisao-compra",
        "17. Decisão de compra — comparar, checklist e veredito",
        "17. Alternativas à V9 Max e decisão de compra",
        ["17.3 ", "17.4 ", "17.5 ", "17.6 ", "17.7 "],
        "compra",
        2,
        "17. Decisão de compra",
        "",
    ),
    # Legislação & rua
    (
        "lei-rua/cap18-legislacao",
        "18. Legislação e segurança",
        "18. Legislação e segurança",
        None,
        "lei-rua",
        1,
        "18. Legislação e segurança",
        "",
    ),
    (
        "lei-rua/cap22a-transito-principios-vias",
        "22. Segurança no trânsito — princípios, vias e cruzamentos",
        "22. Segurança no trânsito para deslocamento de trabalho",
        ["22.1 ", "22.2 ", "22.3 "],
        "lei-rua",
        2,
        "22. Trânsito — princípios e vias",
        "",
    ),
    (
        "lei-rua/cap22b-transito-carros-subidas-chuva",
        "22. Segurança no trânsito — carros, subidas, chuva e pedestres",
        "22. Segurança no trânsito para deslocamento de trabalho",
        ["22.4 ", "22.5 ", "22.6 ", "22.7 "],
        "lei-rua",
        3,
        "22. Trânsito — carros e clima",
        "",
    ),
    (
        "lei-rua/cap22c-transito-emergencias-check",
        "22. Segurança no trânsito — emergências e check do trajeto",
        "22. Segurança no trânsito para deslocamento de trabalho",
        ["22.8 ", "22.9 ", "22.10 "],
        "lei-rua",
        4,
        "22. Trânsito — emergências",
        "",
    ),
    # Consulta rápida
    (
        "referencia/cap19a-faq-painel-bike-bateria",
        "19. Perguntas frequentes — painel, bike e bateria",
        "19. Perguntas frequentes",
        [
            "O H6C-2",
            "Posso instalar o H6C-2",
            "Qual é a diferença entre H6C",
            "A senha 1111",
            "Dá para ligar",
            "Quantos cartões",
            "O painel mostra",
            "O que são VOL",
            "Por que a autonomia cai",
            "Posso lavar",
            "A bike ficou",
            "Desbloquear a velocidade",
            "O display é",
            "Como saber se a bateria",
            "Por que o acelerador",
            "A V9 Max desbloqueada",
            "PAS 0 com",
            "O PDF do Gemini",
        ],
        "referencia",
        1,
        "19. FAQ — painel e uso",
        "",
    ),
    (
        "referencia/cap19b-faq-autonomia-legal-compra",
        "19. Perguntas frequentes — autonomia, legislação e compra",
        "19. Perguntas frequentes",
        [
            "A V9 Max é bicicleta",
            "Posso instalar bateria",
            "Já tem relato",
            "Vale trocar a V9 Max por uma OUXI",
            "Posso ligar duas baterias",
            "Quanto pesa",
            "Qual a pressão",
            "Preciso de CNH",
            "Quanto custa",
            "Vale trocar a V9 Max por uma V20",
            "Posso trocar o pneu",
            "O que fazer se a bateria",
            "O que fazer se o painel",
        ],
        "referencia",
        2,
        "19. FAQ — autonomia e compra",
        "",
    ),
    (
        "referencia/cap20-glossario",
        "20. Glossário",
        "20. Glossário",
        None,
        "referencia",
        3,
        "20. Glossário",
        "",
    ),
    (
        "referencia/cap21-cartao-consulta",
        "21. Cartão de consulta rápida",
        "21. Cartão de consulta rápida",
        None,
        "referencia",
        4,
        "21. Cartão de consulta",
        "",
    ),
    # Voz dos donos
    (
        "donos/anexo-a1-a2",
        "Anexo — Voz de proprietários (A.1–A.2)",
        "Anexo — Voz de proprietários: críticas comuns, contornos e bizus",
        ["A.1 ", "A.2 "],
        "donos",
        1,
        "A.1–A.2 Elogios e autonomia real",
        "",
    ),
    (
        "donos/anexo-a3-a5",
        "Anexo — Voz de proprietários (A.3–A.5)",
        "Anexo — Voz de proprietários: críticas comuns, contornos e bizus",
        ["A.3 ", "A.4 ", "A.5 "],
        "donos",
        2,
        "A.3–A.5 Peso, montagem, pneus",
        "",
    ),
    (
        "donos/anexo-a6-a7",
        "Anexo — Voz de proprietários (A.6–A.7)",
        "Anexo — Voz de proprietários: críticas comuns, contornos e bizus",
        ["A.6 ", "A.7 "],
        "donos",
        3,
        "A.6–A.7 Chuva, garantia e NF",
        "",
    ),
    (
        "donos/anexo-a8-a10",
        "Anexo — Voz de proprietários (A.8–A.10)",
        "Anexo — Voz de proprietários: críticas comuns, contornos e bizus",
        ["A.8 ", "A.9 ", "A.10 "],
        "donos",
        4,
        "A.8–A.10 Lei, ação e checklist",
        "",
    ),
    (
        "donos/anexo-a11-a12",
        "Anexo — Voz de proprietários (A.11–A.12)",
        "Anexo — Voz de proprietários: críticas comuns, contornos e bizus",
        ["A.11 ", "A.12 "],
        "donos",
        5,
        "A.11–A.12 Bizus e limites",
        "",
    ),
    # Fontes
    (
        "fontes/fontes-oficiais-e-apoio",
        "Fontes — documentos oficiais, painel e versões",
        "Fontes, notas e versão",
        ["Fontes primárias", "Display H6C-2", "Versões de bateria"],
        "fontes",
        1,
        "Fontes oficiais e apoio",
        "",
    ),
    (
        "fontes/fontes-proprietarios-e-mercado",
        "Fontes — proprietários, reviews e mercado",
        "Fontes, notas e versão",
        ["Voz de proprietários", "Mercado — anúncios"],
        "fontes",
        2,
        "Proprietários e mercado",
        "",
    ),
    (
        "fontes/fontes-limitacoes-e-versao",
        "Fontes — limitações, perguntas abertas e versão",
        "Fontes, notas e versão",
        ["Limitações e perguntas", "Registro de versões"],
        "fontes",
        3,
        "Limitações e versão",
        "",
    ),
]

EXTRA_APPENDS = {
    "bike/cap11a-bateria-tensao-carga": '\n<div data-widget="battery-calculator"></div>\n',
    "lei-rua/cap18-legislacao": '\n<div data-widget="legal-classifier"></div>\n',
}


def split_h2_sections(text: str):
    """Retorna capítulos H2 com preamble, seções H3 e âncoras prefixadas."""
    lines = text.splitlines()
    in_fence = False
    h2s = []
    for i, line in enumerate(lines):
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if not in_fence and line.startswith("## "):
            h2s.append(i)

    def prefix_start(idx: int, floor: int):
        """Inclui linhas <a id=...> imediatamente antes do heading."""
        j = idx - 1
        anchor_start = idx
        while j > floor:
            s = lines[j].strip()
            if s == "":
                j -= 1
                continue
            if re.fullmatch(r'<a id="[^"]+"></a>', s):
                anchor_start = j
                j -= 1
                continue
            break
        return anchor_start

    chapters = []
    for n, idx in enumerate(h2s):
        next_idx = h2s[n + 1] if n + 1 < len(h2s) else len(lines)
        own_start = prefix_start(idx, 0 if n == 0 else h2s[n - 1])
        next_own_start = prefix_start(next_idx, idx) if n + 1 < len(h2s) else len(lines)
        body_start = idx + 1
        body_end = next_own_start if n + 1 < len(h2s) else len(lines)
        # remove trailing chapter anchor/banner lines (---) that belong to next chapter
        own_prefix = lines[own_start:idx]
        body_lines = lines[body_start:body_end]

        # Localiza seções H3 fora de cercas; âncoras imediatamente anteriores
        # pertencem à seção seguinte.
        h3_starts = []
        in_fence = False
        for k, line in enumerate(body_lines):
            if line.strip().startswith("```"):
                in_fence = not in_fence
                continue
            if not in_fence and line.startswith("### "):
                a = k - 1
                start = k
                while a >= 0:
                    s = body_lines[a].strip()
                    if s == "":
                        a -= 1
                        continue
                    if re.fullmatch(r'<a id="[^"]+"></a>', s):
                        start = a
                        a -= 1
                        continue
                    break
                h3_starts.append(start)
        sections = []
        for s_i, start in enumerate(h3_starts):
            end = h3_starts[s_i + 1] if s_i + 1 < len(h3_starts) else len(body_lines)
            heading = next(l for l in body_lines[start:end] if l.startswith("### "))
            sections.append((heading[4:].strip(), body_lines[start:end]))
        preamble_end = h3_starts[0] if h3_starts else len(body_lines)
        preamble = body_lines[:preamble_end]
        chapters.append(
            {
                "title": lines[idx][3:].strip(),
                "prefix": own_prefix,
                "preamble": preamble,
                "sections": sections,
            }
        )
    return chapters


def demote_md(md: str) -> str:
    """Remove H2 de capítulo já externalizado e sobe um nível os H3+."""
    out = []
    in_fence = False
    for line in md.splitlines():
        if line.strip().startswith("```"):
            in_fence = not in_fence
            out.append(line)
            continue
        if not in_fence and re.match(r"^#{3,6} ", line):
            line = line[1:]
        out.append(line)
    return "\n".join(out).strip() + "\n"


def clean_for_description(md: str, limit=155):
    text = md
    text = re.sub(r"<a id=[^>]+></a>", " ", text)
    text = re.sub(r"<!--.*?-->", " ", text, flags=re.S)
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"[#>*_`|~-]+", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) > limit:
        cut = text[:limit].rsplit(" ", 1)[0]
        return cut.rstrip(" ,.;:") + "…"
    return text


def main():
    source = SRC.read_text(encoding="utf-8")
    chapters = split_h2_sections(source)
    by_title = {c["title"]: c for c in chapters}
    used = set()
    CONTENT.mkdir(exist_ok=True)

    for group, (title, order) in GROUPS.items():
        d = CONTENT / group
        d.mkdir(parents=True, exist_ok=True)
        (d / "_meta.json").write_text(
            json.dumps({"title": title, "order": order}, ensure_ascii=False, indent=2)
            + "\n",
            encoding="utf-8",
        )

    for rel, title, chapter_title, sections, group, order, nav_title, prepend in PAGES:
        if chapter_title not in by_title:
            raise SystemExit(f"Capítulo não encontrado: {chapter_title}")
        ch = by_title[chapter_title]
        used.add(chapter_title)
        pieces = []
        if sections is None:
            pieces.extend(ch["prefix"])
            pieces.extend(ch["preamble"])
            for _, lines in ch["sections"]:
                pieces.extend(lines)
        else:
            first = True
            include_intro = bool(ch["sections"]) and ch["sections"][0][0].startswith(
                sections[0]
            )
            for wanted in sections:
                matches = [s for s in ch["sections"] if s[0].startswith(wanted)]
                if len(matches) != 1:
                    raise SystemExit(
                        f"Seção H3 ambígua/ausente em {rel}: {wanted!r} -> {[m[0] for m in matches]}"
                    )
                if first and include_intro:
                    pieces.extend(ch["prefix"])
                    pieces.extend(ch["preamble"])
                first = False
                pieces.extend(matches[0][1])
        body = "\n".join(pieces)
        while re.search(r"\n\s*---\s*\n?\s*$", body):
            body = re.sub(r"\n\s*---\s*\n?\s*$", "\n", body)
        body = demote_md(body)
        if prepend:
            body = prepend + body
        body += EXTRA_APPENDS.get(rel, "")
        desc = clean_for_description(body)
        out = CONTENT / (rel + ".md")
        out.parent.mkdir(parents=True, exist_ok=True)
        fm = [
            "---",
            f"title: {json.dumps(title, ensure_ascii=False)}",
            f"nav_title: {json.dumps(nav_title, ensure_ascii=False)}",
            f"description: {json.dumps(desc, ensure_ascii=False)}",
            f"order: {order}",
            "---",
            "",
        ]
        out.write_text("\n".join(fm) + body, encoding="utf-8")
        print(f"OK {out.relative_to(ROOT)} ({len(body)} chars)")

    unused = [t for t in by_title if t not in used]
    if unused:
        print("AVISO capítulos não importados:", unused)
    print(f"Importadas {len(PAGES)} páginas.")


if __name__ == "__main__":
    main()
