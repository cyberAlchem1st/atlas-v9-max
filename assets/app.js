/* Atlas V9 Max — SPA estática (hash router, Markdown, busca, tema, Mermaid, widgets). */
(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) {
    document.getElementById("content").innerHTML = '<div class="error-page"><h1>Erro</h1><p>site-data.js não carregou. Rode <code>python3 scripts/build.py</code>.</p></div>';
    return;
  }

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const pageById = new Map(DATA.pages.map((p) => [p.id, p]));
  const contentEl = $("#content");
  const loadingEl = $("#page-loading");
  const sidebarEl = $("#sidebar");
  const sidebarNav = $("#sidebar-nav");
  const pagerEl = $("#page-pager");
  const tocEl = $("#toc");
  const tocList = $("#toc-list");
  const viewerEl = $("#diagram-viewer");
  const viewerStage = $("#viewer-stage");
  const viewerCanvas = $("#viewer-canvas");
  const viewerTitle = $("#viewer-title");
  const viewerZoom = $("#viewer-zoom");
  const searchModal = $("#search-modal");
  const searchInput = $("#search-input");
  const searchResults = $("#search-results");
  const searchMeta = $("#search-meta");
  const toastEl = $("#toast");

  const state = {
    currentId: null,
    currentPage: null,
    rawCache: new Map(),
    renderSeq: 0,
    searchIndex: null,
    searchLoading: false,
    searchDocs: [],
    searchSelected: 0,
    tocObserver: null,
    toastTimer: null,
  };

  // ---------------------------------------------------------------------
  // utilidades
  // ---------------------------------------------------------------------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function stripMd(text) {
    return String(text || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/`([^`]*)`/g, "$1")
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/[*_~]+/g, "")
      .replace(/^#+\s*/g, " ");
  }
  function slugify(text) {
    return stripMd(text)
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "secao";
  }
  function normalizeSearch(text) {
    return String(text || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function resolveRelative(baseDir, rel) {
    const parts = (baseDir ? baseDir.split("/") : []).concat(rel.split("/"));
    const out = [];
    for (const part of parts) {
      if (!part || part === ".") continue;
      if (part === "..") out.pop();
      else out.push(part);
    }
    return out.join("/");
  }
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  }
  function theme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  // ---------------------------------------------------------------------
  // rota hash
  // ---------------------------------------------------------------------
  function parseRoute() {
    let raw = location.hash || "";
    if (raw.startsWith("#")) raw = raw.slice(1);
    if (raw.startsWith("/")) raw = raw.slice(1);
    // rota explícita #/pagina#ancora; se não começa com /, trata como âncora da página atual
    if (location.hash && !location.hash.startsWith("#/")) {
      return { id: state.currentId || DATA.home, anchor: decodeURIComponent(location.hash.slice(1)) };
    }
    let anchor = "";
    const hashIdx = raw.indexOf("#");
    if (hashIdx >= 0) {
      anchor = decodeURIComponent(raw.slice(hashIdx + 1));
      raw = raw.slice(0, hashIdx);
    }
    let id = decodeURIComponent(raw || DATA.home).replace(/\/+$/, "");
    if (id.endsWith(".md")) id = id.slice(0, -3);
    if (id === "index" || id === "") id = DATA.home;
    return { id, anchor };
  }

  function routeTo(id, anchor) {
    const target = "#/" + encodeURI(id) + (anchor ? "#" + encodeURIComponent(anchor) : "");
    if (location.hash === target) handleRoute();
    else location.hash = target;
  }

  function handleRoute() {
    const { id, anchor } = parseRoute();
    const page = pageById.get(id);
    if (!page) {
      renderNotFound(id);
      return;
    }
    loadPage(page, anchor);
  }

  // ---------------------------------------------------------------------
  // sidebar e pager
  // ---------------------------------------------------------------------
  const SIDEBAR_STORAGE_KEY = "atlas-sidebar-open";
  const DEFAULT_OPEN_GROUPS = new Set(["inicio", "painel", "autonomia-pratica"]);

  function loadOpenGroups() {
    try {
      const raw = localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (e) {}
    return new Set(DEFAULT_OPEN_GROUPS);
  }

  function saveOpenGroups() {
    try {
      const openIds = $$("details.sidebar-group[open]", sidebarNav).map((d) => d.dataset.groupId).filter(Boolean);
      localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(openIds));
    } catch (e) {}
  }

  function buildSidebar() {
    const home = pageById.get(DATA.home);
    const sim = pageById.get("autonomia-pratica/simulador");
    const openGroups = loadOpenGroups();
    let html = '<div class="sidebar-quick">';
    if (home) {
      html += `<a class="sidebar-quick-link" href="#/" data-page-id="${esc(home.id)}">
        <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8.5L9 3l6.5 5.5"/><path d="M4.5 7.5V15h9V7.5"/></svg>
        <span>${esc(home.nav_title || "Início")}</span>
      </a>`;
    }
    if (sim) {
      html += `<a class="sidebar-quick-link sidebar-quick-accent" href="#/${esc(sim.id)}" data-page-id="${esc(sim.id)}">
        <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13.5l3.5-4 3 2.5L15 5"/><circle cx="15" cy="5" r="1.4"/></svg>
        <span>Simulador</span>
      </a>`;
    }
    html += "</div>";
    for (const g of DATA.groups) {
      const isOpen = openGroups.has(g.id) ? " open" : "";
      html += `<details class="sidebar-group" data-group-id="${esc(g.id)}"${isOpen}>
        <summary class="sidebar-group-toggle">
          <span class="sidebar-group-label">${esc(g.title)}</span>
          <span class="sidebar-group-meta">
            <span class="sidebar-group-count">${g.pages.length}</span>
            <svg class="sidebar-chevron" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4l4 4-4 4"/></svg>
          </span>
        </summary>
        <ul class="sidebar-list">`;
      for (const p of g.pages) {
        html += `<li><a href="#/${esc(p.id)}" data-page-id="${esc(p.id)}">${esc(p.title)}</a></li>`;
      }
      html += "</ul></details>";
    }
    sidebarNav.innerHTML = html;
    $$("details.sidebar-group", sidebarNav).forEach((det) => {
      det.addEventListener("toggle", saveOpenGroups);
    });
  }

  function updateSidebarActive(id) {
    let activeLink = null;
    $$("a[data-page-id]", sidebarNav).forEach((a) => {
      const active = a.dataset.pageId === id;
      a.classList.toggle("is-active", active);
      if (active) {
        a.setAttribute("aria-current", "page");
        if (!activeLink || a.closest(".sidebar-list")) activeLink = a;
        const parentGroup = a.closest("details.sidebar-group");
        if (parentGroup && !parentGroup.open) {
          parentGroup.open = true;
          saveOpenGroups();
        }
      } else {
        a.removeAttribute("aria-current");
      }
    });
    if (activeLink && typeof activeLink.scrollIntoView === "function") {
      try { activeLink.scrollIntoView({ block: "nearest" }); } catch (e) {}
    }
  }

  function closeSidebar() {
    sidebarEl.classList.remove("is-open");
    const scrim = $("#sidebar-scrim");
    if (scrim) scrim.hidden = true;
    const btn = $("#menu-toggle");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function openSidebar() {
    sidebarEl.classList.add("is-open");
    const scrim = $("#sidebar-scrim");
    if (scrim) scrim.hidden = false;
    const btn = $("#menu-toggle");
    if (btn) btn.setAttribute("aria-expanded", "true");
  }

  function renderPager(id) {
    const flat = DATA.flat || [];
    let idx = flat.indexOf(id);
    if (id === DATA.home) idx = -1;
    const prev = idx > 0 ? pageById.get(flat[idx - 1]) : null;
    const next = idx + 1 < flat.length ? pageById.get(flat[idx + 1]) : null;
    const prevLink = prev
      ? `<a class="pager-link pager-prev" href="#/${esc(prev.id)}"><small>← Anterior</small><span>${esc(prev.nav_title)}</span></a>`
      : `<span class="pager-link pager-prev pager-empty" aria-hidden="true"></span>`;
    const nextLink = next
      ? `<a class="pager-link pager-next" href="#/${esc(next.id)}"><small>Próxima →</small><span>${esc(next.nav_title)}</span></a>`
      : `<span class="pager-link pager-next pager-empty" aria-hidden="true"></span>`;
    pagerEl.innerHTML = prevLink + nextLink;
  }

  // ---------------------------------------------------------------------
  // carregar e renderizar página
  // ---------------------------------------------------------------------
  async function fetchRaw(page) {
    if (state.rawCache.has(page.id)) return state.rawCache.get(page.id);
    const res = await fetch("content/" + page.path, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status + " ao carregar " + page.path);
    const text = await res.text();
    state.rawCache.set(page.id, text);
    return text;
  }

  function stripFrontmatter(raw) {
    if (!raw.startsWith("---")) return raw;
    const lines = raw.split("\n");
    if (lines[0].trim() !== "---") return raw;
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === "---") return lines.slice(i + 1).join("\n");
    }
    return raw;
  }

  async function loadPage(page, anchor) {
    const seq = ++state.renderSeq;
    state.currentId = page.id;
    state.currentPage = page;
    updateSidebarActive(page.id);
    closeSidebar();
    document.title = (page.home ? "Atlas V9 Max — guia técnico, painel H6C-2 e autonomia" : page.title + " · Atlas V9 Max");
    loadingEl.hidden = false;
    contentEl.setAttribute("aria-busy", "true");
    try {
      const raw = await fetchRaw(page);
      if (seq !== state.renderSeq) return;
      const body = stripFrontmatter(raw);
      renderPage(page, body, anchor);
    } catch (err) {
      if (seq !== state.renderSeq) return;
      contentEl.innerHTML = `<div class="error-page"><h1>Não carregou</h1><p>${esc(err.message || String(err))}</p><p>Se estiver rodando local, execute <code>python3 scripts/build.py --serve</code> na raiz do repositório.</p><a class="btn" href="#/">Voltar ao início</a></div>`;
      tocList.innerHTML = "";
    } finally {
      if (seq === state.renderSeq) {
        loadingEl.hidden = true;
        contentEl.removeAttribute("aria-busy");
      }
    }
  }

  function shouldShowDescription(page, body) {
    if (!page.description) return false;
    const dNorm = normalizeSearch(page.description).replace(/[^a-z0-9]+/g, "");
    if (!dNorm) return false;
    const bNorm = normalizeSearch(stripMd(body)).replace(/[^a-z0-9]+/g, "").slice(0, 320);
    const probe = dNorm.slice(0, Math.min(36, dNorm.length));
    if (probe.length >= 16 && bNorm.includes(probe)) return false;
    return true;
  }

  function renderPage(page, body, anchor) {
    // Marked v15
    if (window.marked && typeof window.marked.parse === "function") {
      window.marked.setOptions({ gfm: true, breaks: false });
    }
    let bodyHtml = "";
    try {
      bodyHtml = window.marked ? window.marked.parse(body) : "<pre>" + esc(body) + "</pre>";
    } catch (err) {
      bodyHtml = '<div class="callout callout-warn">Erro ao renderizar Markdown: ' + esc(err.message || String(err)) + "</div><pre>" + esc(body) + "</pre>";
    }

    const showDesc = shouldShowDescription(page, body);
    const header = page.home ? "" : `
      <header class="page-header">
        <p class="page-breadcrumb"><a href="#/">Início</a><span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-group">${esc(page.group || "Guia")}</span></p>
        <h1 class="page-title">${esc(page.title)}</h1>
        ${showDesc ? `<p class="page-description">${esc(page.description)}</p>` : ""}
      </header>`;

    contentEl.innerHTML = header + bodyHtml;

    // 1) IDs dos headings (h2–h4) na mesma ordem do build
    assignHeadingIds(page);
    // 2) normaliza links internos
    normalizeLinks(page);
    // 3) TOC
    buildToc(page);
    // 4) Mermaid
    prepareMermaid();
    // 5) widgets
    mountWidgets(page);
    // 6) pager
    renderPager(page.id);

    // 7) scroll para âncora ou topo
    if (anchor) {
      requestAnimationFrame(() => {
        const target = document.getElementById(anchor);
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
        else window.scrollTo(0, 0);
      });
    } else {
      window.scrollTo(0, 0);
    }
    initTocSpy();
    renderMermaidBlocks();
  }

  function assignHeadingIds(page) {
    const heads = page.headings || [];
    const domHeads = $$("h2, h3, h4", contentEl);
    const used = new Set($$("[id]", contentEl).map((el) => el.id));
    let hi = 0;
    domHeads.forEach((el) => {
      let id = null;
      // tenta casar pela ordem com os headings gerados no build
      if (hi < heads.length) {
        const h = heads[hi];
        const depth = Number(String(el.tagName).slice(1));
        if (depth === h.depth) {
          id = h.id;
          hi++;
        }
      }
      if (!id) {
        const base = slugify(el.textContent || "");
        id = base;
        let n = 2;
        while (used.has(id)) { id = base + "-" + n; n++; }
        // se ainda há heading compatível à frente, avança
        if (hi < heads.length && heads[hi].depth === Number(String(el.tagName).slice(1))) hi++;
      }
      used.add(id);
      el.id = id;
    });
  }

  function normalizeLinks(page) {
    $$("a[href]", contentEl).forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (!href) return;
      if (href.startsWith("#/")) return;
      if (/^(https?:|mailto:|tel:|data:)/i.test(href)) {
        if (/^https?:/i.test(href)) {
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener");
        }
        return;
      }
      if (href.startsWith("#")) {
        const frag = href.slice(1);
        if (!frag) return;
        a.setAttribute("href", "#/" + page.id + "#" + frag);
        return;
      }
      const [pathPart, frag] = href.split("#");
      if (pathPart.endsWith(".md")) {
        const baseDir = page.dir != null
          ? page.dir
          : (page.path && page.path.includes("/") ? page.path.slice(0, page.path.lastIndexOf("/")) : "");
        const targetPath = resolveRelative(baseDir, pathPart);
        const targetId = targetPath.replace(/\.md$/, "");
        const canonical = targetId === "index" ? DATA.home : targetId;
        if (pageById.has(canonical)) {
          a.setAttribute("href", "#/" + canonical + (frag ? "#" + frag : ""));
        }
      }
    });
  }

  function buildToc(page) {
    const heads = $$("h2, h3", contentEl);
    if (!heads.length) {
      tocList.innerHTML = "";
      tocEl.style.visibility = "hidden";
      return;
    }
    tocEl.style.visibility = "visible";
    tocList.innerHTML = heads.map((h) => {
      const depth = Number(String(h.tagName).slice(1));
      return `<li class="${depth === 3 ? "toc-h3" : "toc-h2"}"><a href="#/${esc(page.id)}#${esc(h.id)}" data-anchor="${esc(h.id)}">${esc(h.textContent)}</a></li>`;
    }).join("");
  }

  function initTocSpy() {
    if (state.tocObserver) state.tocObserver.disconnect();
    const links = $$("a[data-anchor]", tocList);
    if (!links.length) return;
    const map = new Map();
    links.forEach((a) => map.set(a.dataset.anchor, a));
    const headings = $$("h2, h3", contentEl).filter((h) => map.has(h.id));
    if (!headings.length) return;
    const setActive = (id) => {
      links.forEach((a) => a.classList.toggle("is-active", a.dataset.anchor === id));
    };
    state.tocObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    headings.forEach((h) => state.tocObserver.observe(h));
    // primeiro heading ativo
    setActive(headings[0].id);
  }

  // ---------------------------------------------------------------------
  // Mermaid
  // ---------------------------------------------------------------------
  function mermaidTheme() {
    return theme() === "dark" ? "dark" : "default";
  }

  function mermaidConfigure() {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: mermaidTheme(),
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      flowchart: { htmlLabels: true, curve: "basis" },
      sequence: { useMaxWidth: true },
      themeVariables: theme() === "dark"
        ? { primaryColor: "#171a21", primaryTextColor: "#f3f4f6", primaryBorderColor: "#ff4f8b", lineColor: "#a1a8b8", secondaryColor: "#12141a", tertiaryColor: "#0c0d10", background: "#12141a", mainBkg: "#171a21", nodeBorder: "#ff4f8b", clusterBkg: "#13151b", clusterBorder: "#2d3240", titleColor: "#f3f4f6", edgeLabelBackground: "#12141a" }
        : { primaryColor: "#ffffff", primaryTextColor: "#111318", primaryBorderColor: "#111318", lineColor: "#4b5563", secondaryColor: "#f3f4f7", tertiaryColor: "#fbfbfc", background: "#ffffff", mainBkg: "#ffffff", nodeBorder: "#111318", clusterBkg: "#f6f7f9", clusterBorder: "#d1d5db", titleColor: "#111318", edgeLabelBackground: "#ffffff" },
    });
  }

  function prepareMermaid() {
    const codes = $$("pre > code.language-mermaid", contentEl);
    codes.forEach((code, i) => {
      const pre = code.parentElement;
      const src = code.textContent || "";
      const wrapper = document.createElement("div");
      wrapper.className = "mermaid-block";
      wrapper.dataset.mermaidIndex = String(i);
      wrapper.dataset.src = src;
      wrapper.innerHTML = `
        <div class="mermaid-head">
          <strong>Diagrama ${i + 1}</strong>
          <div class="mermaid-actions">
            <button type="button" class="btn btn-small" data-mermaid-act="open">Ampliar</button>
            <button type="button" class="btn btn-small btn-ghost" data-mermaid-act="minimize">Minimizar</button>
          </div>
        </div>
        <div class="mermaid-canvas" tabindex="0" role="button" aria-label="Abrir diagrama ${i + 1} no visualizador com zoom">
          <div class="mermaid" data-mermaid-node></div>
        </div>`;
      pre.replaceWith(wrapper);
    });
  }

  async function renderMermaidBlocks() {
    const wrappers = $$(".mermaid-block", contentEl);
    if (!wrappers.length) return;
    if (!window.mermaid) {
      wrappers.forEach((w) => {
        const canvas = $(".mermaid-canvas", w);
        if (canvas) canvas.innerHTML = '<div class="mermaid-error">Mermaid não carregou.</div>';
      });
      return;
    }
    mermaidConfigure();
    for (const w of wrappers) {
      if (w.dataset.rendered === "1") continue;
      const canvas = $(".mermaid-canvas", w);
      if (!canvas) continue;
      const node = $("[data-mermaid-node]", w);
      node.removeAttribute("data-processed");
      node.textContent = w.dataset.src || "";
      canvas.innerHTML = "";
      const fresh = document.createElement("div");
      fresh.className = "mermaid";
      fresh.textContent = w.dataset.src || "";
      canvas.appendChild(fresh);
      try {
        await window.mermaid.run({ nodes: [fresh], suppressErrors: true });
        const svg = $("svg", fresh);
        if (!svg) throw new Error("SVG não gerado");
        w.dataset.rendered = "1";
        canvas.innerHTML = "";
        canvas.appendChild(fresh);
      } catch (err) {
        w.dataset.rendered = "1";
        canvas.innerHTML = '<div class="mermaid-error">Não foi possível renderizar este diagrama.\n' + esc(err && err.message ? err.message : String(err)) + "</div>";
      }
    }
  }

  async function rerenderMermaidForTheme() {
    const wrappers = $$(".mermaid-block", contentEl);
    if (!wrappers.length || !window.mermaid) return;
    wrappers.forEach((w) => { w.dataset.rendered = "0"; });
    await renderMermaidBlocks();
  }

  // clique nos botões e na área do bloco Mermaid (delegado — sem duplicar listeners ao trocar tema)
  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-mermaid-act]");
    if (btn) {
      const wrapper = btn.closest(".mermaid-block");
      if (!wrapper) return;
      const canvas = $(".mermaid-canvas", wrapper);
      if (btn.dataset.mermaidAct === "minimize") {
        const hidden = canvas.hidden;
        canvas.hidden = !hidden;
        btn.textContent = hidden ? "Minimizar" : "Mostrar";
        btn.setAttribute("aria-expanded", String(hidden));
      } else if (btn.dataset.mermaidAct === "open") {
        const svg = canvas.querySelector("svg");
        if (svg) openViewer(svg.outerHTML, "Diagrama " + (Number(wrapper.dataset.mermaidIndex) + 1));
      }
      return;
    }
    const canvas = ev.target.closest(".mermaid-canvas");
    if (canvas) {
      const wrapper = canvas.closest(".mermaid-block");
      const svg = canvas.querySelector("svg");
      if (wrapper && svg) openViewer(svg.outerHTML, "Diagrama " + (Number(wrapper.dataset.mermaidIndex) + 1));
    }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const canvas = ev.target.closest && ev.target.closest(".mermaid-canvas");
    if (!canvas) return;
    const wrapper = canvas.closest(".mermaid-block");
    const svg = canvas.querySelector("svg");
    if (wrapper && svg) {
      ev.preventDefault();
      openViewer(svg.outerHTML, "Diagrama " + (Number(wrapper.dataset.mermaidIndex) + 1));
    }
  });

  // ---------------------------------------------------------------------
  // visualizador de diagrama (zoom, pan, minimizar)
  // ---------------------------------------------------------------------
  const viewer = {
    scale: 1, tx: 0, ty: 0,
    dragging: false,
    lastX: 0, lastY: 0,
    pointers: new Map(),
    pinchStartDist: 0,
    pinchStartScale: 1,
    svgW: 0, svgH: 0,
  };

  function applyViewerTransform() {
    viewerCanvas.style.transform = `translate(${viewer.tx}px, ${viewer.ty}px) scale(${viewer.scale})`;
    viewerZoom.textContent = Math.round(viewer.scale * 100) + "%";
  }

  function fitViewer() {
    const svg = viewerCanvas.querySelector("svg");
    if (!svg) return;
    const vb = svg.viewBox && svg.viewBox.baseVal;
    if (vb && vb.width > 0 && vb.height > 0) {
      svg.style.width = vb.width + "px";
      svg.style.height = vb.height + "px";
    }
    viewerCanvas.style.transform = "none";
    const rect = svg.getBoundingClientRect();
    const w = (vb && vb.width > 0 ? vb.width : rect.width) || 800;
    const h = (vb && vb.height > 0 ? vb.height : rect.height) || 500;
    viewer.svgW = w;
    viewer.svgH = h;
    const sw = viewerStage.clientWidth || window.innerWidth;
    const sh = viewerStage.clientHeight || window.innerHeight;
    const scale = Math.min((sw - 56) / w, (sh - 56) / h, 2.2);
    viewer.scale = Math.max(0.15, scale || 1);
    viewer.tx = (sw - w * viewer.scale) / 2;
    viewer.ty = (sh - h * viewer.scale) / 2;
    applyViewerTransform();
  }

  function setViewerMinimized(minimized) {
    viewerEl.classList.toggle("is-minimized", minimized);
    const minBtn = $('[data-viewer-act="minimize"]', viewerEl);
    if (minBtn) {
      minBtn.textContent = minimized ? "Restaurar" : "Minimizar";
      minBtn.setAttribute("aria-label", minimized ? "Restaurar visualizador" : "Minimizar visualizador");
    }
    document.body.style.overflow = minimized ? "" : "hidden";
    if (!minimized) requestAnimationFrame(() => requestAnimationFrame(fitViewer));
  }

  function openViewer(svgHtml, title) {
    viewerTitle.textContent = title || "Diagrama";
    viewerEl.hidden = false;
    viewerCanvas.innerHTML = svgHtml;
    setViewerMinimized(false);
  }

  function closeViewer() {
    viewerEl.hidden = true;
    viewerEl.classList.remove("is-minimized");
    viewerCanvas.innerHTML = "";
    document.body.style.overflow = "";
  }

  function zoomViewer(factor, cx, cy) {
    const sw = viewerStage.clientWidth || window.innerWidth;
    const sh = viewerStage.clientHeight || window.innerHeight;
    const px = cx == null ? sw / 2 : cx;
    const py = cy == null ? sh / 2 : cy;
    const worldX = (px - viewer.tx) / viewer.scale;
    const worldY = (py - viewer.ty) / viewer.scale;
    const next = Math.min(8, Math.max(0.15, viewer.scale * factor));
    viewer.scale = next;
    viewer.tx = px - worldX * next;
    viewer.ty = py - worldY * next;
    applyViewerTransform();
  }

  viewerEl.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-viewer-act]");
    if (!btn) return;
    const act = btn.dataset.viewerAct;
    if (act === "zoom-in") zoomViewer(1.25);
    else if (act === "zoom-out") zoomViewer(0.8);
    else if (act === "reset") fitViewer();
    else if (act === "minimize") setViewerMinimized(!viewerEl.classList.contains("is-minimized"));
    else if (act === "close") closeViewer();
  });

  viewerStage.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const rect = viewerStage.getBoundingClientRect();
    zoomViewer(ev.deltaY < 0 ? 1.12 : 0.89, ev.clientX - rect.left, ev.clientY - rect.top);
  }, { passive: false });

  viewerStage.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest("button")) return;
    viewer.pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    viewerStage.setPointerCapture(ev.pointerId);
    if (viewer.pointers.size === 1) {
      viewer.dragging = true;
      viewer.lastX = ev.clientX;
      viewer.lastY = ev.clientY;
      viewerStage.classList.add("is-dragging");
    } else if (viewer.pointers.size === 2) {
      const pts = Array.from(viewer.pointers.values());
      viewer.pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      viewer.pinchStartScale = viewer.scale;
    }
  });
  viewerStage.addEventListener("pointermove", (ev) => {
    if (!viewer.pointers.has(ev.pointerId)) return;
    viewer.pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (viewer.pointers.size === 2) {
      const pts = Array.from(viewer.pointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (viewer.pinchStartDist > 0) {
        const factor = dist / viewer.pinchStartDist;
        const targetScale = Math.min(8, Math.max(0.15, viewer.pinchStartScale * factor));
        const rect = viewerStage.getBoundingClientRect();
        zoomViewer(targetScale / viewer.scale, (pts[0].x + pts[1].x) / 2 - rect.left, (pts[0].y + pts[1].y) / 2 - rect.top);
      }
      return;
    }
    if (!viewer.dragging) return;
    const dx = ev.clientX - viewer.lastX;
    const dy = ev.clientY - viewer.lastY;
    viewer.lastX = ev.clientX;
    viewer.lastY = ev.clientY;
    viewer.tx += dx;
    viewer.ty += dy;
    applyViewerTransform();
  });
  function endPointer(ev) {
    viewer.pointers.delete(ev.pointerId);
    if (viewer.pointers.size < 2) viewer.pinchStartDist = 0;
    if (viewer.pointers.size === 0) {
      viewer.dragging = false;
      viewerStage.classList.remove("is-dragging");
    }
  }
  viewerStage.addEventListener("pointerup", endPointer);
  viewerStage.addEventListener("pointercancel", endPointer);
  viewerStage.addEventListener("dblclick", () => fitViewer());

  // ---------------------------------------------------------------------
  // widgets
  // ---------------------------------------------------------------------
  function mountWidgets(page) {
    $$("[data-widget]", contentEl).forEach((el) => {
      const name = el.dataset.widget;
      if (name === "simulator") {
        if (window.AtlasSimulator) window.AtlasSimulator.mount(el);
        else el.innerHTML = '<p class="fineprint">Simulador não carregou.</p>';
      } else if (window.AtlasWidgets && typeof window.AtlasWidgets.mount === "function") {
        window.AtlasWidgets.mount(el, name, { page });
      }
    });
  }

  // ---------------------------------------------------------------------
  // busca
  // ---------------------------------------------------------------------
  async function ensureSearchIndex() {
    if (state.searchIndex) return state.searchIndex;
    if (state.searchLoading) return null;
    state.searchLoading = true;
    try {
      const res = await fetch("assets/generated/search-index.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      state.searchIndex = await res.json();
      state.searchDocs = (state.searchIndex.docs || []).map((d) => ({
        ...d,
        _nTitle: normalizeSearch(d.page_title + " " + (d.heading || "")),
        _nText: normalizeSearch(d.text || ""),
        _nAll: normalizeSearch((d.page_title || "") + " " + (d.heading || "") + " " + (d.text || "")),
      }));
      return state.searchIndex;
    } catch (err) {
      searchMeta.textContent = "Não foi possível carregar o índice de busca: " + (err.message || err);
      return null;
    } finally {
      state.searchLoading = false;
    }
  }

  function openSearch() {
    searchModal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => searchInput.focus(), 20);
    ensureSearchIndex().then(() => {
      if (searchInput.value.trim().length >= 2) runSearch();
    });
  }
  function closeSearch() {
    searchModal.hidden = true;
    if (viewerEl.hidden) document.body.style.overflow = "";
  }

  function highlightTerms(text, terms) {
    const raw = String(text == null ? "" : text);
    const cleanTerms = terms.filter(Boolean);
    if (!cleanTerms.length || !raw) return esc(raw);
    // constrói mapa caractere-a-caractere da versão sem acentos para o índice original
    let norm = "";
    const mapIdx = [];
    for (let i = 0; i < raw.length; i++) {
      const piece = raw[i].normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      for (let k = 0; k < piece.length; k++) {
        norm += piece[k];
        mapIdx.push(i);
      }
    }
    const ranges = [];
    for (const term of cleanTerms) {
      let pos = 0;
      while ((pos = norm.indexOf(term, pos)) !== -1) {
        const start = mapIdx[pos];
        const end = mapIdx[pos + term.length - 1] + 1;
        ranges.push([start, end]);
        pos += term.length;
      }
    }
    if (!ranges.length) return esc(raw);
    ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      if (ranges[i][0] <= prev[1]) prev[1] = Math.max(prev[1], ranges[i][1]);
      else merged.push(ranges[i]);
    }
    let out = "";
    let cursor = 0;
    for (const [s, e] of merged) {
      if (s > cursor) out += esc(raw.slice(cursor, s));
      out += "<mark>" + esc(raw.slice(s, e)) + "</mark>";
      cursor = e;
    }
    if (cursor < raw.length) out += esc(raw.slice(cursor));
    return out;
  }

  function snippetFor(doc, terms) {
    const text = doc.text || "";
    const norm = normalizeSearch(text);
    let pos = -1;
    for (const t of terms) {
      const p = norm.indexOf(t);
      if (p >= 0 && (pos < 0 || p < pos)) pos = p;
    }
    if (pos < 0) pos = 0;
    const start = Math.max(0, pos - 90);
    const end = Math.min(text.length, pos + 190);
    let snip = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
    return highlightTerms(snip, terms);
  }

  function runSearch() {
    const query = searchInput.value.trim();
    const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
    if (!terms.length || query.length < 2) {
      searchMeta.innerHTML = "Digite ao menos 2 letras. Atalhos: <kbd>Esc</kbd> fecha, <kbd>↑</kbd> <kbd>↓</kbd> navegam, <kbd>Enter</kbd> abre.";
      searchResults.innerHTML = "";
      state.searchSelected = 0;
      return;
    }
    if (!state.searchIndex) {
      searchMeta.textContent = "Carregando índice de busca…";
      ensureSearchIndex().then(() => { if (searchModal.hidden === false && searchInput.value.trim() === query) runSearch(); });
      return;
    }
    const scored = [];
    for (const doc of state.searchDocs) {
      let ok = true;
      let score = 0;
      for (const t of terms) {
        if (!doc._nAll.includes(t)) { ok = false; break; }
        if (doc._nTitle.includes(t)) score += 8;
        if (doc._nText.includes(t)) score += 2;
        // contagem aproximada de ocorrências
        let idx = 0, count = 0;
        while ((idx = doc._nText.indexOf(t, idx)) !== -1 && count < 12) { count++; idx += t.length; }
        score += count * 0.5;
      }
      if (!ok) continue;
      // bônus por frase exata
      if (doc._nAll.includes(normalizeSearch(query))) score += 12;
      scored.push({ doc, score });
    }
    scored.sort((a, b) => b.score - a.score);
    const total = scored.length;
    const list = scored.slice(0, 30);
    state.searchSelected = 0;
    if (!total) {
      searchMeta.textContent = "Nenhum resultado para “" + query + "”.";
      searchResults.innerHTML = '<div class="search-empty">Tente palavras mais curtas ou outro termo (ex.: PAS, bateria, autonomia, P03, freio, chuva).</div>';
      return;
    }
    searchMeta.textContent = total + (total === 1 ? " resultado" : " resultados") + " · mostrando até 30";
    searchResults.innerHTML = list.map((item, i) => {
      const d = item.doc;
      const href = "#/" + d.page + (d.anchor ? "#" + d.anchor : "");
      return `<a class="search-result${i === 0 ? " is-selected" : ""}" href="${esc(href)}" data-index="${i}" role="option">
        <span class="search-result-title">${highlightTerms(d.page_title, terms)}<small>${esc(d.heading ? "seção" : "página")}</small></span>
        ${d.heading ? `<span class="search-result-heading">${highlightTerms(d.heading, terms)}</span>` : ""}
        <span class="search-result-snippet">${snippetFor(d, terms)}</span>
      </a>`;
    }).join("") + (total > 30 ? `<div class="search-more">Mostrando 30 de ${total} resultados. Refine a busca para ver mais.</div>` : "");
  }

  function selectSearchResult(index) {
    const links = $$(".search-result", searchResults);
    if (!links.length) return;
    const i = Math.max(0, Math.min(links.length - 1, index));
    state.searchSelected = i;
    links.forEach((a, j) => a.classList.toggle("is-selected", j === i));
    links[i].scrollIntoView({ block: "nearest" });
  }

  function goSearchResult(index) {
    const links = $$(".search-result", searchResults);
    const link = links[index];
    if (!link) return;
    const href = link.getAttribute("href");
    closeSearch();
    location.hash = href;
  }

  // eventos de busca
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") { ev.preventDefault(); selectSearchResult(state.searchSelected + 1); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); selectSearchResult(state.searchSelected - 1); }
    else if (ev.key === "Enter") { ev.preventDefault(); goSearchResult(state.searchSelected); }
    else if (ev.key === "Escape") { ev.preventDefault(); closeSearch(); }
  });
  searchResults.addEventListener("click", (ev) => {
    const link = ev.target.closest(".search-result");
    if (!link) return;
    ev.preventDefault();
    closeSearch();
    location.hash = link.getAttribute("href");
  });
  searchResults.addEventListener("mousemove", (ev) => {
    const link = ev.target.closest(".search-result");
    if (!link) return;
    const i = Number(link.dataset.index);
    if (i !== state.searchSelected) selectSearchResult(i);
  });
  $("#search-open").addEventListener("click", openSearch);
  $("#search-close").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", (ev) => { if (ev.target === searchModal) closeSearch(); });

  // ---------------------------------------------------------------------
  // tema
  // ---------------------------------------------------------------------
  function updateThemeMeta() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme() === "dark" ? "#0c0d10" : "#fbfbfc");
  }
  $("#theme-toggle").addEventListener("click", () => {
    const next = theme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("atlas-theme", next); } catch (e) {}
    updateThemeMeta();
    rerenderMermaidForTheme();
    showToast(next === "dark" ? "Tema escuro" : "Tema claro");
  });

  // ---------------------------------------------------------------------
  // eventos globais
  // ---------------------------------------------------------------------
  $("#menu-toggle").addEventListener("click", () => {
    if (sidebarEl.classList.contains("is-open")) closeSidebar();
    else openSidebar();
  });
  $("#sidebar-scrim").addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (ev) => {
    const mod = ev.ctrlKey || ev.metaKey;
    if (mod && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (searchModal.hidden) openSearch(); else closeSearch();
      return;
    }
    if (ev.key === "Escape") {
      if (!searchModal.hidden) { closeSearch(); return; }
      if (!viewerEl.hidden) { closeViewer(); return; }
      if (sidebarEl.classList.contains("is-open")) closeSidebar();
    }
    if (ev.key === "/" && !mod && searchModal.hidden && viewerEl.hidden) {
      const tag = (ev.target && ev.target.tagName) || "";
      if (!/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) {
        ev.preventDefault();
        openSearch();
      }
    }
  });

  // clique em links da sidebar (fecha drawer mobile)
  sidebarNav.addEventListener("click", (ev) => {
    if (ev.target.closest("a")) closeSidebar();
  });

  // fallback para links .md remanescentes fora do conteúdo (ex.: widgets)
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest && ev.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (!href.endsWith(".md") && !/\.md#/.test(href)) return;
    if (a.closest("#content")) return; // já normalizado
    const [p, frag] = href.split("#");
    let target = p.replace(/^\.?\//, "").replace(/\.md$/, "");
    if (target.startsWith("content/")) target = target.slice("content/".length);
    if (pageById.has(target)) {
      ev.preventDefault();
      routeTo(target, frag || "");
    }
  });

  window.addEventListener("resize", () => {
    if (!viewerEl.hidden && !viewerEl.classList.contains("is-minimized")) {
      // não refaz fit para não perder o zoom do usuário; apenas limita deslocamento
      applyViewerTransform();
    }
  });

  // ---------------------------------------------------------------------
  // erro 404
  // ---------------------------------------------------------------------
  function renderNotFound(id) {
    state.currentId = null;
    contentEl.innerHTML = `<div class="error-page">
      <p class="kicker">404</p>
      <h1>Página não encontrada</h1>
      <p>A rota <code>${esc(id || "(vazia)")}</code> não existe neste Atlas.</p>
      <p><a class="btn btn-primary" href="#/">Voltar ao início</a> <button class="btn" type="button" onclick="document.getElementById('search-open').click()">Buscar no guia</button></p>
    </div>`;
    tocList.innerHTML = "";
    pagerEl.innerHTML = "";
    document.title = "Página não encontrada · Atlas V9 Max";
  }

  // ---------------------------------------------------------------------
  // boot
  // ---------------------------------------------------------------------
  buildSidebar();
  updateThemeMeta();
  if (!location.hash) {
    // mantém URL limpa, mas carrega home
    handleRoute();
  } else {
    handleRoute();
  }
  window.addEventListener("hashchange", handleRoute);

  // pré-carrega índice de busca em segundo plano (sem bloquear)
  setTimeout(() => { if (!state.searchIndex && !state.searchLoading) ensureSearchIndex(); }, 1800);

  // expõe para depuração e widgets
  window.AtlasApp = { routeTo, openSearch, openViewer, pageById, DATA };
})();
