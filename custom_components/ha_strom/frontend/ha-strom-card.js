/*
 * HA-Strom – Stromverbrauchs-Karte für Home Assistant
 * https://github.com/domiundergroun/HA-Strom
 */
const HA_STROM_VERSION = "1.0.0";

const P = {
  cog: "M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97s-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1s.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",
  del: "M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM8 9h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z",
  cal: "M9 10H7v2h2zm4 0h-2v2h2zm4 0h-2v2h2zm2-7h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m0 16H5V8h14z",
  bolt: "M11 15H6l7-14v8h5l-7 14z",
  home: "M12 3 2 12h3v8h14v-8h3zm-.5 15v-4H9l3.5-7v4H15z",
  flash: "M7 2h10l-3.5 7H17l-7 13v-8H7zm2 2v8h3v2.66L14 11h-3.76l3.52-7z",
  info: "M11 9h2V7h-2m1 13c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m0-18A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2m-1 15h2v-6h-2z",
  tower: "m8.28 5.45-1.78-.9L7.76 2h8.47l1.27 2.55-1.78.89L15 4H9zM18.62 8h-4.53l-.79-3h-2.6l-.79 3H5.38L4.1 10.55l1.79.89.73-1.44h10.76l.72 1.45 1.79-.89zm-.85 14H15.7l-.24-.9L12 15.9l-3.47 5.2-.23.9H6.23l2.89-11h2.07l-.36 1.35L12 14.1l1.16-1.75-.35-1.35h2.07zm-6.37-7-.9-1.35-1.18 4.48zm3.28 3.12-1.18-4.48-.9 1.36z",
  refresh: "M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 0 0-8 8 8 8 0 0 0 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18a6 6 0 0 1-6-6 6 6 0 0 1 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z",
};
const svgIcon = (d, size = 20) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;

const ENERGY_UNITS = { Wh: 0.001, kWh: 1, MWh: 1000, GWh: 1e6 };
const POWER_UNITS = { W: 0.001, kW: 1, MW: 1000 };
const PALETTE = ["#7c5cff", "#00b8d9", "#ff8a00", "#22c55e", "#ef4444", "#eab308", "#ec4899", "#14b8a6", "#3b82f6", "#f97316"];
const ICON_SUGGESTIONS = [
  "mdi:television", "mdi:fridge", "mdi:washing-machine", "mdi:tumble-dryer", "mdi:dishwasher",
  "mdi:stove", "mdi:microwave", "mdi:coffee-maker", "mdi:kettle", "mdi:desktop-tower",
  "mdi:laptop", "mdi:lightbulb", "mdi:water-boiler", "mdi:heat-pump", "mdi:radiator",
  "mdi:air-conditioner", "mdi:router-wireless", "mdi:server", "mdi:printer-3d", "mdi:gamepad-variant",
  "mdi:speaker", "mdi:fan", "mdi:robot-vacuum", "mdi:ev-station", "mdi:power-plug",
];
const MONTHS_SHORT = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const MONTHS_LONG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const fmtNum = (v, digits) =>
  new Intl.NumberFormat("de-DE", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
const fmtKwh = (v) => {
  const a = Math.abs(v || 0);
  return fmtNum(v || 0, a < 10 ? 2 : a < 100 ? 1 : 0);
};
const fmtEur = (v) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(v || 0);
const fmtW = (w) => (Math.abs(w) >= 1000 ? `${fmtNum(w / 1000, 2)} kW` : `${fmtNum(w, 0)} W`);
const pad = (n) => String(n).padStart(2, "0");
const toDateInput = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromDateInput = (s) => {
  const [y, m, d] = (s || "").split("-").map(Number);
  return y ? new Date(y, m - 1, d) : null;
};
const fmtDate = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
const toMs = (v) => (typeof v === "number" ? v : new Date(v).getTime());

/* ------------------------------------------------------------------ */
/*  Hilfsfunktionen für Sensoren                                       */
/* ------------------------------------------------------------------ */
function sensorKind(hass, entityId) {
  const st = hass?.states?.[entityId];
  const unit = st?.attributes?.unit_of_measurement;
  const dc = st?.attributes?.device_class;
  if (unit in POWER_UNITS || dc === "power") return "power";
  return "energy";
}
function livePowerW(hass, entityId) {
  const st = hass?.states?.[entityId];
  if (!st) return null;
  const unit = st.attributes?.unit_of_measurement;
  if (!(unit in POWER_UNITS)) return null;
  const v = parseFloat(st.state);
  if (Number.isNaN(v)) return null;
  return v * POWER_UNITS[unit] * 1000;
}
function candidateSensors(hass) {
  const out = [];
  for (const [id, st] of Object.entries(hass?.states || {})) {
    if (!id.startsWith("sensor.")) continue;
    const unit = st.attributes?.unit_of_measurement;
    const dc = st.attributes?.device_class;
    if (!(unit in ENERGY_UNITS || unit in POWER_UNITS || dc === "energy" || dc === "power")) continue;
    out.push({
      id,
      name: st.attributes?.friendly_name || id,
      unit: unit || "",
      kind: unit in POWER_UNITS || dc === "power" ? "power" : "energy",
      hasStats: !!st.attributes?.state_class,
    });
  }
  out.sort((a, b) => a.name.localeCompare(b.name, "de"));
  return out;
}

/* ------------------------------------------------------------------ */
/*  Zeitraum                                                          */
/* ------------------------------------------------------------------ */
function buildRange(period, custom) {
  const now = new Date();
  let start, end, step;
  if (period === "day") {
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    end = new Date(start); end.setDate(end.getDate() + 1);
    step = "hour";
  } else if (period === "month") {
    start = new Date(now.getFullYear(), now.getMonth(), 1);
    end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    step = "day";
  } else if (period === "year") {
    start = new Date(now.getFullYear(), 0, 1);
    end = new Date(now.getFullYear() + 1, 0, 1);
    step = "month";
  } else {
    start = fromDateInput(custom.from) || new Date(now.getFullYear(), now.getMonth(), 1);
    const to = fromDateInput(custom.to) || now;
    end = new Date(to.getFullYear(), to.getMonth(), to.getDate() + 1);
    if (end <= start) end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    const days = Math.round((end - start) / 864e5);
    step = days <= 2 ? "hour" : days <= 93 ? "day" : "month";
    if (step === "month") start = new Date(start.getFullYear(), start.getMonth(), 1);
  }
  const buckets = [];
  let cur = new Date(start);
  while (cur < end) {
    const next = new Date(cur);
    if (step === "hour") next.setHours(next.getHours() + 1);
    else if (step === "day") next.setDate(next.getDate() + 1);
    else next.setMonth(next.getMonth() + 1);
    buckets.push({ start: cur.getTime(), end: Math.min(next.getTime(), end.getTime()) });
    cur = next;
  }
  return { start, end, step, buckets, days: Math.max(1, Math.round((end - start) / 864e5)) };
}

/* ------------------------------------------------------------------ */
/*  Statistik laden                                                    */
/* ------------------------------------------------------------------ */
async function fetchPart(hass, ids, start, end, period) {
  const out = {};
  if (!ids.length || end <= start) return out;
  const energy = ids.filter((id) => sensorKind(hass, id) === "energy");
  const power = ids.filter((id) => sensorKind(hass, id) === "power");
  const calls = [];
  if (energy.length) {
    calls.push(
      hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        statistic_ids: energy,
        period,
        types: ["change"],
        units: { energy: "kWh" },
      }).then((res) => {
        for (const id of energy) {
          out[id] = (res?.[id] || []).map((r) => ({ start: toMs(r.start), kwh: Number(r.change) || 0 }));
        }
      })
    );
  }
  if (power.length) {
    calls.push(
      hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        statistic_ids: power,
        period,
        types: ["mean"],
        units: { power: "kW" },
      }).then((res) => {
        for (const id of power) {
          out[id] = (res?.[id] || []).map((r) => {
            const s = toMs(r.start);
            const e = Math.min(r.end != null ? toMs(r.end) : end, end);
            return { start: s, kwh: (Number(r.mean) || 0) * Math.max(0, e - s) / 3.6e6 };
          });
        }
      })
    );
  }
  await Promise.all(calls);
  return out;
}

async function loadEnergy(hass, settings, range) {
  const mainIds = (settings.main_sensors || []).map((m) => m.entity_id).filter(Boolean);
  const devIds = (settings.devices || []).map((d) => d.entity_id).filter(Boolean);
  const ids = [...new Set([...mainIds, ...devIds])];
  const now = Date.now();
  const qEnd = Math.min(range.end.getTime(), now);
  const hourStart = new Date(now); hourStart.setMinutes(0, 0, 0);
  // Die letzte volle Stunde ist evtl. noch nicht als Langzeitstatistik verfügbar,
  // daher ab (aktuelle Stunde - 1h) mit 5-Minuten-Statistik auffüllen.
  const cut = Math.max(range.start.getTime(), Math.min(qEnd, hourStart.getTime() - 3.6e6));
  const [longPart, shortPart] = await Promise.all([
    fetchPart(hass, ids, range.start.getTime(), cut, range.step),
    fetchPart(hass, ids, cut, qEnd, "5minute"),
  ]);
  const bucketIdx = (ts) => {
    const b = range.buckets;
    let lo = 0, hi = b.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (ts < b[mid].start) hi = mid - 1;
      else if (ts >= b[mid].end) lo = mid + 1;
      else return mid;
    }
    return -1;
  };
  const series = {};
  for (const id of ids) {
    const arr = new Array(range.buckets.length).fill(0);
    for (const r of [...(longPart[id] || []), ...(shortPart[id] || [])]) {
      const i = bucketIdx(r.start);
      if (i >= 0 && r.kwh > 0) arr[i] += r.kwh;
    }
    series[id] = arr;
  }
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const mainSeries = new Array(range.buckets.length).fill(0);
  for (const id of mainIds) series[id].forEach((v, i) => (mainSeries[i] += v));
  const devices = (settings.devices || []).map((d) => ({
    ...d,
    series: series[d.entity_id] || new Array(range.buckets.length).fill(0),
    total: sum(series[d.entity_id] || []),
  }));
  return {
    range,
    main: { series: mainSeries, total: sum(mainSeries) },
    phases: (settings.main_sensors || []).map((m, i) => ({
      label: m.label || `L${i + 1}`,
      entity_id: m.entity_id,
      total: sum(series[m.entity_id] || []),
    })),
    devices,
    loadedAt: now,
  };
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
const CARD_CSS = `
:host { display:block; }
ha-card { overflow:hidden; border-radius: var(--ha-card-border-radius, 16px); }
.wrap { padding: 16px; display:flex; flex-direction:column; gap:14px; font-family: var(--paper-font-body1_-_font-family, inherit); }
header { display:flex; align-items:center; gap:12px; }
.badge { width:42px; height:42px; border-radius:13px; display:grid; place-items:center; color:#fff;
  background: linear-gradient(135deg,#ffb300,#ff6d00); box-shadow: 0 6px 16px -6px rgba(255,109,0,.65); flex:none; }
.htext { flex:1; min-width:0; }
.title { font-size:1.15rem; font-weight:650; color: var(--primary-text-color); line-height:1.2; }
.sub { font-size:.82rem; color: var(--secondary-text-color); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.iconbtn { width:40px; height:40px; border-radius:12px; border:none; cursor:pointer; display:grid; place-items:center;
  background: var(--secondary-background-color, rgba(127,127,127,.12)); color: var(--secondary-text-color); transition: transform .2s, color .2s; flex:none; }
.iconbtn:hover { color: var(--primary-text-color); }
.iconbtn.gear:hover svg { transform: rotate(60deg); }
.iconbtn svg { transition: transform .35s ease; }
.tabs { display:grid; grid-template-columns: repeat(4,1fr); gap:4px; padding:4px; border-radius:14px;
  background: var(--secondary-background-color, rgba(127,127,127,.12)); }
.tab { border:none; background:transparent; color: var(--secondary-text-color); font: inherit; font-size:.86rem; font-weight:600;
  padding:8px 4px; border-radius:10px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:5px; transition: background .2s, color .2s; }
.tab.active { background: var(--card-background-color, #fff); color: var(--primary-text-color); box-shadow: 0 1px 4px rgba(0,0,0,.18); }
.custom { display:flex; gap:8px; align-items:flex-end; flex-wrap:wrap; }
.custom label { display:flex; flex-direction:column; font-size:.75rem; color: var(--secondary-text-color); gap:3px; flex:1; min-width:120px; }
.custom input { font: inherit; padding:8px 10px; border-radius:10px; border:1px solid var(--divider-color, #ccc);
  background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; }
.btn { border:none; cursor:pointer; font: inherit; font-weight:600; padding:9px 14px; border-radius:10px;
  background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.hero { position:relative; border-radius:18px; padding:16px 16px 10px; color:#fff; overflow:hidden;
  background: radial-gradient(120% 140% at 100% 0%, #7c3aed 0%, rgba(124,58,237,0) 55%), linear-gradient(150deg,#141b3d 0%,#23206b 55%,#3b1f8f 100%);
  box-shadow: 0 10px 30px -14px rgba(59,31,143,.8); }
.hero::after { content:""; position:absolute; right:-30px; top:-40px; width:160px; height:160px; opacity:.07;
  background: no-repeat center/contain url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='white' d='${P.bolt}'/></svg>"); pointer-events:none; }
.hrow { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; }
.hlabel { display:flex; align-items:center; gap:6px; font-size:.8rem; font-weight:600; opacity:.8; text-transform:uppercase; letter-spacing:.06em; }
.big { display:flex; align-items:baseline; gap:6px; margin-top:4px; }
.big .v { font-size:2.6rem; font-weight:750; letter-spacing:-.02em; line-height:1; font-variant-numeric: tabular-nums; }
.big .u { font-size:1rem; opacity:.75; font-weight:600; }
.pills { display:flex; flex-direction:column; align-items:flex-end; gap:6px; }
.pill { display:inline-flex; align-items:center; gap:6px; padding:6px 10px; border-radius:999px; font-weight:700; font-size:.95rem;
  background: rgba(255,255,255,.14); backdrop-filter: blur(4px); white-space:nowrap; }
.pill.cost { background: linear-gradient(135deg,#ffb300,#ff7a00); color:#1b1035; }
.pill.live { font-size:.78rem; font-weight:600; }
.pill.live .dot { width:7px; height:7px; border-radius:50%; background:#4ade80; box-shadow:0 0 0 0 rgba(74,222,128,.7); animation: pulse 2s infinite; }
@keyframes pulse { 0%{box-shadow:0 0 0 0 rgba(74,222,128,.6)} 70%{box-shadow:0 0 0 7px rgba(74,222,128,0)} 100%{box-shadow:0 0 0 0 rgba(74,222,128,0)} }
.meta { display:flex; gap:14px; flex-wrap:wrap; margin-top:8px; font-size:.78rem; opacity:.78; }
.phases { display:grid; grid-template-columns: repeat(auto-fit,minmax(80px,1fr)); gap:8px; margin-top:12px; }
.phase { background: rgba(255,255,255,.09); border-radius:12px; padding:7px 10px; }
.phase .pl { font-size:.7rem; opacity:.75; font-weight:700; letter-spacing:.05em; }
.phase .pv { font-weight:700; font-size:.95rem; font-variant-numeric: tabular-nums; }
.phase .pb { height:4px; border-radius:4px; background: rgba(255,255,255,.15); margin-top:5px; overflow:hidden; }
.phase .pb i { display:block; height:100%; border-radius:4px; background: linear-gradient(90deg,#ffd54f,#ff9100); }
.chart { position:relative; margin-top:12px; }
.chart svg { display:block; width:100%; height:130px; overflow:visible; }
.chart .bar { cursor:pointer; }
.chart .col:hover .bg { fill: rgba(255,255,255,.08); }
.tip { position:absolute; pointer-events:none; background: rgba(10,12,30,.92); color:#fff; border-radius:10px; padding:8px 10px; font-size:.75rem;
  min-width:130px; transform: translate(-50%,-100%); white-space:nowrap; box-shadow: 0 6px 18px rgba(0,0,0,.35); z-index:2; display:none; }
.tip b { font-size:.82rem; }
.tip .tr { display:flex; align-items:center; gap:6px; justify-content:space-between; margin-top:3px; }
.tip .tr span:first-child { display:flex; align-items:center; gap:5px; }
.tip i { width:8px; height:8px; border-radius:2px; display:inline-block; }
.sect { display:flex; align-items:center; justify-content:space-between; }
.sect h3 { margin:0; font-size:1rem; font-weight:650; color: var(--primary-text-color); }
.sect .hint { font-size:.78rem; color: var(--secondary-text-color); }
.devs { display:flex; flex-direction:column; gap:8px; }
.dev { display:grid; grid-template-columns: 42px 1fr auto; gap:12px; align-items:center; padding:10px 12px; border-radius:14px;
  background: var(--secondary-background-color, rgba(127,127,127,.08)); }
.dicon { width:42px; height:42px; border-radius:12px; display:grid; place-items:center; }
.dicon ha-icon { --mdc-icon-size: 22px; }
.dmid { min-width:0; }
.dname { font-weight:600; color: var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:.95rem; }
.dsub { font-size:.75rem; color: var(--secondary-text-color); margin-top:1px; display:flex; gap:4px; }
.dbar { height:6px; border-radius:6px; background: rgba(127,127,127,.18); margin-top:6px; overflow:hidden; }
.dbar i { display:block; height:100%; border-radius:6px; transition: width .6s cubic-bezier(.2,.8,.2,1); }
.dright { text-align:right; }
.dkwh { font-weight:700; color: var(--primary-text-color); font-variant-numeric: tabular-nums; white-space:nowrap; }
.dkwh small { font-weight:500; color: var(--secondary-text-color); font-size:.75rem; }
.deur { font-size:.8rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
.dev.rest .dicon { background: rgba(127,127,127,.18); color: var(--secondary-text-color); }
.empty { text-align:center; padding:18px 12px; color: var(--secondary-text-color); font-size:.9rem; border:1.5px dashed var(--divider-color, #ccc); border-radius:14px; }
.empty .btn { margin-top:10px; }
.err { background: rgba(239,68,68,.12); color: var(--error-color, #ef4444); padding:10px 12px; border-radius:12px; font-size:.85rem; }
.body { display:flex; flex-direction:column; gap:14px; }
.body .sect { margin-top:4px; margin-bottom:-4px; }
.loading { opacity:.55; transition: opacity .2s; }
.foot { display:flex; justify-content:space-between; font-size:.72rem; color: var(--secondary-text-color); opacity:.8; }
`;

const DIALOG_CSS = `
:host { position:fixed; inset:0; z-index:1000; display:flex; align-items:center; justify-content:center;
  font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); }
.backdrop { position:absolute; inset:0; background: rgba(0,0,0,.55); backdrop-filter: blur(3px); animation: fade .2s; }
@keyframes fade { from{opacity:0} to{opacity:1} }
@keyframes up { from{opacity:0; transform: translateY(16px) scale(.98)} to{opacity:1; transform:none} }
.dlg { position:relative; width:min(640px, 100vw); max-height: min(92vh, 900px); display:flex; flex-direction:column;
  background: var(--card-background-color, #fff); color: var(--primary-text-color, #111); border-radius:22px; overflow:hidden;
  box-shadow: 0 24px 60px rgba(0,0,0,.45); animation: up .25s ease; }
@media (max-width: 600px) { .dlg { border-radius:0; max-height:100vh; height:100vh; } }
.dh { display:flex; align-items:center; gap:12px; padding:16px 18px; border-bottom:1px solid var(--divider-color, rgba(127,127,127,.25)); }
.dh .badge { width:38px; height:38px; border-radius:12px; display:grid; place-items:center; color:#fff; background: linear-gradient(135deg,#ffb300,#ff6d00); }
.dh h2 { margin:0; font-size:1.15rem; flex:1; }
.iconbtn { width:38px; height:38px; border-radius:11px; border:none; cursor:pointer; display:grid; place-items:center;
  background: var(--secondary-background-color, rgba(127,127,127,.12)); color: var(--secondary-text-color); }
.body { overflow:auto; padding: 6px 18px 18px; }
section { margin-top:16px; }
section h4 { margin:0 0 4px; font-size:.78rem; text-transform:uppercase; letter-spacing:.07em; color: var(--secondary-text-color); display:flex; align-items:center; gap:6px; }
.desc { font-size:.8rem; color: var(--secondary-text-color); margin: 0 0 10px; line-height:1.4; }
.grid2 { display:grid; grid-template-columns: 1fr 1fr; gap:10px; }
@media (max-width: 480px) { .grid2 { grid-template-columns: 1fr; } }
label.f { display:flex; flex-direction:column; gap:4px; font-size:.75rem; color: var(--secondary-text-color); font-weight:600; }
input, select { font: inherit; font-size:.92rem; padding:9px 11px; border-radius:11px; border:1px solid var(--divider-color, rgba(127,127,127,.35));
  background: var(--secondary-background-color, rgba(127,127,127,.06)); color: var(--primary-text-color); min-width:0; width:100%; box-sizing:border-box; color-scheme: light dark; }
input:focus, select:focus { outline:2px solid var(--primary-color, #03a9f4); outline-offset:-1px; }
.suffix { position:relative; }
.suffix span { position:absolute; right:11px; top:50%; transform: translateY(-50%); font-size:.8rem; color: var(--secondary-text-color); pointer-events:none; }
.suffix input { padding-right:72px; }
.item { display:grid; gap:8px; padding:10px; border-radius:14px; background: var(--secondary-background-color, rgba(127,127,127,.07)); margin-bottom:8px; }
.item.main { grid-template-columns: 90px 1fr 38px; align-items:center; }
.item.dev { grid-template-columns: 44px 1fr 38px; align-items:center; }
.item .row2 { grid-column: 1 / -1; display:grid; grid-template-columns: 1fr 1fr 52px; gap:8px; }
@media (max-width: 480px) { .item.main { grid-template-columns: 70px 1fr 38px; } .item .row2 { grid-template-columns: 1fr 52px; } .item .row2 .sel { grid-column: 1 / -1; } }
.ic { width:44px; height:44px; border-radius:12px; display:grid; place-items:center; color:#fff; }
input[type=color] { padding:3px; height:42px; cursor:pointer; }
.del { color: var(--error-color, #ef4444); }
.add { display:flex; align-items:center; justify-content:center; gap:6px; width:100%; padding:10px; border-radius:12px; cursor:pointer;
  border: 1.5px dashed var(--divider-color, rgba(127,127,127,.4)); background:transparent; color: var(--primary-color, #03a9f4); font: inherit; font-weight:600; }
.warn { grid-column: 1 / -1; font-size:.75rem; color: var(--warning-color, #f59e0b); }
.df { display:flex; gap:10px; justify-content:flex-end; padding:14px 18px; border-top:1px solid var(--divider-color, rgba(127,127,127,.25)); align-items:center; }
.df .msg { flex:1; font-size:.8rem; color: var(--error-color, #ef4444); }
.btn { border:none; cursor:pointer; font: inherit; font-weight:600; padding:10px 18px; border-radius:11px; }
.btn.prim { background: linear-gradient(135deg,#ffb300,#ff7a00); color:#1b1035; }
.btn.sec { background: var(--secondary-background-color, rgba(127,127,127,.12)); color: var(--primary-text-color); }
.ver { font-size:.72rem; color: var(--secondary-text-color); }
`;

/* ------------------------------------------------------------------ */
/*  Karte                                                              */
/* ------------------------------------------------------------------ */
class HaStromCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._period = "day";
    const now = new Date();
    this._custom = { from: toDateInput(new Date(now.getFullYear(), now.getMonth(), 1)), to: toDateInput(now) };
    this._settings = null;
    this._data = null;
    this._error = null;
    this._loading = false;
    this._backend = true;
    this._shadowReady = false;
  }

  static getStubConfig() { return {}; }
  setConfig(config) { this._config = config || {}; }
  getCardSize() { return 9; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._init();
    else if (this._data && Date.now() - (this._lastLive || 0) > 15000 && !this.shadowRoot.activeElement) {
      this._lastLive = Date.now();
      this._render();
    }
    if (this._dialog) this._dialog.hass = hass;
  }

  connectedCallback() {
    this._timer = setInterval(() => {
      if (this._period !== "custom" || !this._data || this._data.range.end > new Date()) this._load();
    }, 5 * 60 * 1000);
    if (this._hass && this._settings) this._load();
  }
  disconnectedCallback() { clearInterval(this._timer); }

  async _init() {
    this._ensureShell();
    await this._loadSettings();
    this._load();
  }

  async _loadSettings() {
    try {
      const res = await this._hass.callWS({ type: "ha_strom/settings/get" });
      this._settings = res.settings;
      this._backend = true;
    } catch (e) {
      this._backend = false;
      try { this._settings = JSON.parse(localStorage.getItem("ha-strom-settings")); } catch (_) { /* leer */ }
      this._settings = this._settings || { title: "Stromverbrauch", main_sensors: [], devices: [], price_ct: 35, base_fee_month: 0 };
    }
  }

  async _load() {
    if (!this._hass || !this._settings) return;
    const range = buildRange(this._period, this._custom);
    this._loading = true;
    this._render();
    const token = (this._token = Symbol());
    try {
      const data = await loadEnergy(this._hass, this._settings, range);
      if (token !== this._token) return;
      this._data = data;
      this._error = null;
    } catch (e) {
      if (token !== this._token) return;
      this._error = e?.message || String(e);
    }
    this._loading = false;
    this._render();
  }

  _ensureShell() {
    if (this._shadowReady) return;
    this._shadowReady = true;
    this.shadowRoot.innerHTML = `<style>${CARD_CSS}</style><ha-card><div class="wrap"></div></ha-card>`;
    this._wrap = this.shadowRoot.querySelector(".wrap");
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this.shadowRoot.addEventListener("change", (ev) => {
      const t = ev.target;
      if (t.dataset.custom) this._custom[t.dataset.custom] = t.value;
    });
    this.shadowRoot.addEventListener("mousemove", (ev) => this._onHover(ev));
    this.shadowRoot.addEventListener("mouseout", (ev) => { if (!ev.relatedTarget?.closest?.(".chart")) this._hideTip(); });
    this.shadowRoot.addEventListener("touchstart", (ev) => this._onHover(ev), { passive: true });
    this._ro = new ResizeObserver(() => {
      const w = Math.round(this._wrap.clientWidth);
      if (this._data && w && Math.abs(w - (this._lastW || 0)) > 8) this._render();
    });
    this._ro.observe(this._wrap);
  }

  _onClick(ev) {
    const el = ev.target.closest("[data-action]");
    if (!el) return;
    const a = el.dataset.action;
    if (a === "period") {
      this._period = el.dataset.period;
      this._load();
    } else if (a === "apply") {
      this._load();
    } else if (a === "settings") {
      this._openSettings();
    } else if (a === "refresh") {
      this._load();
    }
  }

  _subtitle(range) {
    const now = new Date();
    if (this._period === "day") {
      return "Heute · " + now.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
    }
    if (this._period === "month") return `${MONTHS_LONG[now.getMonth()]} ${now.getFullYear()}`;
    if (this._period === "year") return `Jahr ${now.getFullYear()}`;
    const endIncl = new Date(range.end.getTime() - 1);
    return `${fmtDate(range.start)} – ${fmtDate(endIncl)}`;
  }

  _baseFee(range) {
    const fee = Number(this._settings?.base_fee_month) || 0;
    if (!fee) return 0;
    const end = Math.min(range.end.getTime(), Date.now());
    const days = Math.max(0, (end - range.start.getTime()) / 864e5);
    return (fee * 12 / 365) * days;
  }

  _render() {
    if (!this._wrap) return;
    const s = this._settings || {};
    const price = (Number(s.price_ct) || 0) / 100;
    const range = this._data?.range || buildRange(this._period, this._custom);
    const d = this._data;
    const hasMain = (s.main_sensors || []).some((m) => m.entity_id);
    const hasDevs = (s.devices || []).some((x) => x.entity_id);

    const tabs = [
      ["day", "Heute"], ["month", "Monat"], ["year", "Jahr"], ["custom", `${svgIcon(P.cal, 16)}<span>Zeitraum</span>`],
    ].map(([k, l]) => `<button class="tab ${this._period === k ? "active" : ""}" data-action="period" data-period="${k}">${l}</button>`).join("");

    const custom = this._period === "custom" ? `
      <div class="custom">
        <label>Von<input type="date" data-custom="from" value="${this._custom.from}" max="${toDateInput(new Date())}"></label>
        <label>Bis<input type="date" data-custom="to" value="${this._custom.to}" max="${toDateInput(new Date())}"></label>
        <button class="btn" data-action="apply">Anzeigen</button>
      </div>` : "";

    let body = "";
    if (!hasMain && !hasDevs) {
      body = `<div class="empty">${svgIcon(P.info, 28)}<div style="margin-top:6px">Noch nichts eingestellt.<br>Wähle deinen Stromzähler, die Geräte und den Strompreis.</div>
        <button class="btn" data-action="settings">Einstellungen öffnen</button></div>`;
    } else {
      body = this._renderHero(d, range, price, hasMain) + this._renderDevices(d, price, hasMain);
    }

    const backendHint = this._backend ? "" :
      `<div class="err">Die Integration „HA-Strom“ wurde nicht gefunden – Einstellungen werden nur in diesem Browser gespeichert. Bitte unter Einstellungen → Geräte &amp; Dienste hinzufügen.</div>`;

    this._wrap.innerHTML = `
      <header>
        <div class="badge">${svgIcon(P.bolt, 24)}</div>
        <div class="htext"><div class="title">${esc(s.title || "Stromverbrauch")}</div><div class="sub">${esc(this._subtitle(range))}</div></div>
        <button class="iconbtn gear" data-action="settings" title="Einstellungen">${svgIcon(P.cog, 22)}</button>
      </header>
      <div class="tabs">${tabs}</div>
      ${custom}
      ${backendHint}
      ${this._error ? `<div class="err">Fehler beim Laden: ${esc(this._error)}</div>` : ""}
      <div class="body ${this._loading && !d ? "loading" : ""}">${body}</div>
      <div class="foot"><span>${d ? `Stand ${new Date(d.loadedAt).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}` : "Lade …"}</span><span>${fmtNum((Number(s.price_ct) || 0), 2)} ct/kWh</span></div>
    `;
  }

  _renderHero(d, range, price, hasMain) {
    const total = hasMain ? (d?.main.total || 0) : (d?.devices.reduce((a, x) => a + x.total, 0) || 0);
    const fee = this._baseFee(range);
    const cost = total * price + fee;
    const mainIds = (this._settings.main_sensors || []).map((m) => m.entity_id);
    const lives = mainIds.map((id) => livePowerW(this._hass, id));
    let live = lives.length && lives.every((v) => v !== null) ? lives.reduce((a, b) => a + b, 0) : null;
    if (this._settings.main_power_sensor) live = livePowerW(this._hass, this._settings.main_power_sensor) ?? live;

    // Kennzahlen
    const meta = [];
    if (d) {
      const series = hasMain ? d.main.series : d.range.buckets.map((_, i) => d.devices.reduce((a, x) => a + x.series[i], 0));
      if (range.step === "hour") {
        let mi = -1, mv = 0;
        series.forEach((v, i) => { if (v > mv) { mv = v; mi = i; } });
        if (mi >= 0) {
          const h = new Date(range.buckets[mi].start).getHours();
          meta.push(`Spitze ${pad(h)}–${pad((h + 1) % 24)} Uhr · ${fmtKwh(mv)} kWh`);
        }
      } else {
        const elapsed = Math.max(1, Math.min(Date.now(), range.end.getTime()) - range.start.getTime()) / 864e5;
        meta.push(`Ø ${fmtKwh(total / elapsed)} kWh pro Tag`);
      }
      if (fee) meta.push(`inkl. ${fmtEur(fee)} Grundgebühr`);
    }

    const phases = hasMain && d && d.phases.length > 1 ? (() => {
      const max = Math.max(...d.phases.map((p) => p.total), 0.0001);
      return `<div class="phases">${d.phases.map((p) => `
        <div class="phase"><div class="pl">${esc(p.label)}</div><div class="pv">${fmtKwh(p.total)} <small style="opacity:.7;font-weight:500">kWh</small></div>
        <div class="pb"><i style="width:${(p.total / max) * 100}%"></i></div></div>`).join("")}</div>`;
    })() : "";

    return `
      <section class="hero">
        <div class="hrow">
          <div>
            <div class="hlabel">${svgIcon(P.home, 16)} ${hasMain ? "Gesamt Wohnung" : "Summe Geräte"}</div>
            <div class="big"><span class="v">${d ? fmtKwh(total) : "–"}</span><span class="u">kWh</span></div>
          </div>
          <div class="pills">
            <span class="pill cost">${d ? fmtEur(cost) : "–"}</span>
            ${live !== null ? `<span class="pill live"><span class="dot"></span>${fmtW(live)} jetzt</span>` : ""}
          </div>
        </div>
        ${meta.length ? `<div class="meta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div>` : ""}
        ${phases}
        <div class="chart">${d ? this._renderChart(d, hasMain) : `<svg viewBox="0 0 300 130"></svg>`}<div class="tip"></div></div>
      </section>`;
  }

  _renderChart(d, hasMain) {
    const { range } = d;
    const n = range.buckets.length;
    this._lastW = Math.round(this._wrap.clientWidth);
    const W = Math.max(260, this._lastW - 32), H = 130, top = 6, bottom = 18;
    const ch = H - top - bottom;
    const devs = d.devices.filter((x) => x.entity_id);
    const totals = range.buckets.map((_, i) => {
      const devSum = devs.reduce((a, x) => a + x.series[i], 0);
      return hasMain ? Math.max(d.main.series[i], devSum) : devSum;
    });
    const max = Math.max(...totals, 0.001);
    const gutter = 52;
    const slot = (W - gutter) / n;
    const bw = Math.max(2, Math.min(slot * 0.68, 28));
    const now = Date.now();
    let cols = "";
    range.buckets.forEach((b, i) => {
      const x = i * slot + (slot - bw) / 2;
      const future = b.start > now;
      let y = top + ch;
      let segs = "";
      const total = totals[i];
      const scale = ch / max;
      // Stapel: Geräte (farbig), Rest (weiß transparent)
      let devSum = 0;
      for (const dv of devs) {
        const v = dv.series[i];
        if (v <= 0) continue;
        devSum += v;
        const h = v * scale;
        y -= h;
        segs += `<rect class="bar" x="${x}" y="${y}" width="${bw}" height="${h}" fill="${esc(dv.color || "#7c5cff")}"/>`;
      }
      const rest = Math.max(0, total - devSum);
      if (rest > 0) {
        const h = rest * scale;
        y -= h;
        segs += `<rect class="bar" x="${x}" y="${y}" width="${bw}" height="${h}" fill="rgba(255,255,255,.42)"/>`;
      }
      const r = Math.min(4, bw / 2);
      const clipId = `c${i}`;
      const barH = top + ch - y;
      cols += `<g class="col" data-i="${i}">
        <rect class="bg" x="${i * slot}" y="0" width="${slot}" height="${H - bottom}" fill="transparent" rx="6"/>
        ${future || total <= 0 ? `<rect x="${x}" y="${top + ch - 3}" width="${bw}" height="3" rx="1.5" fill="rgba(255,255,255,${future ? ".12" : ".22"})"/>` :
          `<clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${bw}" height="${barH}" rx="${r}"/></clipPath><g clip-path="url(#${clipId})">${segs}</g>`}
      </g>`;
    });
    // Achsenbeschriftung
    let labels = "";
    const lab = (i, t) => `<text x="${i * slot + slot / 2}" y="${H - 4}" text-anchor="middle" font-size="11" fill="rgba(255,255,255,.6)">${t}</text>`;
    range.buckets.forEach((b, i) => {
      const dt = new Date(b.start);
      if (range.step === "hour") {
        if (dt.getHours() % 3 === 0) labels += lab(i, `${dt.getHours()}`);
      } else if (range.step === "day") {
        const every = n > 45 ? 14 : n > 20 ? 5 : n > 10 ? 2 : 1;
        if (n <= 31 ? (dt.getDate() === 1 || dt.getDate() % every === 0) && dt.getDate() <= 30 : i % every === 0) labels += lab(i, n <= 31 ? `${dt.getDate()}` : `${dt.getDate()}.${dt.getMonth() + 1}.`);
      } else {
        labels += lab(i, n <= 12 ? MONTHS_SHORT[dt.getMonth()].charAt(0) + (n <= 6 ? MONTHS_SHORT[dt.getMonth()].slice(1) : "") : (i % 3 === 0 ? `${MONTHS_SHORT[dt.getMonth()]} ${String(dt.getFullYear()).slice(2)}` : ""));
      }
    });
    const grid = [0.5, 1].map((f) => {
      const y = top + ch - ch * f;
      return `<line x1="0" x2="${W - gutter + 4}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.08)" stroke-dasharray="3 4"/>
        <text x="${W}" y="${y + 3.5}" text-anchor="end" font-size="10" fill="rgba(255,255,255,.5)">${fmtKwh(max * f)} kWh</text>`;
    }).join("");
    this._chartTotals = totals;
    return `<svg viewBox="0 0 ${W} ${H}">${grid}${cols}${labels}</svg>`;
  }

  _bucketLabel(range, i) {
    const dt = new Date(range.buckets[i].start);
    if (range.step === "hour") return `${dt.toLocaleDateString("de-DE", { day: "numeric", month: "short" })} · ${pad(dt.getHours())}:00–${pad((dt.getHours() + 1) % 24)}:00`;
    if (range.step === "day") return dt.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "long" });
    return `${MONTHS_LONG[dt.getMonth()]} ${dt.getFullYear()}`;
  }

  _onHover(ev) {
    const col = ev.target?.closest?.(".col");
    const tip = this.shadowRoot.querySelector(".tip");
    if (!col || !tip || !this._data) return this._hideTip();
    const i = Number(col.dataset.i);
    const d = this._data;
    const hasMain = (this._settings.main_sensors || []).some((m) => m.entity_id);
    const price = (Number(this._settings.price_ct) || 0) / 100;
    const total = this._chartTotals?.[i] || 0;
    const rows = d.devices.filter((x) => x.series[i] >= 0.005).sort((a, b) => b.series[i] - a.series[i]).slice(0, 5)
      .map((x) => `<div class="tr"><span><i style="background:${esc(x.color)}"></i>${esc(x.name)}</span><span>${fmtKwh(x.series[i])} kWh</span></div>`).join("");
    tip.innerHTML = `<b>${esc(this._bucketLabel(d.range, i))}</b>
      <div class="tr"><span>${hasMain ? "Gesamt" : "Summe"}</span><span><b>${fmtKwh(total)} kWh</b> · ${fmtEur(total * price)}</span></div>${rows}`;
    const chart = this.shadowRoot.querySelector(".chart");
    const cr = chart.getBoundingClientRect();
    const br = col.getBoundingClientRect();
    tip.style.display = "block";
    const tw = tip.offsetWidth;
    let left = br.left + br.width / 2 - cr.left;
    left = Math.max(tw / 2, Math.min(cr.width - tw / 2, left));
    tip.style.left = `${left}px`;
    tip.style.top = `${-4}px`;
  }
  _hideTip() {
    const tip = this.shadowRoot?.querySelector(".tip");
    if (tip) tip.style.display = "none";
  }

  _renderDevices(d, price, hasMain) {
    const devs = (d?.devices || []).filter((x) => x.entity_id);
    if (!devs.length) {
      return `<div class="sect"><h3>Geräte</h3></div><div class="empty">Noch keine Geräte hinterlegt – füge z. B. deinen Fernseher über das Zahnrad hinzu.</div>`;
    }
    const total = hasMain ? d.main.total : devs.reduce((a, x) => a + x.total, 0);
    const devSum = devs.reduce((a, x) => a + x.total, 0);
    const max = Math.max(...devs.map((x) => x.total), hasMain ? Math.max(0, total - devSum) : 0, 0.0001);
    const covered = total > 0 ? Math.min(100, (devSum / total) * 100) : 0;
    const sorted = [...devs].sort((a, b) => b.total - a.total);
    const row = (x) => {
      const share = total > 0 ? (x.total / total) * 100 : 0;
      const w = livePowerW(this._hass, x.entity_id);
      const color = x.color || "#7c5cff";
      return `<div class="dev">
        <div class="dicon" style="background:${esc(color)}22;color:${esc(color)}"><ha-icon icon="${esc(x.icon || "mdi:power-plug")}"></ha-icon></div>
        <div class="dmid">
          <div class="dname">${esc(x.name || x.entity_id)}</div>
          <div class="dsub"><span>${fmtNum(share, share < 10 ? 1 : 0)} %</span>${w !== null ? `<span>· ${fmtW(w)} jetzt</span>` : ""}</div>
          <div class="dbar"><i style="width:${(x.total / max) * 100}%;background:linear-gradient(90deg,${esc(color)}aa,${esc(color)})"></i></div>
        </div>
        <div class="dright"><div class="dkwh">${fmtKwh(x.total)} <small>kWh</small></div><div class="deur">${fmtEur(x.total * price)}</div></div>
      </div>`;
    };
    let rest = "";
    if (hasMain) {
      const r = Math.max(0, total - devSum);
      rest = `<div class="dev rest">
        <div class="dicon">${svgIcon(P.flash, 22)}</div>
        <div class="dmid"><div class="dname">Sonstige Verbraucher</div>
          <div class="dsub"><span>${fmtNum(total > 0 ? (r / total) * 100 : 0, 0)} % · nicht einzeln erfasst</span></div>
          <div class="dbar"><i style="width:${(r / max) * 100}%;background:rgba(127,127,127,.55)"></i></div></div>
        <div class="dright"><div class="dkwh">${fmtKwh(r)} <small>kWh</small></div><div class="deur">${fmtEur(r * price)}</div></div>
      </div>`;
    }
    return `<div class="sect"><h3>Geräte</h3>${hasMain ? `<span class="hint">${fmtNum(covered, 0)} % einzeln erfasst</span>` : ""}</div>
      <div class="devs">${sorted.map(row).join("")}${rest}</div>`;
  }

  _openSettings() {
    if (this._dialog) return;
    const dlg = document.createElement("ha-strom-settings-dialog");
    dlg.hass = this._hass;
    dlg.backend = this._backend;
    dlg.settings = JSON.parse(JSON.stringify(this._settings || {}));
    dlg.onSave = async (settings) => {
      if (this._backend) {
        const res = await this._hass.callWS({ type: "ha_strom/settings/save", settings });
        this._settings = res.settings;
      } else {
        localStorage.setItem("ha-strom-settings", JSON.stringify(settings));
        this._settings = settings;
      }
      this._load();
    };
    dlg.onClose = () => { this._dialog = null; };
    this._dialog = dlg;
    document.body.appendChild(dlg);
  }
}

/* ------------------------------------------------------------------ */
/*  Einstellungs-Dialog                                                */
/* ------------------------------------------------------------------ */
class HaStromSettingsDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._msg = "";
  }
  connectedCallback() {
    // Theme-Variablen der HA-Oberfläche übernehmen
    const ha = document.querySelector("home-assistant");
    if (ha) {
      const cs = getComputedStyle(ha);
      for (const v of ["--card-background-color", "--primary-text-color", "--secondary-text-color", "--secondary-background-color",
        "--divider-color", "--primary-color", "--error-color", "--warning-color", "--paper-font-body1_-_font-family"]) {
        const val = cs.getPropertyValue(v);
        if (val) this.style.setProperty(v, val.trim());
      }
    }
    const s = this.settings;
    s.title = s.title ?? "Stromverbrauch";
    s.main_sensors = s.main_sensors || [];
    s.devices = s.devices || [];
    if (!s.main_sensors.length) s.main_sensors.push({ entity_id: "", label: "" });
    this.shadowRoot.addEventListener("click", (e) => this._onClick(e));
    this.shadowRoot.addEventListener("input", (e) => this._onInput(e));
    this.shadowRoot.addEventListener("change", (e) => this._onInput(e, true));
    this._keyHandler = (e) => { if (e.key === "Escape") this._close(); };
    window.addEventListener("keydown", this._keyHandler);
    this._render();
  }
  disconnectedCallback() { window.removeEventListener("keydown", this._keyHandler); }

  _close() {
    this.remove();
    this.onClose && this.onClose();
  }

  _sensorSelect(value, path, onlyPower = false) {
    const list = candidateSensors(this.hass).filter((x) => !onlyPower || x.kind === "power");
    const energy = list.filter((x) => x.kind === "energy");
    const power = list.filter((x) => x.kind === "power");
    const opt = (x) => `<option value="${esc(x.id)}" ${x.id === value ? "selected" : ""}>${esc(x.name)} · ${esc(x.unit)}${x.hasStats ? "" : " ⚠"}</option>`;
    const known = list.some((x) => x.id === value);
    return `<select class="sel" data-path="${path}">
      <option value="" ${!value ? "selected" : ""}>${onlyPower ? "– keiner –" : "– Sensor wählen –"}</option>
      ${value && !known ? `<option value="${esc(value)}" selected>${esc(value)}</option>` : ""}
      ${energy.length ? `<optgroup label="Energie (kWh) – empfohlen">${energy.map(opt).join("")}</optgroup>` : ""}
      ${power.length ? `<optgroup label="Leistung (W) – wird hochgerechnet">${power.map(opt).join("")}</optgroup>` : ""}
    </select>`;
  }

  _warn(entityId) {
    if (!entityId) return "";
    const st = this.hass?.states?.[entityId];
    if (!st) return `<div class="warn">Sensor nicht gefunden.</div>`;
    if (!st.attributes?.state_class) return `<div class="warn">⚠ Dieser Sensor hat keine „state_class“ – Home Assistant speichert dafür keine Statistik.</div>`;
    return "";
  }

  _render() {
    const s = this.settings;
    const mains = s.main_sensors.map((m, i) => `
      <div class="item main">
        <input data-path="main_sensors.${i}.label" placeholder="L${i + 1}" value="${esc(m.label)}">
        ${this._sensorSelect(m.entity_id, `main_sensors.${i}.entity_id`)}
        <button class="iconbtn del" data-act="del-main" data-i="${i}" title="Entfernen">${svgIcon(P.del)}</button>
        ${this._warn(m.entity_id)}
      </div>`).join("");
    const devs = s.devices.map((d, i) => `
      <div class="item dev">
        <div class="ic" style="background:${esc(d.color)}"><ha-icon icon="${esc(d.icon)}"></ha-icon></div>
        <input data-path="devices.${i}.name" placeholder="Name, z. B. Fernseher" value="${esc(d.name)}">
        <button class="iconbtn del" data-act="del-dev" data-i="${i}" title="Entfernen">${svgIcon(P.del)}</button>
        <div class="row2">
          ${this._sensorSelect(d.entity_id, `devices.${i}.entity_id`)}
          <input data-path="devices.${i}.icon" list="icons" placeholder="mdi:television" value="${esc(d.icon)}">
          <input type="color" data-path="devices.${i}.color" value="${esc(d.color)}" title="Farbe">
        </div>
        ${this._warn(d.entity_id)}
      </div>`).join("");

    const scroll = this.shadowRoot.querySelector(".body")?.scrollTop || 0;
    this.shadowRoot.innerHTML = `<style>${DIALOG_CSS}</style>
      <div class="backdrop" data-act="close"></div>
      <div class="dlg" role="dialog" aria-label="HA-Strom Einstellungen">
        <div class="dh"><div class="badge">${svgIcon(P.cog, 22)}</div><h2>Einstellungen</h2>
          <button class="iconbtn" data-act="close" title="Schließen">${svgIcon(P.close)}</button></div>
        <div class="body">
          <section>
            <h4>Allgemein</h4>
            <div class="grid2">
              <label class="f">Titel der Karte<input data-path="title" value="${esc(s.title)}"></label>
              <label class="f">Strompreis<div class="suffix"><input type="number" step="0.01" min="0" data-path="price_ct" data-num="1" value="${esc(s.price_ct ?? 35)}"><span>ct/kWh</span></div></label>
              <label class="f">Grundgebühr (optional)<div class="suffix"><input type="number" step="0.01" min="0" data-path="base_fee_month" data-num="1" value="${esc(s.base_fee_month ?? 0)}"><span>€/Monat</span></div></label>
            </div>
          </section>
          <section>
            <h4>${svgIcon(P.tower, 16)} Stromzähler Wohnung</h4>
            <p class="desc">Der Zähler in deiner Verteilung. Bei 3 Phasen kannst du L1, L2 und L3 einzeln hinzufügen – sie werden addiert. Hast du einen Gesamt-Sensor, reicht dieser allein.</p>
            ${mains}
            <button class="add" data-act="add-main">${svgIcon(P.plus, 18)} Phase / Sensor hinzufügen</button>
            <label class="f" style="margin-top:12px">Aktuelle Leistung der Wohnung (optional, für die Live-Anzeige)
              ${this._sensorSelect(s.main_power_sensor || "", "main_power_sensor", true)}</label>
          </section>
          <section>
            <h4>${svgIcon(P.flash, 16)} Geräte</h4>
            <p class="desc">Einzelne Verbraucher mit eigenem Mess-Sensor, z. B. Fernseher über eine Messsteckdose. Energie-Sensoren (kWh) sind am genauesten; Leistungs-Sensoren (W) werden aus der Statistik hochgerechnet.</p>
            ${devs}
            <button class="add" data-act="add-dev">${svgIcon(P.plus, 18)} Gerät hinzufügen</button>
          </section>
          <datalist id="icons">${ICON_SUGGESTIONS.map((i) => `<option value="${i}">`).join("")}</datalist>
        </div>
        <div class="df"><span class="msg">${esc(this._msg)}</span><span class="ver">v${HA_STROM_VERSION}</span>
          <button class="btn sec" data-act="close">Abbrechen</button>
          <button class="btn prim" data-act="save">Speichern</button></div>
      </div>`;
    const body = this.shadowRoot.querySelector(".body");
    if (body) body.scrollTop = scroll;
  }

  _setPath(path, value) {
    const parts = path.split(".");
    let o = this.settings;
    for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = value;
  }

  _onInput(e, isChange) {
    const t = e.target;
    const path = t.dataset?.path;
    if (!path) return;
    let v = t.value;
    if (t.dataset.num) v = v === "" ? 0 : Number(String(v).replace(",", "."));
    this._setPath(path, v);
    // Name automatisch vorschlagen, Warnung/Icon aktualisieren
    if (isChange && /^devices\.\d+\.entity_id$/.test(path)) {
      const i = Number(path.split(".")[1]);
      const d = this.settings.devices[i];
      if (!d.name && v) d.name = this.hass?.states?.[v]?.attributes?.friendly_name || "";
      this._render();
    } else if (isChange && /entity_id$/.test(path)) {
      this._render();
    } else if (/^devices\.\d+\.(icon|color)$/.test(path)) {
      const i = Number(path.split(".")[1]);
      const box = this.shadowRoot.querySelectorAll(".item.dev .ic")[i];
      if (box) {
        box.style.background = this.settings.devices[i].color;
        box.querySelector("ha-icon")?.setAttribute("icon", this.settings.devices[i].icon);
      }
    }
  }

  async _onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const a = el.dataset.act;
    const s = this.settings;
    if (a === "close") return this._close();
    if (a === "add-main") s.main_sensors.push({ entity_id: "", label: `L${s.main_sensors.length + 1}` });
    if (a === "del-main") s.main_sensors.splice(Number(el.dataset.i), 1);
    if (a === "add-dev") s.devices.push({ name: "", entity_id: "", icon: "mdi:power-plug", color: PALETTE[s.devices.length % PALETTE.length] });
    if (a === "del-dev") s.devices.splice(Number(el.dataset.i), 1);
    if (a === "save") {
      const out = {
        title: s.title || "Stromverbrauch",
        price_ct: Number(s.price_ct) || 0,
        base_fee_month: Number(s.base_fee_month) || 0,
        main_power_sensor: s.main_power_sensor || "",
        main_sensors: s.main_sensors.filter((m) => m.entity_id).map((m, i) => ({ entity_id: m.entity_id, label: m.label || `L${i + 1}` })),
        devices: s.devices.filter((d) => d.entity_id).map((d) => ({
          name: d.name || this.hass?.states?.[d.entity_id]?.attributes?.friendly_name || d.entity_id,
          entity_id: d.entity_id, icon: d.icon || "mdi:power-plug", color: d.color || "#7c5cff",
        })),
      };
      try {
        el.disabled = true;
        await this.onSave(out);
        return this._close();
      } catch (err) {
        el.disabled = false;
        this._msg = err?.code === "unauthorized" ? "Nur Administratoren dürfen Einstellungen speichern." : `Speichern fehlgeschlagen: ${err?.message || err}`;
      }
    }
    this._render();
  }
}

if (!customElements.get("ha-strom-settings-dialog")) customElements.define("ha-strom-settings-dialog", HaStromSettingsDialog);
if (!customElements.get("ha-strom-card")) {
  customElements.define("ha-strom-card", HaStromCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "ha-strom-card",
    name: "HA-Strom",
    description: "Stromverbrauch der Wohnung und einzelner Geräte mit Kosten – Heute, Monat, Jahr oder eigener Zeitraum.",
    preview: false,
    documentationURL: "https://github.com/domiundergroun/HA-Strom",
  });
  console.info(`%c HA-STROM %c v${HA_STROM_VERSION} `, "background:#ff7a00;color:#fff;font-weight:700;border-radius:3px 0 0 3px", "background:#23206b;color:#fff;border-radius:0 3px 3px 0");
}
