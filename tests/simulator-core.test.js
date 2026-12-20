#!/usr/bin/env node
/* Testes básicos do núcleo do simulador (sem rede). */
const assert = require("assert");
const C = require("../assets/simulator-core.js");

let passed = 0;
function ok(name, fn) {
  try { fn(); passed++; console.log("ok   " + name); }
  catch (err) { console.error("FAIL " + name + "\n  " + (err && err.stack || err)); process.exitCode = 1; }
}

ok("bateria padrão V9 Max = 748,8 Wh", () => {
  const b = C.batteryInfo(C.DEFAULT_PARAMS);
  assert.ok(Math.abs(b.totalWh - 748.8) < 0.01, "totalWh=" + b.totalWh);
  assert.ok(Math.abs(b.reserveWh - 112.32) < 0.01, "reserveWh=" + b.reserveWh);
  assert.ok(Math.abs(b.tripWh - 636.48) < 0.01, "tripWh=" + b.tripWh);
});

ok("preset 2×20 Ah = 1.920 Wh", () => {
  const p = C.normParams(Object.assign({}, C.DEFAULT_PARAMS, C.PRESETS["v9max-s-48"], { preset: "v9max-s-48" }));
  const b = C.batteryInfo(p);
  assert.ok(Math.abs(b.totalWh - 1920) < 0.01, "totalWh=" + b.totalWh);
});

ok("estimateFlat: 32 km/h consome menos que 48 km/h", () => {
  const p32 = C.normParams(Object.assign({}, C.DEFAULT_PARAMS, { maxSpeedKmh: 32 }));
  const p48 = C.normParams(Object.assign({}, C.DEFAULT_PARAMS, { maxSpeedKmh: 48 }));
  const e32 = C.estimateFlat(p32, 10);
  const e48 = C.estimateFlat(p48, 10);
  assert.ok(e32.whPerKm < e48.whPerKm, `${e32.whPerKm} >= ${e48.whPerKm}`);
  assert.ok(e32.rangeReserveKm > e48.rangeReserveKm);
  assert.ok(e32.rangeReserveKm < e32.rangeTotalKm);
});

ok("estimateFlat: pedal forte consome menos que acelerador", () => {
  const acc = C.estimateFlat(C.normParams(Object.assign({}, C.DEFAULT_PARAMS, { useMode: "throttle" })), 10);
  const ped = C.estimateFlat(C.normParams(Object.assign({}, C.DEFAULT_PARAMS, { useMode: "pedal-strong" })), 10);
  assert.ok(ped.whPerKm < acc.whPerKm, `${ped.whPerKm} >= ${acc.whPerKm}`);
});

ok("estimateFlat: calibração 110% aumenta consumo em ~10%", () => {
  const a = C.estimateFlat(C.DEFAULT_PARAMS, 10);
  const b = C.estimateFlat(Object.assign({}, C.DEFAULT_PARAMS, { calibrationPct: 110 }), 10);
  const ratio = b.whPerKm / a.whPerKm;
  assert.ok(ratio > 1.07 && ratio < 1.13, "ratio=" + ratio);
});

ok("parseGoogleMapsUrl: link completo extrai pontos", () => {
  const url = "https://www.google.com.br/maps/dir/-23.5874162,-46.6576336/Parque+Villa-Lobos+-+Alto+de+Pinheiros,+S%C3%A3o+Paulo+-+SP/@-23.5672,-46.6906,13z/data=!3m1!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x94ce56dc138906d5:0x52f114b3159b38df!2m2!1d-46.7235776!2d-23.5469581!3e1?hl=pt-BR";
  const parsed = C.parseGoogleMapsUrl(url);
  assert.ok(Array.isArray(parsed.points) && parsed.points.length >= 2, "pontos insuficientes");
  assert.ok(parsed.points[0].raw.includes("-23.5874162"), "origem=" + parsed.points[0].raw);
  assert.ok(parsed.points[parsed.points.length - 1].raw.includes("Villa-Lobos") || parsed.points[parsed.points.length - 1].lat != null, "destino=" + JSON.stringify(parsed.points[parsed.points.length - 1]));
});

ok("parseCoordPair: aceita par decimal", () => {
  const c = C.parseCoordPair("-23.5874162,-46.6576336");
  assert.ok(c && Math.abs(c.lat + 23.5874162) < 1e-6 && Math.abs(c.lon + 46.6576336) < 1e-6);
  assert.strictEqual(C.parseCoordPair("texto qualquer"), null);
});

ok("profileRoute: rota sintética plana e com subida", () => {
  const pts = [];
  for (let i = 0; i < 21; i++) pts.push({ lat: -23.6 + i * 0.001, lon: -46.5, elev: 750 + (i < 10 ? i * 4 : (20 - i) * 4) });
  const r = C.profileRoute(C.DEFAULT_PARAMS, { points: pts, distanceM: 2400, label: "teste" });
  assert.ok(r.distanceKm > 2 && r.distanceKm < 3, "distanceKm=" + r.distanceKm);
  assert.ok(r.ascentM > 10, "ascentM=" + r.ascentM);
  assert.ok(r.descentM > 5, "descentM=" + r.descentM);
  assert.ok(r.energyWh > 0 && r.whPerKm > 0);
  assert.ok(Array.isArray(r.chart) && r.chart.length > 5);
  assert.ok(r.timeMin > 0);
});

ok("summarizeRoutes: agrega duas rotas e status", () => {
  const pts = [];
  for (let i = 0; i < 21; i++) pts.push({ lat: -23.6 + i * 0.001, lon: -46.5, elev: 750 });
  const r1 = C.profileRoute(C.DEFAULT_PARAMS, { points: pts, distanceM: 2400 });
  const r2 = C.profileRoute(C.DEFAULT_PARAMS, { points: pts, distanceM: 2400 });
  const s = C.summarizeRoutes([r1, r2]);
  assert.strictEqual(s.count, 2);
  assert.ok(Math.abs(s.energyWh - (r1.energyWh + r2.energyWh)) < 1e-6);
  assert.ok(["ok", "reserve", "deficit"].includes(s.status));
  assert.ok(s.autonomyTotalKm > s.autonomyReserveKm);
});

ok("temperatura fria reduz energia útil", () => {
  const quente = C.batteryInfo(C.normParams(Object.assign({}, C.DEFAULT_PARAMS, { temperatureC: 25 })));
  const frio = C.batteryInfo(C.normParams(Object.assign({}, C.DEFAULT_PARAMS, { temperatureC: 0 })));
  assert.ok(frio.usableWh < quente.usableWh);
});

ok("formatação de duração e Wh", () => {
  assert.strictEqual(C.formatDuration(90), "1 h 30 min");
  assert.strictEqual(C.formatDuration(45), "45 min");
  assert.ok(C.formatWh(748.8).includes("749") || C.formatWh(748.8).includes("748"));
});

console.log(`\n${passed} testes ok${process.exitCode ? " (com falhas)" : ""}`);
