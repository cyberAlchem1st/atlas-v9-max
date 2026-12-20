/* Atlas V9 Max — widgets interativos (mapa do guia, calculadora de bateria,
   classificador legal informativo e impacto de velocidade). */
(function () {
  "use strict";
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (x, d) => (Number.isFinite(Number(x)) ? Number(x).toLocaleString("pt-BR", { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }) : "—");

  function mountSiteMap(root) {
    const data = window.SITE_DATA;
    if (!data) { root.innerHTML = '<p class="fineprint">Dados do site indisponíveis.</p>'; return; }
    const groups = data.groups || [];
    const totalPages = groups.reduce((acc, g) => acc + (g.pages ? g.pages.length : 0), 0);
    root.classList.add("widget");
    root.innerHTML = `
      <div class="widget-head"><h3>Mapa do Atlas</h3><p>${totalPages} páginas em ${groups.length} grupos (além da página inicial). Clique para abrir; use a busca (<kbd>Ctrl</kbd>+<kbd>K</kbd>) para achar trechos do texto.</p></div>
      <div class="site-map-grid">
        ${groups.map((g) => `
          <div class="site-map-group">
            <h4>${esc(g.title)}</h4>
            <ul>${g.pages.map((p) => `<li><a href="#/${esc(p.id)}" title="${esc(p.description || p.full_title || p.title)}">${esc(p.title)}</a></li>`).join("")}</ul>
          </div>`).join("")}
      </div>`;
  }

  function mountBatteryCalculator(root) {
    const C = window.SimulatorCore;
    const DEF = { voltage: 48, ah: 15.6, count: 1, soh: 100, temp: 25, reserve: 15, consumption: 22 };
    const st = Object.assign({}, DEF);
    root.classList.add("widget");
    root.innerHTML = `
      <div class="widget-head"><h3>Calculadora de energia da bateria</h3><p>Converta V × Ah × número de packs em Wh e veja quantos km cabem em diferentes consumos. Valores ilustrativos; use a <a href="#/autonomia/cap14a-conta-medicao-alavancas">medição real</a>.</p></div>
      <div class="widget-grid">
        <label class="widget-field"><span>Tensão (V)</span><input type="number" data-bc="voltage" min="12" max="120" step="0.1" value="${DEF.voltage}"></label>
        <label class="widget-field"><span>Capacidade por bateria (Ah)</span><input type="number" data-bc="ah" min="1" max="200" step="0.1" value="${DEF.ah}"></label>
        <label class="widget-field"><span>Nº de baterias</span><input type="number" data-bc="count" min="1" max="8" step="1" value="${DEF.count}"></label>
        <label class="widget-field"><span>Saúde da bateria (%)</span><input type="number" data-bc="soh" min="30" max="100" step="1" value="${DEF.soh}"></label>
        <label class="widget-field"><span>Temperatura ambiente (°C)</span><input type="number" data-bc="temp" min="-20" max="50" step="1" value="${DEF.temp}"></label>
        <label class="widget-field"><span>Reserva mínima (%)</span><input type="number" data-bc="reserve" min="0" max="50" step="1" value="${DEF.reserve}"></label>
        <label class="widget-field"><span>Consumo de referência (Wh/km)</span><input type="number" data-bc="consumption" min="5" max="80" step="0.5" value="${DEF.consumption}"></label>
      </div>
      <div class="widget-out" id="bc-out"></div>`;
    function tempFactor(t) {
      if (C && typeof C.temperatureFactor === "function") return C.temperatureFactor(t);
      const x = Number(t);
      if (x >= 25) return 1;
      if (x >= 10) return 0.90 + ((x - 10) / 15) * 0.10;
      if (x >= 0) return 0.72 + (x / 10) * 0.18;
      return Math.max(0.55, 0.72 + x * 0.005);
    }
    function render() {
      const voltage = Math.max(12, Number(st.voltage) || 48);
      const ah = Math.max(1, Number(st.ah) || 15.6);
      const count = Math.max(1, Math.round(Number(st.count) || 1));
      const soh = Math.min(100, Math.max(30, Number(st.soh) || 100));
      const temp = Number(st.temp);
      const reserve = Math.min(50, Math.max(0, Number(st.reserve) || 0));
      const cons = Math.max(5, Number(st.consumption) || 22);
      const totalWh = voltage * ah * count;
      const tf = tempFactor(Number.isFinite(temp) ? temp : 25);
      const usableWh = totalWh * (soh / 100) * tf;
      const reserveWh = usableWh * (reserve / 100);
      const tripWh = usableWh - reserveWh;
      const totalKm = usableWh / cons;
      const reserveKm = tripWh / cons;
      const out = $("#bc-out", root);
      out.innerHTML = `
        <div class="widget-metrics">
          <div class="widget-metric"><span>Energia nominal</span><strong>${fmt(totalWh, 1)} Wh</strong></div>
          <div class="widget-metric"><span>Capacidade total</span><strong>${fmt(ah * count, 1)} Ah · ${fmt(voltage, 0)} V</strong></div>
          <div class="widget-metric"><span>Fator saúde × temperatura</span><strong>${fmt(soh, 0)}% × ${fmt(tf * 100, 0)}%</strong></div>
          <div class="widget-metric"><span>Energia útil estimada</span><strong>${fmt(usableWh, 0)} Wh</strong></div>
          <div class="widget-metric"><span>Reserva (${fmt(reserve, 0)}%)</span><strong>${fmt(reserveWh, 0)} Wh</strong></div>
          <div class="widget-metric"><span>Autonomia total @ ${fmt(cons, 1)} Wh/km</span><strong>${fmt(totalKm, 1)} km</strong></div>
          <div class="widget-metric"><span>Autonomia com reserva</span><strong>${fmt(reserveKm, 1)} km</strong></div>
          <div class="widget-metric"><span>Viagem disponível</span><strong>${fmt(tripWh, 0)} Wh</strong></div>
        </div>
        <p class="fineprint">Temperatura: abaixo de 25 °C a bateria entrega menos energia (mesmo modelo do simulador); o fator é uma aproximação didática, não uma garantia. Saúde de 100% = bateria nova. A reserva fica separada para você não chegar no limite.</p>`;
    }
    root.addEventListener("input", (ev) => {
      const el = ev.target.closest("[data-bc]");
      if (!el) return;
      st[el.dataset.bc] = Number(el.value);
      render();
    });
    render();
  }

  function mountLegalClassifier(root) {
    root.classList.add("widget");
    root.innerHTML = `
      <div class="widget-head"><h3>Classificador informativo — Res. CONTRAN 996/2023</h3><p>Responda às características da sua unidade. É um resumo didático do art. 2º e seguintes; não substitui o texto oficial nem a fiscalização.</p></div>
      <div class="widget-grid">
        <label class="widget-field"><span>Velocidade máxima configurada</span>
          <select data-lc="speed">
            <option value="32">Até 32 km/h (P03 = 0)</option>
            <option value="48" selected>32–50 km/h (~48 km/h, P03 = 1)</option>
            <option value="60">Acima de 50 km/h</option>
          </select>
        </label>
        <label class="widget-field"><span>Potência nominal do motor</span>
          <select data-lc="motor">
            <option value="1000" selected>Até 1.000 W (ex.: V9 Max)</option>
            <option value="4000">1.001–4.000 W</option>
            <option value="5000">Acima de 4.000 W</option>
          </select>
        </label>
        <label class="widget-field"><span>Acelerador de punho?</span>
          <select data-lc="throttle">
            <option value="yes" selected>Sim, anda sem pedalar</option>
            <option value="no">Não, só pedal assistido</option>
          </select>
        </label>
        <label class="widget-field"><span>Largura total ≤ 70 cm e entre-eixos ≤ 130 cm?</span>
          <select data-lc="measures">
            <option value="yes" selected>Sim (medidas conferidas)</option>
            <option value="no">Não ou não sei</option>
          </select>
        </label>
      </div>
      <div class="widget-out" id="lc-out"></div>`;
    function classify(s) {
      const speed = Number(s.speed), motor = Number(s.motor), throttle = s.throttle === "yes", measures = s.measures === "yes";
      if (speed > 50 || motor > 4000) {
        return { cls: "bad", title: "Fora do ciclomotor", body: "Acima de 50 km/h ou acima de 4 kW, a unidade não cabe na definição de ciclomotor (art. 2º, §6º). Pode recair em categoria de moto/motoneta/triciclo, com os requisitos correspondentes. Consulte o órgão de trânsito e um advogado." };
      }
      if (speed > 32) {
        return { cls: "warn", title: "Ciclomotor (provável)", body: "Entre 32 e 50 km/h, com motor ≤ 4 kW: enquadramento como ciclomotor. Exige registro, licenciamento, placa e CNH (A ou ACC, conforme o caso); CNH B não habilita. A V9 Max a ~48 km/h é o exemplo típico. IPVA conforme legislação estadual [NÃO CONFIRMADO para SP]." };
      }
      if (throttle) {
        if (measures) {
          return { cls: "ok", title: "Autopropelido (provável)", body: "Com até 32 km/h, motor ≤ 1.000 W, acelerador e medidas dentro dos limites (largura ≤ 70 cm, entre-eixos ≤ 130 cm): enquadramento como equipamento autopropelido. Sem registro/placa; equipamentos do art. 3º (limitador/indicador de velocidade, campainha, sinalização noturna). Confirme as medidas da sua unidade." };
        }
        return { cls: "warn", title: "Ciclomotor se as medidas excederem", body: "A 32 km/h com acelerador, a unidade só dispensa placa se couber nas medidas de autopropelido (largura ≤ 70 cm, entre-eixos ≤ 130 cm). Se não couber — ou se você não confirmou — o enquadramento provável é ciclomotor, com registro, placa e CNH. Meça sua unidade." };
      }
      return { cls: "ok", title: "Bicicleta elétrica (provável)", body: "Com até 32 km/h, motor auxiliar ≤ 1.000 W e somente pedal assistido (sem acelerador), a unidade se enquadra como bicicleta elétrica: equiparada a bicicleta, sem registro/placa; equipamentos do art. 4º (inclui espelho retrovisor esquerdo e sinalização noturna nos pedais)." };
    }
    function render() {
      const s = {};
      $$("[data-lc]", root).forEach((el) => { s[el.dataset.lc] = el.value; });
      const r = classify(s);
      $("#lc-out", root).innerHTML = `
        <div><span class="widget-badge ${r.cls}">${esc(r.title)}</span></div>
        <p style="margin:10px 0 0">${esc(r.body)}</p>
        <p class="fineprint">Resumo do art. 2º da Resolução CONTRAN nº 996/2023. Não é parecer jurídico. Em caso de dúvida ou fiscalização, consulte o texto integral e o órgão de trânsito competente.</p>`;
    }
    root.addEventListener("change", render);
    render();
  }

  function mountSpeedImpact(root) {
    const C = window.SimulatorCore;
    if (!C) { root.innerHTML = '<p class="fineprint">Núcleo do simulador não carregou.</p>'; return; }
    const st = { mode: "pedal-medium", terrain: "asphalt", weight: 121 };
    root.classList.add("widget");
    root.innerHTML = `
      <div class="widget-head"><h3>Impacto da velocidade e da pedalada</h3><p>Comparação em pista plana com a V9 Max padrão: 48 V × 15,6 Ah (748,8 Wh), motor 1000 W, asfalto, aro 20″, ciclista + bike = 121 kg, reserva 15%.</p></div>
      <div class="widget-grid">
        <label class="widget-field"><span>Modo de uso</span>
          <select data-si="mode">
            <option value="throttle">Acelerador (sem pedalar)</option>
            <option value="pedal-light">PAS + pedal leve</option>
            <option value="pedal-medium" selected>PAS + pedal médio</option>
            <option value="pedal-strong">PAS + pedal forte</option>
          </select>
        </label>
        <label class="widget-field"><span>Terreno</span>
          <select data-si="terrain">
            <option value="asphalt" selected>Asfalto liso</option>
            <option value="concrete">Concreto / cimento</option>
            <option value="mixed">Misto (asfalto + ruim)</option>
            <option value="cobblestone">Paralelepípedo</option>
            <option value="gravel">Cascalho / brita</option>
            <option value="dirt">Terra / trilha</option>
          </select>
        </label>
        <label class="widget-field"><span>Peso total bike + ciclista (kg)</span>
          <input type="number" data-si="weight" min="60" max="180" step="1" value="121">
        </label>
      </div>
      <div class="widget-out" id="si-out"></div>`;
    const speeds = [20, 25, 30, 32, 35, 40, 45, 48];
    function render() {
      const totalW = Math.min(250, Math.max(60, Number(st.weight) || 121));
      const bikeW = totalW >= 66 ? 46 : Math.max(5, totalW - 20);
      const riderW = Math.max(20, totalW - bikeW);
      const base = Object.assign({}, C.DEFAULT_PARAMS, {
        useMode: st.mode,
        terrain: st.terrain,
        bikeWeightKg: bikeW,
        riderWeightKg: riderW,
        passengerWeightKg: 0,
        cargoWeightKg: 0,
        maxSpeedKmh: 48,
        reservePct: 15,
        sohPct: 100,
        temperatureC: 25,
        stopsPerKm: 0.35,
        windKmh: 0,
        calibrationPct: 100,
      });
      const rows = speeds.map((v) => {
        const p = Object.assign({}, base, { maxSpeedKmh: v });
        const e = C.estimateFlat(p, 10);
        return { v, whPerKm: e.whPerKm, range: e.rangeReserveKm, total: e.rangeTotalKm, speed: e.speedKmh };
      });
      const maxWh = Math.max.apply(null, rows.map((r) => r.whPerKm));
      const chosen = rows.find((r) => r.v === 32) || rows[0];
      const out = $("#si-out", root);
      out.innerHTML = `
        <div class="widget-metrics">
          <div class="widget-metric"><span>Consumo a 32 km/h</span><strong>${fmt(chosen.whPerKm, 1)} Wh/km</strong></div>
          <div class="widget-metric"><span>Autonomia com reserva (32 km/h)</span><strong>${fmt(chosen.range, 0)} km</strong></div>
          <div class="widget-metric"><span>Consumo a 48 km/h</span><strong>${fmt(rows[rows.length - 1].whPerKm, 1)} Wh/km</strong></div>
          <div class="widget-metric"><span>Autonomia com reserva (48 km/h)</span><strong>${fmt(rows[rows.length - 1].range, 0)} km</strong></div>
        </div>
        <div class="speed-bars" aria-label="Consumo por velocidade">
          ${rows.map((r) => `<div class="speed-bar-row${r.v === 32 ? " is-current" : ""}"><span>${r.v} km/h</span><div class="speed-bar-track"><div class="speed-bar-fill" style="width:${Math.max(4, (r.whPerKm / maxWh) * 100).toFixed(1)}%"></div></div><span>${fmt(r.whPerKm, 1)} Wh/km · ${fmt(r.range, 0)} km</span></div>`).join("")}
        </div>
        <p class="fineprint">Pista plana com 0,35 paradas/km e peso total informado (ciclista de 75 kg + bike + passageiro/carga no campo). Valores aproximados; compare com sua medição real.</p>`;
    }
    root.addEventListener("input", (ev) => {
      const el = ev.target.closest("[data-si]");
      if (!el) return;
      st[el.dataset.si] = el.type === "number" ? Number(el.value) : el.value;
      render();
    });
    render();
  }

  function mount(root, name) {
    if (!root) return;
    if (name === "site-map") mountSiteMap(root);
    else if (name === "battery-calculator") mountBatteryCalculator(root);
    else if (name === "legal-classifier") mountLegalClassifier(root);
    else if (name === "speed-impact") mountSpeedImpact(root);
    else root.innerHTML = '<p class="fineprint">Widget desconhecido: ' + esc(name) + "</p>";
  }

  window.AtlasWidgets = { mount };
})();
