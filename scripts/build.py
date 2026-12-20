#!/usr/bin/env python3
"""Compila o site estático Atlas V9 Max.

O que faz:
- lê a árvore content/**/*.md (frontmatter YAML simples + _meta.json por pasta);
- valida links internos (#âncora e links relativos .md);
- gera assets/generated/site-data.js (navegação, páginas e mapa de âncoras);
- gera assets/generated/search-index.json (busca por seção, offline/client-side);
- copia os arquivos públicos para _site/ (pronto para GitHub Pages).

Uso:
    python3 scripts/build.py            # compila _site/
    python3 scripts/build.py --serve    # compila e serve em http://127.0.0.1:8000
    python3 scripts/build.py --check    # só valida (não copia _site)

Para adicionar páginas: crie um .md dentro de uma pasta de content/ com
frontmatter (title, description, order) ou crie uma nova pasta com _meta.json.
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import os
import re
import shutil
import sys
import unicodedata
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
ASSETS = ROOT / "assets"
GEN = ASSETS / "generated"
SITE = ROOT / "_site"

SITE_NAME = "Atlas V9 Max"
SITE_TAGLINE = "Guia de campo do painel H6C-2, autonomia e rua"
REPO_URL = "https://github.com/cyberAlchem1st/atlas-v9-max"
SITE_URL = "https://cyberalchem1st.github.io/atlas-v9-max/"


# --------------------------------------------------------------------------
# utilidades
# --------------------------------------------------------------------------
def slugify(text: str) -> str:
    text = strip_md(text)
    text = unicodedata.normalize("NFKD", text)
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    text = text.encode("ascii", "ignore").decode("ascii").lower()
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text or "secao"


def strip_md(text: str) -> str:
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"`([^`]*)`", r"\1", text)
    text = re.sub(r"!\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"&nbsp;", " ", text)
    text = re.sub(r"&amp;", "&", text)
    text = re.sub(r"&lt;", "<", text)
    text = re.sub(r"&gt;", ">", text)
    text = re.sub(r"&quot;", '"', text)
    text = re.sub(r"&#39;", "'", text)
    text = re.sub(r"[*_~]+", "", text)
    text = re.sub(r"(^|\s)#+\s*", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def parse_frontmatter(raw: str):
    if raw.startswith("\ufeff"):
        raw = raw[1:]
    if not raw.startswith("---"):
        return {}, raw
    lines = raw.splitlines()
    if lines[0].strip() != "---":
        return {}, raw
    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return {}, raw
    meta = {}
    for line in lines[1:end]:
        if not line.strip() or line.lstrip().startswith("#") or ":" not in line:
            continue
        key, val = line.split(":", 1)
        key = key.strip()
        val = val.strip()
        if val.startswith('"') and val.endswith('"'):
            try:
                val = json.loads(val)
            except Exception:
                val = val.strip('"')
        elif val.startswith("'") and val.endswith("'"):
            val = val.strip("'").replace("''", "'")
        elif val.lower() in ("true", "false"):
            val = val.lower() == "true"
        elif re.fullmatch(r"-?\d+", val):
            val = int(val)
        elif re.fullmatch(r"-?\d+\.\d+", val):
            val = float(val)
        meta[key] = val
    return meta, "\n".join(lines[end + 1 :]).lstrip("\n")


def iter_headings(body: str):
    """Gera (line_index, depth, raw_text, title_text) fora de cercas de código."""
    lines = body.splitlines()
    out = []
    in_fence = False
    for i, line in enumerate(lines):
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = re.match(r"^(#{2,4})\s+(.+?)\s*#*\s*$", line)
        if m:
            out.append((i, len(m.group(1)), m.group(2), strip_md(m.group(2))))
    return out


def extract_plain_lines(lines):
    out = []
    in_fence = False
    for line in lines:
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if re.fullmatch(r"\s*<a id=\"[^\"]+\"></a>\s*", line):
            continue
        if re.fullmatch(r"\s*<[^>]+>\s*", line):
            continue
        if re.match(r"^\s*\|?\s*:?-{2,}", line):
            continue
        if line.strip() in ("---", "***", "___"):
            continue
        out.append(line)
    text = "\n".join(out)
    text = re.sub(r"^\s{0,3}>\s?", "", text, flags=re.M)
    text = re.sub(r"^\s*[-*+]\s+", "", text, flags=re.M)
    text = re.sub(r"^\s*\d+[.)]\s+", "", text, flags=re.M)
    text = strip_md(text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


# --------------------------------------------------------------------------
# coleta de páginas
# --------------------------------------------------------------------------
def collect_pages():
    dir_meta = {}
    for meta_file in CONTENT.rglob("_meta.json"):
        try:
            data = json.loads(meta_file.read_text(encoding="utf-8"))
        except Exception as exc:
            raise SystemExit(f"_meta.json inválido em {meta_file}: {exc}")
        rel_dir = meta_file.parent.relative_to(CONTENT).as_posix()
        dir_meta[rel_dir] = {
            "title": data.get("title") or rel_dir,
            "order": int(data.get("order", 999)),
        }

    pages = []
    for md in sorted(CONTENT.rglob("*.md")):
        if any(
            part.startswith((".", "_")) for part in md.relative_to(CONTENT).parts[:-1]
        ):
            continue
        if md.name.startswith("_"):
            continue
        rel = md.relative_to(CONTENT).as_posix()
        page_id = rel[:-3]
        raw = md.read_text(encoding="utf-8")
        meta, body = parse_frontmatter(raw)
        if not meta.get("title"):
            first = next((l for l in body.splitlines() if l.startswith("# ")), None)
            meta["title"] = (
                strip_md(first[2:]) if first else meta.get("nav_title") or page_id
            )
        rel_dir = md.parent.relative_to(CONTENT).as_posix()
        if rel_dir == ".":
            rel_dir = ""
        is_home = bool(meta.get("home")) or page_id == "index"
        # grupo = pasta de primeiro nível (páginas aninhadas herdam o grupo raiz)
        top = rel_dir.split("/")[0] if rel_dir else ""
        group_info = (
            dir_meta.get(rel_dir)
            or dir_meta.get(top)
            or {"title": "Páginas", "order": 999}
        )
        if is_home:
            group_info = {"title": "Início", "order": 0}
        page = {
            "id": page_id,
            "path": rel,
            "dir": rel_dir,
            "group": top,
            "group_title": group_info["title"],
            "group_order": group_info["order"],
            "title": meta["title"],
            "nav_title": meta.get("nav_title") or meta["title"],
            "description": meta.get("description", ""),
            "order": int(meta.get("order", 999)),
            "home": is_home,
            "body": body,
            "raw_meta": meta,
        }
        pages.append(page)

    pages.sort(key=lambda p: (p["group_order"], p["order"], p["path"]))
    # ordena páginas de cada grupo por order; home primeiro
    pages.sort(
        key=lambda p: (0 if p["home"] else 1, p["group_order"], p["order"], p["path"])
    )
    return pages


def analyze_page(page):
    body = page["body"]
    lines = body.splitlines()
    heads = iter_headings(body)
    explicit = re.findall(r'<a id="([^"]+)"></a>', body)

    # heading ids (slug + dedupe), na ordem do documento
    used = set(explicit)
    heading_info = []
    for line_idx, depth, raw, text in heads:
        base = slugify(text)
        slug = base
        n = 2
        while slug in used:
            slug = f"{base}-{n}"
            n += 1
        used.add(slug)
        heading_info.append(
            {"line": line_idx, "depth": depth, "text": text, "id": slug}
        )
    page["headings"] = heading_info
    page["explicit_anchors"] = explicit

    # chunks de busca: cada heading H2/H3 inicia uma seção própria
    section_starts = [
        (h["line"], h["depth"], h["text"], h["id"])
        for h in heading_info
        if h["depth"] <= 3
    ]
    docs = []
    if not section_starts:
        text = extract_plain_lines(lines)
        if text:
            docs.append(
                {
                    "page": page["id"],
                    "page_title": page["nav_title"],
                    "heading": "",
                    "anchor": "",
                    "text": text[:4000],
                }
            )
    else:
        if section_starts[0][0] > 0:
            intro = extract_plain_lines(lines[: section_starts[0][0]])
            if intro:
                docs.append(
                    {
                        "page": page["id"],
                        "page_title": page["nav_title"],
                        "heading": "",
                        "anchor": "",
                        "text": intro[:4000],
                    }
                )
        for i, (line_idx, depth, text, anchor) in enumerate(section_starts):
            end = (
                section_starts[i + 1][0] if i + 1 < len(section_starts) else len(lines)
            )
            chunk_lines = lines[line_idx + 1 : end]
            plain = extract_plain_lines(chunk_lines)
            docs.append(
                {
                    "page": page["id"],
                    "page_title": page["nav_title"],
                    "heading": text,
                    "level": depth,
                    "anchor": anchor,
                    "text": plain[:5000],
                }
            )
    page["search_docs"] = docs
    return page


def collect_links(body: str):
    """Links markdown [texto](destino), imagens e href="#/..." fora de cercas de código."""
    links = []
    in_fence = False
    for line in body.splitlines():
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        for m in re.finditer(r"!?\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)", line):
            links.append(m.group(1))
        for m in re.finditer(r'href="(#/[^"]*)"', line):
            links.append(m.group(1))
    return links


def validate_links(pages):
    by_id = {p["id"]: p for p in pages}
    explicit_anchor_map = {}
    heading_map = {}
    errors = []
    for p in pages:
        heading_map[p["id"]] = {h["id"] for h in p["headings"]}
        for a in p["explicit_anchors"]:
            if a in explicit_anchor_map:
                errors.append(
                    f"âncora duplicada #{a}: {explicit_anchor_map[a]} e {p['id']}"
                )
            else:
                explicit_anchor_map[a] = p["id"]

    def check_anchor(target_page_id, frag, source):
        if frag in explicit_anchor_map and explicit_anchor_map[frag] == target_page_id:
            return True
        if frag in heading_map.get(target_page_id, set()):
            return True
        if frag in explicit_anchor_map or any(
            frag in hs for hs in heading_map.values()
        ):
            return "wrong-page"
        return False

    for p in pages:
        for dest in collect_links(p["body"]):
            if not dest or dest.startswith(
                ("http://", "https://", "mailto:", "tel:", "data:", "javascript:")
            ):
                continue
            if dest.startswith("#/"):
                spa = dest[2:]
                spa_id, _, spa_frag = spa.partition("#")
                spa_id = spa_id.strip("/")
                if spa_id and spa_id not in by_id:
                    errors.append(f"{p['path']}: rota SPA inexistente {dest}")
                elif spa_id and spa_frag:
                    res = check_anchor(spa_id, spa_frag, p["id"])
                    if res is False:
                        errors.append(f"{p['path']}: âncora SPA inexistente {dest}")
                    elif res == "wrong-page":
                        errors.append(
                            f"{p['path']}: âncora SPA {dest} pertence a outra página"
                        )
                continue
            if dest.startswith("#"):
                frag = dest[1:]
                res = check_anchor(p["id"], frag, p["id"])
                if res is False:
                    errors.append(f"{p['path']}: âncora inexistente {dest}")
                elif res == "wrong-page":
                    errors.append(
                        f"{p['path']}: âncora {dest} pertence a outra página; use link de rota ou .md"
                    )
                continue
            path_part, _, frag = dest.partition("#")
            if path_part.endswith(".md"):
                target = (
                    (p["path"].rsplit("/", 1)[0] + "/" + path_part)
                    if "/" in p["path"]
                    else path_part
                )
                norm = os.path.normpath(target).replace(os.sep, "/")
                if norm.startswith("../"):
                    errors.append(f"{p['path']}: link escapa de content/ -> {dest}")
                    continue
                target_id = norm[:-3]
                if target_id not in by_id:
                    errors.append(f"{p['path']}: página inexistente em link {dest}")
                    continue
                if frag:
                    res = check_anchor(target_id, frag, p["id"])
                    if res is False:
                        errors.append(f"{p['path']}: âncora inexistente {dest}")
                    elif res == "wrong-page":
                        errors.append(
                            f"{p['path']}: âncora {dest} está em outra página"
                        )
    if errors:
        raise SystemExit("Erros de link/âncora:\n- " + "\n- ".join(errors))
    return explicit_anchor_map, heading_map


# --------------------------------------------------------------------------
# geração
# --------------------------------------------------------------------------
def build(serve: bool = False, check_only: bool = False):
    if not CONTENT.exists():
        raise SystemExit("content/ não encontrado")
    pages = [analyze_page(p) for p in collect_pages()]
    explicit_anchor_map, heading_map = validate_links(pages)

    # labels das âncoras: heading seguinte (ou título da página)
    anchor_entries = {}
    for p in pages:
        lines = p["body"].splitlines()
        for m in re.finditer(r'<a id="([^"]+)"></a>', p["body"]):
            anchor = m.group(1)
            line_idx = p["body"][: m.start()].count("\n")
            label = next(
                (h["text"] for h in p["headings"] if h["line"] >= line_idx),
                p["nav_title"],
            )
            anchor_entries[anchor] = {
                "page": p["id"],
                "label": label,
                "title": p["nav_title"],
            }

    # agrupa por group_order; se duas pastas têm o mesmo título, agrupa
    merged = {}
    for p in pages:
        if p["home"]:
            continue
        key = p["group_title"]
        if key not in merged:
            merged[key] = {
                "id": p["group"],
                "title": key,
                "order": p["group_order"],
                "pages": [],
            }
        merged[key]["pages"].append(
            {
                "id": p["id"],
                "title": p["nav_title"],
                "full_title": p["title"],
                "description": p["description"],
                "order": p["order"],
            }
        )
    groups = sorted(merged.values(), key=lambda g: (g["order"], g["title"]))
    for g in groups:
        g["pages"].sort(key=lambda x: (x["order"], x["id"]))

    home = next((p for p in pages if p["home"]), None)
    site_data = {
        "name": SITE_NAME,
        "tagline": SITE_TAGLINE,
        "version": "1.0.0",
        "guideVersion": "2.3",
        "generated": date.today().isoformat(),
        "repo": REPO_URL,
        "url": SITE_URL,
        "home": home["id"] if home else "index",
        "groups": groups,
        "pages": [
            {
                "id": p["id"],
                "path": p["path"],
                "dir": p["dir"],
                "title": p["title"],
                "nav_title": p["nav_title"],
                "description": p["description"],
                "group": p["group_title"],
                "order": p["order"],
                "home": p["home"],
                "headings": [
                    {"id": h["id"], "text": h["text"], "depth": h["depth"]}
                    for h in p["headings"]
                ],
            }
            for p in pages
        ],
        "anchors": anchor_entries,
    }

    search_index = {
        "generated": site_data["generated"],
        "docs": [doc for p in pages for doc in p["search_docs"]],
    }
    # numeração de página para "página X de Y" no runtime
    flat_nav = [pg["id"] for g in groups for pg in g["pages"]]
    site_data["flat"] = flat_nav

    GEN.mkdir(parents=True, exist_ok=True)
    js = (
        "/* gerado por scripts/build.py — não edite manualmente */\nwindow.SITE_DATA = "
        + json.dumps(site_data, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    (GEN / "site-data.js").write_text(js, encoding="utf-8")
    (GEN / "search-index.json").write_text(
        json.dumps(search_index, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    print(
        f"{len(pages)} páginas · {len(groups)} grupos · {len(anchor_entries)} âncoras · {len(search_index['docs'])} seções de busca"
    )
    print(
        f"site-data.js: {len(js) / 1024:.1f} KB · search-index.json: {(GEN / 'search-index.json').stat().st_size / 1024:.1f} KB"
    )

    if check_only:
        return site_data

    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True)
    for item in ("index.html", "404.html", ".nojekyll", "LICENSE", "robots.txt"):
        src = ROOT / item
        if src.exists():
            shutil.copy2(src, SITE / item)
    for dirname in ("assets", "content"):
        src = ROOT / dirname
        if src.exists():
            shutil.copytree(
                src, SITE / dirname, ignore=shutil.ignore_patterns(".DS_Store", "*.map")
            )
    # sitemap simples com rotas hash (úteis para indexação básica da home)
    base = SITE_URL.rstrip("/")
    urls = [f"{base}/"] + [f"{base}/#/{p['id']}" for p in pages if not p["home"]]
    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(
            f"  <url><loc>{u}</loc><lastmod>{site_data['generated']}</lastmod></url>"
            for u in urls
        )
        + "\n</urlset>\n"
    )
    (SITE / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    print(f"_site/ pronto ({sum(1 for _ in SITE.rglob('*') if _.is_file())} arquivos)")

    if serve:
        handler = functools.partial(
            http.server.SimpleHTTPRequestHandler, directory=str(SITE)
        )
        port = int(os.environ.get("PORT", "8000"))
        with http.server.ThreadingHTTPServer(("127.0.0.1", port), handler) as httpd:
            print(f"Servindo em http://127.0.0.1:{port}/  (Ctrl+C para parar)")
            try:
                httpd.serve_forever()
            except KeyboardInterrupt:
                pass
    return site_data


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--serve", action="store_true", help="serve _site/ localmente")
    ap.add_argument(
        "--check",
        action="store_true",
        help="apenas valida e gera arquivos em assets/generated",
    )
    args = ap.parse_args()
    build(serve=args.serve, check_only=args.check)
