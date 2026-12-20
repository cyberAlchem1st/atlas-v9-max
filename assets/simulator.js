/* Atlas V9 Max — interface do simulador de autonomia (100% cliente). */
(function () {
  "use strict";
  const C = window.SimulatorCore;
  if (!C) return;

  const SAMPLE_URL = "https://www.google.com.br/maps/dir/-23.6295374,-46.5163/Av.+Dr.+Chucri+Zaidan+-+Vila+Cordeiro,+S%C3%A3o+Paulo+-+SP/@-23.6143675,-46.6906786,12z/data=!3m1!4b1!4m14!4m13!1m1!4e1!1m5!1m1!1s0x94ce50c513357669:0x37c10b3187788594!2m2!1d-46.6987956!2d-23.6211833!2m3!6e1!7e2!8j1797327000!3e3?hl=pt-BR&entry=ttu";
  const MODES = C.USE_MODES;
  const TERRAINS = C.TERRAINS;
  const ARO_OPTIONS = [16, 20, 24, 26, 27.5, 29];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (x, d) => (Number.isFinite(Number(x)) ? Number(x).toLocaleString("pt-BR", { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }) : "—");

  function optionList(obj, selected) {
    return Object.keys(obj).map((k) => `<option value="${esc(k)}"${k === selected ? " selected" : ""}>${esc(obj[k].label || k)}</option>`).join("");
  }

  function mount(root) {
    if (!root) return;
    root.classList.add("sim-app");
    const state = {
      params: C.normParams(Object.assign({}, C.DEFAULT_PARAMS)),
      routes: [{ url: "", origin: "", destination: "", googleTimeMin: "" }],
      lastResolved: null,
      busy: false,
    };
    const $ = (sel) => root.querySelector(sel);
    const $$ = (sel) => Array.from(root.querySelectorAll(sel));
    const params = state.params;
    root.innerHTML = template();

    // preenche campos a partir do estado
    function syncForm() {
      $$("[data-field]").forEach((el) => {
        const f = el.dataset.field;
        if (!(f in params)) return;
        if (el.type === "checkbox") el.checked = !!params[f];
        else el.value = String(params[f] == null ? "" : params[f]);
      });
      updateBatteryBox();
      syncPreset();
    }
    function syncPreset() {
      const preset = C.PRESETS[params.preset] || C.PRESETS.custom;
      const keys = ["voltage", "ahPerBattery", "batteryCount", "maxSpeedKmh", "useMode", "motorW"];
      const same = keys.every((k) => String(params[k]) === String(preset[k]));
      $("#sim-preset").value = same ? params.preset : "custom";
    }
    function readField(el) {
      const f = el.dataset.field;
      if (!f) return;
      if (el.type === "checkbox") params[f] = el.checked;
      else if (el.type === "number" || el.type === "range") params[f] = el.value === "" ? "" : Number(el.value);
      else params[f] = el.value;
      const presetAffecting = ["voltage", "ahPerBattery", "batteryCount", "maxSpeedKmh", "useMode", "motorW"];
      if (presetAffecting.includes(f)) params.preset = "custom";
      state.params = C.normParams(params);
      Object.assign(params, state.params);
      updateBatteryBox();
      if (presetAffecting.includes(f)) syncPreset();
      reprofileCached();
    }
    function updateBatteryBox() {
      const b = C.batteryInfo(params);
      const box = $("#sim-battery-box");
      if (!box) return;
      box.innerHTML = `
        <div class="battery-big"><strong>${fmt(b.totalWh, 1)} Wh</strong><span>${params.batteryCount} × ${fmt(params.voltage, 0)} V · ${fmt(params.ahPerBattery, 1)} Ah = ${fmt(b.totalAh, 1)} Ah</span></div>
        <div class="battery-mini">
          <span>Saúde: <b>${fmt(params.sohPct, 0)}%</b></span>
          <span>Temperatura (${fmt(params.temperatureC, 0)} °C): <b>${fmt(b.tempFactor * 100, 0)}%</b></span>
          <span>Reserva ${fmt(params.reservePct, 0)}%: <b>${fmt(b.reserveWh, 0)} Wh</b></span>
          <span>Disponível na viagem: <b>${fmt(b.tripWh, 0)} Wh</b></span>
        </div>`;
    }

    // rotas
    function renderRoutes() {
      const host = $("#sim-routes");
      host.innerHTML = state.routes.map((r, i) => `
        <div class="route-card" data-route="${i}">
          <div class="route-card-head">
            <strong>Rota ${i + 1}</strong>
            ${state.routes.length > 1 ? `<button type="button" class="btn btn-small btn-ghost" data-act="remove-route" data-index="${i}" aria-label="Remover rota ${i + 1}">Remover</button>` : ""}
          </div>
          <label class="field field-wide">
            <span>Link do Google Maps (opcional se preencher origem/destino)</span>
            <input type="url" data-route-field="url" data-index="${i}" value="${esc(r.url)}" placeholder="https://www.google.com/maps/dir/ORIGEM/DESTINO/..." autocomplete="off" spellcheck="false">
          </label>
          <div class="field-row">
            <label class="field"><span>Origem (endereço ou lat,lon)</span><input type="text" data-route-field="origin" data-index="${i}" value="${esc(r.origin)}" placeholder="-23.6295,-46.5163 ou endereço"></label>
            <label class="field"><span>Destino (endereço ou lat,lon)</span><input type="text" data-route-field="destination" data-index="${i}" value="${esc(r.destination)}" placeholder="-23.6212,-46.6988 ou endereço"></label>
          </div>
          <div class="field-row">
            <label class="field"><span>Tempo do Google Maps — modo bicicleta (min, opcional)</span><input type="number" min="1" max="720" step="1" data-route-field="googleTimeMin" data-index="${i}" value="${esc(r.googleTimeMin)}" placeholder="ex.: 45"></label>
            <div class="field field-note"><span>Dica</span><p>Sem tempo do Google, o tempo é estimado pelo modelo. Com ele, o tempo da e-bike é calibrado pelo tempo de uma bike convencional no mesmo trajeto.</p></div>
          </div>
        </div>`).join("");
    }

    function collectRoutesFromDOM() {
      $$("[data-route-field]").forEach((el) => {
        const i = Number(el.dataset.index), f = el.dataset.routeField;
        if (state.routes[i]) state.routes[i][f] = el.value;
      });
    }

    function addRoute() {
      collectRoutesFromDOM();
      state.routes.push({ url: "", origin: "", destination: "", googleTimeMin: "" });
      renderRoutes();
    }

    function removeRoute(i) {
      collectRoutesFromDOM();
      state.routes.splice(i, 1);
      if (!state.routes.length) state.routes.push({ url: "", origin: "", destination: "", googleTimeMin: "" });
      renderRoutes();
    }

    function useExample() {
      state.routes[0] = { url: SAMPLE_URL, origin: "", destination: "", googleTimeMin: "" };
      renderRoutes();
      setStatus("Exemplo carregado. Clique em Calcular rotas para buscar o trajeto real (aprox. 24 km entre Diadema/Santo André e Vila Cordeiro).", "info");
    }

    // perfil e resultados
    function setStatus(msg, type) {
      const el = $("#sim-status");
      if (!el) return;
      el.textContent = msg || "";
      el.className = "sim-status" + (type ? " is-" + type : "");
      el.hidden = !msg;
    }

    function readGoogleTime(route) {
      const n = Number(String(route.googleTimeMin || "").replace(",", "."));
      return Number.isFinite(n) && n > 0 ? n : null;
    }

    function profileCached() {
      if (!state.lastResolved || !state.lastResolved.length) return null;
      const results = [];
      for (const item of state.lastResolved) {
        const p = Object.assign({}, state.params, { googleTimeMin: readGoogleTime(item.route) });
        const prof = C.profileRoute(p, { points: item.points, distanceM: item.distanceM, label: item.label, url: item.url });
        results.push(prof);
      }
      return C.summarizeRoutes(results);
    }

    function reprofileCached() {
      if (state.busy || !state.lastResolved) return;
      try {
        const summary = profileCached();
        if (summary) renderResults(summary);
      } catch (e) { /* mantém resultado anterior */ }
    }

    function renderResults(summary) {
      const host = $("#sim-results");
      if (!host) return;
      if (!summary) { host.innerHTML = ""; return; }
      const b = summary.battery;
      const statusMap = {
        ok: { cls: "ok", title: "Cabe na bateria com a reserva", desc: `Sobram ${C.formatWh(summary.surplusTripWh)} acima da reserva de ${fmt(b.reservePct, 0)}%.` },
        reserve: { cls: "warn", title: "Cabe, mas invade a reserva", desc: `Faltam ${C.formatWh(-summary.surplusTripWh)} para manter a reserva; ainda há ${C.formatWh(summary.surplusUsableWh)} até o corte.` },
        deficit: { cls: "bad", title: "Não cabe na bateria", desc: `Faltam ${C.formatWh(-summary.surplusUsableWh)} de energia estimada. Reduza velocidade/PAS, troque bateria ou mude a rota.` },
      };
      const st = statusMap[summary.status];
      const usedPct = Math.min(100, Math.max(0, summary.batteryUsedPct));
      const tripPct = Math.min(100, Math.max(0, summary.batteryTripPct));

      host.innerHTML = `
        <div class="result-summary">
          <div class="result-head">
            <div>
              <p class="kicker">RESULTADO ESTIMADO</p>
              <h3>${summary.count} ${summary.count === 1 ? "rota" : "rotas"} · ${fmt(summary.distanceKm, 1)} km</h3>
            </div>
            <span class="status-badge ${st.cls}">${esc(st.title)}</span>
          </div>
          <div class="result-grid">
            <div class="result-card"><span>Autonomia total estimada</span><strong>${fmt(summary.autonomyTotalKm, 0)} km</strong><small>100% → corte, com o consumo destas rotas</small></div>
            <div class="result-card result-accent"><span>Autonomia com reserva ${fmt(b.reservePct, 0)}%</span><strong>${fmt(summary.autonomyReserveKm, 0)} km</strong><small>${fmt(summary.energyWh, 0)} Wh nas rotas · ${fmt(summary.whPerKm, 1)} Wh/km</small></div>
            <div class="result-card"><span>Tempo total ajustado</span><strong>${C.formatDuration(summary.timeMin)}</strong><small>${summary.routes.some(r => r.timeCalibrated) ? "calibrado pelo tempo do Google Maps" : "estimativa do modelo (sem tempo Google)"}</small></div>
            <div class="result-card"><span>Subidas / descidas</span><strong>+${fmt(summary.ascentM, 0)} / −${fmt(summary.descentM, 0)} m</strong><small>relevo amostrado do trajeto</small></div>
          </div>
          <div class="battery-bar-wrap">
            <div class="battery-bar-head"><span>Uso da bateria: <b>${fmt(summary.batteryUsedPct, 0)}%</b> da energia útil (${fmt(b.usableWh, 0)} Wh)</span><span>${fmt(summary.energyWh, 0)} Wh necessários</span></div>
            <div class="battery-bar" role="img" aria-label="Uso da bateria ${fmt(summary.batteryUsedPct, 0)} por cento">
              <div class="battery-fill ${st.cls}" style="width:${usedPct}%"></div>
              <div class="battery-reserve" style="left:${Math.min(100, Math.max(0, 100 - b.reservePct))}%"></div>
            </div>
            <div class="battery-bar-legend"><span>0%</span><span>reserva ${fmt(b.reservePct, 0)}% → viagem até ${fmt(100 - b.reservePct, 0)}%</span><span>100%</span></div>
          </div>
          <p class="result-note ${st.cls}">${esc(st.desc)}</p>
        </div>
        <div class="route-results">
          ${summary.routes.map((r, i) => routeResultHTML(r, i)).join("")}
        </div>
        <p class="fineprint">Estimativa física com DEM Open-Meteo (~90 m) e rota OSM.${(() => { const cal = summary.routes.map((r, idx) => ({ r, idx })).filter((x) => x.r.timeCalibrated); return cal.length ? " Tempo calibrado: " + cal.map((x) => `rota ${x.idx + 1}: fator ${fmt(x.r.googleFactor, 2)}`).join(" · ") + "." : ""; })()} Não substitui teste real nem garante autonomia.</p>`;
      bindCharts(host);
    }

    function routeResultHTML(r, i) {
      const t = r.timeCalibrated
        ? `Google ${fmt(r.googleTimeMin, 0)} min (bike) · modelo bike ${fmt(r.rawBikeTimeMin, 0)} min → <b>${C.formatDuration(r.timeMin)}</b> na e-bike${r.googleClamped ? " (fator limitado)" : ""}`
        : `Modelo: <b>${C.formatDuration(r.timeMin)}</b> (fluxo livre, ${fmt(r.avgSpeedKmh, 1)} km/h médios)`;
      const src = r.label ? `<span class="route-src">${esc(r.label)}</span>` : "";
      return `
        <article class="route-result">
          <div class="route-result-head">
            <div><p class="kicker">ROTA ${i + 1}</p><h4>${fmt(r.distanceKm, 1)} km</h4>${src}</div>
            <div class="route-time">${t}</div>
          </div>
          <div class="route-metrics">
            <span><b>${fmt(r.energyWh, 0)} Wh</b> energia</span>
            <span><b>${fmt(r.whPerKm, 1)} Wh/km</b> consumo</span>
            <span><b>${fmt(r.batteryUsedPct, 0)}%</b> da bateria útil</span>
            <span><b>+${fmt(r.ascentM, 0)} m</b> subida</span>
            <span><b>−${fmt(r.descentM, 0)} m</b> descida</span>
            <span><b>${fmt(r.maxGradePct, 1)}%</b> rampa máx.</span>
            <span><b>${fmt(r.avgSpeedAdjKmh, 1)} km/h</b> média ajustada</span>
            <span><b>${r.totalStops}</b> paradas est.</span>
          </div>
          <div class="elev-wrap">
            <div class="elev-head"><strong>Perfil de elevação</strong><span>${fmt(r.minEleM, 0)}–${fmt(r.maxEleM, 0)} m · arraste o mouse/dedo para explorar</span></div>
            <div class="elev-chart" data-chart-index="${i}">
              ${elevationSVG(r)}
              <div class="chart-tip" hidden></div>
            </div>
          </div>
          <details class="route-details">
            <summary>Ver tempos e bateria detalhados</summary>
            <ul>
              <li>Energia em segmentos: ${fmt(r.energyWh - r.stopWh, 0)} Wh + paradas ${fmt(r.stopWh, 0)} Wh</li>
              <li>Tempo e-bike bruto: ${fmt(r.rawEbikeTimeMin, 1)} min · tempo bike convencional modelo: ${fmt(r.rawBikeTimeMin, 1)} min</li>
              <li>Autonomia no consumo desta rota: ${fmt(r.rangeTotalKm, 1)} km até o corte · ${fmt(r.rangeReserveKm, 1)} km com reserva</li>
              <li>Bateria: ${fmt(r.battery.totalWh, 0)} Wh totais · ${fmt(r.battery.usableWh, 0)} Wh úteis (saúde/temperatura) · reserva ${fmt(r.battery.reserveWh, 0)} Wh</li>
            </ul>
          </details>
        </article>`;
    }

    function elevationSVG(r) {
      const W = 720, H = 190, padL = 42, padR = 14, padT = 16, padB = 26;
      const pts = r.chart;
      const maxKm = Math.max(0.1, pts[pts.length - 1].distKm);
      const minE = Math.min.apply(null, pts.map(p => p.ele));
      const maxE = Math.max.apply(null, pts.map(p => p.ele));
      const range = Math.max(10, maxE - minE);
      const lo = minE - range * 0.08, hi = maxE + range * 0.08;
      const x = (km) => padL + (km / maxKm) * (W - padL - padR);
      const y = (e) => padT + (1 - (e - lo) / (hi - lo)) * (H - padT - padB);
      const line = pts.map((p, i) => `${i ? "L" : "M"}${x(p.distKm).toFixed(1)},${y(p.ele).toFixed(1)}`).join(" ");
      const area = `${line} L${x(maxKm).toFixed(1)},${(H - padB).toFixed(1)} L${x(0).toFixed(1)},${(H - padB).toFixed(1)} Z`;
      const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => {
        const km = maxKm * f;
        return `<line x1="${x(km).toFixed(1)}" y1="${padT}" x2="${x(km).toFixed(1)}" y2="${H - padB}" class="grid-line"/><text x="${x(km).toFixed(1)}" y="${H - 8}" text-anchor="${f === 0 ? "start" : f === 1 ? "end" : "middle"}" class="axis-text">${fmt(km, 1)} km</text>`;
      }).join("");
      const yLabels = [minE, (minE + maxE) / 2, maxE].map((e) => `<text x="${padL - 6}" y="${(y(e) + 3).toFixed(1)}" text-anchor="end" class="axis-text">${fmt(e, 0)} m</text>`).join("");
      const gradId = "elevfill-" + Math.random().toString(36).slice(2, 8);
      return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Perfil de elevação da rota ${fmt(r.distanceKm, 1)} km, subida ${fmt(r.ascentM, 0)} metros" data-maxkm="${maxKm}" data-mine="${lo}" data-maxe="${hi}" data-pts='${esc(JSON.stringify(pts.map(p => [Number(p.distKm.toFixed(3)), Math.round(p.ele), Number(p.grade.toFixed(1))])))}'>
        <defs><linearGradient id="${gradId}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".35"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".03"/></linearGradient></defs>
        ${ticks}${yLabels}
        <path d="${area}" fill="url(#${gradId})"/>
        <path d="${line}" fill="none" stroke="var(--accent)" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
        <line class="hover-line" x1="0" y1="${padT}" x2="0" y2="${H - padB}" hidden/>
        <circle class="hover-dot" r="4" cx="0" cy="0" hidden/>
      </svg>`;
    }

    function bindCharts(host) {
      host.querySelectorAll(".elev-chart").forEach((wrap) => {
        const svg = wrap.querySelector("svg");
        const tip = wrap.querySelector(".chart-tip");
        if (!svg || !tip) return;
        let pts;
        try { pts = JSON.parse(svg.dataset.pts); } catch (e) { return; }
        const maxKm = Number(svg.dataset.maxkm);
        const line = svg.querySelector(".hover-line");
        const dot = svg.querySelector(".hover-dot");
        function move(ev) {
          const rect = svg.getBoundingClientRect();
          if (!rect.width) return;
          const vbW = 720, padL = 42, padR = 14;
          const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
          const svgX = ((clientX - rect.left) / rect.width) * vbW;
          const frac = Math.min(1, Math.max(0, (svgX - padL) / (vbW - padL - padR)));
          const km = frac * maxKm;
          let best = pts[0], bestD = Infinity;
          for (const p of pts) { const d = Math.abs(p[0] - km); if (d < bestD) { bestD = d; best = p; } }
          const vx = padL + (best[0] / maxKm) * (vbW - padL - padR);
          const H = 190, padT = 16, padB = 26, lo = Number(svg.dataset.mine), hi = Number(svg.dataset.maxe);
          const vy = padT + (1 - (best[1] - lo) / (hi - lo)) * (H - padT - padB);
          line.removeAttribute("hidden"); line.setAttribute("x1", vx); line.setAttribute("x2", vx);
          dot.removeAttribute("hidden"); dot.setAttribute("cx", vx); dot.setAttribute("cy", vy);
          tip.hidden = false;
          tip.innerHTML = `<b>${fmt(best[0], 1)} km</b> · ${fmt(best[1], 0)} m · rampa ${best[2] > 0 ? "+" : ""}${fmt(best[2], 1)}%`;
          const px = (vx / vbW) * rect.width;
          tip.style.left = Math.min(rect.width - 170, Math.max(8, px + 10)) + "px";
        }
        function leave() { tip.hidden = true; line.setAttribute("hidden", ""); dot.setAttribute("hidden", ""); }
        svg.addEventListener("pointermove", move);
        svg.addEventListener("pointerdown", move);
        svg.addEventListener("pointerleave", leave);
        svg.addEventListener("pointercancel", leave);
      });
    }

    async function calculate() {
      if (state.busy) return;
      collectRoutesFromDOM();
      const btn = $("#sim-calc");
      const routeInputs = state.routes.filter((r) => r.url.trim() || (r.origin.trim() && r.destination.trim()));
      if (!routeInputs.length) {
        setStatus("Informe um link do Google Maps ou origem e destino para calcular.", "error");
        return;
      }
      state.busy = true;
      btn.disabled = true;
      const resolvedList = [];
      const errors = [];
      try {
        for (let i = 0; i < state.routes.length; i++) {
          const r = state.routes[i];
          const hasUrl = r.url.trim().length > 0;
          const hasManual = r.origin.trim() && r.destination.trim();
          if (!hasUrl && !hasManual) continue;
          setStatus(`Buscando rota ${i + 1} de ${state.routes.length}: localizando pontos, traçando ruas e lendo elevações…`, "info");
          try {
            let rawPoints;
            if (hasUrl) {
              const parsed = C.parseGoogleMapsUrl(r.url);
              rawPoints = parsed.points;
            } else {
              rawPoints = [{ raw: r.origin.trim() }, { raw: r.destination.trim() }];
            }
            const points = await C.resolvePointList(rawPoints);
            const route = await C.fetchBikeRoute(points);
            resolvedList.push({
              route: Object.assign({}, r),
              points: route.points,
              distanceM: route.distanceM,
              label: points.map((p) => p.label).filter(Boolean).join(" → "),
              url: hasUrl ? r.url : "",
            });
          } catch (err) {
            errors.push(`Rota ${i + 1}: ${err.message || err}`);
          }
        }
        if (resolvedList.length) {
          state.lastResolved = resolvedList;
          const summary = profileCached();
          renderResults(summary);
        } else {
          state.lastResolved = null;
          $("#sim-results").innerHTML = "";
        }
        if (errors.length) setStatus(errors.join(" · "), "error");
        else if (resolvedList.length) setStatus(`Pronto: ${resolvedList.length} ${resolvedList.length === 1 ? "rota calculada" : "rotas calculadas"}. Mude os parâmetros para recalcular na hora (sem nova busca).`, "ok");
      } finally {
        state.busy = false;
        btn.disabled = false;
      }
    }

    function template() {
      const presetOptions = Object.keys(C.PRESETS).map((k) => `<option value="${esc(k)}">${esc(C.PRESETS[k].label)}</option>`).join("");
      const aroOptions = ARO_OPTIONS.map((v) => `<option value="${v}">${v}″</option>`).join("");
      return `
      <div class="sim-shell">
        <div class="sim-grid">
          <section class="sim-panel sim-routes-panel">
            <div class="sim-panel-head"><h3>1. Rotas</h3><div class="sim-head-actions"><button type="button" class="btn btn-small btn-ghost" id="sim-example">Usar exemplo</button><button type="button" class="btn btn-small" id="sim-add-route">+ Adicionar rota</button></div></div>
            <div id="sim-routes"></div>
            <p class="fineprint">Aceita link completo do Google Maps com coordenadas e/ou endereços, vários waypoints no caminho ou os campos manuais. O trajeto é roteado pelo OSM para bicicleta; o tempo do Google, se informado, calibra o tempo.</p>
          </section>

          <section class="sim-panel sim-params-panel">
            <div class="sim-panel-head"><h3>2. Veículo e uso</h3></div>
            <div class="field-row">
              <label class="field field-wide"><span>Preset</span><select id="sim-preset">${presetOptions}</select></label>
            </div>
            <div class="sim-battery-box" id="sim-battery-box"></div>
            <div class="field-row">
              <label class="field"><span>Tensão do sistema (V)</span><input type="number" step="0.1" min="12" max="120" data-field="voltage"></label>
              <label class="field"><span>Capacidade por bateria (Ah)</span><input type="number" step="0.1" min="1" max="200" data-field="ahPerBattery"></label>
              <label class="field"><span>Nº de baterias</span><input type="number" step="1" min="1" max="8" data-field="batteryCount"></label>
            </div>
            <div class="field-row">
              <label class="field"><span>Potência nominal do motor (W)</span><input type="number" step="50" min="150" max="10000" data-field="motorW"></label>
              <label class="field"><span>Velocidade máxima (km/h)</span><input type="number" step="1" min="8" max="90" data-field="maxSpeedKmh"></label>
              <label class="field"><span>Modo de uso</span><select data-field="useMode">${optionList(MODES, params.useMode)}</select></label>
            </div>
            <div class="field-row">
              <label class="field"><span>Tipo de terreno</span><select data-field="terrain">${optionList(TERRAINS, params.terrain)}</select></label>
              <label class="field"><span>Tamanho do aro</span><select data-field="wheelIn">${aroOptions}</select></label>
              <label class="field field-check"><input type="checkbox" data-field="gears"><span>Tem marchas?</span></label>
              <label class="field field-check"><input type="checkbox" data-field="wet"><span>Piso molhado?</span></label>
            </div>
            <div class="field-row">
              <label class="field"><span>Peso do ciclista (kg)</span><input type="number" step="1" min="20" max="250" data-field="riderWeightKg"></label>
              <label class="field"><span>Passageiro (kg)</span><input type="number" step="1" min="0" max="200" data-field="passengerWeightKg"></label>
              <label class="field"><span>Carga / mochila (kg)</span><input type="number" step="1" min="0" max="150" data-field="cargoWeightKg"></label>
              <label class="field"><span>Peso da bike (kg)</span><input type="number" step="0.5" min="5" max="120" data-field="bikeWeightKg"></label>
            </div>
            <details class="sim-advanced">
              <summary>Avançado — bateria, clima, paradas e calibração</summary>
              <div class="field-row">
                <label class="field"><span>Saúde da bateria (%)</span><input type="number" step="1" min="30" max="100" data-field="sohPct"></label>
                <label class="field"><span>Temperatura ambiente (°C)</span><input type="number" step="1" min="-20" max="50" data-field="temperatureC"></label>
                <label class="field"><span>Reserva mínima (%)</span><input type="number" step="1" min="0" max="50" data-field="reservePct"></label>
              </div>
              <div class="field-row">
                <label class="field"><span>Vento contra (km/h; negativo = a favor)</span><input type="number" step="1" min="-30" max="30" data-field="windKmh"></label>
                <label class="field"><span>Paradas por km (semáforos, esquinas)</span><input type="number" step="0.05" min="0" max="5" data-field="stopsPerKm"></label>
                <label class="field"><span>Ajuste de consumo (%)</span><input type="number" step="1" min="50" max="160" data-field="calibrationPct"></label>
              </div>
              <p class="fineprint">O ajuste de consumo multiplica a energia calculada: use 100% como neutro; se sua medição real gastar mais, aumente; se gastar menos, diminua.</p>
            </details>
            <div class="sim-actions">
              <button type="button" class="btn btn-primary" id="sim-calc">Calcular rotas e autonomia</button>
              <button type="button" class="btn btn-ghost" id="sim-reset">Restaurar padrão V9 Max</button>
            </div>
            <div class="sim-status" id="sim-status" role="status" aria-live="polite" hidden></div>
          </section>
        </div>
        <div id="sim-results" class="sim-results" aria-live="polite"></div>
      </div>`;
    }

    // eventos
    root.addEventListener("input", (ev) => {
      const el = ev.target;
      if (el.matches("[data-route-field]")) {
        const i = Number(el.dataset.index), f = el.dataset.routeField;
        if (state.routes[i]) state.routes[i][f] = el.value;
        if (f === "googleTimeMin") reprofileCached();
        return;
      }
      if (el.matches("[data-field]")) readField(el);
    });
    root.addEventListener("change", (ev) => {
      const el = ev.target;
      if (el.matches("[data-field]")) readField(el);
    });
    root.addEventListener("click", (ev) => {
      const t = ev.target.closest("button, a");
      if (!t) return;
      if (t.id === "sim-add-route") addRoute();
      else if (t.id === "sim-example") useExample();
      else if (t.id === "sim-calc") calculate();
      else if (t.id === "sim-reset") {
        state.params = C.normParams(Object.assign({}, C.DEFAULT_PARAMS));
        Object.assign(params, state.params);
        state.lastResolved = null;
        renderResults(null);
        setStatus("", "");
        syncForm();
      } else if (t.dataset.act === "remove-route") removeRoute(Number(t.dataset.index));
    });
    const presetSel = $("#sim-preset");
    presetSel.addEventListener("change", () => {
      const key = presetSel.value;
      if (key === "custom") { params.preset = "custom"; return; }
      const preset = C.PRESETS[key];
      if (!preset) return;
      Object.assign(params, { preset: key }, { voltage: preset.voltage, ahPerBattery: preset.ahPerBattery, batteryCount: preset.batteryCount, maxSpeedKmh: preset.maxSpeedKmh, useMode: preset.useMode, motorW: preset.motorW });
      syncForm();
      reprofileCached();
    });

    renderRoutes();
    syncForm();
    renderResults(null);
  }

  function init() {
    const root = document.querySelector('[data-widget="simulator"]');
    if (root) mount(root);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.AtlasSimulator = { mount, init, SAMPLE_URL };
})();
