/*
 * Atlas V9 Max — núcleo do simulador de autonomia.
 * Sem dependências, roda no navegador (window.SimulatorCore) e no Node (module.exports).
 *
 * Fluxo no cliente:
 *   1. parseGoogleMapsUrl(url)  -> pontos (coordenadas ou endereços)
 *   2. geocodePlace(...)        -> coordenadas via Photon/Nominatim (OpenStreetMap)
 *   3. fetchBikeRoute(...)      -> geometria viária via OSRM público do FOSSGIS (perfil bike)
 *   4. fetchElevations(...)     -> elevações via Open-Meteo (DEM ~90 m)
 *   5. profileRoute(...)        -> energia, tempo, subida/descida e perfil por segmento
 *
 * Modelo físico (estimativa, não homologação):
 *   P_roda(v) = (Crr*m*g*cos + m*g*sin + 0.5*rho*CdA*(v+vento)^2_rel) * v
 *   A potência disponível na roda é o motor nominal (saída mecânica) + pedal.
 *   A bateria paga a potência do motor dividida pela eficiência bateria→roda.
 *   A velocidade de cada segmento é limitada pela velocidade máxima, terreno e
 *   pela potência disponível na subida. A energia da bateria é P_motor / eta * t.
 *   Paradas urbanas somam energia cinética de reaceleração e tempo de parada.
 *   O tempo do Google Maps (modo bicicleta convencional), quando informado,
 *   calibra o tempo do modelo ciclístico e o fator é aplicado ao tempo da e-bike.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SimulatorCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const G = 9.81;
  const RHO = 1.225;
  const R_EARTH = 6371000;
  const ETA_DRIVE = 0.75; // bateria → roda (controlador + motor + atrito)
  const ETA_PEDAL = 0.95; // pedal → roda
  const DEFAULT_CDA = 0.50; // e-bike fat/urbana ereta, m²
  const BIKE_CDA = 0.55;
  const DEFAULT_STOPS_PER_KM = 0.35;
  const STOP_TIME_S = 5;
  const STOP_ACCEL_FACTOR = 1.25;
  const ACCENT = "Atlas V9 Max";

  const USE_MODES = {
    throttle: { label: "Acelerador (sem pedalar)", riderW: 0 },
    "pedal-light": { label: "PAS + pedal leve", riderW: 45 },
    "pedal-medium": { label: "PAS + pedal médio", riderW: 85 },
    "pedal-strong": { label: "PAS + pedal forte", riderW: 135 },
  };

  const TERRAINS = {
    asphalt: { label: "Asfalto liso", crr: 0.018, speedFactor: 1.0 },
    concrete: { label: "Concreto / cimento", crr: 0.020, speedFactor: 0.95 },
    cobblestone: { label: "Paralelepípedo", crr: 0.040, speedFactor: 0.65 },
    gravel: { label: "Cascalho / brita", crr: 0.050, speedFactor: 0.55 },
    dirt: { label: "Terra / trilha", crr: 0.065, speedFactor: 0.45 },
    mixed: { label: "Misto (asfalto + ruim)", crr: 0.026, speedFactor: 0.82 },
  };

  const DEFAULT_PARAMS = Object.freeze({
    preset: "v9max-15-6-48",
    voltage: 48,
    ahPerBattery: 15.6,
    batteryCount: 1,
    sohPct: 100,
    temperatureC: 25,
    maxSpeedKmh: 48,
    motorW: 1000,
    useMode: "pedal-medium",
    terrain: "asphalt",
    wet: false,
    wheelIn: 20,
    gears: true,
    bikeWeightKg: 46,
    riderWeightKg: 75,
    passengerWeightKg: 0,
    cargoWeightKg: 0,
    stopsPerKm: DEFAULT_STOPS_PER_KM,
    windKmh: 0,
    calibrationPct: 100,
    reservePct: 15,
    googleTimeMin: null,
  });

  const PRESETS = {
    "v9max-15-6-48": {
      label: "V9 Max 15,6 Ah · 48 km/h (P03 = 1)",
      voltage: 48, ahPerBattery: 15.6, batteryCount: 1, maxSpeedKmh: 48, useMode: "pedal-medium", motorW: 1000,
    },
    "v9max-15-6-32": {
      label: "V9 Max 15,6 Ah · 32 km/h (PAS 2)",
      voltage: 48, ahPerBattery: 15.6, batteryCount: 1, maxSpeedKmh: 32, useMode: "pedal-medium", motorW: 1000,
    },
    "v9max-20-48": {
      label: "V9 Max 20 Ah · 48 km/h",
      voltage: 48, ahPerBattery: 20, batteryCount: 1, maxSpeedKmh: 48, useMode: "pedal-medium", motorW: 1000,
    },
    "v9max-20-32": {
      label: "V9 Max 20 Ah · 32 km/h",
      voltage: 48, ahPerBattery: 20, batteryCount: 1, maxSpeedKmh: 32, useMode: "pedal-medium", motorW: 1000,
    },
    "v9max-s-48": {
      label: "V9 Max S 2 × 20 Ah · 48 km/h",
      voltage: 48, ahPerBattery: 20, batteryCount: 2, maxSpeedKmh: 48, useMode: "pedal-medium", motorW: 1000,
    },
    "v9max-s-32": {
      label: "V9 Max S 2 × 20 Ah · 32 km/h",
      voltage: 48, ahPerBattery: 20, batteryCount: 2, maxSpeedKmh: 32, useMode: "pedal-medium", motorW: 1000,
    },
    custom: { label: "Personalizado", voltage: 48, ahPerBattery: 15.6, batteryCount: 1, maxSpeedKmh: 48, useMode: "pedal-medium", motorW: 1000 },
  };

  function clamp(x, lo, hi) { return Math.min(hi, Math.max(lo, x)); }
  function n(x, fallback) { const v = Number(x); return Number.isFinite(v) ? v : fallback; }
  function round(x, d) { const f = Math.pow(10, d == null ? 1 : d); return Math.round(x * f) / f; }
  function normParams(input) {
    const p = Object.assign({}, DEFAULT_PARAMS, input || {});
    p.voltage = clamp(n(p.voltage, 48), 12, 120);
    p.ahPerBattery = clamp(n(p.ahPerBattery, 15.6), 1, 200);
    p.batteryCount = clamp(Math.round(n(p.batteryCount, 1)), 1, 8);
    p.sohPct = clamp(n(p.sohPct, 100), 30, 100);
    p.temperatureC = clamp(n(p.temperatureC, 25), -20, 50);
    p.maxSpeedKmh = clamp(n(p.maxSpeedKmh, 48), 8, 90);
    p.motorW = clamp(n(p.motorW, 1000), 150, 10000);
    p.wheelIn = clamp(n(p.wheelIn, 20), 12, 32);
    p.bikeWeightKg = clamp(n(p.bikeWeightKg, 46), 5, 120);
    p.riderWeightKg = clamp(n(p.riderWeightKg, 75), 20, 250);
    p.passengerWeightKg = clamp(n(p.passengerWeightKg, 0), 0, 200);
    p.cargoWeightKg = clamp(n(p.cargoWeightKg, 0), 0, 150);
    p.stopsPerKm = clamp(n(p.stopsPerKm, DEFAULT_STOPS_PER_KM), 0, 5);
    p.windKmh = clamp(n(p.windKmh, 0), -30, 30);
    p.calibrationPct = clamp(n(p.calibrationPct, 100), 50, 160);
    p.reservePct = clamp(n(p.reservePct, 15), 0, 50);
    p.wet = !!p.wet;
    p.gears = !!p.gears;
    const g = Number(p.googleTimeMin);
    p.googleTimeMin = Number.isFinite(g) && g > 0 ? clamp(g, 1, 720) : null;
    if (!USE_MODES[p.useMode]) p.useMode = "pedal-medium";
    if (!TERRAINS[p.terrain]) p.terrain = "asphalt";
    return p;
  }

  function temperatureFactor(tempC) {
    const t = n(tempC, 25);
    if (t >= 25) return 1;
    if (t >= 10) return 0.90 + ((t - 10) / 15) * 0.10;
    if (t >= 0) return 0.72 + (t / 10) * 0.18;
    return clamp(0.72 + t * 0.005, 0.55, 0.72);
  }

  function wheelFactor(wheelIn) {
    return clamp(1 - (n(wheelIn, 20) - 20) * 0.006, 0.94, 1.04);
  }

  function totalMassKg(params) {
    const p = normParams(params);
    return p.bikeWeightKg + p.riderWeightKg + p.passengerWeightKg + p.cargoWeightKg;
  }

  function batteryInfo(input) {
    const p = normParams(input);
    const totalWh = p.voltage * p.ahPerBattery * p.batteryCount;
    const tempFactor = temperatureFactor(p.temperatureC);
    const sohFactor = p.sohPct / 100;
    const usableWh = totalWh * tempFactor * sohFactor;
    const reserveWh = usableWh * (p.reservePct / 100);
    const tripWh = usableWh - reserveWh;
    return {
      totalWh, usableWh, reserveWh, tripWh,
      totalAh: p.ahPerBattery * p.batteryCount,
      tempFactor, sohFactor,
      reservePct: p.reservePct,
      temperatureC: p.temperatureC,
      batteryCount: p.batteryCount,
      voltage: p.voltage,
      ahPerBattery: p.ahPerBattery,
    };
  }

  function haversineM(a, b) {
    const lat1 = a.lat * Math.PI / 180, lat2 = b.lat * Math.PI / 180;
    const dlat = (b.lat - a.lat) * Math.PI / 180;
    const dlon = (b.lon - a.lon) * Math.PI / 180;
    const h = Math.sin(dlat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dlon / 2) ** 2;
    return 2 * R_EARTH * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function smoothElevations(elevations) {
    if (elevations.length <= 2) return elevations.slice();
    const out = elevations.slice();
    for (let i = 1; i < elevations.length - 1; i++) {
      out[i] = elevations[i - 1] * 0.25 + elevations[i] * 0.5 + elevations[i + 1] * 0.25;
    }
    return out;
  }

  function solveSpeed({ baseForce, aeroCoef, windMs, powerW, vCap }) {
    const req = (v) => {
      const rel = v + windMs;
      const fa = aeroCoef * rel * Math.abs(rel);
      return (baseForce + fa) * v;
    };
    const cap = Math.max(0.5, vCap);
    if (req(cap) <= powerW) return cap;
    let lo = 0, hi = cap;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (req(mid) <= powerW) lo = mid; else hi = mid;
    }
    return lo;
  }

  function segmentPhysics(params, distM, grade, opts) {
    const p = normParams(params);
    const m = opts.massKg;
    const terrain = TERRAINS[p.terrain];
    const wetCrr = p.wet ? 1.18 : 1;
    const wetSpeed = p.wet ? 0.90 : 1;
    const crr = terrain.crr * wetCrr * wheelFactor(p.wheelIn) * (opts.bike ? 0.82 : 1);
    const sinA = grade / Math.sqrt(1 + grade * grade);
    let cosA = 1 / Math.sqrt(1 + grade * grade);
    cosA = Math.max(cosA, 0.55);
    const baseForce = crr * m * G * cosA + m * G * sinA;
    const windMs = p.windKmh / 3.6;
    const aeroCoef = 0.5 * RHO * (opts.bike ? BIKE_CDA : DEFAULT_CDA);
    const vCap = (opts.maxSpeedKmh || p.maxSpeedKmh) / 3.6 * terrain.speedFactor * wetSpeed;
    const powerW = opts.powerW;
    let v = solveSpeed({ baseForce, aeroCoef, windMs, powerW, vCap });
    v = Math.max(v, 0.35); // nunca zero absoluto (empurrando/equilíbrio)
    return { v, baseForce, aeroCoef, windMs, crr, vCap, m };
  }

  /** Energia elétrica estimada para um segmento de travessia. */
  function segmentBikeEnergy(params, distM, grade) {
    const p = normParams(params);
    const mode = USE_MODES[p.useMode];
    let riderW = mode.riderW;
    if (!p.gears && grade > 0.02) riderW *= 0.55;
    const riderWheel = riderW * ETA_PEDAL;
    const motorWheelMax = p.motorW; // potência nominal do motor = saída mecânica máxima
    const massKg = totalMassKg(p);
    const ph = segmentPhysics(p, distM, grade, {
      massKg, bike: false, powerW: motorWheelMax + riderWheel,
    });
    const rel = ph.v + ph.windMs;
    const aero = ph.aeroCoef * rel * Math.abs(rel);
    const wheelW = Math.max(0, (ph.baseForce + aero) * ph.v);
    const riderOut = Math.min(wheelW, riderWheel);
    const motorOut = Math.min(Math.max(0, wheelW - riderOut), motorWheelMax);
    let battW = motorOut / ETA_DRIVE;
    let wh = battW * (distM / ph.v) / 3600;
    // ajuste fino por marchas/terreno e calibração do usuário
    if (!p.gears && grade > 0.02) wh *= 1.04;
    wh *= (p.calibrationPct / 100);
    return {
      speedKmh: ph.v * 3.6,
      seconds: distM / ph.v,
      wh,
      motorW: battW,
      wheelW,
      grade,
      g: grade * 100,
    };
  }

  function segmentBicycleTime(params, distM, grade) {
    const p = normParams(params);
    const massKg = p.riderWeightKg + p.passengerWeightKg + p.cargoWeightKg + 15;
    const ph = segmentPhysics(p, distM, grade, {
      massKg, bike: true, powerW: 100 * ETA_PEDAL, maxSpeedKmh: Math.min(36, Math.max(18, p.maxSpeedKmh)),
    });
    // numa bike convencional, descidas muito fortes limitam a 36 km/h por segurança
    const v = Math.min(ph.v, 36 / 3.6);
    return { speedKmh: v * 3.6, seconds: distM / v };
  }

  /**
   * Calcula o perfil de uma rota.
   * route: { points:[{lat,lon,elev}], distanceM?, label?, url? }
   */
  function profileRoute(inputParams, route) {
    const p = normParams(inputParams);
    if (!route || !Array.isArray(route.points) || route.points.length < 2) {
      throw new Error("Rota sem pontos suficientes para calcular.");
    }
    const raw = route.points;
    const eleIn = raw.map((pt) => n(pt.elev, 0));
    const ele = smoothElevations(eleIn);
    const geomDist = [];
    let geomTotal = 0;
    for (let i = 1; i < raw.length; i++) {
      const d = haversineM(raw[i - 1], raw[i]);
      geomDist.push(d);
      geomTotal += d;
    }
    const routeDist = Number(route.distanceM) > 0 ? Number(route.distanceM) : geomTotal;
    const scale = geomTotal > 0 && routeDist / geomTotal > 0.85 && routeDist / geomTotal < 1.15 ? routeDist / geomTotal : 1;
    const totalDist = geomTotal * scale;
    const distKm = totalDist / 1000;
    if (!(distKm > 0.01)) throw new Error("Distância da rota muito curta.");

    const bInfo = batteryInfo(p);
    const segments = [];
    const chart = [{ distKm: 0, ele: ele[0], grade: 0 }];
    let cumulative = 0;
    let segSecondsE = 0, segSecondsB = 0, segWh = 0;
    let ascent = 0, descent = 0, maxGradeAbs = 0, maxClimbPct = 0, maxDescentPct = 0;
    let weightedSpeedSum = 0;

    for (let i = 1; i < raw.length; i++) {
      const dGeo = geomDist[i - 1];
      if (dGeo < 0.05) continue;
      const d = dGeo * scale;
      const dh = ele[i] - ele[i - 1];
      const grade = clamp(dh / dGeo, -0.40, 0.40);
      if (dh > 0) ascent += dh; else descent += -dh;
      maxGradeAbs = Math.max(maxGradeAbs, Math.abs(grade));
      if (grade > maxClimbPct / 100) maxClimbPct = grade * 100;
      if (grade < -maxDescentPct / 100) maxDescentPct = -grade * 100;
      const eb = segmentBikeEnergy(p, d, grade);
      const bk = segmentBicycleTime(p, d, grade);
      segWh += eb.wh;
      segSecondsE += eb.seconds;
      segSecondsB += bk.seconds;
      weightedSpeedSum += eb.speedKmh * d;
      cumulative += d;
      segments.push({
        distM: d, distKm: d / 1000, cumKm: cumulative / 1000,
        grade, gradePct: grade * 100, dh,
        speedKmh: eb.speedKmh, bikeSpeedKmh: bk.speedKmh,
        seconds: eb.seconds, wh: eb.wh,
        eleStart: ele[i - 1], eleEnd: ele[i],
        latStart: raw[i - 1].lat, lonStart: raw[i - 1].lon,
        latEnd: raw[i].lat, lonEnd: raw[i].lon,
      });
      chart.push({ distKm: cumulative / 1000, ele: ele[i], grade: grade * 100 });
    }
    if (!segments.length) throw new Error("Rota sem segmentos válidos.");

    const avgSpeedMs = totalDist / Math.max(1, segSecondsE);
    const totalStops = Math.round(distKm * p.stopsPerKm);
    const stopWh = totalStops * (0.5 * totalMassKg(p) * avgSpeedMs * avgSpeedMs / 3600 / ETA_DRIVE) * STOP_ACCEL_FACTOR * (p.calibrationPct / 100);
    const stopSeconds = totalStops * STOP_TIME_S;
    const rawBikeTimeMin = (segSecondsB + stopSeconds) / 60;
    const rawEbikeTimeMin = (segSecondsE + stopSeconds) / 60;
    const energyWh = segWh + stopWh;

    let timeMin = rawEbikeTimeMin;
    let googleFactor = null, googleClamped = false, timeCalibrated = false;
    if (p.googleTimeMin) {
      let factor = p.googleTimeMin / rawBikeTimeMin;
      const clamped = clamp(factor, 0.35, 2.5);
      googleClamped = Math.abs(clamped - factor) > 1e-9;
      factor = clamped;
      googleFactor = factor;
      timeMin = rawEbikeTimeMin * factor;
      timeCalibrated = true;
    }

    const whPerKm = energyWh / distKm;
    const rangeTotalKm = bInfo.usableWh / whPerKm;
    const rangeReserveKm = bInfo.tripWh / whPerKm;
    const batteryUsedPct = (energyWh / bInfo.usableWh) * 100;
    const batteryTripPct = (energyWh / bInfo.tripWh) * 100;
    const minEle = Math.min.apply(null, ele);
    const maxEle = Math.max.apply(null, ele);

    return {
      label: route.label || "",
      url: route.url || "",
      distanceKm: distKm,
      distanceM: totalDist,
      ascentM: ascent,
      descentM: descent,
      minEleM: minEle,
      maxEleM: maxEle,
      maxGradePct: maxGradeAbs * 100,
      maxClimbPct,
      maxDescentPct,
      whPerKm,
      energyWh,
      stopWh,
      totalStops,
      stopSeconds,
      rawEbikeTimeMin,
      rawBikeTimeMin,
      timeMin,
      timeCalibrated,
      googleTimeMin: p.googleTimeMin,
      googleFactor,
      googleClamped,
      avgSpeedKmh: totalDist / 1000 / (rawEbikeTimeMin / 60),
      avgSpeedAdjKmh: totalDist / 1000 / (timeMin / 60),
      batteryUsedPct,
      batteryTripPct,
      rangeTotalKm,
      rangeReserveKm,
      battery: bInfo,
      segments,
      chart,
      params: p,
      sampleCount: raw.length,
    };
  }

  /** Estimativa rápida em pista plana (usada pelos widgets e resumos). */
  function estimateFlat(inputParams, distanceKm) {
    const p = normParams(inputParams);
    const km = clamp(n(distanceKm, 10), 0.5, 200);
    const eb = segmentBikeEnergy(p, km * 1000, 0);
    const bInfo = batteryInfo(p);
    const stops = Math.round(km * p.stopsPerKm);
    const avgV = Math.max(1, eb.speedKmh / 3.6);
    const stopWh = stops * (0.5 * totalMassKg(p) * avgV * avgV / 3600 / ETA_DRIVE) * STOP_ACCEL_FACTOR * (p.calibrationPct / 100);
    const energyWh = eb.wh + stopWh;
    const whPerKm = energyWh / km;
    const timeMin = (eb.seconds + stops * STOP_TIME_S) / 60;
    return {
      distanceKm: km,
      whPerKm,
      energyWh,
      timeMin,
      speedKmh: eb.speedKmh,
      rangeTotalKm: bInfo.usableWh / whPerKm,
      rangeReserveKm: bInfo.tripWh / whPerKm,
      battery: bInfo,
      stops,
    };
  }

  /** Agrega várias rotas para uma viagem/uso. */
  function summarizeRoutes(routes) {
    if (!Array.isArray(routes) || !routes.length) return null;
    const b = routes[0].battery;
    let distanceKm = 0, ascentM = 0, descentM = 0, energyWh = 0, rawTime = 0, timeMin = 0, minutesNoCal = 0;
    for (const r of routes) {
      distanceKm += r.distanceKm;
      ascentM += r.ascentM;
      descentM += r.descentM;
      energyWh += r.energyWh;
      rawTime += r.rawEbikeTimeMin;
      timeMin += r.timeMin;
      minutesNoCal += r.rawEbikeTimeMin;
    }
    const whPerKm = distanceKm > 0 ? energyWh / distanceKm : 0;
    const batteryUsedPct = (energyWh / b.usableWh) * 100;
    const batteryTripPct = (energyWh / b.tripWh) * 100;
    let status = "ok";
    if (energyWh > b.usableWh) status = "deficit";
    else if (energyWh > b.tripWh) status = "reserve";
    return {
      count: routes.length,
      distanceKm, ascentM, descentM, energyWh, whPerKm,
      timeMin, rawTimeMin: minutesNoCal,
      batteryUsedPct, batteryTripPct,
      surplusTripWh: b.tripWh - energyWh,
      surplusUsableWh: b.usableWh - energyWh,
      autonomyTotalKm: whPerKm > 0 ? b.usableWh / whPerKm : 0,
      autonomyReserveKm: whPerKm > 0 ? b.tripWh / whPerKm : 0,
      status, battery: b,
      routes,
    };
  }

  // ------------------------- Google Maps / localização -------------------------
  function parseCoordPair(text) {
    if (typeof text !== "string") return null;
    const s = text.trim().replace(/\s+/g, "");
    const m = s.match(/^(-?\d{1,2}(?:\.\d+)?)[,;](-?\d{1,3}(?:\.\d+)?)$/);
    if (!m) return null;
    const lat = Number(m[1]), lon = Number(m[2]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
    return { lat, lon };
  }

  function extractUrlCoordPairs(fullText) {
    const pairs = [];
    const re = /!1d(-?\d+(?:\.\d+)?)!2d(-?\d+(?:\.\d+)?)/g;
    let m;
    while ((m = re.exec(fullText))) {
      const lon = Number(m[1]), lat = Number(m[2]);
      if (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) pairs.push({ lat, lon, kind: "1d2d" });
    }
    const re2 = /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/g;
    while ((m = re2.exec(fullText))) {
      const lat = Number(m[1]), lon = Number(m[2]);
      if (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) pairs.push({ lat, lon, kind: "3d4d" });
    }
    return pairs;
  }

  /**
   * Extrai os pontos de um link do Google Maps (rota /dir/... ou API ?api=1).
   * Endereços são mantidos como raw e precisam de geocodificação depois.
   */
  function parseGoogleMapsUrl(input) {
    let url;
    try { url = new URL(String(input).trim()); } catch (e) {
      throw new Error("Link inválido. Cole a URL completa do Google Maps.");
    }
    if (!/(^|\.)google\.[a-z.]+$/i.test(url.hostname) && !/goo\.gl$|maps\.app\.goo\.gl$/.test(url.hostname)) {
      throw new Error("Host não é do Google Maps. Use um link google.com/maps/dir/...");
    }
    if (/maps\.app\.goo\.gl$|^goo\.gl$/.test(url.hostname)) {
      throw new Error("Link curto do Google Maps não pode ser aberto direto no navegador. Abra no Google Maps, copie a URL completa (google.com/maps/dir/...) ou informe origem e destino.");
    }
    const pathParts = url.pathname.split("/").map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
    const apiMode = url.searchParams.get("api") === "1";
    const rawPoints = [];

    if (apiMode) {
      const origin = url.searchParams.get("origin");
      const destination = url.searchParams.get("destination");
      const waypoints = url.searchParams.get("waypoints");
      if (origin) rawPoints.push({ raw: origin.trim() });
      if (waypoints) waypoints.split("|").forEach((w) => { if (w.trim()) rawPoints.push({ raw: w.trim() }); });
      if (destination) rawPoints.push({ raw: destination.trim() });
    } else {
      const dirIdx = pathParts.findIndex((s) => s.toLowerCase() === "dir");
      if (dirIdx === -1) {
        // Talvez seja um link de lugar único (/maps/place/lat,lon/...)
        const placeIdx = pathParts.findIndex((s) => s.toLowerCase() === "place");
        if (placeIdx !== -1) {
          for (let i = placeIdx + 1; i < pathParts.length; i++) {
            const seg = pathParts[i];
            if (!seg || seg.startsWith("@") || seg.startsWith("data=")) break;
            const coord = parseCoordPair(seg.replace(/\+/g, " "));
            if (coord) { rawPoints.push({ raw: seg, coord, label: "Lugar" }); break; }
            const plusCoord = seg.match(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
            if (plusCoord) { rawPoints.push({ raw: seg, coord: { lat: Number(plusCoord[1]), lon: Number(plusCoord[2]) } }); break; }
          }
        }
        const center = (url.pathname + url.search + url.hash).match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),(\d+(?:\.\d+)?)z/);
        if (!rawPoints.length && center) {
          rawPoints.push({ raw: center[0], coord: { lat: Number(center[1]), lon: Number(center[2]) }, label: "Centro do mapa (edite origem/destino!)" });
        }
      } else {
        for (let i = dirIdx + 1; i < pathParts.length; i++) {
          let seg = pathParts[i];
          if (!seg) continue;
          if (seg.startsWith("@")) break;
          if (seg.startsWith("data=") || seg === "data") break;
          if (seg.startsWith("dir")) continue;
          seg = seg.replace(/\+/g, " ").trim();
          if (!seg) continue;
          const coord = parseCoordPair(seg);
          if (coord) rawPoints.push({ raw: seg, coord, label: "" });
          else {
            const mCoord = seg.match(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,.*)?$/);
            if (mCoord) rawPoints.push({ raw: seg, coord: { lat: Number(mCoord[1]), lon: Number(mCoord[2]) }, label: "" });
            else rawPoints.push({ raw: seg, label: "" });
          }
        }
      }
    }

    const fullDecoded = (() => { try { return decodeURIComponent(url.href); } catch (e) { return url.href; } })();
    const dataPairs = extractUrlCoordPairs(fullDecoded);
    // fallback: último par codificado no parâmetro data= costuma ser o destino
    if (rawPoints.length && !rawPoints[rawPoints.length - 1].coord && dataPairs.length) {
      const last = dataPairs[dataPairs.length - 1];
      rawPoints[rawPoints.length - 1].fallbackCoord = { lat: last.lat, lon: last.lon };
    }
    if (!rawPoints.length) {
      throw new Error("Não encontrei origem/destino no link. Use o formato google.com/maps/dir/ORIGEM/DESTINO/... ou preencha origem e destino manualmente.");
    }
    return {
      points: rawPoints,
      dataCoords: dataPairs,
      mapCenter: (url.pathname.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/) || null) ? {
        lat: Number(RegExp.$1), lon: Number(RegExp.$2),
      } : null,
      travelMode: (url.pathname + url.search).match(/!3e(\d)/)?.[1] || null,
      rawUrl: url.href,
    };
  }

  async function fetchJson(url, fetchImpl) {
    const f = fetchImpl || (typeof fetch !== "undefined" ? fetch.bind(globalThis) : null);
    if (!f) throw new Error("fetch indisponível neste ambiente.");
    const res = await f(url, { headers: { Accept: "application/json" } });
    if (!res || !res.ok) throw new Error("Serviço respondeu HTTP " + (res ? res.status : "?") + " — " + url);
    return res.json();
  }

  const geocodeCache = new Map();

  async function geocodePlace(query, fetchImpl) {
    const clean = String(query || "").replace(/\+/g, " ").replace(/\s+/g, " ").trim();
    if (!clean) throw new Error("Endereço vazio.");
    const direct = parseCoordPair(clean);
    if (direct) return { lat: direct.lat, lon: direct.lon, label: clean, source: "coordenada" };
    if (geocodeCache.has(clean)) return geocodeCache.get(clean);

    // Photon (Komoot) — rápido, CORS aberto, sem chave
    try {
      const url = "https://photon.komoot.io/api/?limit=1&q=" + encodeURIComponent(clean);
      const data = await fetchJson(url, fetchImpl);
      const feat = data && Array.isArray(data.features) ? data.features[0] : null;
      if (feat && feat.geometry && Array.isArray(feat.geometry.coordinates)) {
        const out = {
          lat: feat.geometry.coordinates[1],
          lon: feat.geometry.coordinates[0],
          label: formatPhoton(feat),
          source: "photon",
        };
        geocodeCache.set(clean, out);
        return out;
      }
    } catch (e) { /* tenta o próximo */ }

    // Nominatim (OpenStreetMap) — fallback
    try {
      const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=pt-BR&q=" + encodeURIComponent(clean);
      const data = await fetchJson(url, fetchImpl);
      if (Array.isArray(data) && data.length) {
        const out = { lat: Number(data[0].lat), lon: Number(data[0].lon), label: data[0].display_name || clean, source: "nominatim" };
        if (Number.isFinite(out.lat) && Number.isFinite(out.lon)) {
          geocodeCache.set(clean, out);
          return out;
        }
      }
    } catch (e) { /* sem resultado */ }
    throw new Error("Não consegui localizar \"" + clean + "\". Use coordenadas (lat,lon) ou endereço mais completo.");
  }

  function formatPhoton(feat) {
    const p = feat.properties || {};
    const parts = [];
    if (p.name) parts.push(p.name);
    if (p.street && p.street !== p.name) parts.push(p.street + (p.housenumber ? ", " + p.housenumber : ""));
    if (p.district) parts.push(p.district);
    if (p.city) parts.push(p.city);
    if (p.state) parts.push(p.state);
    return parts.filter(Boolean).slice(0, 4).join(" — ") || "Local encontrado";
  }

  async function resolvePointList(points, fetchImpl) {
    const resolved = [];
    for (let i = 0; i < points.length; i++) {
      const pt = points[i];
      if (pt.coord) {
        resolved.push({ lat: pt.coord.lat, lon: pt.coord.lon, label: pt.label || pt.raw || "Coordenada", source: "url" });
        continue;
      }
      if (pt.fallbackCoord) {
        // O Google codifica a coordenada exata do destino no parâmetro data=...
        resolved.push({ lat: pt.fallbackCoord.lat, lon: pt.fallbackCoord.lon, label: (pt.raw || "Destino") + " (coordenada do link)", source: "url-data" });
        continue;
      }
      try {
        const g = await geocodePlace(pt.raw, fetchImpl);
        resolved.push({ lat: g.lat, lon: g.lon, label: g.label, source: g.source });
      } catch (err) {
        if (pt.fallbackCoord) {
          resolved.push({ lat: pt.fallbackCoord.lat, lon: pt.fallbackCoord.lon, label: pt.raw + " (coordenada do link)", source: "url-data" });
        } else {
          throw new Error("Ponto " + (i + 1) + ": " + err.message);
        }
      }
    }
    return resolved;
  }

  /** Amostra N pontos igualmente espaçados ao longo da LineString [lon,lat]. */
  function sampleLine(coords, count) {
    const nPts = clamp(Math.round(count || 80), 8, 100);
    if (!Array.isArray(coords) || coords.length < 2) throw new Error("Geometria de rota inválida.");
    const pts = coords.map((c) => ({ lat: c[1], lon: c[0] }));
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + haversineM(pts[i - 1], pts[i]));
    const total = cum[cum.length - 1];
    if (!(total > 1)) throw new Error("Rota com distância zero.");
    const out = [];
    let j = 0;
    for (let k = 0; k < nPts; k++) {
      const target = total * (k / (nPts - 1));
      while (j < cum.length - 2 && cum[j + 1] < target) j++;
      const span = cum[j + 1] - cum[j] || 1;
      const a = clamp((target - cum[j]) / span, 0, 1);
      out.push({
        lat: pts[j].lat + (pts[j + 1].lat - pts[j].lat) * a,
        lon: pts[j].lon + (pts[j + 1].lon - pts[j].lon) * a,
      });
    }
    return { points: out, geometryDistanceM: total };
  }

  async function fetchElevations(pts, fetchImpl) {
    const out = new Array(pts.length);
    const batch = 90;
    for (let i = 0; i < pts.length; i += batch) {
      const chunk = pts.slice(i, i + batch);
      const lats = chunk.map((p) => p.lat.toFixed(6)).join(",");
      const lons = chunk.map((p) => p.lon.toFixed(6)).join(",");
      const url = "https://api.open-meteo.com/v1/elevation?latitude=" + lats + "&longitude=" + lons;
      const data = await fetchJson(url, fetchImpl);
      if (!data || !Array.isArray(data.elevation) || data.elevation.length !== chunk.length) {
        throw new Error("Open-Meteo retornou elevações incompletas.");
      }
      for (let j = 0; j < chunk.length; j++) out[i + j] = Number(data.elevation[j]);
    }
    return out;
  }

  async function fetchBikeRoute(waypoints, fetchImpl, opts) {
    if (!Array.isArray(waypoints) || waypoints.length < 2) throw new Error("Informe ao menos origem e destino.");
    const coordStr = waypoints.map((p) => p.lon.toFixed(6) + "," + p.lat.toFixed(6)).join(";");
    const url = "https://routing.openstreetmap.de/routed-bike/route/v1/driving/" + coordStr +
      "?overview=full&geometries=geojson&steps=false&alternatives=false";
    const data = await fetchJson(url, fetchImpl);
    if (!data || data.code !== "Ok" || !Array.isArray(data.routes) || !data.routes.length) {
      throw new Error("OSRM não encontrou rota de bicicleta entre os pontos (código " + (data && data.code || "?") + ").");
    }
    const r = data.routes[0];
    const coords = r.geometry && r.geometry.coordinates;
    const sampleCount = opts && opts.sampleCount ? opts.sampleCount : 80;
    const sampled = sampleLine(coords, sampleCount);
    const elev = await fetchElevations(sampled.points, fetchImpl);
    const points = sampled.points.map((p, i) => ({ lat: p.lat, lon: p.lon, elev: elev[i] }));
    return {
      points,
      distanceM: Number(r.distance) || sampled.geometryDistanceM,
      durationS: Number(r.duration) || null,
      geometry: coords,
      source: { routing: "FOSSGIS/OSRM routed-bike", elevation: "Open-Meteo", geocoding: "Photon/Nominatim" },
    };
  }

  function formatDuration(minutes) {
    const m = Math.max(0, Number(minutes) || 0);
    const h = Math.floor(m / 60);
    const mm = Math.round(m - h * 60);
    if (h <= 0) return mm + " min";
    if (mm === 60) return (h + 1) + " h";
    return h + " h " + String(mm).padStart(2, "0") + " min";
  }

  function formatWh(wh) {
    const x = Number(wh) || 0;
    return x >= 100 ? Math.round(x).toLocaleString("pt-BR") + " Wh" : x.toLocaleString("pt-BR", { maximumFractionDigits: 0 }) + " Wh";
  }

  return {
    VERSION: "1.0.0",
    ACCENT,
    DEFAULT_PARAMS, PRESETS, USE_MODES, TERRAINS,
    normParams, batteryInfo, temperatureFactor, wheelFactor, totalMassKg,
    haversineM, smoothElevations, segmentBikeEnergy, segmentBicycleTime,
    profileRoute, estimateFlat, summarizeRoutes,
    parseCoordPair, parseGoogleMapsUrl, geocodePlace, resolvePointList,
    sampleLine, fetchElevations, fetchBikeRoute,
    formatDuration, formatWh,
  };
});
