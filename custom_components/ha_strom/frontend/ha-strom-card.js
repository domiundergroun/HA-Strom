/*
 * HA-Strom – Stromverbrauchs-Karte für Home Assistant
 * https://github.com/domiundergroun/HA-Strom
 */
const HA_STROM_VERSION = "1.14.0";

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
  chevron: "M7.41 8.58 12 13.17l4.59-4.59L18 10l-6 6-6-6z",
  download: "M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z",
  upload: "M9 16v-6H5l7-7 7 7h-4v6zm-4 4v-2h14v2z",
  check: "M21 7 9 19l-5.5-5.5 1.41-1.41L9 16.17 19.59 5.59z",
  search: "M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16 6.5 6.5 0 0 1 3 9.5 6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5",
  table: "m21.7 13.35-1 1-2.05-2.05 1-1c.21-.22.56-.22.77 0l1.28 1.28c.22.21.22.56 0 .77M12 18.94l6.07-6.06 2.05 2.05L14.06 21H12zM4 2h14a2 2 0 0 1 2 2v4.17L16.17 12H12v4.17L10.17 18H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m0 4v4h6V6zm8 0v4h6V6zm-8 6v4h6v-4z",
  save: "M15 9H5V5h10m-3 14a3 3 0 0 1-3-3 3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1-3 3m5-16H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7z",
  shield: "m10 17-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9m-6-8L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5z",
  backup: "M12 3a9 9 0 0 0-9 9H0l4 4 4-4H5a7 7 0 0 1 7-7 7 7 0 0 1 7 7 7 7 0 0 1-7 7c-1.5 0-2.91-.5-4.06-1.3L6.5 19.14A9.1 9.1 0 0 0 12 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9m2 9a2 2 0 0 0-2-2 2 2 0 0 0-2 2 2 2 0 0 0 2 2 2 2 0 0 0 2-2",
  alert: "M13 14h-2V9h2m0 9h-2v-2h2M1 21h22L12 2z",
  zip: "M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2m0 12h-4v-2h-2v2H4V8h10v2h2V8h4zm-4-6v-2h2v2zm-2 0h2v2h-2zm4 4h-2v-2h2z",
  nas: "M4 5c-1.11 0-2 .89-2 2v10c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V7c0-1.11-.89-2-2-2zm.5 2a1 1 0 0 1 1 1 1 1 0 0 1-1 1 1 1 0 0 1-1-1 1 1 0 0 1 1-1M7 7h13v10H7zm1 1v8h3V8zm4 0v8h3V8zm4 0v8h3V8zM9 9h1v1H9zm4 0h1v1h-1zm4 0h1v1h-1z",
  lan: "M4 1c-1.11 0-2 .89-2 2v4c0 1.11.89 2 2 2H1v2h12V9h-3c1.11 0 2-.89 2-2V3c0-1.11-.89-2-2-2zm0 2h6v4H4zM3 13v7h7v-2H5v-5zm11 0c-1.11 0-2 .89-2 2v4c0 1.11.89 2 2 2h-3v2h12v-2h-3c1.11 0 2-.89 2-2v-4c0-1.11-.89-2-2-2zm0 2h6v4h-6z",
  chevronRight: "M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6z",
  pencil: "M20.71 7.04c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.37-.39-1.02-.39-1.41 0l-1.84 1.83 3.75 3.75M3 17.25V21h3.75L17.81 9.93l-3.75-3.75z",
  chevronLeft: "M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6z",
  chartBar: "M22 21H2V3h2v16h2v-9h4v9h2V6h4v13h2v-5h4z",
  chartLine: "m16 11.78 4.24-7.33 1.73 1-5.23 9.05-6.51-3.75L5.46 19H22v2H2V3h2v14.54L9.5 8z",
  chartDonut: "M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.5 2.54l2.62 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95M12 19a7 7 0 0 1-7-7c0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95a10 10 0 0 0 10 10c3.3 0 6.23-1.61 8.05-4.09l-2.6-1.53A6.89 6.89 0 0 1 12 19",
  meter: "M21 11a9 9 0 0 0-18 0c0 3.92 2.5 7.24 6 8.5V22h2v-2.06c.33.06.66.06 1 .06s.67 0 1-.06V22h2v-2.5c3.5-1.26 6-4.58 6-8.5m-9 7c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7M8 7h8v2H8zm4.75 3-3 3L11 14.25 9.75 15.5l1.5 1.5 3-3L13 12.75l1.25-1.25z",
  refresh: "M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 0 0-8 8 8 8 0 0 0 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18a6 6 0 0 1-6-6 6 6 0 0 1 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z",
};
const svgIcon = (d, size = 20) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;

const ENERGY_UNITS = { Wh: 0.001, kWh: 1, MWh: 1000, GWh: 1e6 };
const POWER_UNITS = { W: 0.001, kW: 1, MW: 1000 };
const PALETTE = ["#6b83d6", "#4fa3b5", "#d39a4a", "#6aa874", "#c9736b", "#b8a65a", "#a07fb5", "#5f9e93", "#7a8aa8", "#c98a63"];
const ICON_SUGGESTIONS = [
  "mdi:television", "mdi:fridge", "mdi:washing-machine", "mdi:tumble-dryer", "mdi:dishwasher",
  "mdi:stove", "mdi:microwave", "mdi:coffee-maker", "mdi:kettle", "mdi:desktop-tower",
  "mdi:laptop", "mdi:lightbulb", "mdi:water-boiler", "mdi:heat-pump", "mdi:radiator",
  "mdi:air-conditioner", "mdi:router-wireless", "mdi:server", "mdi:printer-3d", "mdi:gamepad-variant",
  "mdi:speaker", "mdi:fan", "mdi:robot-vacuum", "mdi:ev-station", "mdi:power-plug",
];
const ICON_CATALOG = [
  ["Küche", [["mdi:fridge", "Kühlschrank"], ["mdi:fridge-industrial-outline", "Gefrierschrank"], ["mdi:stove", "Herd / Backofen"], ["mdi:induction", "Induktionskochfeld"], ["mdi:microwave", "Mikrowelle"],
    ["mdi:coffee-maker", "Kaffeemaschine"], ["mdi:kettle", "Wasserkocher"], ["mdi:toaster", "Toaster"], ["mdi:dishwasher", "Geschirrspüler"],
    ["mdi:pot-steam", "Kochtopf / Airfryer"], ["mdi:blender-outline", "Mixer"], ["mdi:countertop-outline", "Küchengerät"]]],
  ["Wohnen & Unterhaltung", [["mdi:television", "Fernseher"], ["mdi:projector", "Beamer"], ["mdi:speaker", "Lautsprecher"], ["mdi:gamepad-variant", "Spielkonsole"],
    ["mdi:nintendo-switch", "Nintendo Switch"], ["mdi:sofa", "Wohnzimmer"], ["mdi:bed-outline", "Schlafzimmer"], ["mdi:fishbowl", "Aquarium"]]],
  ["Licht & Deko", [["mdi:string-lights", "Lichterkette"], ["mdi:pine-tree", "Weihnachtsbaum"], ["mdi:lightbulb", "Lampe"], ["mdi:lightbulb-group", "Beleuchtung"],
    ["mdi:floor-lamp", "Stehlampe"], ["mdi:lamp", "Tischlampe"], ["mdi:led-strip-variant", "LED-Streifen"], ["mdi:flower", "Pflanzenlicht"]]],
  ["Büro & Technik", [["mdi:desktop-tower", "Computer"], ["mdi:laptop", "Laptop"], ["mdi:monitor", "Bildschirm"], ["mdi:printer", "Drucker"],
    ["mdi:printer-3d-nozzle", "3D-Drucker"], ["mdi:printer-3d", "3D-Drucker (Gehäuse)"], ["mdi:router-network", "Netzwerk"], ["mdi:router-wireless", "WLAN-Router"],
    ["mdi:access-point", "Access Point"], ["mdi:nas", "NAS"], ["mdi:server", "Server"], ["mdi:cellphone-charging", "Ladegerät"], ["mdi:battery-charging", "Akku laden"]]],
  ["Haushalt", [["mdi:washing-machine", "Waschmaschine"], ["mdi:tumble-dryer", "Trockner"], ["mdi:robot-vacuum", "Saugroboter"], ["mdi:vacuum", "Staubsauger"],
    ["mdi:iron", "Bügeleisen"], ["mdi:hair-dryer", "Föhn"], ["mdi:toothbrush-electric", "Zahnbürste"], ["mdi:shower", "Bad"]]],
  ["Heizen & Klima", [["mdi:radiator", "Heizung"], ["mdi:heat-pump", "Wärmepumpe"], ["mdi:water-boiler", "Boiler"], ["mdi:air-conditioner", "Klimagerät"],
    ["mdi:fan", "Ventilator"], ["mdi:air-purifier", "Luftreiniger"], ["mdi:air-humidifier", "Luftbefeuchter"], ["mdi:hot-tub", "Whirlpool"]]],
  ["Draußen & Werkstatt", [["mdi:ev-station", "Wallbox"], ["mdi:solar-panel", "Solar"], ["mdi:pump", "Pumpe"], ["mdi:greenhouse", "Gewächshaus"],
    ["mdi:garage", "Garage"], ["mdi:hammer-wrench", "Werkstatt"], ["mdi:saw-blade", "Säge"], ["mdi:power-socket-de", "Steckdose"], ["mdi:power-plug", "Stecker"]]],
];
const ICON_RULES = [
  [/3d|bambu|prusa|creality|filament/, "mdi:printer-3d-nozzle"],
  [/beamer|projektor|projector|leinwand/, "mdi:projector"],
  [/weihnacht|lichterkette|christbaum|advent|xmas|deko/, "mdi:string-lights"],
  [/tannenbaum|baum/, "mdi:pine-tree"],
  [/netzwerk|router|fritz|wlan|modem|(?<!nintendo.)switch|\blan\b|access.?point|unifi|mesh|repeater/, "mdi:router-network"],
  [/\bnas\b|synology|qnap/, "mdi:nas"],
  [/server|homeserver|raspberry|\bpi\b/, "mdi:server"],
  [/gefrier|truhe|tiefkuehl|freezer/, "mdi:fridge-industrial-outline"],
  [/kuehlschrank|kuehl|fridge/, "mdi:fridge"],
  [/geschirr|spuel/, "mdi:dishwasher"],
  [/trockner|dryer/, "mdi:tumble-dryer"],
  [/wasch/, "mdi:washing-machine"],
  [/induktion|kochfeld|ceran|kochplatte/, "mdi:induction"],
  [/backofen|ofen|herd/, "mdi:stove"],
  [/mikrowelle|microwave/, "mdi:microwave"],
  [/kaffee|espresso|siebtraeger|coffee/, "mdi:coffee-maker"],
  [/wasserkocher|kettle/, "mdi:kettle"],
  [/toaster/, "mdi:toaster"],
  [/airfryer|heissluft|fritteuse|thermomix|kochtopf/, "mdi:pot-steam"],
  [/solar|\bpv\b|balkonkraftwerk/, "mdi:solar-panel"],
  [/fernseh|\btv\b|television/, "mdi:television"],
  [/lautsprecher|soundbar|sonos|musik|stereo|verstaerker|speaker/, "mdi:speaker"],
  [/konsole|playstation|ps5|ps4|xbox|nintendo|gaming(?!.?pc)/, "mdi:gamepad-variant"],
  [/laptop|notebook|macbook/, "mdi:laptop"],
  [/monitor|bildschirm/, "mdi:monitor"],
  [/computer|\bpc\b|rechner|gaming.?pc|desktop|workstation/, "mdi:desktop-tower"],
  [/drucker|printer/, "mdi:printer"],
  [/aquarium/, "mdi:fishbowl"],
  [/saug|roboter|vacuum/, "mdi:robot-vacuum"],
  [/buegel/, "mdi:iron"],
  [/foehn|haartrockner/, "mdi:hair-dryer"],
  [/zahnbuerste/, "mdi:toothbrush-electric"],
  [/waermepumpe/, "mdi:heat-pump"],
  [/heiz|radiator/, "mdi:radiator"],
  [/boiler|warmwasser|durchlauf|therme/, "mdi:water-boiler"],
  [/klima|air.?con/, "mdi:air-conditioner"],
  [/ventilator|luefter|\bfan\b/, "mdi:fan"],
  [/luftreiniger|purifier/, "mdi:air-purifier"],
  [/befeuchter|entfeuchter/, "mdi:air-humidifier"],
  [/wallbox|\be.?auto|ladestation|\bauto\b/, "mdi:ev-station"],
  [/pumpe/, "mdi:pump"],
  [/werkstatt|werkzeug/, "mdi:hammer-wrench"],
  [/\bled\b|led.?strip|streifen/, "mdi:led-strip-variant"],
  [/stehlampe/, "mdi:floor-lamp"],
  [/lampe|licht|leuchte|beleuchtung|light/, "mdi:lightbulb"],
  [/lade(geraet|kabel)|handy|charger/, "mdi:cellphone-charging"],
];
function guessIcon(name) {
  const n = String(name || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  for (const [re, icon] of ICON_RULES) if (re.test(n)) return icon;
  return null;
}
/* Symbol eines Geräts: selbst gewählt oder automatisch aus dem Namen */
function deviceIcon(d) {
  if (d.icon && d.icon !== "mdi:power-plug") return d.icon;
  return guessIcon(d.name) || guessIcon(d.entity_id) || "mdi:power-plug";
}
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
/* Passenden Leistungssensor (W) zu einem Energiesensor finden */
const _powerCache = new Map();
function findPowerSensor(hass, energyId) {
  if (!energyId || !hass?.states?.[energyId]) return null;
  if (sensorKind(hass, energyId) === "power") return energyId;
  if (_powerCache.has(energyId)) {
    const c = _powerCache.get(energyId);
    if (c === null || hass.states[c]) return c;
  }
  const isPower = (id) => id.startsWith("sensor.") && (hass.states[id]?.attributes?.unit_of_measurement in POWER_UNITS);
  const score = (id) => {
    const n = `${id} ${hass.states[id]?.attributes?.friendly_name || ""}`.toLowerCase();
    let sc = 0;
    if (hass.states[id]?.attributes?.device_class === "power") sc += 2;
    if (/power|leistung|watt/.test(n)) sc += 2;
    if (/apparent|reactive|schein|blind|factor|max|min|avg|mittel|peak/.test(n)) sc -= 5;
    return sc;
  };
  let found = null;
  // 1. gleiches Gerät in Home Assistant (z. B. Tasmota/Shelly: ENERGY Total ↔ ENERGY Power)
  const devId = hass.entities?.[energyId]?.device_id;
  if (devId) {
    // bei Mehrkanal-Geräten (z. B. Meross 3-Phasen) den Kanal mit dem ähnlichsten Namen wählen
    const generic = new Set(["sensor", "energy", "energie", "total", "power", "leistung", "today", "consumption", "verbrauch", "kwh", "w", "current"]);
    const toks = (id) => new Set(`${id} ${hass.states[id]?.attributes?.friendly_name || ""}`.toLowerCase().split(/[^a-z0-9äöü]+/).filter((t) => t && !generic.has(t)));
    const eT = toks(energyId);
    const sim = (id) => { let n = 0; for (const t of toks(id)) if (eT.has(t)) n++; return n; };
    const cands = Object.values(hass.entities).filter((e) => e.device_id === devId && isPower(e.entity_id)).map((e) => e.entity_id);
    cands.sort((a, b) => (sim(b) * 3 + score(b)) - (sim(a) * 3 + score(a)));
    if (cands.length) found = cands[0];
  }
  // 2. ähnlicher Name
  if (!found) {
    const base = energyId.replace(/^sensor\./, "");
    const variants = new Set();
    for (const [re, reps] of [
      [/energy_total$/, ["energy_power", "power"]], [/total_energy$/, ["power", "current_power"]],
      [/_energy$/, ["_power", "_leistung"]], [/_energie$/, ["_leistung", "_power"]],
      [/_total$/, ["_power"]], [/_verbrauch$/, ["_leistung"]], [/_today$/, ["_power"]],
    ]) {
      if (re.test(base)) for (const r of reps) variants.add("sensor." + base.replace(re, r));
    }
    for (const v of variants) if (isPower(v)) { found = v; break; }
  }
  _powerCache.set(energyId, found);
  return found;
}
function devicePowerId(hass, d) {
  return d.power_entity || findPowerSensor(hass, d.entity_id);
}
/* Alle Sensoren eines Geräts (z. B. Induktionskochfeld über 2 Kanäle) */
function deviceSensors(d) {
  return [{ entity_id: d.entity_id, power_entity: d.power_entity || "" }, ...(d.extra_sensors || [])].filter((x) => x.entity_id);
}
/* Live-Leistung eines Geräts = Summe aller seiner Sensoren */
function deviceLiveW(hass, d) {
  const vals = deviceSensors(d).map((sn) => livePowerW(hass, sn.power_entity || findPowerSensor(hass, sn.entity_id))).filter((v) => v !== null);
  if (!vals.length) return null;
  return vals.reduce((a, v) => a + (d.invert ? Math.abs(v) : v), 0);
}
/* Welcher Sensor gehörte wann zu einem Gerät? (bisherige Sensoren bleiben erhalten) */
function deviceLog(d) {
  const cur = deviceSensors(d).map((x) => x.entity_id);
  let log = (d.sensor_log || []).filter((x) => x.entity_id).map((x) => ({ ...x }));
  log = log.filter((x) => x.until || cur.includes(x.entity_id));
  for (const id of cur) if (!log.some((x) => x.entity_id === id && !x.until)) log.push({ entity_id: id, since: "", until: "" });
  return log.map((x) => ({ entity_id: x.entity_id, since: x.since || "", until: x.until || "",
    from: x.since ? Date.parse(x.since) : -Infinity, to: x.until ? Date.parse(x.until) : Infinity }));
}
/* Messgrößen aller Geräte einzeln aufgelöst: ein Eintrag je Sensor und Zeitraum */
function deviceSensorDefs(settings) {
  const out = [];
  for (const d of settings.devices || []) {
    const cur = deviceSensors(d).map((x) => x.entity_id);
    for (const e of deviceLog(d)) {
      const k = cur.indexOf(e.entity_id);
      const nm = d.name || friendly(null, d.entity_id);
      const sensorName = e.until
        ? `${nm} · früherer Sensor (bis ${new Date(e.to).toLocaleDateString("de-DE")})`
        : cur.length > 1 ? `${nm} · Sensor ${k + 1}` : nm;
      out.push({ ...d, entity_id: e.entity_id, isDevice: true, deviceKey: d.id || d.entity_id, from: e.from, to: e.to, sensorName });
    }
  }
  return out;
}
/* Live-Leistung der Wohnung in W (oder null) */
function phaseLiveW(hass, ps) {
  const v = livePowerW(hass, ps?.entity_id);
  return v === null ? null : ps.invert ? -v : v;
}
function mainLiveW(hass, settings, mainDefs) {
  const phs = (settings.main_power_sensors || []).filter((x) => x.entity_id);
  if (phs.length) {
    const lives = phs.map((x) => phaseLiveW(hass, x)).filter((v) => v !== null);
    if (lives.length) return lives.reduce((a, b) => a + b, 0);
  }
  if (settings.main_power_sensor) {
    const v = livePowerW(hass, settings.main_power_sensor);
    if (v !== null) return v;
  }
  if ((settings.total_source || "meter") === "devices") {
    const lives = (settings.devices || []).filter((d) => d.entity_id).map((d) => deviceLiveW(hass, d)).filter((v) => v !== null);
    return lives.length ? lives.reduce((a, b) => a + b, 0) : null;
  }
  if (!mainDefs.length) return null;
  const lives = mainDefs.map((m) => livePowerW(hass, findPowerSensor(hass, m.entity_id)));
  return lives.every((v) => v !== null) ? lives.reduce((a, b) => a + b, 0) : null;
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
function buildRange(period, custom, offset = 0) {
  const now = new Date();
  let start, end, step;
  if (period === "day") {
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    end = new Date(start); end.setDate(end.getDate() + 1);
    step = "hour";
  } else if (period === "month") {
    start = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    end = new Date(now.getFullYear(), now.getMonth() + offset + 1, 1);
    step = "day";
  } else if (period === "week") {
    const wd = (now.getDay() + 6) % 7; // Montag = 0
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - wd + offset * 7);
    end = new Date(start); end.setDate(end.getDate() + 7);
    step = "day";
  } else if (period === "year") {
    start = new Date(now.getFullYear() + offset, 0, 1);
    end = new Date(now.getFullYear() + offset + 1, 0, 1);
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
  const base = {
    type: "recorder/statistics_during_period",
    start_time: new Date(start).toISOString(),
    end_time: new Date(end).toISOString(),
    period,
  };
  const calls = [];
  if (energy.length) {
    calls.push(
      hass.callWS({ ...base, statistic_ids: energy, types: ["change"], units: { energy: "kWh" } }).then((res) => {
        for (const id of energy) {
          out[id] = (res?.[id] || []).map((r) => {
            const s = toMs(r.start);
            return { start: s, end: Math.min(r.end != null ? toMs(r.end) : end, end), kwh: Number(r.change) || 0 };
          });
        }
      })
    );
  }
  if (power.length) {
    calls.push(
      hass.callWS({ ...base, statistic_ids: power, types: ["mean"], units: { power: "kW" } }).then((res) => {
        for (const id of power) {
          out[id] = (res?.[id] || []).map((r) => {
            const s = toMs(r.start);
            const e = Math.min(r.end != null ? toMs(r.end) : end, end);
            return { start: s, end: e, kwh: (Number(r.mean) || 0) * Math.max(0, e - s) / 3.6e6 };
          });
        }
      })
    );
  }
  await Promise.all(calls);
  return out;
}

/* Energie-Dashboard von Home Assistant auslesen */
async function loadEnergyPrefs(hass) {
  try {
    return await hass.callWS({ type: "energy/get_prefs" });
  } catch (e) {
    return null;
  }
}
function prefsGridSensors(prefs) {
  const out = [];
  for (const src of prefs?.energy_sources || []) {
    if (src.type !== "grid") continue;
    for (const f of src.flow_from || []) if (f.stat_energy_from) out.push(f.stat_energy_from);
    if (src.stat_energy_from) out.push(src.stat_energy_from);
  }
  return [...new Set(out)];
}
function prefsDevices(prefs) {
  return (prefs?.device_consumption || [])
    .filter((d) => d.stat_consumption)
    .map((d) => ({ entity_id: d.stat_consumption, name: d.name || "" }));
}
function friendly(hass, id) {
  return hass?.states?.[id]?.attributes?.friendly_name || id;
}

/* Welche Sensoren bilden den Gesamtverbrauch? */
function mainDefsFor(hass, settings, prefs) {
  const src = settings.total_source || "meter";
  if (src === "devices") return [];
  if (src === "energy") {
    const ids = prefsGridSensors(prefs);
    return ids.map((id, i) => ({ entity_id: id, label: ids.length > 1 ? `Netz ${i + 1}` : "Netz" }));
  }
  return (settings.main_sensors || []).filter((m) => m.entity_id);
}

/* Plausibilitätsgrenze in kWh für einen Zeitabschnitt */
function limitKwh(settings, def, hours) {
  const kw = def.isDevice ? (Number(def.max_kw) || Number(settings.max_device_kw) || 3.7) : (Number(settings.max_main_kw) || 15);
  return kw * hours * 1.05 + 0.001;
}
/* Wert prüfen: gibt {v, bad, reason} zurück */
function checkValue(settings, def, raw, hours) {
  let v = def.invert ? Math.abs(raw) : raw;
  if (settings.filter_enabled === false) return { v, bad: false };
  if (v < -0.0005) return { v, bad: true, reason: "negativ" };
  if (v > limitKwh(settings, def, hours)) return { v, bad: true, reason: "zu hoch" };
  return { v: Math.max(0, v), bad: false };
}

async function loadEnergy(hass, settings, range, mainDefs) {
  const devDefs = (settings.devices || []).filter((d) => d.entity_id).map((d) => ({ ...d, isDevice: true }));
  const defs = new Map();
  for (const m of mainDefs) defs.set(m.entity_id, { ...m, isDevice: false });
  for (const d of deviceSensorDefs(settings)) if (!defs.has(d.entity_id)) defs.set(d.entity_id, { ...d, name: d.sensorName });
  const ids = [...defs.keys()];
  const now = Date.now();
  const qEnd = Math.min(range.end.getTime(), now);
  const hourStart = new Date(now); hourStart.setMinutes(0, 0, 0);
  // Letzte volle Stunde evtl. noch nicht als Langzeitstatistik → 5-Minuten-Werte ergänzen
  const cut = Math.max(range.start.getTime(), Math.min(qEnd, hourStart.getTime() - 3.6e6));
  // Stündlich laden, damit einzelne Ausreißer erkannt werden (Jahr: täglich)
  const fetchPeriod = range.step === "month" ? "day" : "hour";
  const [longPart, shortPart] = await Promise.all([
    fetchPart(hass, ids, range.start.getTime(), cut, fetchPeriod),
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
  const anomalies = [];
  const seenBad = new Set();
  const rowsOf = (id) => [...(longPart[id] || []), ...(shortPart[id] || [])];
  // Werte eines Sensors (optional nur im Zeitraum from–to) in Zeitfenster einsortieren
  // Zeitpunkte, für die der Gesamtzähler Messwerte hat
  const covered = new Set();
  for (const m of mainDefs) for (const r of rowsOf(m.entity_id)) covered.add(r.start);
  const fill = mainDefs.length > 0 && settings.fill_gaps !== false;
  const gapSeries = new Array(range.buckets.length).fill(0);
  const collect = (id, def, from = -Infinity, to = Infinity) => {
    const arr = new Array(range.buckets.length).fill(0);
    for (const r of rowsOf(id)) {
      if (r.start < from || r.start >= to) continue;
      const hours = Math.max(1 / 12, (r.end - r.start) / 3.6e6);
      const c = checkValue(settings, def, r.kwh, hours);
      if (c.bad) {
        const key = `${id}|${r.start}`;
        if (!seenBad.has(key)) {
          seenBad.add(key);
          anomalies.push({ entity_id: id, name: def.sensorName || def.name || def.label || friendly(hass, id), start: r.start, end: r.end, kwh: r.kwh, reason: c.reason, period: hours >= 23 ? "day" : hours <= 0.1 ? "5minute" : "hour" });
        }
        continue;
      }
      const i = bucketIdx(r.start);
      if (i >= 0) {
        arr[i] += c.v;
        // Gerät misst, Gesamtzähler hatte zu der Zeit noch keine Daten → Lücke füllen
        if (fill && def.isDevice && !covered.has(r.start)) gapSeries[i] += c.v;
      }
    }
    return arr;
  };
  for (const m of mainDefs) series[m.entity_id] = collect(m.entity_id, { ...m, isDevice: false });
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const mainSeries = new Array(range.buckets.length).fill(0);
  for (const m of mainDefs) series[m.entity_id].forEach((v, i) => (mainSeries[i] += v));
  const sensorDefs = deviceSensorDefs(settings);
  const devices = devDefs.map((d) => {
    const ser = new Array(range.buckets.length).fill(0);
    for (const sd of sensorDefs.filter((x) => x.deviceKey === (d.id || d.entity_id))) {
      collect(sd.entity_id, sd, sd.from, sd.to).forEach((v, i) => (ser[i] += v));
    }
    return { ...d, series: ser, total: sum(ser), sensorCount: deviceSensors(d).length };
  });
  if (fill) gapSeries.forEach((v, i) => (mainSeries[i] += v));
  const firstMain = covered.size ? Math.min(...covered) : null;
  return {
    range,
    hasMain: mainDefs.length > 0,
    main: { series: mainSeries, total: sum(mainSeries), gap: gapSeries, gapTotal: sum(gapSeries), firstMain },
    phases: mainDefs.map((m, i) => ({ label: m.label || `L${i + 1}`, entity_id: m.entity_id, total: sum(series[m.entity_id] || []) })),
    devices,
    anomalies,
    loadedAt: now,
  };
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
const CARD_CSS = `
:host { display:block; container-type: inline-size; --hs-surface: var(--secondary-background-color, rgba(127,127,127,.08)); }
@supports (background: color-mix(in srgb, red 50%, blue)) {
  :host { --hs-surface: color-mix(in srgb, var(--secondary-background-color, #eee) 45%, var(--card-background-color, #fff)); }
}
ha-card { overflow:hidden; border-radius: var(--ha-card-border-radius, 16px); }
.wrap { padding: 16px; display:flex; flex-direction:column; gap:14px; font-family: var(--paper-font-body1_-_font-family, inherit); }
header { display:flex; align-items:center; gap:12px; }
.badge { width:42px; height:42px; border-radius:13px; display:grid; place-items:center; color:#f59e0b;
  background: rgba(245,158,11,.14); flex:none; }
.htext { flex:1; min-width:0; }
.title { font-size:1.15rem; font-weight:650; color: var(--primary-text-color); line-height:1.2; }
.sub { font-size:.82rem; color: var(--secondary-text-color); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.iconbtn { width:40px; height:40px; border-radius:12px; border:none; cursor:pointer; display:grid; place-items:center;
  background: var(--hs-surface); color: var(--secondary-text-color); transition: transform .2s, color .2s; flex:none; }
.iconbtn:hover { color: var(--primary-text-color); }
.iconbtn.gear:hover svg { transform: rotate(60deg); }
.iconbtn svg { transition: transform .35s ease; }
.tabs { display:grid; grid-template-columns: 1fr 1fr 1fr 52px; gap:4px; padding:4px; border-radius:14px;
  background: var(--hs-surface); }
.tab { border:none; background:transparent; color: var(--secondary-text-color); font: inherit; font-size:.86rem; font-weight:600;
  padding:8px 4px; border-radius:10px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:5px; transition: background .2s, color .2s; }
.tab.active { background: var(--card-background-color, #fff); color: var(--primary-text-color); box-shadow: 0 1px 4px rgba(0,0,0,.18); }
.mnav { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:4px; border-radius:14px; background: var(--hs-surface); }
.mbtn { width:40px; height:36px; border:none; border-radius:10px; cursor:pointer; display:grid; place-items:center; background: var(--card-background-color, #fff);
  color: var(--primary-text-color); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
.mbtn:disabled { opacity:.35; cursor:default; box-shadow:none; background:transparent; }
.mname { font-size:1.02rem; display:flex; align-items:center; gap:8px; color: var(--primary-text-color); }
.mname b { font-weight:700; }
.mnow { font-size:.7rem; font-weight:700; text-transform:uppercase; letter-spacing:.05em; padding:2px 7px; border-radius:999px; background: rgba(245,158,11,.16); }
.custom { display:flex; gap:8px; align-items:flex-end; flex-wrap:wrap; }
.custom label { display:flex; flex-direction:column; font-size:.75rem; color: var(--secondary-text-color); gap:3px; flex:1; min-width:120px; }
.custom input { font: inherit; padding:8px 10px; border-radius:10px; border:1px solid var(--divider-color, #ccc);
  background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; }
.btn { border:none; cursor:pointer; font: inherit; font-weight:600; padding:9px 14px; border-radius:10px;
  background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.hero { position:relative; border-radius:18px; padding:16px 16px 10px; color: var(--primary-text-color); overflow:visible;
  background: var(--hs-surface); }
.hero::after { content:""; position:absolute; right:4px; top:4px; width:120px; height:120px; opacity:.05;
  background: no-repeat center/contain url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='%23888' d='${P.bolt}'/></svg>"); pointer-events:none; }
.hrow { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; }
.hlabel { display:flex; align-items:center; gap:6px; font-size:.8rem; font-weight:600; color: var(--secondary-text-color); text-transform:uppercase; letter-spacing:.06em; }
.big { display:flex; align-items:baseline; gap:6px; margin-top:4px; }
.big .v { font-size:2.6rem; font-weight:750; letter-spacing:-.02em; line-height:1; font-variant-numeric: tabular-nums; }
.big .u { font-size:1rem; opacity:.75; font-weight:600; }
.pills { display:flex; flex-direction:column; align-items:flex-end; gap:6px; }
.pill { display:inline-flex; align-items:center; gap:6px; padding:6px 10px; border-radius:999px; font-weight:700; font-size:.95rem;
  background: rgba(127,127,127,.14); white-space:nowrap; }
.pill.cost { background: rgba(245,158,11,.16); color: var(--primary-text-color); box-shadow: inset 0 0 0 1px rgba(245,158,11,.45); }
.pill.live { font-size:.78rem; font-weight:600; }
.pill.live .dot { width:7px; height:7px; border-radius:50%; background:#4ade80; box-shadow:0 0 0 0 rgba(74,222,128,.7); animation: pulse 2s infinite; }
@keyframes pulse { 0%{box-shadow:0 0 0 0 rgba(74,222,128,.6)} 70%{box-shadow:0 0 0 7px rgba(74,222,128,0)} 100%{box-shadow:0 0 0 0 rgba(74,222,128,0)} }
.meta { display:flex; gap:14px; flex-wrap:wrap; margin-top:8px; font-size:.78rem; color: var(--secondary-text-color); }
.phases { display:grid; grid-template-columns: repeat(auto-fit,minmax(80px,1fr)); gap:8px; margin-top:12px; }
.phase { background: var(--card-background-color, rgba(127,127,127,.08)); border-radius:12px; padding:7px 10px; }
.phase .pl { font-size:.7rem; opacity:.75; font-weight:700; letter-spacing:.05em; display:flex; justify-content:space-between; gap:6px; }
.phase .pw { font-weight:600; letter-spacing:0; font-variant-numeric: tabular-nums; }
.phase .pv { font-weight:700; font-size:.95rem; font-variant-numeric: tabular-nums; }
.phase .pb { height:4px; border-radius:4px; background: rgba(127,127,127,.2); margin-top:5px; overflow:hidden; }
.phase .pb i { display:block; height:100%; border-radius:4px; background: #f59e0b; opacity:.8; }
.chart { position:relative; margin-top:12px; }
.chart svg { display:block; width:100%; overflow:visible; }
.chart .bar { cursor:pointer; }
.chart .col:hover .bg { fill: rgba(127,127,127,.1); }
.chart .rest { fill: var(--secondary-text-color, #888); fill-opacity:.4; }
.chart .ph { fill: var(--secondary-text-color, #888); fill-opacity:.2; }
.chart .ax { fill: var(--secondary-text-color, #888); }
.chart .gl { stroke: var(--divider-color, rgba(127,127,127,.3)); }
.chart .pseg { cursor:pointer; transition: opacity .15s; }
.chart svg.pie.focus path.pseg { opacity:.35; }
.chart svg.pie.focus path.pseg.hl { opacity:1; }
.chart g.pseg.hl .lrow { fill: rgba(127,127,127,.12); }
.chart path.pseg.rest, .chart rect.rest { fill: var(--secondary-text-color, #888); fill-opacity:.4; }
.chart .pc { fill: var(--primary-text-color); }
.chart g.pseg:hover .lrow { fill: rgba(127,127,127,.12); }
.chart .pl { fill: var(--primary-text-color); }
.tip { position:absolute; pointer-events:none; background: var(--card-background-color, #fff); color: var(--primary-text-color, #111);
  border:1px solid var(--divider-color, rgba(127,127,127,.3)); border-radius:12px; padding:9px 12px; font-size:.82rem; line-height:1.35;
  min-width:170px; white-space:nowrap; box-shadow: 0 8px 24px rgba(0,0,0,.22); z-index:3; display:none; }
.tip .th { font-weight:700; font-size:.85rem; margin-bottom:4px; }
.tip .tt { font-weight:700; padding-bottom:4px; margin-bottom:2px; border-bottom:1px solid var(--divider-color, rgba(127,127,127,.25)); }
.tip .more { color: var(--secondary-text-color); font-size:.75rem; }
.tip i.r { background: var(--secondary-text-color, #888); opacity:.5; }
.tip .tr { display:flex; align-items:center; gap:14px; justify-content:space-between; margin-top:3px; font-variant-numeric: tabular-nums; }
.tip .tr span:first-child { display:flex; align-items:center; gap:5px; }
.tip i { width:10px; height:10px; border-radius:3px; display:inline-block; flex:none; }
.sect { display:flex; align-items:center; justify-content:space-between; }
.sect h3 { margin:0; font-size:1rem; font-weight:650; color: var(--primary-text-color); }
.sect .hint { font-size:.78rem; color: var(--secondary-text-color); }
.devs { display:flex; flex-direction:column; gap:8px; }
.dev { display:grid; grid-template-columns: 42px 1fr auto; gap:12px; align-items:center; padding:10px 12px; border-radius:14px;
  background: var(--hs-surface); }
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
.lw { display:inline-flex; align-items:center; gap:3px; margin-top:4px; padding:2px 7px; border-radius:999px; font-size:.75rem; font-weight:600;
  font-variant-numeric: tabular-nums; color: var(--secondary-text-color); background: rgba(127,127,127,.12); white-space:nowrap; }
.lw.on { color: var(--primary-text-color); background: rgba(245,158,11,.16); }
.lw.on svg { color:#f59e0b; }
.dev.click { cursor:pointer; transition: background .15s, box-shadow .15s, transform .15s; }
.dev.click:hover { box-shadow: inset 0 0 0 1.5px var(--divider-color, rgba(127,127,127,.35)); }
.dev.click:active { transform: scale(.99); }
.dev.click:focus-visible { outline:2px solid var(--primary-color, #03a9f4); outline-offset:1px; }
.dev.rest .dicon { background: rgba(127,127,127,.18); color: var(--secondary-text-color); }
.empty { text-align:center; padding:18px 12px; color: var(--secondary-text-color); font-size:.9rem; border:1.5px dashed var(--divider-color, #ccc); border-radius:14px; }
.empty .btn { margin-top:10px; }
.anom { display:flex; gap:10px; align-items:center; text-align:left; width:100%; border:none; cursor:pointer; font: inherit; font-size:.8rem;
  padding:10px 12px; border-radius:12px; background: rgba(245,158,11,.13); color: var(--primary-text-color); }
.anom svg { color: var(--warning-color, #f59e0b); flex:none; }
.err { background: rgba(239,68,68,.12); color: var(--error-color, #ef4444); padding:10px 12px; border-radius:12px; font-size:.85rem; }
.body { display:flex; flex-direction:column; gap:14px; }
.body .sect { margin-top:4px; margin-bottom:-4px; }
.loading { opacity:.55; transition: opacity .2s; }
/* ---------- breite Ansichten ---------- */
@container (min-width: 640px) {
  .devs { display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap:10px; }
}
@container (min-width: 900px) {
  .wrap { padding:20px 22px; gap:18px; display:grid; grid-template-columns: auto minmax(0,1fr) minmax(340px, 460px) auto auto; align-items:center; column-gap:12px; }
  .wrap > * { grid-column: 1 / -1; }
  .wrap > header { display:contents; }
  header > .badge { grid-row:1; grid-column:1; }
  header > .htext { grid-row:1; grid-column:2; }
  .wrap > .tabs { grid-row:1; grid-column:3; }
  header > .meterbtn { grid-row:1; grid-column:4; }
  header > .gear { grid-row:1; grid-column:5; }
  .hero { display:grid; grid-template-columns: 290px minmax(0,1fr); grid-template-areas: "top chart" "meta chart" "phases chart"; grid-template-rows: auto auto 1fr;
    column-gap:32px; padding:22px 24px 14px; }
  .hero::after { display:none; }
  .hrow { grid-area: top; flex-direction:column; align-items:flex-start; gap:12px; }
  .big .v { font-size:3.2rem; }
  .pills { flex-direction:row; align-items:center; flex-wrap:wrap; }
  .meta { grid-area: meta; margin-top:12px; }
  .phases { grid-area: phases; align-self:start; grid-template-columns: 1fr; gap:8px; margin-top:16px; }
  .phase { display:grid; grid-template-columns: 34px 1fr; align-items:center; column-gap:8px; padding:8px 12px; }
  .phase .pl { grid-row: 1 / span 2; font-size:.8rem; }
  .chart { grid-area: chart; margin-top:0; align-self:end; }
  .sect { margin-top:6px; }
}
.foot { display:flex; justify-content:space-between; font-size:.72rem; color: var(--secondary-text-color); opacity:.8; }
`;

const DIALOG_CSS = `
:host { position:fixed; inset:0; z-index:1000; display:flex; align-items:center; justify-content:center;
  --hs-surface: var(--secondary-background-color, rgba(127,127,127,.07));
  font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); }
.backdrop { position:absolute; inset:0; background: rgba(0,0,0,.55); backdrop-filter: blur(3px); animation: fade .2s; }
@keyframes fade { from{opacity:0} to{opacity:1} }
@keyframes up { from{opacity:0; transform: translateY(16px) scale(.98)} to{opacity:1; transform:none} }
.dlg { position:relative; width:min(680px, 100vw); max-height: min(92vh, 940px); display:flex; flex-direction:column;
  background: var(--card-background-color, #fff); color: var(--primary-text-color, #111); border-radius:22px; overflow:hidden;
  box-shadow: 0 24px 60px rgba(0,0,0,.45); animation: up .25s ease; }
@media (max-width: 600px) { .dlg { border-radius:0; max-height:100vh; height:100vh; } }
.dh { display:flex; align-items:center; gap:12px; padding:16px 18px; border-bottom:1px solid var(--divider-color, rgba(127,127,127,.25)); }
.dh .badge { width:38px; height:38px; border-radius:12px; display:grid; place-items:center; color:#f59e0b; background: rgba(245,158,11,.14); }
.dh h2 { margin:0; font-size:1.15rem; flex:1; }
.iconbtn { width:38px; height:38px; border-radius:11px; border:none; cursor:pointer; display:grid; place-items:center; flex:none;
  background: var(--secondary-background-color, rgba(127,127,127,.12)); color: var(--secondary-text-color); }
.iconbtn.sm { width:34px; height:34px; border-radius:10px; }
.body { overflow:auto; padding: 12px 14px 18px; display:flex; flex-direction:column; gap:10px; }
@supports (background: color-mix(in srgb, red 50%, blue)) {
  :host { --hs-surface: color-mix(in srgb, var(--secondary-background-color, #eee) 45%, var(--card-background-color, #fff)); }
}
details.sec { flex:none; border-radius:16px; background: var(--hs-surface); overflow:hidden; }
details.sec > summary { list-style:none; cursor:pointer; display:flex; align-items:center; gap:12px; padding:13px 14px; user-select:none; }
details.sec > summary::-webkit-details-marker { display:none; }
.si { width:34px; height:34px; border-radius:10px; display:grid; place-items:center; color: var(--secondary-text-color); background: rgba(127,127,127,.14); flex:none; }
.st { flex:1; min-width:0; }
.st b { display:block; font-size:.95rem; }
.st span { display:block; font-size:.76rem; color: var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.chev { transition: transform .2s; color: var(--secondary-text-color); }
details[open] .chev { transform: rotate(180deg); }
.sc { padding: 2px 14px 14px; }
.desc { font-size:.8rem; color: var(--secondary-text-color); margin: 0 0 10px; line-height:1.45; }
.grid2 { display:grid; grid-template-columns: 1fr 1fr; gap:10px; }
@media (max-width: 480px) { .grid2 { grid-template-columns: 1fr; } }
label.f { display:flex; flex-direction:column; gap:4px; font-size:.75rem; color: var(--secondary-text-color); font-weight:600; }
input, select { font: inherit; font-size:.9rem; padding:9px 11px; border-radius:11px; border:1px solid var(--divider-color, rgba(127,127,127,.35));
  background: var(--card-background-color, #fff); color: var(--primary-text-color); min-width:0; width:100%; box-sizing:border-box; color-scheme: light dark; }
input[type=checkbox] { width:18px; height:18px; padding:0; accent-color: var(--primary-color, #03a9f4); flex:none; }
input:focus, select:focus { outline:2px solid var(--primary-color, #03a9f4); outline-offset:-1px; }
.suffix { position:relative; }
.suffix span { position:absolute; right:11px; top:50%; transform: translateY(-50%); font-size:.8rem; color: var(--secondary-text-color); pointer-events:none; }
.suffix input { padding-right:72px; }
.item { display:grid; gap:8px; padding:10px; border-radius:14px; background: var(--card-background-color, #fff); margin-bottom:8px;
  border:1px solid var(--divider-color, rgba(127,127,127,.2)); }
.item.main { grid-template-columns: 80px 1fr 38px; align-items:center; }
.item.dev { grid-template-columns: 44px 1fr 38px; align-items:center; }
.item .row2 { grid-column: 1 / -1; display:grid; grid-template-columns: 1fr 1fr 52px; gap:8px; }
.item .row2b { grid-column: 1 / -1; }
.item .xs { grid-column: 1 / -1; border-radius:12px; padding:10px; background: var(--hs-surface); border-left:3px solid var(--primary-color, #03a9f4); }
.xsh { display:flex; align-items:center; gap:8px; margin-bottom:8px; font-size:.85rem; }
.xsh span { flex:1; font-size:.75rem; color: var(--secondary-text-color); }
.xsg { display:grid; grid-template-columns: 1fr 1fr; gap:8px; }
@media (max-width: 480px) { .xsg { grid-template-columns: 1fr; } }
.hist { grid-column: 1 / -1; display:flex; gap:7px; align-items:flex-start; font-size:.76rem; line-height:1.4; color: var(--secondary-text-color);
  padding:7px 9px; border-radius:10px; background: rgba(3,169,244,.08); }
.hist svg { flex:none; margin-top:1px; color: var(--primary-color, #03a9f4); }
.addxs { grid-column: 1 / -1; display:flex; align-items:center; gap:6px; justify-self:start; border:none; background:transparent; cursor:pointer;
  color: var(--primary-color, #03a9f4); font: inherit; font-size:.82rem; font-weight:600; padding:2px 0; }
.item .row3 { grid-column: 1 / -1; display:flex; gap:14px; align-items:center; flex-wrap:wrap; font-size:.8rem; color: var(--secondary-text-color); }
.item .row3 .suffix { width:150px; }
.item .row3 .suffix input { padding:6px 46px 6px 9px; font-size:.85rem; }
@media (max-width: 480px) { .item .row2 { grid-template-columns: 1fr 52px; } .item .row2 .sel { grid-column: 1 / -1; } }
.ic { position:relative; width:44px; height:44px; border-radius:12px; display:grid; place-items:center; color:#fff; border:none; cursor:pointer; padding:0; }
.ic .icedit { position:absolute; right:-4px; bottom:-4px; width:18px; height:18px; border-radius:50%; display:grid; place-items:center;
  background: var(--card-background-color, #fff); color: var(--secondary-text-color); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.picker { grid-column: 1 / -1; border-radius:12px; padding:10px; background: var(--secondary-background-color, rgba(127,127,127,.08)); max-height:340px; overflow:auto; }
.pkhead { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px; font-size:.85rem; }
.pkauto { display:inline-flex; align-items:center; gap:6px; border:1px solid var(--divider-color, rgba(127,127,127,.3)); background: var(--card-background-color, #fff);
  color: var(--primary-text-color); border-radius:999px; padding:4px 10px 4px 6px; font: inherit; font-size:.8rem; cursor:pointer; --mdc-icon-size:18px; }
.pkgrp { font-size:.7rem; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color: var(--secondary-text-color); margin:10px 0 6px; }
.pkgrid { display:grid; grid-template-columns: repeat(auto-fill, minmax(78px, 1fr)); gap:6px; }
.pk { display:flex; flex-direction:column; align-items:center; gap:4px; padding:8px 4px; border-radius:10px; cursor:pointer; font: inherit;
  border:1px solid transparent; background: var(--card-background-color, #fff); color: var(--primary-text-color); --mdc-icon-size:24px; }
.pk span { font-size:.66rem; color: var(--secondary-text-color); line-height:1.15; text-align:center; }
.pk:hover { border-color: var(--divider-color, rgba(127,127,127,.4)); }
.pk.on, .pkauto.on { border-color: var(--primary-color, #03a9f4); box-shadow: 0 0 0 1px var(--primary-color, #03a9f4) inset; }
input[type=color] { padding:3px; height:42px; cursor:pointer; }
.del { color: var(--error-color, #ef4444); }
.add { display:flex; align-items:center; justify-content:center; gap:6px; width:100%; padding:10px; border-radius:12px; cursor:pointer;
  border: 1.5px dashed var(--divider-color, rgba(127,127,127,.4)); background:transparent; color: var(--primary-color, #03a9f4); font: inherit; font-weight:600; }
.warn { grid-column: 1 / -1; font-size:.75rem; color: var(--warning-color, #f59e0b); }
.opts { display:grid; gap:8px; margin-bottom:12px; }
div.f { display:flex; flex-direction:column; gap:6px; font-size:.75rem; color: var(--secondary-text-color); font-weight:600; }
.ctypes { display:grid; grid-template-columns: repeat(3, 1fr); gap:8px; }
.ctype { display:flex; flex-direction:column; align-items:center; gap:4px; padding:10px 6px; border-radius:12px; cursor:pointer; color: var(--secondary-text-color);
  background: var(--card-background-color, #fff); border:1.5px solid var(--divider-color, rgba(127,127,127,.25)); }
.ctype input { display:none; }
.ctype span { font-size:.82rem; color: var(--primary-text-color); font-weight:600; }
.ctype.on { border-color: var(--primary-color, #03a9f4); color: var(--primary-color, #03a9f4); }
.opt { display:flex; gap:12px; align-items:flex-start; padding:11px 12px; border-radius:13px; cursor:pointer;
  background: var(--card-background-color, #fff); border:1.5px solid var(--divider-color, rgba(127,127,127,.25)); }
.opt.on { border-color: var(--primary-color, #03a9f4); }
.opt input { margin-top:2px; accent-color: var(--primary-color, #03a9f4); width:18px; height:18px; flex:none; }
.opt b { display:block; font-size:.9rem; }
.opt span { display:block; font-size:.77rem; color: var(--secondary-text-color); margin-top:2px; line-height:1.35; }
.check { display:flex; align-items:center; gap:8px; font-size:.85rem; cursor:pointer; }
.btnrow { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
.btn { border:none; cursor:pointer; font: inherit; font-weight:600; padding:10px 16px; border-radius:11px; display:inline-flex; align-items:center; gap:6px; }
.btn.sm { padding:7px 11px; font-size:.82rem; border-radius:9px; }
.btn.prim { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.btn.sec { background: var(--card-background-color, #fff); color: var(--primary-text-color); border:1px solid var(--divider-color, rgba(127,127,127,.3)); }
.btn.danger { background: rgba(239,68,68,.12); color: var(--error-color, #ef4444); }
.btn.danger.confirm { background: var(--error-color, #ef4444); color:#fff; }
.btn:disabled { opacity:.5; cursor:default; }
.note { font-size:.8rem; padding:9px 11px; border-radius:11px; margin-top:8px; background: rgba(3,169,244,.1); color: var(--primary-text-color); }
.note.ok { background: rgba(34,197,94,.13); }
.note.bad { background: rgba(239,68,68,.12); }
.chips { display:flex; flex-wrap:wrap; gap:6px; margin:6px 0 4px; }
.chip { font-size:.78rem; padding:5px 9px; border-radius:999px; background: var(--card-background-color, #fff); border:1px solid var(--divider-color, rgba(127,127,127,.3)); }
table { width:100%; border-collapse: collapse; font-size:.85rem; margin-top:10px; }
th { text-align:left; font-size:.72rem; color: var(--secondary-text-color); font-weight:600; padding:4px 6px; text-transform:uppercase; letter-spacing:.04em; }
td { padding:4px 6px; border-top:1px solid var(--divider-color, rgba(127,127,127,.18)); vertical-align:middle; }
td.t { white-space:nowrap; font-variant-numeric: tabular-nums; }
td input { padding:6px 8px; font-size:.85rem; max-width:120px; }
td.a { text-align:right; white-space:nowrap; }
tr.bad td { background: rgba(239,68,68,.08); }
.tag { font-size:.7rem; font-weight:700; padding:2px 7px; border-radius:999px; background: rgba(239,68,68,.15); color: var(--error-color, #ef4444); white-space:nowrap; }
.tag.auto { background: rgba(127,127,127,.18); color: var(--secondary-text-color); }
.tablewrap { max-height: 360px; overflow:auto; border-radius:10px; }
.bk { display:flex; align-items:center; gap:10px; padding:9px 10px; border-radius:12px; background: var(--card-background-color, #fff); margin-top:6px;
  border:1px solid var(--divider-color, rgba(127,127,127,.2)); }
.bk .bt { flex:1; min-width:0; }
.bk .bt b { font-size:.86rem; display:flex; gap:6px; align-items:center; }
.bk .bt span { font-size:.74rem; color: var(--secondary-text-color); }
h4.sub { margin:4px 0 6px; font-size:.88rem; display:flex; align-items:center; gap:6px; }
h4.sub.divided { margin-top:20px; padding-top:16px; border-top:1px solid var(--divider-color, rgba(127,127,127,.25)); }
.bkgrid { display:grid; grid-template-columns: repeat(4, 1fr); gap:10px; }
.bkgrid .s1 { grid-column: span 1; } .bkgrid .s2 { grid-column: span 2; } .bkgrid .s3 { grid-column: span 3; } .bkgrid .s4 { grid-column: 1 / -1; }
@media (max-width: 520px) { .bkgrid { grid-template-columns: 1fr 1fr; } .bkgrid .s3, .bkgrid .s2 { grid-column: 1 / -1; } }
.bk-status { display:flex; flex-direction:column; gap:4px; margin-top:12px; font-size:.8rem; color: var(--secondary-text-color); }
.bk-status span { display:flex; align-items:center; gap:6px; }
.bk-ok { color: #16a34a; } .bk-err { color: var(--error-color, #ef4444); }
.restore { margin-top:10px; padding:12px; border-radius:12px; border:1.5px solid var(--error-color, #ef4444); background: rgba(239,68,68,.06); }
.restore p { font-size:.8rem; margin:4px 0 0; color: var(--secondary-text-color); }
.df { display:flex; gap:10px; justify-content:flex-end; padding:14px 18px; border-top:1px solid var(--divider-color, rgba(127,127,127,.25)); align-items:center; }
.df .msg { flex:1; font-size:.8rem; color: var(--error-color, #ef4444); }
.ver { font-size:.72rem; color: var(--secondary-text-color); }
.spin { display:inline-block; width:14px; height:14px; border:2px solid currentColor; border-right-color:transparent; border-radius:50%; animation: rot .7s linear infinite; }
@keyframes rot { to { transform: rotate(360deg); } }
`;


/* ------------------------------------------------------------------ */
/*  Karte                                                              */
/* ------------------------------------------------------------------ */
class HaStromCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._period = "day";
    this._offset = 0;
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
    else this._updateLive();
    if (this._dialog) this._dialog.hass = hass;
    if (this._devDialog) this._devDialog.hass = hass;
  }

  _restLive() {
    const main = mainLiveW(this._hass, this._settings || {}, this._mainDefs());
    if (main === null) return null;
    const devs = (this._settings.devices || []).filter((d) => d.entity_id).map((d) => deviceLiveW(this._hass, d));
    if (devs.some((v) => v === null)) return null;
    return Math.max(0, main - devs.reduce((a, b) => a + b, 0));
  }

  /* Nur die Live-Werte austauschen – bei jeder Zustandsänderung */
  _updateLive() {
    const root = this.shadowRoot;
    if (!root || !this._settings) return;
    const main = root.querySelector('[data-live="main"]');
    if (main) {
      const v = mainLiveW(this._hass, this._settings, this._mainDefs());
      if (v !== null) main.textContent = fmtW(v);
    }
    const phs = (this._settings.main_power_sensors || []).filter((x) => x.entity_id);
    for (const el of root.querySelectorAll("[data-live-ph]")) {
      const v = phaseLiveW(this._hass, phs[Number(el.dataset.livePh)]);
      if (v !== null) el.textContent = fmtW(v);
    }
    for (const el of root.querySelectorAll("[data-live-dev]")) {
      const dv = (this._settings.devices || []).find((d) => d.entity_id === el.dataset.liveDev);
      const v = dv ? deviceLiveW(this._hass, dv) : null;
      if (v === null) continue;
      el.querySelector("span").textContent = fmtW(v);
      el.classList.toggle("on", v >= 2);
    }
    const rest = root.querySelector('[data-live="rest"]');
    if (rest) {
      const v = this._restLive();
      if (v !== null) { rest.querySelector("span").textContent = fmtW(v); rest.classList.toggle("on", v >= 2); }
    }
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
      this._prefs = await loadEnergyPrefs(this._hass);
    } catch (e) {
      this._backend = false;
      try { this._settings = JSON.parse(localStorage.getItem("ha-strom-settings")); } catch (_) { /* leer */ }
      this._settings = this._settings || { title: "Stromverbrauch", main_sensors: [], devices: [], price_ct: 35, base_fee_month: 0 };
    }
  }

  async _load() {
    if (!this._hass || !this._settings) return;
    const range = buildRange(this._period, this._custom, this._offset);
    this._loading = true;
    this._render();
    const token = (this._token = Symbol());
    try {
      if (this._settings.total_source === "energy" && (!this._prefsAt || Date.now() - this._prefsAt > 300000)) {
        this._prefs = await loadEnergyPrefs(this._hass);
        this._prefsAt = Date.now();
      }
      const data = await loadEnergy(this._hass, this._settings, range, this._mainDefs());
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
    this.shadowRoot.addEventListener("keydown", (ev) => {
      const el = ev.target?.closest?.(".dev.click");
      if (el && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); this._openDevice(el.dataset.dev); }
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
      if (el.dataset.period !== this._period) this._offset = 0;
      this._period = el.dataset.period;
      this._load();
    } else if (a === "prev" || a === "next") {
      this._offset = Math.min(0, this._offset + (a === "next" ? 1 : -1));
      this._data = null;
      this._load();
    } else if (a === "apply") {
      this._load();
    } else if (a === "settings") {
      this._openSettings();
    } else if (a === "meterdlg") {
      this._openMeter();
    } else if (a === "anomalies") {
      this._openSettings("values", this._data?.anomalies);
    } else if (a === "refresh") {
      this._load();
    } else if (a === "device") {
      this._openDevice(el.dataset.dev);
    }
  }

  _mainDefs() {
    return mainDefsFor(this._hass, this._settings || {}, this._prefs);
  }

  _periodWord() {
    if (this._period === "day") return { share: this._offset === 0 ? "von heute" : "am Tag", kwh: "heute" };
    if (this._period === "month") return this._offset === 0 ? { share: "im Monat", kwh: "diesen Monat" } : { share: "im Monat", kwh: "im Monat" };
    if (this._period === "year") return { share: "im Jahr", kwh: "dieses Jahr" };
    return { share: "im Zeitraum", kwh: "im Zeitraum" };
  }

  _subtitle(range) {
    const now = new Date();
    if (this._period === "day") {
      const dl = range.start.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
      if (this._offset === 0) return "Heute · " + dl;
      if (this._offset === -1) return "Gestern · " + dl;
      return range.start.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }
    if (this._period === "month") {
      const m = range.start;
      return this._offset === 0 ? `Aktueller Monat · ${MONTHS_LONG[m.getMonth()]} ${m.getFullYear()}` : `${MONTHS_LONG[m.getMonth()]} ${m.getFullYear()}`;
    }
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
    const range = this._data?.range || buildRange(this._period, this._custom, this._offset);
    const d = this._data;
    const hasMain = this._mainDefs().length > 0;
    const hasDevs = (s.devices || []).some((x) => x.entity_id);

    const tabs = [
      ["day", "Heute"], ["month", "Monat"], ["year", "Jahr"], ["custom", svgIcon(P.cal, 19)],
    ].map(([k, l]) => `<button class="tab ${k === "custom" ? "icon" : ""} ${this._period === k ? "active" : ""}" data-action="period" data-period="${k}" ${k === "custom" ? `title="Zeitraum wählen" aria-label="Zeitraum wählen"` : ""}>${l}</button>`).join("");

    const custom = this._period === "custom" ? `
      <div class="custom">
        <label>Von<input type="date" data-custom="from" value="${this._custom.from}" max="${toDateInput(new Date())}"></label>
        <label>Bis<input type="date" data-custom="to" value="${this._custom.to}" max="${toDateInput(new Date())}"></label>
        <button class="btn" data-action="apply">Anzeigen</button>
      </div>` : "";

    let mnav = "";
    if (this._period === "month" || this._period === "day") {
      const isDay = this._period === "day";
      const m = buildRange(this._period, {}, this._offset).start;
      const tag = this._offset === 0 ? (isDay ? "heute" : "aktuell") : isDay && this._offset === -1 ? "gestern" : "";
      const label = isDay
        ? `<b>${m.toLocaleDateString("de-DE", { weekday: "long" })}</b> ${m.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: m.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined })}`
        : `<b>${MONTHS_LONG[m.getMonth()]}</b> ${m.getFullYear()}`;
      mnav = `<div class="mnav">
        <button class="mbtn" data-action="prev" title="${isDay ? "Vorheriger Tag" : "Vorheriger Monat"}">${svgIcon(P.chevronLeft, 22)}</button>
        <div class="mname">${label}${tag ? `<span class="mnow">${tag}</span>` : ""}</div>
        <button class="mbtn" data-action="next" title="${isDay ? "Nächster Tag" : "Nächster Monat"}" ${this._offset >= 0 ? "disabled" : ""}>${svgIcon(P.chevronRight, 22)}</button>
      </div>`;
    }

    let body = "";
    if (!hasMain && !hasDevs) {
      body = `<div class="empty">${svgIcon(P.info, 28)}<div style="margin-top:6px">Noch nichts eingestellt.<br>Wähle deinen Stromzähler, die Geräte und den Strompreis.</div>
        <button class="btn" data-action="settings">Einstellungen öffnen</button></div>`;
    } else {
      const an = d?.anomalies?.length || 0;
      const anHtml = an ? `<button class="anom" data-action="anomalies">${svgIcon(P.shield, 18)}<span><b>${an} unplausible${an === 1 ? "r" : ""} Messwert${an === 1 ? "" : "e"} ignoriert</b> – z. B. verdrehte Messsteckdose. Tippen zum Prüfen.</span></button>` : "";
      body = this._renderHero(d, range, price, hasMain) + anHtml + this._renderDevices(d, price, hasMain);
    }

    const backendHint = this._backend ? "" :
      `<div class="err">Die Integration „HA-Strom“ wurde nicht gefunden – Einstellungen werden nur in diesem Browser gespeichert. Bitte unter Einstellungen → Geräte &amp; Dienste hinzufügen.</div>`;

    this._wrap.innerHTML = `
      <header>
        <div class="badge">${svgIcon(P.bolt, 24)}</div>
        <div class="htext"><div class="title">${esc(s.title || "Stromverbrauch")}</div><div class="sub">${esc(this._subtitle(range))}</div></div>
        ${this._backend ? `<button class="iconbtn meterbtn" data-action="meterdlg" title="Stromzähler-Abgleich">${svgIcon(P.meter, 22)}</button>` : ""}
        <button class="iconbtn gear" data-action="settings" title="Einstellungen">${svgIcon(P.cog, 22)}</button>
      </header>
      <div class="tabs">${tabs}</div>
      ${custom}${mnav}
      ${backendHint}
      ${this._error ? `<div class="err">Fehler beim Laden: ${esc(this._error)}</div>` : ""}
      <div class="body ${this._loading && !d ? "loading" : ""}">${body}</div>
      <div class="foot"><span>${d ? `Stand ${new Date(d.loadedAt).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}` : "Lade …"}</span></div>
    `;
    this._fixChart();
  }

  /* Diagramm an die tatsächliche Breite anpassen (Schrift bleibt unverzerrt) */
  _fixChart() {
    const ch = this.shadowRoot.querySelector(".chart");
    if (!ch || !this._data) return;
    const w = Math.round(ch.clientWidth);
    if (w && Math.abs(w - (this._chartW || 0)) > 4) {
      this._chartW = w;
      const svg = ch.querySelector("svg");
      if (svg) svg.outerHTML = this._renderChart(this._data, this._mainDefs().length > 0);
    }
  }

  _renderHero(d, range, price, hasMain) {
    const total = hasMain ? (d?.main.total || 0) : (d?.devices.reduce((a, x) => a + x.total, 0) || 0);
    const fee = this._baseFee(range);
    const cost = total * price + fee;
    const live = mainLiveW(this._hass, this._settings, this._mainDefs());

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
      if (hasMain && d.main.gapTotal > 0.0005) {
        meta.push(d.main.firstMain && d.main.firstMain > range.start.getTime()
          ? `vor ${new Date(d.main.firstMain).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })} Uhr: Summe der Geräte (${fmtKwh(d.main.gapTotal)} kWh)`
          : `Summe der Geräte – Gesamtzähler hat hier noch keine Daten`);
      }
    }

    const phases = hasMain && d && d.phases.length > 1 ? (() => {
      const max = Math.max(...d.phases.map((p) => p.total), 0.0001);
      const phs = (this._settings.main_power_sensors || []).filter((x) => x.entity_id);
      const withLive = phs.length === d.phases.length;
      return `<div class="phases">${d.phases.map((p, i) => {
        const w = withLive ? phaseLiveW(this._hass, phs[i]) : null;
        return `
        <div class="phase"><div class="pl">${esc(p.label)}${withLive ? `<span class="pw" data-live-ph="${i}">${w === null ? "–" : fmtW(w)}</span>` : ""}</div><div class="pv">${fmtKwh(p.total)} <small style="opacity:.7;font-weight:500">kWh</small></div>
        <div class="pb"><i style="width:${(p.total / max) * 100}%"></i></div></div>`;
      }).join("")}</div>`;
    })() : "";

    return `
      <section class="hero">
        <div class="hrow">
          <div>
            <div class="hlabel">${svgIcon(P.home, 16)} ${hasMain ? (this._settings.total_source === "energy" ? "Netzbezug Wohnung" : "Gesamt Wohnung") : "Summe Geräte"}</div>
            <div class="big"><span class="v">${d ? fmtKwh(total) : "–"}</span><span class="u">kWh</span></div>
          </div>
          <div class="pills">
            <span class="pill cost">${d ? fmtEur(cost) : "–"}</span>
            ${live !== null ? `<span class="pill live"><span class="dot"></span><span><span data-live="main">${fmtW(live)}</span> jetzt</span></span>` : ""}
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
    const wide = this._lastW >= 900;
    const type = this._settings?.chart_type || "bar";
    const W = Math.max(260, this._chartW || (this._lastW - 64)), H = type === "pie" ? (wide ? 240 : 180) : wide ? 230 : 130, top = 6, bottom = 18;
    const ch = H - top - bottom;
    const devs = d.devices.filter((x) => x.entity_id);
    const totals = range.buckets.map((_, i) => {
      const devSum = devs.reduce((a, x) => a + x.series[i], 0);
      return hasMain ? Math.max(d.main.series[i], devSum) : devSum;
    });
    this._chartTotals = totals;
    if (type === "pie") return this._renderPie(d, hasMain, W, H);
    const max = Math.max(...totals, 0.001);
    const gutter = 52;
    const slot = (W - gutter) / n;
    const bw = Math.max(2, Math.min(slot * 0.62, wide ? 46 : 28));
    const now = Date.now();
    let cols = "";
    if (type === "line") cols = this._renderLine(d, devs, totals, { W, H, top, ch, slot, max, now: Date.now(), wide });
    else range.buckets.forEach((b, i) => {
      const x = i * slot + (slot - bw) / 2;
      const future = b.start > now;
      let y = top + ch;
      let segs = "";
      const total = totals[i];
      const scale = ch / max;
      // Stapel: größter Verbraucher unten, nach oben immer kleiner
      const parts = devs.filter((dv) => dv.series[i] > 0).map((dv) => ({ v: dv.series[i], color: dv.color || "#7c5cff" }));
      const devSum = parts.reduce((a, p) => a + p.v, 0);
      const rest = Math.max(0, total - devSum);
      if (rest > 0) parts.push({ v: rest, rest: true });
      parts.sort((a, b) => b.v - a.v);
      for (const part of parts) {
        const h = part.v * scale;
        y -= h;
        segs += part.rest
          ? `<rect class="bar rest" x="${x}" y="${y}" width="${bw}" height="${h}"/>`
          : `<rect class="bar" x="${x}" y="${y}" width="${bw}" height="${h}" fill="${esc(part.color)}"/>`;
      }
      const r = Math.min(4, bw / 2);
      const clipId = `c${i}`;
      const barH = top + ch - y;
      cols += `<g class="col" data-i="${i}">
        <rect class="bg" x="${i * slot}" y="0" width="${slot}" height="${H - bottom}" fill="transparent" rx="6"/>
        ${future || total <= 0 ? `<rect x="${x}" y="${top + ch - 3}" width="${bw}" height="3" rx="1.5" class="ph" style="fill-opacity:${future ? ".12" : ".25"}"/>` :
          `<clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${bw}" height="${barH}" rx="${r}"/></clipPath><g clip-path="url(#${clipId})">${segs}</g>`}
      </g>`;
    });
    // Achsenbeschriftung
    let labels = "";
    const lab = (i, t) => `<text x="${i * slot + slot / 2}" y="${H - 4}" text-anchor="middle" font-size="11" class="ax">${t}</text>`;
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
      return `<line x1="0" x2="${W - gutter + 4}" y1="${y}" y2="${y}" class="gl" stroke-dasharray="3 4"/>
        <text x="${W}" y="${y + 3.5}" text-anchor="end" font-size="10" class="ax" opacity=".8">${fmtKwh(max * f)} kWh</text>`;
    }).join("");
    return `<svg viewBox="0 0 ${W} ${H}" style="height:${H}px">${grid}${cols}${labels}</svg>`;
  }

  /* Liniendiagramm: Gesamt als Linie mit Fläche, dazu die größten Geräte */
  _renderLine(d, devs, totals, g) {
    const { H, top, ch, slot, max, now, wide } = g;
    const buckets = d.range.buckets;
    const cx = (i) => i * slot + slot / 2;
    const cy = (v) => top + ch - (v / max) * ch;
    const upto = buckets.filter((b) => b.start <= now).length; // vergangene + aktuelle
    let out = "";
    // Trefferflächen für den Tooltip
    buckets.forEach((b, i) => {
      out += `<g class="col" data-i="${i}"><rect class="bg" x="${i * slot}" y="0" width="${slot}" height="${H - 18}" fill="transparent" rx="6"/></g>`;
    });
    if (upto < 1) return out;
    const pts = (arr) => arr.slice(0, upto).map((v, i) => `${cx(i).toFixed(1)},${cy(v).toFixed(1)}`);
    const path = (arr) => {
      const p = pts(arr);
      return p.length === 1 ? `M${p[0]} l0.01,0` : `M${p.join(" L")}`;
    };
    // größte Geräte als dünne Linien
    const topDevs = [...devs].filter((x) => x.total > 0).sort((a, b) => b.total - a.total).slice(0, 6);
    for (const dv of topDevs) {
      out += `<path d="${path(dv.series)}" fill="none" stroke="${esc(dv.color || "#7c5cff")}" stroke-width="${wide ? 2 : 1.6}" stroke-linejoin="round" stroke-linecap="round" opacity=".9" pointer-events="none"/>`;
    }
    // Gesamt mit Fläche
    const tp = pts(totals);
    const base = (top + ch).toFixed(1);
    const area = `M${cx(0).toFixed(1)},${base} L${tp.join(" L")} L${cx(upto - 1).toFixed(1)},${base} Z`;
    out = `<defs><linearGradient id="hsArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59e0b" stop-opacity=".28"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></linearGradient></defs>
      <path d="${area}" fill="url(#hsArea)" pointer-events="none"/>` + out
      + `<path d="${path(totals)}" fill="none" stroke="#f59e0b" stroke-width="${wide ? 3 : 2.4}" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>`;
    if (upto <= 40) out += tp.map((p) => { const [x, y] = p.split(","); return `<circle cx="${x}" cy="${y}" r="${wide ? 3.2 : 2.4}" fill="var(--card-background-color, #fff)" stroke="#f59e0b" stroke-width="1.6" pointer-events="none"/>`; }).join("");
    return out;
  }

  /* Tortendiagramm (Ring): Anteile im gewählten Zeitraum */
  _renderPie(d, hasMain, W, H) {
    const devs = d.devices.filter((x) => x.entity_id && x.total > 0).map((x) => ({ name: x.name || x.entity_id, color: x.color || "#7c5cff", v: x.total }));
    const total = hasMain ? d.main.total : devs.reduce((a, x) => a + x.v, 0);
    if (hasMain) {
      const rest = Math.max(0, total - devs.reduce((a, x) => a + x.v, 0));
      if (rest > 0.0005) devs.push({ name: "Sonstige", rest: true, v: rest });
    }
    const items = devs.sort((a, b) => b.v - a.v);
    this._pieItems = items;
    const sum = items.reduce((a, x) => a + x.v, 0);
    const R = H / 2 - 6, r = R * 0.6;
    const legendW = Math.min(320, Math.max(140, W - 2 * R - 36));
    const groupW = 2 * R + 28 + legendW;
    const cx = Math.max(4, (W - groupW) / 2) + R, cy = H / 2;
    if (sum <= 0) return `<svg viewBox="0 0 ${W} ${H}" style="height:${H}px"><circle cx="${cx}" cy="${cy}" r="${(R + r) / 2}" fill="none" class="gl" stroke-width="${R - r}"/>
      <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" class="ax">keine Daten</text></svg>`;
    const pt = (a, rad) => `${(cx + rad * Math.sin(a)).toFixed(2)},${(cy - rad * Math.cos(a)).toFixed(2)}`;
    let a0 = 0, segs = "";
    items.forEach((it, k) => {
      const frac = it.v / sum;
      const a1 = a0 + frac * Math.PI * 2;
      const gap = items.length > 1 ? Math.min(0.012, frac * 0.3) : 0;
      const s0 = a0 + gap, s1 = Math.max(s0 + 0.0001, a1 - gap);
      const large = s1 - s0 > Math.PI ? 1 : 0;
      const fill = it.rest ? "" : `fill="${esc(it.color)}"`;
      const cls = it.rest ? "pseg rest" : "pseg";
      segs += frac >= 0.9999
        ? `<path class="${cls}" data-k="${k}" ${fill} fill-rule="evenodd" d="M${cx - R},${cy} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0 M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0"/>`
        : `<path class="${cls}" data-k="${k}" ${fill} d="M${pt(s0, R)} A${R},${R} 0 ${large},1 ${pt(s1, R)} L${pt(s1, r)} A${r},${r} 0 ${large},0 ${pt(s0, r)} Z"/>`;
      a0 = a1;
    });
    const center = `<text x="${cx}" y="${cy + 2}" text-anchor="middle" font-size="${H > 200 ? 26 : 20}" font-weight="750" class="pc">${fmtKwh(total)}</text>
      <text x="${cx}" y="${cy + (H > 200 ? 22 : 18)}" text-anchor="middle" font-size="11" class="ax">kWh</text>`;
    // Legende
    const lx = cx + R + 28, rowH = H > 200 ? 22 : 18, px = Math.min(W - 4, lx + legendW);
    const maxRows = Math.max(1, Math.floor((H - 8) / rowH));
    const shown = items.length > maxRows ? items.slice(0, maxRows - 1) : items;
    const ly0 = cy - ((shown.length + (items.length > shown.length ? 1 : 0)) * rowH) / 2 + rowH / 2;
    const nameW = Math.max(60, px - lx - 70);
    let legend = shown.map((it, k) => {
      const y = ly0 + k * rowH;
      const pct = (it.v / sum) * 100;
      const name = it.name.length * 6.4 > nameW ? it.name.slice(0, Math.max(4, Math.floor(nameW / 6.4) - 1)) + "…" : it.name;
      return `<g class="pseg" data-k="${k}"><rect x="${lx - 4}" y="${y - rowH / 2}" width="${px - lx + 8}" height="${rowH}" rx="5" fill="transparent" class="lrow"/><rect x="${lx}" y="${y - 5.5}" width="11" height="11" rx="3" ${it.rest ? `class="rest"` : `fill="${esc(it.color)}"`}/>
        <text x="${lx + 18}" y="${y + 4}" font-size="12" class="pl">${esc(name)}</text>
        <text x="${px}" y="${y + 4}" font-size="12" text-anchor="end" class="ax">${fmtNum(pct, pct < 10 ? 1 : 0)} %</text></g>`;
    }).join("");
    if (items.length > shown.length) legend += `<text x="${lx + 18}" y="${ly0 + shown.length * rowH + 4}" font-size="11" class="ax">+ ${items.length - shown.length} weitere</text>`;
    return `<svg class="pie" viewBox="0 0 ${W} ${H}" style="height:${H}px">${segs}${center}${legend}</svg>`;
  }

  _bucketLabel(range, i) {
    const dt = new Date(range.buckets[i].start);
    if (range.step === "hour") return `${dt.toLocaleDateString("de-DE", { day: "numeric", month: "short" })} · ${pad(dt.getHours())}:00–${pad((dt.getHours() + 1) % 24)}:00`;
    if (range.step === "day") return dt.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "long" });
    return `${MONTHS_LONG[dt.getMonth()]} ${dt.getFullYear()}`;
  }

  _onHover(ev) {
    const seg = ev.target?.closest?.(".pseg");
    if (seg && this._pieItems && this._data) return this._pieTip(seg);
    const col = ev.target?.closest?.(".col");
    const tip = this.shadowRoot.querySelector(".tip");
    if (!col || !tip || !this._data) return this._hideTip();
    const i = Number(col.dataset.i);
    const d = this._data;
    const hasMain = this._mainDefs().length > 0;
    const price = (Number(this._settings.price_ct) || 0) / 100;
    const total = this._chartTotals?.[i] || 0;
    const items = d.devices.filter((x) => x.entity_id && x.series[i] >= 0.005).map((x) => ({ name: x.name, color: x.color, v: x.series[i] }));
    if (hasMain) {
      const rest = Math.max(0, total - d.devices.reduce((a, x) => a + x.series[i], 0));
      if (rest >= 0.005) items.push({ name: "Sonstige", rest: true, v: rest });
    }
    items.sort((a, b) => b.v - a.v);
    const shown = items.slice(0, 7);
    const more = items.length - shown.length;
    const rows = shown.map((x) => `<div class="tr"><span><i class="${x.rest ? "r" : ""}" style="${x.rest ? "" : `background:${esc(x.color)}`}"></i>${esc(x.name)}</span><span>${fmtKwh(x.v)} kWh</span></div>`).join("")
      + (more > 0 ? `<div class="tr more">+ ${more} weitere</div>` : "");
    tip.innerHTML = `<div class="th">${esc(this._bucketLabel(d.range, i))}</div>
      <div class="tr tt"><span>${hasMain ? (d.main.gap?.[i] > 0.0005 ? (d.main.gap[i] >= total - 0.0005 ? "Summe Geräte" : "Gesamt (teils Geräte)") : "Gesamt") : "Summe"}</span><span>${fmtKwh(total)} kWh · ${fmtEur(total * price)}</span></div>${rows}`;
    const chart = this.shadowRoot.querySelector(".chart");
    const cr = chart.getBoundingClientRect();
    const br = col.getBoundingClientRect();
    tip.style.display = "block";
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const colL = br.left - cr.left, colR = br.right - cr.left;
    // rechts neben den Balken, bei wenig Platz links davon
    let left = colR + 8;
    if (left + tw > cr.width) left = colL - tw - 8;
    left = Math.max(0, Math.min(cr.width - tw, left));
    tip.style.left = `${left}px`;
    tip.style.top = `${Math.min(0, cr.height - th)}px`;
  }
  _pieTip(seg) {
    const tip = this.shadowRoot.querySelector(".tip");
    const it = this._pieItems[Number(seg.dataset.k)];
    if (!tip || !it) return;
    const sum = this._pieItems.reduce((a, x) => a + x.v, 0);
    const price = (Number(this._settings.price_ct) || 0) / 100;
    tip.innerHTML = `<div class="th"><i class="${it.rest ? "r" : ""}" style="${it.rest ? "" : `background:${esc(it.color)}`};margin-right:6px"></i>${esc(it.name)}</div>
      <div class="tr"><span>${fmtNum((it.v / sum) * 100, 1)} % Anteil</span><span><b>${fmtKwh(it.v)} kWh</b> · ${fmtEur(it.v * price)}</span></div>`;
    const svg = seg.closest("svg");
    svg.classList.add("focus");
    svg.querySelectorAll(".pseg").forEach((e) => e.classList.toggle("hl", e.dataset.k === seg.dataset.k));
    const chart = this.shadowRoot.querySelector(".chart");
    const cr = chart.getBoundingClientRect(), br = seg.getBoundingClientRect();
    tip.style.display = "block";
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = br.left - cr.left + br.width / 2 - tw / 2;
    left = Math.max(0, Math.min(cr.width - tw, left));
    let top = br.top - cr.top - th - 6;
    if (top < -6) top = br.bottom - cr.top + 6;
    tip.style.left = `${left}px`;
    tip.style.top = `${Math.min(top, cr.height - th)}px`;
  }

  _hideTip() {
    const tip = this.shadowRoot?.querySelector(".tip");
    if (tip) tip.style.display = "none";
    const svg = this.shadowRoot?.querySelector("svg.pie.focus");
    if (svg) { svg.classList.remove("focus"); svg.querySelectorAll(".hl").forEach((e) => e.classList.remove("hl")); }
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
      const pid = x.entity_id;
      const w = deviceLiveW(this._hass, x);
      const color = x.color || "#7c5cff";
      return `<div class="dev click" data-action="device" data-dev="${esc(x.id || x.entity_id)}" role="button" tabindex="0" title="Details zu ${esc(x.name || x.entity_id)}">
        <div class="dicon" style="background:${esc(color)}22;color:${esc(color)}"><ha-icon icon="${esc(deviceIcon(x))}"></ha-icon></div>
        <div class="dmid">
          <div class="dname">${esc(x.name || x.entity_id)}</div>
          <div class="dsub"><span>${fmtNum(share, share < 10 ? 1 : 0)} % ${this._periodWord().share}${x.sensorCount > 1 ? ` · ${x.sensorCount} Sensoren` : ""}</span></div>
          <div class="dbar"><i style="width:${(x.total / max) * 100}%;background:${esc(color)};opacity:.75"></i></div>
        </div>
        <div class="dright"><div class="dkwh">${fmtKwh(x.total)} <small>kWh</small></div><div class="deur">${fmtEur(x.total * price)}</div>
          ${w !== null ? `<div class="lw ${w >= 2 ? "on" : ""}" data-live-dev="${esc(pid)}">${svgIcon(P.bolt, 12)}<span>${fmtW(w)}</span></div>` : ""}</div>
      </div>`;
    };
    let rest = "";
    if (hasMain) {
      const r = Math.max(0, total - devSum);
      const restLive = this._restLive();
      rest = `<div class="dev rest">
        <div class="dicon">${svgIcon(P.flash, 22)}</div>
        <div class="dmid"><div class="dname">Sonstige Verbraucher</div>
          <div class="dsub"><span>${fmtNum(total > 0 ? (r / total) * 100 : 0, 0)} % · nicht einzeln erfasst</span></div>
          <div class="dbar"><i style="width:${(r / max) * 100}%;background:rgba(127,127,127,.55)"></i></div></div>
        <div class="dright"><div class="dkwh">${fmtKwh(r)} <small>kWh</small></div><div class="deur">${fmtEur(r * price)}</div>
          ${restLive !== null ? `<div class="lw ${restLive >= 2 ? "on" : ""}" data-live="rest">${svgIcon(P.bolt, 12)}<span>${fmtW(restLive)}</span></div>` : ""}</div>
      </div>`;
    }
    return `<div class="sect"><h3>Geräte</h3>${hasMain ? `<span class="hint">${fmtNum(covered, 0)} % einzeln erfasst</span>` : ""}</div>
      <div class="devs">${sorted.map(row).join("")}${rest}</div>`;
  }

  _openDevice(key) {
    if (document.querySelector("ha-strom-device-dialog")) return;
    const dev = (this._settings?.devices || []).find((d) => (d.id || d.entity_id) === key);
    if (!dev) return;
    const dlg = document.createElement("ha-strom-device-dialog");
    dlg.hass = this._hass;
    dlg.settings = this._settings;
    dlg.device = dev;
    this._devDialog = dlg;
    dlg.onClose = () => { this._devDialog = null; };
    document.body.appendChild(dlg);
  }

  _openMeter() {
    if (document.querySelector("ha-strom-meter-dialog")) return;
    const dlg = document.createElement("ha-strom-meter-dialog");
    dlg.hass = this._hass;
    dlg.settings = this._settings;
    dlg.mainDefs = this._mainDefs();
    document.body.appendChild(dlg);
  }

  _openSettings(section, anomalies) {
    if (this._dialog) return;
    const dlg = document.createElement("ha-strom-settings-dialog");
    dlg.openSection = section;
    dlg.presetAnomalies = (anomalies || []).filter((x) => x.period !== "5minute");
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
    dlg.onRestored = (settings) => {
      this._settings = settings;
      this._load();
    };
    dlg.onClose = (dbChanged) => {
      this._dialog = null;
      if (dbChanged) setTimeout(() => this._load(), 800);
    };
    this._dialog = dlg;
    document.body.appendChild(dlg);
  }
}

/* ------------------------------------------------------------------ */
/*  Einstellungs-Dialog                                                */
/* ------------------------------------------------------------------ */
const DEFAULTS = {
  title: "Stromverbrauch", total_source: "meter", main_sensors: [], main_power_sensor: "",
  price_ct: 35, base_fee_month: 0, chart_type: "bar", fill_gaps: true, filter_enabled: true, max_device_kw: 3.7, max_main_kw: 15, devices: [],
};
const newId = () => "d" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
function normalizeSettings(s) {
  const o = { ...DEFAULTS, ...(s || {}) };
  o.main_sensors = (o.main_sensors || []).map((m) => ({ entity_id: m.entity_id || "", label: m.label || "" }));
  o.main_power_sensors = (o.main_power_sensors || []).map((m, i) => ({ entity_id: m.entity_id || "", label: m.label || `L${i + 1}`, invert: !!m.invert }));
  // alte Einstellung (ein einzelner Leistungssensor) übernehmen
  if (!o.main_power_sensors.length && o.main_power_sensor) o.main_power_sensors = [{ entity_id: o.main_power_sensor, label: "Gesamt", invert: false }];
  o.main_power_sensor = "";
  o.devices = (o.devices || []).map((d, i) => ({
    name: d.name || "", entity_id: d.entity_id || "", icon: d.icon && d.icon !== "mdi:power-plug" ? d.icon : "",
    color: d.color || PALETTE[i % PALETTE.length], invert: !!d.invert, max_kw: Number(d.max_kw) || 0, power_entity: d.power_entity || "",
    extra_sensors: (d.extra_sensors || []).map((x) => ({ entity_id: x.entity_id || "", power_entity: x.power_entity || "" })),
    id: d.id || newId(),
    sensor_log: (d.sensor_log || []).map((x) => ({ entity_id: x.entity_id, since: x.since || "", until: x.until || "" })),
  }));
  return o;
}

class HaStromSettingsDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._msg = "";
    this._open = new Set();
    this._mv = { entity: "", date: toDateInput(new Date()), rows: null, loading: false, note: null };
    this._scan = { days: 30, results: null, loading: false, note: null };
    this._bk = { cfg: null, draft: null, busy: null, note: null, restoreFile: null };
    this._confirm = null;
    this._dbChanged = false;
    this._prefs = undefined;
  }

  connectedCallback() {
    const ha = document.querySelector("home-assistant");
    if (ha) {
      const cs = getComputedStyle(ha);
      for (const v of ["--card-background-color", "--primary-text-color", "--secondary-text-color", "--secondary-background-color",
        "--divider-color", "--primary-color", "--error-color", "--warning-color", "--paper-font-body1_-_font-family"]) {
        const val = cs.getPropertyValue(v);
        if (val) this.style.setProperty(v, val.trim());
      }
    }
    this.settings = normalizeSettings(this.settings);
    this._orig = JSON.parse(JSON.stringify(this.settings));
    if (!this.settings.main_sensors.length) this.settings.main_sensors.push({ entity_id: "", label: "L1" });
    if (this.openSection) this._open.add(this.openSection);
    if (this.presetAnomalies?.length) this._scan.results = this.presetAnomalies.map((a) => ({ ...a }));
    this.shadowRoot.addEventListener("click", (e) => this._onClick(e));
    this.shadowRoot.addEventListener("input", (e) => this._onInput(e));
    this.shadowRoot.addEventListener("change", (e) => this._onInput(e, true));
    this.shadowRoot.addEventListener("toggle", (e) => {
      const sec = e.target?.dataset?.sec;
      if (!sec) return;
      if (e.target.open) {
        this._open.add(sec);
      } else this._open.delete(sec);
    }, true);
    this._keyHandler = (e) => { if (e.key === "Escape") this._close(); };
    window.addEventListener("keydown", this._keyHandler);
    loadEnergyPrefs(this.hass).then((p) => { this._prefs = p; this._render(); });
    if (this.backend && this.hass?.user?.is_admin) {
      this.hass.callWS({ type: "ha_strom/backup/get" }).then((r) => { this._bk.cfg = r.backup; this._render(); }).catch(() => {});
    }
    this._render();
  }
  disconnectedCallback() { window.removeEventListener("keydown", this._keyHandler); }

  _close() {
    this.remove();
    this.onClose && this.onClose(this._dbChanged);
  }

  /* ---------- Bausteine ---------- */
  _renderIconPicker(d, i) {
    const cur = d.icon || "";
    const auto = deviceIcon({ ...d, icon: "" });
    return `<div class="picker">
      <div class="pkhead"><b>Symbol wählen</b>
        <button class="pkauto ${!cur ? "on" : ""}" data-act="pick-icon" data-i="${i}" data-icon=""><ha-icon icon="${esc(auto)}"></ha-icon>Automatisch</button></div>
      ${ICON_CATALOG.map(([group, icons]) => `<div class="pkgrp">${esc(group)}</div><div class="pkgrid">
        ${icons.map(([ic, label]) => `<button class="pk ${cur === ic ? "on" : ""}" data-act="pick-icon" data-i="${i}" data-icon="${ic}" title="${esc(label)}"><ha-icon icon="${ic}"></ha-icon><span>${esc(label)}</span></button>`).join("")}
      </div>`).join("")}
    </div>`;
  }

  _powerSelect(value, path, autoId, autoText) {
    const list = candidateSensors(this.hass).filter((x) => x.kind === "power");
    const known = list.some((x) => x.id === value);
    const autoLabel = autoText || (autoId ? `Automatisch: ${friendly(this.hass, autoId)}` : "Automatisch – nichts gefunden");
    return `<select class="sel" data-path="${path}">
      <option value="" ${!value ? "selected" : ""}>${esc(autoLabel)}</option>
      ${value && !known ? `<option value="${esc(value)}" selected>${esc(friendly(this.hass, value))}</option>` : ""}
      ${list.map((x) => `<option value="${esc(x.id)}" ${x.id === value ? "selected" : ""}>${esc(x.name)} · ${esc(x.unit)}</option>`).join("")}
    </select>`;
  }

  _sensorSelect(value, path, onlyPower = false) {
    const list = candidateSensors(this.hass).filter((x) => !onlyPower || x.kind === "power");
    const energy = list.filter((x) => x.kind === "energy");
    const power = list.filter((x) => x.kind === "power");
    const opt = (x) => `<option value="${esc(x.id)}" ${x.id === value ? "selected" : ""}>${esc(x.name)} · ${esc(x.unit)}${x.hasStats ? "" : " ⚠"}</option>`;
    const known = list.some((x) => x.id === value);
    return `<select class="sel" data-path="${path}">
      <option value="" ${!value ? "selected" : ""}>${onlyPower ? "– Leistungssensor wählen –" : "– Sensor wählen –"}</option>
      ${value && !known ? `<option value="${esc(value)}" selected>${esc(friendly(this.hass, value))}</option>` : ""}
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
  _section(key, icon, color, title, sub, content) {
    return `<details class="sec" data-sec="${key}" ${this._open.has(key) ? "open" : ""}>
      <summary><div class="si">${svgIcon(icon, 19)}</div>
        <div class="st"><b>${title}</b><span>${sub}</span></div><span class="chev">${svgIcon(P.chevron, 22)}</span></summary>
      <div class="sc">${content}</div></details>`;
  }
  _note(n) {
    return n ? `<div class="note ${n.type || ""}">${esc(n.text)}</div>` : "";
  }
  _confirmBtn(key, label, cls = "danger sm") {
    const on = this._confirm === key;
    return `<button class="btn ${cls} ${on ? "confirm" : ""}" data-act="confirm" data-key="${esc(key)}">${on ? "Wirklich?" : label}</button>`;
  }

  /* Alle für Messwerte infrage kommenden Sensoren */
  _valueSensors() {
    const s = this.settings;
    const out = [];
    const add = (id, name, isDevice, extra = {}) => { if (id && !out.some((x) => x.entity_id === id)) out.push({ entity_id: id, name, isDevice, ...extra }); };
    for (const m of mainDefsFor(this.hass, s, this._prefs)) add(m.entity_id, `${m.label ? m.label + " · " : ""}${friendly(this.hass, m.entity_id)}`, false);
    for (const d of deviceSensorDefs(s)) add(d.entity_id, d.sensorName || friendly(this.hass, d.entity_id), true, { invert: d.invert, max_kw: d.max_kw });
    return out;
  }

  /* ---------- Rendering ---------- */
  _render() {
    const s = this.settings;
    const scroll = this.shadowRoot.querySelector(".body")?.scrollTop || 0;
    const focusPath = this.shadowRoot.activeElement?.dataset?.path;

    // Allgemein
    const general = `
      <div class="grid2">
        <label class="f">Titel der Karte<input data-path="title" value="${esc(s.title)}"></label>
        <label class="f">Strompreis<div class="suffix"><input type="number" step="0.01" min="0" data-path="price_ct" data-num="1" value="${esc(s.price_ct)}"><span>ct/kWh</span></div></label>
        <label class="f">Grundgebühr (optional)<div class="suffix"><input type="number" step="0.01" min="0" data-path="base_fee_month" data-num="1" value="${esc(s.base_fee_month)}"><span>€/Monat</span></div></label>
      </div>
      <div class="f" style="margin-top:12px">Diagramm oben
        <div class="ctypes">${[["bar", P.chartBar, "Balken"], ["line", P.chartLine, "Linie"], ["pie", P.chartDonut, "Torte"]].map(([k, ic, l]) => `
          <label class="ctype ${(s.chart_type || "bar") === k ? "on" : ""}"><input type="radio" name="ctype" data-path="chart_type" value="${k}" ${(s.chart_type || "bar") === k ? "checked" : ""}>${svgIcon(ic, 26)}<span>${l}</span></label>`).join("")}
        </div></div>`;

    // Quelle Gesamtverbrauch
    const gridIds = prefsGridSensors(this._prefs);
    const opt = (key, title, text) => `<label class="opt ${s.total_source === key ? "on" : ""}">
      <input type="radio" name="src" data-path="total_source" value="${key}" ${s.total_source === key ? "checked" : ""}>
      <div><b>${title}</b><span>${text}</span></div></label>`;
    let srcDetail = "";
    if (s.total_source === "meter") {
      srcDetail = `<p class="desc">Der Zähler in deiner Verteilung. Bei 3 Phasen L1, L2 und L3 einzeln hinzufügen – sie werden addiert. Hast du einen Gesamt-Sensor, reicht dieser allein.</p>
        ${s.main_sensors.map((m, i) => `
          <div class="item main">
            <input data-path="main_sensors.${i}.label" placeholder="L${i + 1}" value="${esc(m.label)}">
            ${this._sensorSelect(m.entity_id, `main_sensors.${i}.entity_id`)}
            <button class="iconbtn del" data-act="del-main" data-i="${i}" title="Entfernen">${svgIcon(P.del)}</button>
            ${this._warn(m.entity_id)}
          </div>`).join("")}
        <button class="add" data-act="add-main">${svgIcon(P.plus, 18)} Phase / Sensor hinzufügen</button>
        <label class="check" style="margin-top:12px"><input type="checkbox" data-path="fill_gaps" data-bool="1" ${s.fill_gaps !== false ? "checked" : ""}> Wo der Zähler (noch) keine Daten hat, z. B. vor dem Einbau, die Summe der Geräte verwenden</label>
        <div class="btnrow"><button class="btn sec sm" data-act="import-grid" ${gridIds.length ? "" : "disabled"}>${svgIcon(P.download, 16)} Zähler aus Energie-Dashboard importieren</button></div>`;
    } else if (s.total_source === "energy") {
      srcDetail = gridIds.length
        ? `<p class="desc">Diese Netzbezug-Zähler sind im Energie-Dashboard hinterlegt und werden automatisch verwendet – Änderungen dort wirken sich direkt hier aus:</p>
           <div class="chips">${gridIds.map((id) => `<span class="chip">${esc(friendly(this.hass, id))}</span>`).join("")}</div>`
        : `<div class="note bad">${this._prefs === undefined ? "Energie-Dashboard wird gelesen …" : "Im Energie-Dashboard ist kein Netzbezug hinterlegt (Einstellungen → Dashboards → Energie)."}</div>`;
    } else {
      srcDetail = `<p class="desc">Der Gesamtverbrauch ist die Summe aller unten eingetragenen Geräte. Ideal, wenn du keinen Gesamtzähler hast. „Sonstige Verbraucher“ und die Phasen-Anzeige entfallen dann.</p>`;
    }
    const mdefs = mainDefsFor(this.hass, s, this._prefs);
    const autoMain = (() => {
      if (s.total_source === "devices") return "Automatisch: Summe der Geräte";
      const ids = mdefs.map((m) => findPowerSensor(this.hass, m.entity_id));
      if (!ids.length || ids.some((x) => !x)) return "Automatisch – nichts gefunden";
      return `Automatisch: ${ids.length > 1 ? `Summe aus ${ids.length} Sensoren` : friendly(this.hass, ids[0])}`;
    })();
    const phs = s.main_power_sensors;
    const livePrev = phs.filter((x) => x.entity_id).map((x) => ({ l: x.label, v: phaseLiveW(this.hass, x) }));
    const liveSum = livePrev.filter((x) => x.v !== null).reduce((a, x) => a + x.v, 0);
    const powerSel = s.total_source === "devices" ? `<p class="desc" style="margin-top:12px">Live-Leistung: Summe der Geräte.</p>` : `
      <h4 class="sub divided">${svgIcon(P.flash, 18)}Live-Leistung der Wohnung (W)</h4>
      <p class="desc">Die Leistungssensoren deines Zählers, z. B. beim Meross 3-Phasen-Zähler L1, L2 und L3 einzeln. Auf der Startseite steht die Summe. Bleibt die Liste leer, wird automatisch gesucht (${esc(autoMain.replace(/^Automatisch: ?/, ""))}).</p>
      ${phs.map((x, i) => `
        <div class="item main">
          <input data-path="main_power_sensors.${i}.label" placeholder="L${i + 1}" value="${esc(x.label)}">
          ${this._sensorSelect(x.entity_id, `main_power_sensors.${i}.entity_id`, true)}
          <button class="iconbtn del" data-act="del-pw" data-i="${i}" title="Entfernen">${svgIcon(P.del)}</button>
          <div class="row3"><label class="check"><input type="checkbox" data-path="main_power_sensors.${i}.invert" data-bool="1" ${x.invert ? "checked" : ""}> Werte umkehren (Stromwandler verdreht)</label>
            ${x.entity_id ? `<span>jetzt: <b>${(() => { const v = phaseLiveW(this.hass, x); return v === null ? "nicht verfügbar" : fmtW(v); })()}</b></span>` : ""}</div>
        </div>`).join("")}
      <div class="btnrow" style="margin-top:0">
        <button class="add" data-act="add-pw" style="flex:1">${svgIcon(P.plus, 18)} Phase / Leistungssensor hinzufügen</button>
        ${!phs.length ? `<button class="btn sec sm" data-act="add-pw3">L1–L3 anlegen</button>` : ""}
      </div>
      ${livePrev.length ? `<div class="note ok">Summe jetzt: <b>${fmtW(liveSum)}</b>${livePrev.length > 1 ? ` (${livePrev.map((x) => `${esc(x.l || "?")} ${x.v === null ? "–" : fmtW(x.v)}`).join(" · ")})` : ""}</div>` : ""}`;
    const srcNames = { meter: "Gesamtzähler", devices: "Summe der Geräte", energy: "Energie-Dashboard" };
    const source = `<div class="opts">
        ${opt("meter", "Gesamtzähler (Verteilung)", "Eigener Stromzähler, z. B. 3-phasig in der Verteilung.")}
        ${opt("devices", "Summe der einzelnen Geräte", "Wenn kein Gesamtzähler vorhanden ist.")}
        ${opt("energy", "Energie-Dashboard von Home Assistant", "Den „normalen“ Stromzähler aus Einstellungen → Energie direkt mitbenutzen.")}
      </div>${srcDetail}${powerSel}`;

    // Geräte
    const devHtml = s.devices.map((d, i) => `
      <div class="item dev">
        <button class="ic" data-act="icon-pick" data-i="${i}" title="Symbol wählen" style="background:${esc(d.color)}"><ha-icon icon="${esc(deviceIcon(d))}"></ha-icon><span class="icedit">${svgIcon(P.pencil, 11)}</span></button>
        <input data-path="devices.${i}.name" placeholder="Name, z. B. Fernseher" value="${esc(d.name)}">
        <button class="iconbtn del" data-act="del-dev" data-i="${i}" title="Entfernen">${svgIcon(P.del)}</button>
        <div class="row2">
          ${this._sensorSelect(d.entity_id, `devices.${i}.entity_id`)}
          <input data-path="devices.${i}.icon" list="icons" placeholder="Automatisch (${esc(deviceIcon({ ...d, icon: "" }).replace("mdi:", ""))})" value="${esc(d.icon)}">
          <input type="color" data-path="devices.${i}.color" value="${esc(d.color)}" title="Farbe">
        </div>
        ${this._iconPick === i ? this._renderIconPicker(d, i) : ""}
        <label class="f row2b">${(d.extra_sensors || []).length ? "Live-Leistung Sensor 1 (W)" : "Live-Leistung (W)"}${this._powerSelect(d.power_entity || "", `devices.${i}.power_entity`, d.entity_id ? findPowerSensor(this.hass, d.entity_id) : null)}</label>
        ${(d.extra_sensors || []).map((x, k) => `
          <div class="xs">
            <div class="xsh"><b>Sensor ${k + 2}</b><span>wird zu „${esc(d.name || "Gerät")}“ dazugezählt</span>
              <button class="iconbtn sm del" data-act="del-xs" data-i="${i}" data-k="${k}" title="Sensor entfernen">${svgIcon(P.del, 18)}</button></div>
            <div class="xsg">
              <label class="f">Energie / Verbrauch${this._sensorSelect(x.entity_id, `devices.${i}.extra_sensors.${k}.entity_id`)}</label>
              <label class="f">Live-Leistung (W)${this._powerSelect(x.power_entity || "", `devices.${i}.extra_sensors.${k}.power_entity`, x.entity_id ? findPowerSensor(this.hass, x.entity_id) : null)}</label>
            </div>
            ${this._warn(x.entity_id)}
          </div>`).join("")}
        <button class="addxs" data-act="add-xs" data-i="${i}">${svgIcon(P.plus, 16)} Weiteren Sensor für dieses Gerät (z. B. 2. Kanal)</button>
        ${(() => {
          const pc = this._pendingChange(d);
          const past = deviceLog(d).filter((e) => e.until);
          const lines = [];
          for (const id of pc.removed) lines.push(`„${esc(friendly(this.hass, id))}“ bleibt bis jetzt für dieses Gerät gespeichert.`);
          for (const id of pc.takenOver) lines.push(`„${esc(friendly(this.hass, id))}“ wurde bisher anders genutzt – er zählt hier erst ab jetzt.`);
          if (past.length) lines.push(`Frühere Sensoren: ${past.map((e) => `${esc(friendly(this.hass, e.entity_id))} (${e.since ? `${new Date(e.from).toLocaleDateString("de-DE")} – ` : "bis "}${new Date(e.to).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" })})`).join(", ")}`);
          return lines.length ? `<div class="hist">${svgIcon(P.info, 15)}<div>${lines.join("<br>")}</div></div>` : "";
        })()}
        <div class="row3">
          <label class="check"><input type="checkbox" data-path="devices.${i}.invert" data-bool="1" ${d.invert ? "checked" : ""}> Werte umkehren (Stecker verdreht)</label>
          <label class="check">Max.<div class="suffix"><input type="number" step="0.1" min="0" data-path="devices.${i}.max_kw" data-num="1" value="${d.max_kw || ""}" placeholder="${esc(s.max_device_kw)}"><span>kW</span></div></label>
        </div>
        ${this._warn(d.entity_id)}
      </div>`).join("");
    const prefDevs = prefsDevices(this._prefs);
    const devices = `<p class="desc">Einzelne Verbraucher mit eigenem Mess-Sensor, z. B. Fernseher an einer Messsteckdose. Energie-Sensoren (kWh) sind am genauesten; Leistungs-Sensoren (W) werden hochgerechnet.</p>
      ${devHtml}
      <button class="add" data-act="add-dev">${svgIcon(P.plus, 18)} Gerät hinzufügen</button>
      <div class="btnrow"><button class="btn sec sm" data-act="import-devs" ${prefDevs.length ? "" : "disabled"}>${svgIcon(P.download, 16)} Geräte aus Energie-Dashboard importieren${prefDevs.length ? ` (${prefDevs.length})` : ""}</button></div>`;

    // Schutz vor Fehlwerten
    const filter = `<p class="desc">Wird eine Messsteckdose falsch herum eingesteckt oder zurückgesetzt, entstehen riesige Minus- oder Pluswerte. HA-Strom erkennt solche Werte (negativ oder höher als physikalisch möglich) und lässt sie in der Karte automatisch weg. Dauerhaft beheben kannst du sie unter „Messwerte“.</p>
      <label class="check" style="margin-bottom:12px"><input type="checkbox" data-path="filter_enabled" data-bool="1" ${s.filter_enabled ? "checked" : ""}> Unplausible Werte automatisch ignorieren</label>
      <div class="grid2">
        <label class="f">Max. Leistung je Gerät<div class="suffix"><input type="number" step="0.1" min="0.1" data-path="max_device_kw" data-num="1" value="${esc(s.max_device_kw)}"><span>kW</span></div></label>
        <label class="f">Max. Leistung je Zähler/Phase<div class="suffix"><input type="number" step="0.5" min="0.5" data-path="max_main_kw" data-num="1" value="${esc(s.max_main_kw)}"><span>kW</span></div></label>
      </div>
      <p class="desc" style="margin-top:8px">Richtwerte: Schuko-Steckdose 3,7 kW · Phase mit 16 A ≈ 3,7 kW, mit 63 A ≈ 14,5 kW. Pro Gerät kann ein eigener Wert gesetzt werden.</p>`;

    // Messwerte
    const vs = this._valueSensors();
    if (!this._mv.entity && vs.length) this._mv.entity = vs[0].entity_id;
    const mvDef = vs.find((x) => x.entity_id === this._mv.entity);
    const isPower = this._mv.entity && sensorKind(this.hass, this._mv.entity) === "power";
    let mvTable = "";
    if (this._mv.loading) mvTable = `<div class="note"><span class="spin"></span> Lade Messwerte …</div>`;
    else if (this._mv.rows) {
      mvTable = this._mv.rows.length ? `<div class="tablewrap"><table><tr><th>Stunde</th><th>Wert (kWh)</th><th></th><th></th></tr>
        ${this._mv.rows.map((r, i) => {
          const c = mvDef ? checkValue({ ...s, filter_enabled: true }, mvDef, r.kwh, 1) : { bad: false };
          const h = new Date(r.start).getHours();
          return `<tr class="${c.bad ? "bad" : ""}"><td class="t">${pad(h)}:00–${pad((h + 1) % 24)}:00</td>
            <td><input type="number" step="0.001" data-mv="${i}" value="${Math.round(r.kwh * 1000) / 1000}" ${isPower ? "disabled" : ""}></td>
            <td>${c.bad ? `<span class="tag">${c.reason}</span>` : ""}</td>
            <td class="a">${isPower ? "" : `<button class="btn sec sm" data-act="mv-save" data-i="${i}" title="Wert speichern">${svgIcon(P.check, 16)}</button>
              ${this._confirmBtn(`mv-del:${i}`, svgIcon(P.del, 16))}`}</td></tr>`;
        }).join("")}</table></div>` : `<div class="note">Für diesen Tag gibt es keine Messwerte.</div>`;
    }
    const scan = this._scan;
    let scanHtml = "";
    if (scan.loading) scanHtml = `<div class="note"><span class="spin"></span> Suche Ausreißer …</div>`;
    else if (scan.results) {
      scanHtml = scan.results.length ? `
        <div class="btnrow" style="justify-content:space-between;align-items:center"><b style="font-size:.85rem">${scan.results.length === 1 ? "1 unplausibler Wert" : `${scan.results.length} unplausible Werte`} gefunden</b>
          ${this._confirmBtn("scan-fixall", "Alle auf 0 setzen", "danger sm")}</div>
        <div class="tablewrap"><table><tr><th>Sensor</th><th>Zeit</th><th>Wert</th><th></th></tr>
        ${scan.results.map((r, i) => {
          const d = new Date(r.start);
          const editable = sensorKind(this.hass, r.entity_id) === "energy" && r.period === "hour";
          return `<tr class="bad"><td>${esc(r.name)}</td><td class="t">${d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "2-digit" })} ${r.period === "day" ? "" : pad(d.getHours()) + ":" + pad(d.getMinutes())}</td>
            <td class="t">${fmtNum(r.kwh, 3)} kWh <span class="tag">${r.reason}</span></td>
            <td class="a">${r.fixed ? `<span class="tag auto">behoben</span>` : editable ? this._confirmBtn(`scan-fix:${i}`, "Auf 0") : `<span class="tag auto">nur ausgeblendet</span>`}</td></tr>`;
        }).join("")}</table></div>` : `<div class="note ok">Keine unplausiblen Werte gefunden. 👍</div>`;
    }
    const values = `<p class="desc">Einzelne Stundenwerte aus der Home-Assistant-Statistik ansehen, ändern oder löschen (auf 0 setzen). Änderungen werden direkt in der Datenbank gespeichert – genau wie unter Entwicklerwerkzeuge → Statistiken.</p>
      <div class="grid2">
        <label class="f">Sensor<select data-mvf="entity">${vs.map((x) => `<option value="${esc(x.entity_id)}" ${x.entity_id === this._mv.entity ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
        <label class="f">Tag<input type="date" data-mvf="date" value="${this._mv.date}" max="${toDateInput(new Date())}"></label>
      </div>
      <div class="btnrow"><button class="btn sec sm" data-act="mv-load" ${vs.length ? "" : "disabled"}>${svgIcon(P.table, 16)} Messwerte anzeigen</button></div>
      ${isPower ? `<div class="note">Leistungs-Sensoren (W) speichern Mittelwerte – diese kann Home Assistant nicht nachträglich ändern. Fehlwerte werden aber automatisch ausgeblendet.</div>` : ""}
      ${this._note(this._mv.note)}${mvTable}
      <h4 style="margin:18px 0 6px;font-size:.85rem">Ausreißer automatisch suchen</h4>
      <div class="btnrow" style="margin-top:0;align-items:center">
        <select data-scanf="days" style="width:auto">${[7, 30, 90].map((d) => `<option value="${d}" ${scan.days === d ? "selected" : ""}>letzte ${d} Tage</option>`).join("")}</select>
        <button class="btn sec sm" data-act="scan" ${vs.length ? "" : "disabled"}>${svgIcon(P.search, 16)} Jetzt suchen</button>
      </div>
      ${this._note(scan.note)}${scanHtml}`;

    // Sicherung & automatisches Backup (wie beim Kochbuch)
    const bk = this._bk;
    const cfg = bk.cfg || { enabled: false, host: "", port: 21, user: "", path: "/", tls: false, verify: false, freq: "daily", time: "03:00", keep: 14, last: null, has_password: false };
    const b = { ...cfg, ...(bk.draft || {}) };
    const last = cfg.last;
    const when = (ts) => new Date(ts).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" });
    let status = last
      ? (last.ok ? `<span class="bk-ok">${svgIcon(P.check, 16)}Letztes Backup am ${when(last.ts)} Uhr: ${esc(last.msg)}</span>`
                 : `<span class="bk-err">${svgIcon(P.alert, 16)}Letztes Backup am ${when(last.ts)} Uhr fehlgeschlagen: ${esc(last.msg)}</span>`)
      : `<span>Noch kein automatisches Backup durchgeführt.</span>`;
    if (cfg.enabled && cfg.host) status += `<span>Nächstes Backup: ${cfg.freq === "weekly" ? "montags" : "täglich"} um ${esc(cfg.time)} Uhr</span>`;
    const o = (v, cur, label) => `<option value="${v}" ${String(cur) === String(v) ? "selected" : ""}>${label}</option>`;
    const autoSum = cfg.enabled && cfg.host ? `Aktiv, ${cfg.freq === "weekly" ? "montags" : "täglich"} um ${esc(cfg.time)} Uhr${last && !last.ok ? " – letztes Backup fehlgeschlagen" : ""}` : "Aus";
    const busy = bk.busy;
    const restoreBox = bk.restoreFile ? `<div class="restore">
        <b>Sicherung einspielen</b>
        <p>„${esc(bk.restoreFile.name)}“ (${fmtNum(bk.restoreFile.size / 1024, 1)} KB). Alle aktuellen Einstellungen – Zähler, Geräte, Strompreis – werden durch die Sicherung ersetzt.</p>
        <div class="btnrow"><button class="btn sec sm" data-act="restore-cancel" ${busy ? "disabled" : ""}>Abbrechen</button>
          <button class="btn danger confirm sm" data-act="restore-go" ${busy ? "disabled" : ""}>${busy === "restore" ? `<span class="spin"></span> Wird eingespielt …` : "Einspielen"}</button></div></div>` : "";
    const backup = !this.backend ? `<div class="note bad">Für Sicherungen muss die Integration „HA-Strom“ unter Geräte &amp; Dienste eingerichtet sein.</div>` : !this.hass?.user?.is_admin ? `<p class="desc" style="margin:0">Sicherungen und das automatische Backup können nur Administratoren verwalten.</p>` : `
      <h4 class="sub">Sicherung von Hand</h4>
      <p class="desc">Eine komplette Sicherung als ZIP-Datei: Stromzähler, Geräte, Strompreis und alle Einstellungen. Damit stellst du HA-Strom z. B. nach einer Neuinstallation wieder her.</p>
      <div class="btnrow" style="margin-top:0">
        <button class="btn sec sm" data-act="backup-download" ${busy ? "disabled" : ""}>${svgIcon(P.zip, 16)}${busy === "download" ? "Wird erstellt …" : "Sicherung herunterladen"}</button>
        <button class="btn sec sm" data-act="backup-pick" ${busy ? "disabled" : ""}>${svgIcon(P.backup, 16)}Sicherung einspielen</button>
        <input type="file" accept=".zip,.json,application/zip,application/json" data-bkfile="1" style="display:none">
      </div>
      ${restoreBox}
      <h4 class="sub divided">${svgIcon(P.nas, 18)}Automatisches Backup aufs Netzwerklaufwerk</h4>
      <p class="desc">Legt regelmäßig eine Sicherung per FTP auf deinem NAS ab (z. B. Synology, QNAP, Fritz!NAS). Ältere Sicherungen werden automatisch gelöscht.</p>
      <label class="check" style="margin-bottom:12px"><input type="checkbox" data-bk="enabled" ${b.enabled ? "checked" : ""}> Automatisches Backup aktiv</label>
      <div class="bkgrid">
        <label class="f s3">Server (Name oder IP)<input data-bk="host" value="${esc(b.host)}" placeholder="z. B. 192.168.178.20" autocomplete="off"></label>
        <label class="f s1">Port<input data-bk="port" type="number" min="1" max="65535" value="${esc(b.port)}"></label>
        <label class="f s2">Benutzer<input data-bk="user" value="${esc(b.user)}" autocomplete="off"></label>
        <label class="f s2">Passwort<input data-bk="password" type="password" value="${esc(b.password || "")}" placeholder="${cfg.has_password ? "gespeichert – leer lassen, um es zu behalten" : ""}" autocomplete="new-password"></label>
        <label class="f s2">Zielordner auf dem Server<input data-bk="path" value="${esc(b.path)}" placeholder="/Backups/HA-Strom" autocomplete="off"></label>
        <label class="f s2">Verbindung<select data-bk="tls">${o(0, b.tls ? 1 : 0, "FTP (unverschlüsselt)")}${o(1, b.tls ? 1 : 0, "FTPS (verschlüsselt)")}</select></label>
        ${b.tls ? `<label class="check s4"><input type="checkbox" data-bk="verify" ${b.verify ? "checked" : ""}> Zertifikat prüfen (bei selbst signierten NAS-Zertifikaten aus lassen)</label>` : ""}
        <label class="f s2">Häufigkeit<select data-bk="freq">${o("daily", b.freq, "Täglich")}${o("weekly", b.freq, "Wöchentlich (montags)")}</select></label>
        <label class="f s1">Uhrzeit<input data-bk="time" type="time" value="${esc(b.time)}"></label>
        <label class="f s1">Sicherungen aufbewahren<input data-bk="keep" type="number" min="1" max="365" value="${esc(b.keep)}"></label>
      </div>
      <div class="btnrow" style="margin-top:14px">
        <button class="btn sec sm" data-act="bk-test" ${busy ? "disabled" : ""}>${svgIcon(P.lan, 16)}${busy === "test" ? "Teste …" : "Verbindung testen"}</button>
        <button class="btn sec sm" data-act="bk-run" ${busy ? "disabled" : ""}>${svgIcon(P.upload, 16)}${busy === "run" ? "Sichert …" : "Jetzt sichern"}</button>
      </div>
      <div class="bk-status">${status}</div>
      ${this._note(bk.note)}
      <p class="desc" style="margin-top:10px">Änderungen hier werden mit „Speichern“ übernommen. Das Passwort bleibt in Home Assistant und landet nie in einer Sicherung. Reines FTP überträgt es unverschlüsselt im Heimnetz – nutze FTPS, wenn dein NAS es kann.</p>`;

    const mainCount = mainDefsFor(this.hass, s, this._prefs).length;
    this.shadowRoot.innerHTML = `<style>${DIALOG_CSS}</style>
      <div class="backdrop" data-act="close"></div>
      <div class="dlg" role="dialog" aria-label="HA-Strom Einstellungen">
        <div class="dh"><div class="badge">${svgIcon(P.cog, 22)}</div><h2>Einstellungen</h2>
          <button class="iconbtn" data-act="close" title="Schließen">${svgIcon(P.close)}</button></div>
        <div class="body">
          ${this._section("general", P.cog, "linear-gradient(135deg,#64748b,#475569)", "Allgemein", `${esc(s.title)} · ${fmtNum(Number(s.price_ct) || 0, 2)} ct/kWh`, general)}
          ${this._section("source", P.tower, "linear-gradient(135deg,#6366f1,#7c3aed)", "Gesamtverbrauch", `${srcNames[s.total_source]}${s.total_source === "devices" ? "" : ` · ${mainCount} Sensor${mainCount === 1 ? "" : "en"}`}`, source)}
          ${this._section("devices", P.flash, "linear-gradient(135deg,#06b6d4,#0284c7)", "Geräte", `${s.devices.filter((d) => d.entity_id).length} Geräte`, devices)}
          ${this._section("filter", P.shield, "linear-gradient(135deg,#22c55e,#15803d)", "Schutz vor Fehlwerten", s.filter_enabled ? `aktiv · max. ${fmtNum(Number(s.max_device_kw) || 0, 1)} kW je Gerät` : "ausgeschaltet", filter)}
          ${this._section("values", P.table, "linear-gradient(135deg,#f97316,#ea580c)", "Messwerte bearbeiten", scan.results?.length ? `${scan.results.filter((r) => !r.fixed).length} Ausreißer offen` : "Werte ansehen, ändern, löschen", values)}
          ${this._section("backup", P.backup, "linear-gradient(135deg,#ec4899,#be185d)", "Sicherung & automatisches Backup", `Automatisches Backup: ${autoSum}`, backup)}
          <datalist id="icons">${ICON_SUGGESTIONS.map((i) => `<option value="${i}">`).join("")}</datalist>
        </div>
        <div class="df"><span class="msg">${esc(this._msg)}</span><span class="ver">v${HA_STROM_VERSION}</span>
          <button class="btn sec" data-act="close">Abbrechen</button>
          <button class="btn prim" data-act="save">Speichern</button></div>
      </div>`;
    const body = this.shadowRoot.querySelector(".body");
    if (body) body.scrollTop = scroll;
    if (focusPath) this.shadowRoot.querySelector(`[data-path="${focusPath}"]`)?.focus();
  }

  /* ---------- Eingaben ---------- */
  _setPath(path, value) {
    const parts = path.split(".");
    let o = this.settings;
    for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = value;
  }

  _onInput(e, isChange) {
    const t = e.target;
    if (t.dataset?.mvf) { this._mv[t.dataset.mvf] = t.value; this._mv.rows = null; if (isChange) this._render(); return; }
    if (t.dataset?.scanf) { this._scan.days = Number(t.value); return; }
    if (t.dataset?.bk) { this._readBackup(); if (isChange && t.dataset.bk === "tls") this._render(); return; }
    if (t.dataset?.bkfile && isChange) {
      const f = t.files?.[0];
      t.value = "";
      if (f) { this._bk.restoreFile = f; this._bk.note = null; this._render(); }
      return;
    }
    const path = t.dataset?.path;
    if (!path) return;
    let v = t.value;
    if (t.dataset.num) v = v === "" ? 0 : Number(String(v).replace(",", "."));
    if (t.dataset.bool) v = t.checked;
    this._setPath(path, v);
    if (isChange && /^devices\.\d+\.entity_id$/.test(path)) {
      const d = this.settings.devices[Number(path.split(".")[1])];
      if (!d.name && v) d.name = friendly(this.hass, v);
      this._render();
    } else if (isChange && (/entity_id$/.test(path) || /power_entity$/.test(path) || path === "main_power_sensor" || /^main_power_sensors\.\d+\.(entity_id|invert)$/.test(path) || path === "total_source" || path === "filter_enabled" || path === "chart_type")) {
      this._render();
    } else if (/^devices\.\d+\.(icon|color|name)$/.test(path)) {
      const i = Number(path.split(".")[1]);
      const box = this.shadowRoot.querySelectorAll(".item.dev .ic")[i];
      if (box) {
        box.style.background = this.settings.devices[i].color;
        box.querySelector("ha-icon")?.setAttribute("icon", deviceIcon(this.settings.devices[i]));
      }
    }
  }

  async _onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    let a = el.dataset.act;
    const s = this.settings;
    if (a === "confirm") {
      const key = el.dataset.key;
      if (this._confirm !== key) { this._confirm = key; return this._render(); }
      this._confirm = null;
      return this._runConfirmed(key, el);
    }
    this._confirm = null;
    if (a === "close") return this._close();
    if (a === "icon-pick") this._iconPick = this._iconPick === Number(el.dataset.i) ? null : Number(el.dataset.i);
    if (a === "pick-icon") { s.devices[Number(el.dataset.i)].icon = el.dataset.icon; this._iconPick = null; }
    if (a === "add-xs") { const dv = s.devices[Number(el.dataset.i)]; (dv.extra_sensors = dv.extra_sensors || []).push({ entity_id: "", power_entity: "" }); }
    if (a === "del-xs") s.devices[Number(el.dataset.i)].extra_sensors.splice(Number(el.dataset.k), 1);
    if (a === "add-pw") s.main_power_sensors.push({ entity_id: "", label: `L${s.main_power_sensors.length + 1}`, invert: false });
    if (a === "add-pw3") s.main_power_sensors = ["L1", "L2", "L3"].map((l) => ({ entity_id: "", label: l, invert: false }));
    if (a === "del-pw") s.main_power_sensors.splice(Number(el.dataset.i), 1);
    if (a === "add-main") s.main_sensors.push({ entity_id: "", label: `L${s.main_sensors.length + 1}` });
    if (a === "del-main") s.main_sensors.splice(Number(el.dataset.i), 1);
    if (a === "add-dev") s.devices.push({ name: "", entity_id: "", icon: "", color: PALETTE[s.devices.length % PALETTE.length], invert: false, max_kw: 0, power_entity: "", extra_sensors: [], id: newId(), sensor_log: [] });
    if (a === "del-dev") s.devices.splice(Number(el.dataset.i), 1);
    if (a === "import-grid") {
      const ids = prefsGridSensors(this._prefs);
      s.main_sensors = ids.map((id, i) => ({ entity_id: id, label: ids.length > 1 ? `L${i + 1}` : "Gesamt" }));
    }
    if (a === "import-devs") {
      let n = 0;
      for (const d of prefsDevices(this._prefs)) {
        if (s.devices.some((x) => x.entity_id === d.entity_id)) continue;
        s.devices.push({ name: d.name || friendly(this.hass, d.entity_id), entity_id: d.entity_id, icon: "", color: PALETTE[s.devices.length % PALETTE.length], invert: false, max_kw: 0, power_entity: "", extra_sensors: [], id: newId(), sensor_log: [] });
        n++;
      }
      this._msg = "";
      this._devNote = n;
    }
    if (a === "mv-load") return this._loadValues();
    if (a === "mv-save") return this._saveValue(Number(el.dataset.i));
    if (a === "scan") return this._runScan();
    if (a === "backup-download") return this._downloadBackup();
    if (a === "backup-pick") return this.shadowRoot.querySelector("[data-bkfile]")?.click();
    if (a === "restore-cancel") this._bk.restoreFile = null;
    if (a === "restore-go") return this._restoreBackup();
    if (a === "bk-test") return this._backupAction("test");
    if (a === "bk-run") return this._backupAction("run");
    if (a === "save") return this._save(el);
    this._render();
  }

  async _runConfirmed(key, el) {
    const [kind, arg] = key.split(":");
    if (kind === "mv-del") return this._saveValue(Number(arg), 0);
    if (kind === "scan-fix") return this._fixScan([Number(arg)]);
    if (kind === "scan-fixall") return this._fixScan(this._scan.results.map((_, i) => i));
  }

  /* ---------- Messwerte ---------- */
  async _fetchHourly(ids, start, end) {
    const res = await this.hass.callWS({
      type: "recorder/statistics_during_period", start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
      statistic_ids: ids, period: "hour", types: ["change"], units: { energy: "kWh" },
    });
    return res || {};
  }

  async _loadValues() {
    const id = this._mv.entity;
    const day = fromDateInput(this._mv.date);
    if (!id || !day) return;
    this._mv.loading = true; this._mv.note = null; this._render();
    try {
      const end = new Date(day); end.setDate(end.getDate() + 1);
      if (sensorKind(this.hass, id) === "power") {
        const parts = await fetchPart(this.hass, [id], day.getTime(), end.getTime(), "hour");
        this._mv.rows = (parts[id] || []).map((r) => ({ start: r.start, kwh: r.kwh }));
      } else {
        const res = await this._fetchHourly([id], day, end);
        this._mv.rows = (res[id] || []).map((r) => ({ start: toMs(r.start), kwh: Number(r.change) || 0 }));
      }
    } catch (err) {
      this._mv.note = { type: "bad", text: errText(err) };
    }
    this._mv.loading = false;
    this._render();
  }

  async _adjust(id, startMs, oldVal, newVal) {
    const delta = newVal - oldVal;
    if (Math.abs(delta) < 1e-9) return;
    await this.hass.callWS({
      type: "recorder/adjust_sum_statistics", statistic_id: id, start_time: new Date(startMs).toISOString(),
      adjustment: delta, adjustment_unit_of_measurement: "kWh",
    });
    this._dbChanged = true;
  }

  async _saveValue(i, forced) {
    const row = this._mv.rows?.[i];
    if (!row) return;
    const input = this.shadowRoot.querySelector(`[data-mv="${i}"]`);
    const newVal = forced !== undefined ? forced : Number(String(input?.value ?? "").replace(",", "."));
    if (Number.isNaN(newVal)) return;
    try {
      await this._adjust(this._mv.entity, row.start, row.kwh, newVal);
      const h = new Date(row.start).getHours();
      this._mv.note = { type: "ok", text: `${pad(h)}:00 Uhr: ${fmtNum(row.kwh, 3)} → ${fmtNum(newVal, 3)} kWh gespeichert.` };
      row.kwh = newVal;
    } catch (err) {
      this._mv.note = { type: "bad", text: errText(err) };
    }
    this._render();
  }

  async _runScan() {
    const vs = this._valueSensors();
    this._scan.loading = true; this._scan.note = null; this._render();
    try {
      const end = new Date(); end.setMinutes(0, 0, 0);
      const start = new Date(end.getTime() - this._scan.days * 864e5);
      const energy = vs.filter((x) => sensorKind(this.hass, x.entity_id) === "energy");
      const power = vs.filter((x) => sensorKind(this.hass, x.entity_id) === "power");
      const res = energy.length ? await this._fetchHourly(energy.map((x) => x.entity_id), start, end) : {};
      const pres = power.length ? await fetchPart(this.hass, power.map((x) => x.entity_id), start.getTime(), end.getTime(), "hour") : {};
      const out = [];
      const settings = { ...this.settings, filter_enabled: true };
      for (const def of energy) for (const r of res[def.entity_id] || []) {
        const c = checkValue(settings, def, Number(r.change) || 0, 1);
        if (c.bad) out.push({ entity_id: def.entity_id, name: def.name, start: toMs(r.start), kwh: Number(r.change) || 0, reason: c.reason, period: "hour" });
      }
      for (const def of power) for (const r of pres[def.entity_id] || []) {
        const c = checkValue(settings, def, r.kwh, 1);
        if (c.bad) out.push({ entity_id: def.entity_id, name: def.name, start: r.start, kwh: r.kwh, reason: c.reason, period: "hour" });
      }
      out.sort((a, b) => b.start - a.start);
      this._scan.results = out;
    } catch (err) {
      this._scan.note = { type: "bad", text: errText(err) };
    }
    this._scan.loading = false;
    this._render();
  }

  async _fixScan(indexes) {
    let ok = 0, fail = 0;
    for (const i of indexes) {
      const r = this._scan.results[i];
      if (!r || r.fixed || r.period !== "hour" || sensorKind(this.hass, r.entity_id) !== "energy") continue;
      try { await this._adjust(r.entity_id, r.start, r.kwh, 0); r.fixed = true; ok++; } catch (err) { fail++; this._scan.note = { type: "bad", text: errText(err) }; }
    }
    if (ok) this._scan.note = { type: "ok", text: `${ok} Wert${ok === 1 ? "" : "e"} in der Datenbank auf 0 gesetzt.${fail ? ` ${fail} fehlgeschlagen.` : ""}` };
    this._render();
  }

  /* ---------- Sicherung & automatisches Backup ---------- */
  _readBackup() {
    const r = this.shadowRoot;
    if (!r.querySelector('[data-bk="host"]')) return;
    const el = (k) => r.querySelector(`[data-bk="${k}"]`);
    const v = (k) => el(k)?.value ?? "";
    const prev = this._bk.draft || this._bk.cfg || {};
    this._bk.draft = {
      enabled: !!el("enabled")?.checked,
      host: v("host").trim(), port: parseInt(v("port"), 10) || 21, user: v("user").trim(),
      password: v("password"), path: v("path") || "/", tls: v("tls") === "1",
      verify: el("verify") ? el("verify").checked : !!prev.verify,
      freq: v("freq") || "daily", time: v("time") || "03:00", keep: parseInt(v("keep"), 10) || 14,
    };
  }

  async _backupAction(kind) {
    this._readBackup();
    const cfg = { ...(this._bk.draft || this._bk.cfg || {}) };
    if (!cfg.password) delete cfg.password;
    delete cfg.last; delete cfg.has_password;
    this._bk.busy = kind; this._bk.note = null; this._render();
    try {
      let res;
      if (kind === "test") res = await this.hass.callWS({ type: "ha_strom/backup/test", config: cfg });
      else {
        const saved = await this.hass.callWS({ type: "ha_strom/backup/save", config: cfg });
        this._bk.cfg = saved.backup; this._bk.draft = null;
        res = await this.hass.callWS({ type: "ha_strom/backup/run" });
      }
      if (res.backup) this._bk.cfg = res.backup;
      if (kind !== "test") this._bk.draft = null;
      this._bk.note = { type: "ok", text: res.message || "Fertig" };
    } catch (err) {
      if (kind === "run") { try { const r = await this.hass.callWS({ type: "ha_strom/backup/get" }); this._bk.cfg = r.backup; } catch (e) { /* egal */ } }
      this._bk.note = { type: "bad", text: errText(err) };
    }
    this._bk.busy = null;
    this._render();
  }

  async _downloadBackup() {
    this._readBackup();
    this._bk.busy = "download"; this._bk.note = null; this._render();
    try {
      const res = await this.hass.fetchWithAuth("/api/ha_strom/backup");
      if (!res.ok) {
        let msg = `Fehler ${res.status}`;
        try { msg = (await res.json()).message || msg; } catch (e) { /* egal */ }
        throw new Error(msg);
      }
      const blob = await res.blob();
      let name = "ha-strom-backup.zip";
      const m = (res.headers.get("Content-Disposition") || "").match(/filename\*=UTF-8''([^;]+)/);
      if (m) name = decodeURIComponent(m[1]);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      this._bk.note = { type: "ok", text: `Sicherung gespeichert: ${name}` };
    } catch (err) {
      this._bk.note = { type: "bad", text: `Sicherung fehlgeschlagen: ${err.message || err}` };
    }
    this._bk.busy = null;
    this._render();
  }

  async _restoreBackup() {
    const file = this._bk.restoreFile;
    if (!file) return;
    this._readBackup();
    this._bk.busy = "restore"; this._render();
    try {
      const res = await this.hass.fetchWithAuth("/api/ha_strom/backup", { method: "POST", body: file, headers: { "Content-Type": file.type || "application/octet-stream" } });
      let data = {};
      try { data = await res.json(); } catch (e) { /* egal */ }
      if (!res.ok) throw new Error(data.message || `Fehler ${res.status}`);
      this.settings = normalizeSettings(data.settings);
      this._orig = JSON.parse(JSON.stringify(this.settings));
      if (this.onRestored) this.onRestored(data.settings);
      this._bk.note = { type: "ok", text: `Sicherung eingespielt: ${data.main_sensors} Zähler, ${data.devices} ${data.devices === 1 ? "Gerät" : "Geräte"}` };
    } catch (err) {
      this._bk.note = { type: "bad", text: `Einspielen fehlgeschlagen: ${err.message || err}` };
    }
    this._bk.busy = null;
    this._bk.restoreFile = null;
    this._render();
  }

  /* ---------- Sensor-Verlauf beim Speichern fortschreiben ---------- */
  _usedBefore() {
    const used = new Set();
    for (const o of this._orig?.devices || []) {
      for (const x of deviceSensors(o)) used.add(x.entity_id);
      for (const x of o.sensor_log || []) used.add(x.entity_id);
    }
    return used;
  }
  _sensorLogFor(d) {
    const nowIso = this._saveTime || new Date().toISOString();
    const old = (this._orig?.devices || []).find((o) => o.id === d.id);
    const newCur = deviceSensors(d).map((x) => x.entity_id);
    let log = old ? deviceLog(old).map((e) => ({ entity_id: e.entity_id, since: e.since, until: e.until })) : [];
    // nicht mehr verwendete Sensoren bis jetzt behalten
    for (const e of log) if (!e.until && !newCur.includes(e.entity_id)) e.until = nowIso;
    // neue Sensoren: bisher unbenutzt → mit Vergangenheit, sonst erst ab jetzt
    const used = this._usedBefore();
    for (const id of newCur) {
      if (!log.some((e) => e.entity_id === id && !e.until)) log.push({ entity_id: id, since: used.has(id) ? nowIso : "", until: "" });
    }
    return log.filter((e) => !(e.since && e.until && Date.parse(e.until) <= Date.parse(e.since)));
  }
  _pendingChange(d) {
    const old = (this._orig?.devices || []).find((o) => o.id === d.id);
    const oldCur = old ? deviceSensors(old).map((x) => x.entity_id) : [];
    const newCur = deviceSensors(d).map((x) => x.entity_id);
    const removed = oldCur.filter((id) => !newCur.includes(id));
    const used = this._usedBefore();
    const takenOver = newCur.filter((id) => !oldCur.includes(id) && used.has(id));
    return { removed, takenOver };
  }

  /* ---------- Speichern ---------- */
  _cleanSettings() {
    const s = this.settings;
    return {
      title: s.title || "Stromverbrauch",
      total_source: s.total_source || "meter",
      price_ct: Number(s.price_ct) || 0,
      base_fee_month: Number(s.base_fee_month) || 0,
      main_power_sensor: "",
      main_power_sensors: s.main_power_sensors.filter((x) => x.entity_id).map((x, i) => ({ entity_id: x.entity_id, label: x.label || `L${i + 1}`, invert: !!x.invert })),
      chart_type: s.chart_type || "bar",
      fill_gaps: s.fill_gaps !== false,
      filter_enabled: s.filter_enabled !== false,
      max_device_kw: Number(s.max_device_kw) || 3.7,
      max_main_kw: Number(s.max_main_kw) || 15,
      main_sensors: s.main_sensors.filter((m) => m.entity_id).map((m, i) => ({ entity_id: m.entity_id, label: m.label || `L${i + 1}` })),
      devices: s.devices.filter((d) => d.entity_id).map((d) => ({
        name: d.name || friendly(this.hass, d.entity_id), entity_id: d.entity_id, icon: d.icon || "",
        color: d.color || "#7c5cff", invert: !!d.invert, max_kw: Number(d.max_kw) || 0, power_entity: d.power_entity || "",
        extra_sensors: (d.extra_sensors || []).filter((x) => x.entity_id).map((x) => ({ entity_id: x.entity_id, power_entity: x.power_entity || "" })),
        id: d.id || newId(),
        sensor_log: this._sensorLogFor(d),
      })),
    };
  }

  async _save(el) {
    try {
      el.disabled = true;
      this._saveTime = new Date().toISOString();
      this._readBackup();
      if (this._bk.draft && this.backend && this.hass?.user?.is_admin) {
        const cfg = { ...this._bk.draft };
        if (!cfg.password) delete cfg.password;
        const res = await this.hass.callWS({ type: "ha_strom/backup/save", config: cfg });
        this._bk.cfg = res.backup; this._bk.draft = null;
      }
      await this.onSave(this._cleanSettings());
      this._dbChanged = false;
      return this._close();
    } catch (err) {
      el.disabled = false;
      this._msg = err?.code === "unauthorized" ? "Nur Administratoren dürfen Einstellungen speichern." : `Speichern fehlgeschlagen: ${errText(err)}`;
      this._render();
    }
  }
}

function errText(err) {
  if (err?.code === "unauthorized") return "Dafür sind Administrator-Rechte nötig.";
  return err?.message || err?.code || String(err);
}

/* ------------------------------------------------------------------ */
/*  Mini-Karte: nur Tagesverbrauch, Klick öffnet die große Karte        */
/* ------------------------------------------------------------------ */
const MINI_CSS = `
:host { display:block; container-type: inline-size; }
ha-card { overflow:hidden; border-radius: var(--ha-card-border-radius, 16px); cursor:pointer; height:100%; box-sizing:border-box; }
.mini { position:relative; height:100%; box-sizing:border-box; color: var(--primary-text-color);
  display:grid; align-items:center; column-gap:12px; row-gap:2px; padding:12px 14px;
  grid-template-columns: auto minmax(0,1fr) auto; grid-template-areas: "badge val live" "badge cost live"; }
.mini:hover { background: rgba(127,127,127,.06); }
.mini:active { background: rgba(127,127,127,.12); }
.badge { grid-area: badge; width:40px; height:40px; border-radius:12px; display:grid; place-items:center; color:#f59e0b; background: rgba(245,158,11,.14); }
.val { grid-area: val; display:flex; align-items:baseline; gap:4px; min-width:0; white-space:nowrap; align-self:end; }
.val b { font-size:1.6rem; font-weight:750; letter-spacing:-.02em; line-height:1.1; font-variant-numeric: tabular-nums; }
.val span { font-size:.85rem; color: var(--secondary-text-color); font-weight:600; }
.val .setup { font-size:.85rem; white-space:normal; }
.costw { grid-area: cost; align-self:start; min-width:0; }
.cost { display:inline-block; padding:2px 9px; border-radius:999px; font-weight:700; font-size:.85rem; background: rgba(245,158,11,.16); box-shadow: inset 0 0 0 1px rgba(245,158,11,.45); white-space:nowrap; }
.livebox { grid-area: live; display:flex; align-items:center; gap:7px; padding:8px 12px; border-radius:14px; background: rgba(127,127,127,.12); white-space:nowrap; }
.livebox b { font-size:1.25rem; font-weight:700; font-variant-numeric: tabular-nums; }
.livebox i { width:8px; height:8px; border-radius:50%; background:#4ade80; flex:none; animation: pulse 2s infinite; }
.livebox.none i { background: var(--secondary-text-color); animation:none; opacity:.5; }
.livebox.none b { color: var(--secondary-text-color); }
@keyframes pulse { 0%{box-shadow:0 0 0 0 rgba(74,222,128,.6)} 70%{box-shadow:0 0 0 7px rgba(74,222,128,0)} 100%{box-shadow:0 0 0 0 rgba(74,222,128,0)} }
.warn { position:absolute; top:7px; right:7px; width:8px; height:8px; border-radius:50%; background:#f59e0b; }

/* mittlere Breite: kleinerer Blitz */
@container (max-width: 270px) {
  .mini { column-gap:9px; padding:10px 12px; }
  .badge { width:34px; height:34px; border-radius:10px; }
  .badge svg { width:19px; height:19px; }
  .val b { font-size:1.35rem; }
  .livebox { padding:6px 9px; gap:6px; }
  .livebox b { font-size:1.05rem; }
}
/* schmal (Handy, halbe Breite): Blitz + kWh oben, € und Live unten */
@container (max-width: 220px) {
  .mini { grid-template-columns: auto minmax(0,1fr) auto; grid-template-areas: "badge val val" "cost cost live"; row-gap:7px; column-gap:8px; padding:10px 12px; }
  .badge { width:30px; height:30px; border-radius:9px; }
  .badge svg { width:17px; height:17px; }
  .val { align-self:center; }
  .val b { font-size:1.3rem; }
  .cost { font-size:.8rem; padding:2px 8px; }
  .livebox { justify-self:end; background:none; padding:0; gap:5px; }
  .livebox b { font-size:.95rem; }
  .livebox i { width:7px; height:7px; }
}
@container (max-width: 160px) {
  .mini { padding:9px 10px; column-gap:6px; }
  .badge { width:26px; height:26px; border-radius:8px; }
  .badge svg { width:15px; height:15px; }
  .val b { font-size:1.15rem; }
  .val span { font-size:.72rem; }
  .cost { font-size:.72rem; padding:1px 6px; }
  .livebox b { font-size:.82rem; }
}
/* ---------- breite Mini-Karte (über 4 Kacheln) ---------- */
:host([wide]) { padding-bottom:14px; }
:host([wide]) ha-card { height:auto; }
.spark { grid-area: spark; display:none; min-width:0; }
.spark svg { display:block; width:100%; height:52px; }
.spark .sb { fill: var(--secondary-text-color, #888); fill-opacity:.35; }
.spark .sb.now { fill:#f59e0b; fill-opacity:.9; }
.spark .sb.fut { fill-opacity:.1; }
.spark .axis { display:flex; justify-content:space-between; font-size:.66rem; color: var(--secondary-text-color); margin-top:3px; padding:0 1px; }
@container (min-width: 480px) {
  .mini.wide { grid-template-columns: auto auto minmax(0,1fr) auto; grid-template-areas: "badge val spark live" "badge cost spark live";
    column-gap:18px; padding:14px 18px; }
  .mini.wide .badge { width:48px; height:48px; border-radius:14px; }
  .mini.wide .badge svg { width:26px; height:26px; }
  .mini.wide .val b { font-size:1.8rem; }
  .mini.wide .spark { display:block; align-self:center; }
  .mini.wide .livebox { padding:10px 14px; }
  .mini.wide .livebox b { font-size:1.4rem; }
}
`;

class HaStromMiniCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._data = null;
    this._settings = null;
  }
  static getStubConfig() { return {}; }
  setConfig(config) { this._config = config || {}; }
  getCardSize() { return 1; }
  getGridOptions() { return { columns: 6, min_columns: 3, rows: 1, min_rows: 1 }; }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (this._popup) this._popup.hass = hass;
    if (first) this._init();
    else {
      const el = this.shadowRoot.querySelector('[data-live="main"]');
      const v = this._settings ? mainLiveW(this._hass, this._settings, this._mainDefs()) : null;
      if (el && v !== null) {
        el.textContent = fmtW(v);
        el.parentElement.classList.remove("none");
      }
    }
  }

  connectedCallback() {
    this._timer = setInterval(() => this._load(), 5 * 60 * 1000);
    if (this._hass && this._settings) this._load();
  }
  disconnectedCallback() { clearInterval(this._timer); }

  async _init() {
    if (this._wide) this.setAttribute("wide", "");
    this.shadowRoot.innerHTML = `<style>${MINI_CSS}</style><ha-card><div class="mini ${this._wide ? "wide" : ""}" role="button" tabindex="0" aria-label="Stromverbrauch öffnen"></div></ha-card>`;
    this._box = this.shadowRoot.querySelector(".mini");
    this._box.addEventListener("click", () => this._open());
    this._box.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._open(); } });
    this._render();
    await this._loadSettings();
    this._load();
  }

  async _loadSettings() {
    try {
      const res = await this._hass.callWS({ type: "ha_strom/settings/get" });
      this._settings = res.settings;
      if (this._settings.total_source === "energy") this._prefs = await loadEnergyPrefs(this._hass);
    } catch (e) {
      try { this._settings = JSON.parse(localStorage.getItem("ha-strom-settings")); } catch (_) { /* leer */ }
      this._settings = this._settings || { main_sensors: [], devices: [], price_ct: 35 };
    }
  }

  _mainDefs() { return mainDefsFor(this._hass, this._settings || {}, this._prefs); }

  async _load() {
    if (!this._hass || !this._settings) return;
    try {
      this._data = await loadEnergy(this._hass, this._settings, buildRange("day", {}), this._mainDefs());
      this._error = null;
    } catch (e) { this._error = e?.message || String(e); }
    this._render();
  }

  _render() {
    if (!this._box) return;
    const s = this._settings || {};
    const d = this._data;
    const hasMain = this._mainDefs().length > 0;
    const total = d ? (hasMain ? d.main.total : d.devices.reduce((a, x) => a + x.total, 0)) : null;
    const cost = total !== null ? total * (Number(s.price_ct) || 0) / 100 : null;
    const live = this._settings ? mainLiveW(this._hass, s, this._mainDefs()) : null;
    const configured = hasMain || (s.devices || []).some((x) => x.entity_id);
    this._box.innerHTML = `
      <div class="badge">${svgIcon(P.bolt, 22)}</div>
      <div class="val">${!this._settings ? `<b>…</b>` : !configured ? `<span class="setup">Antippen zum Einrichten</span>` : `<b>${total === null ? "–" : fmtKwh(total)}</b><span>kWh</span>`}</div>
      ${configured ? `<div class="costw"><span class="cost">${cost === null ? "–" : fmtEur(cost)}</span></div>` : ""}
      ${this._wide && configured ? this._renderSpark(d, hasMain) : ""}
      ${configured ? `<div class="livebox ${live === null ? "none" : ""}" title="${live === null ? "Kein Leistungssensor gefunden – in den Einstellungen unter Gesamtverbrauch auswählen" : "Aktueller Stromverbrauch der Wohnung"}">
        <i></i><b data-live="main">${live === null ? "– W" : fmtW(live)}</b></div>` : ""}
      ${d?.anomalies?.length ? `<span class="warn" title="${d.anomalies.length} unplausible Messwerte ignoriert"></span>` : ""}`;
  }

  /* kleiner Tagesverlauf (stündlich) für die breite Mini-Karte */
  _renderSpark(d, hasMain) {
    if (!d) return `<div class="spark"></div>`;
    const series = hasMain ? d.main.series : d.range.buckets.map((_, i) => d.devices.reduce((a, x) => a + x.series[i], 0));
    const n = series.length, W = 240, H = 52;
    const max = Math.max(...series, 0.001);
    const slot = W / n, bw = slot * 0.62, now = Date.now();
    const bars = series.map((v, i) => {
      const b = d.range.buckets[i];
      const cls = b.start > now ? "fut" : now < b.end ? "now" : "";
      const h = b.start > now ? 2 : Math.max(2, (v / max) * (H - 2));
      const hr = new Date(b.start).getHours();
      return `<rect class="sb ${cls}" x="${(i * slot + (slot - bw) / 2).toFixed(2)}" y="${(H - h).toFixed(2)}" width="${bw.toFixed(2)}" height="${h.toFixed(2)}" rx="1.5"><title>${pad(hr)}–${pad((hr + 1) % 24)} Uhr: ${fmtKwh(v)} kWh</title></rect>`;
    }).join("");
    return `<div class="spark"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${bars}</svg>
      <div class="axis"><span>0</span><span>6</span><span>12</span><span>18</span><span>24 Uhr</span></div></div>`;
  }

  _open() {
    const nav = this._config?.navigation_path;
    if (nav) {
      history.pushState(null, "", nav);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      return;
    }
    if (this._popup) return;
    const pop = document.createElement("ha-strom-popup");
    pop.hass = this._hass;
    pop.onClose = async () => {
      this._popup = null;
      await this._loadSettings();
      this._load();
    };
    this._popup = pop;
    document.body.appendChild(pop);
  }
}

class HaStromMiniWideCard extends HaStromMiniCard {
  constructor() { super(); this._wide = true; }
  getCardSize() { return 2; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
}

const POPUP_CSS = `
:host { position:fixed; inset:0; z-index:900; display:flex; align-items:center; justify-content:center; }
.backdrop { position:absolute; inset:0; background: rgba(0,0,0,.55); backdrop-filter: blur(3px); animation: fade .2s; }
@keyframes fade { from{opacity:0} to{opacity:1} }
@keyframes up { from{opacity:0; transform: translateY(18px) scale(.98)} to{opacity:1; transform:none} }
.wrap { position:relative; width:min(520px, 100vw); max-height: 94vh; overflow:auto; border-radius:20px; animation: up .25s ease;
  box-shadow: 0 24px 60px rgba(0,0,0,.45); background: var(--card-background-color, #1c1f26); }
.bar { position:sticky; top:0; z-index:2; display:flex; align-items:center; justify-content:space-between; padding:8px 10px 0 16px;
  background: var(--card-background-color, #1c1f26); }
.grab { width:40px; height:5px; border-radius:5px; background: rgba(127,127,127,.45); position:absolute; left:50%; top:6px; transform: translateX(-50%); display:none; }
.bar span { font-size:.78rem; color: var(--secondary-text-color, #999); font-weight:600; }
.x { width:34px; height:34px; border-radius:50%; border:none; cursor:pointer; display:grid; place-items:center;
  background: var(--secondary-background-color, rgba(127,127,127,.15)); color: var(--secondary-text-color, #aaa); }
.wrap ha-strom-card { --ha-card-box-shadow: none; }
@media (max-width: 600px) { :host { align-items:flex-end; } .wrap { width:100vw; max-height:92vh; border-radius:20px 20px 0 0; } .grab { display:block; } .bar { padding-top:14px; } }
ha-strom-card { display:block; }
`;
class HaStromPopup extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); }
  set hass(h) { this._hass = h; if (this._card) this._card.hass = h; }
  connectedCallback() {
    const ha = document.querySelector("home-assistant");
    if (ha) {
      const cs = getComputedStyle(ha);
      for (const v of ["--card-background-color", "--primary-text-color", "--secondary-text-color", "--secondary-background-color",
        "--divider-color", "--primary-color", "--error-color", "--warning-color", "--ha-card-background", "--paper-font-body1_-_font-family"]) {
        const val = cs.getPropertyValue(v);
        if (val) this.style.setProperty(v, val.trim());
      }
    }
    this.shadowRoot.innerHTML = `<style>${POPUP_CSS}</style><div class="backdrop"></div>
      <div class="wrap" role="dialog" aria-label="Stromverbrauch"><div class="bar"><div class="grab"></div><span>HA-Strom</span><button class="x" title="Schließen">${svgIcon(P.close, 18)}</button></div></div>`;
    const card = document.createElement("ha-strom-card");
    card.setConfig({});
    this.shadowRoot.querySelector(".wrap").appendChild(card);
    card.hass = this._hass;
    this._card = card;
    this.shadowRoot.querySelector(".backdrop").addEventListener("click", () => this._close());
    this.shadowRoot.querySelector(".x").addEventListener("click", () => this._close());
    this._key = (e) => { if (e.key === "Escape" && !document.querySelector("ha-strom-settings-dialog, ha-strom-device-dialog, ha-strom-meter-dialog")) this._close(); };
    window.addEventListener("keydown", this._key);
  }
  disconnectedCallback() { window.removeEventListener("keydown", this._key); }
  _close() { this.remove(); this.onClose && this.onClose(); }
}

/* ------------------------------------------------------------------ */
/*  Stromzähler-Abgleich                                               */
/* ------------------------------------------------------------------ */
const fmtMeter = (v) => new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(v);
const monthKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;

/* Gemessenen Verbrauch zwischen beliebigen Zeitpunkten berechnen */
async function buildConsumption(hass, settings, mainDefs, startMs, endMs) {
  const fillGaps = mainDefs.length > 0 && settings.fill_gaps !== false;
  const defs = mainDefs.length ? [...mainDefs.map((m) => ({ ...m, isDevice: false })), ...(fillGaps ? deviceSensorDefs(settings) : [])] : deviceSensorDefs(settings);
  const ids = [...new Set(defs.map((x) => x.entity_id))];
  const hourStart = new Date(endMs); hourStart.setMinutes(0, 0, 0);
  const cut = Math.max(startMs, Math.min(endMs, hourStart.getTime() - 3.6e6));
  const [longPart, shortPart] = await Promise.all([
    fetchPart(hass, ids, startMs, cut, "hour"),
    fetchPart(hass, ids, cut, endMs, "5minute"),
  ]);
  const map = new Map();
  let dataStart = null;
  const covered = new Set();
  if (mainDefs.length) for (const m of mainDefs) for (const r of [...(longPart[m.entity_id] || []), ...(shortPart[m.entity_id] || [])]) covered.add(r.start);
  for (const def of defs) {
    for (const r of [...(longPart[def.entity_id] || []), ...(shortPart[def.entity_id] || [])]) {
      if (def.from !== undefined && (r.start < def.from || r.start >= def.to)) continue;
      if (mainDefs.length && def.isDevice && covered.has(r.start)) continue; // Zähler hat Werte → Geräte nicht doppelt zählen
      const hours = Math.max(1 / 12, (r.end - r.start) / 3.6e6);
      const c = checkValue(settings, def, r.kwh, hours);
      if (c.bad) continue;
      if (dataStart === null || r.start < dataStart) dataStart = r.start;
      const key = r.start;
      const cur = map.get(key) || { s: r.start, e: r.end, v: 0 };
      cur.v += c.v;
      cur.e = Math.max(cur.e, r.end);
      map.set(key, cur);
    }
  }
  const rows = [...map.values()].sort((a, b) => a.s - b.s);
  const prefix = [0];
  for (const r of rows) prefix.push(prefix[prefix.length - 1] + r.v);
  // kumulierter Verbrauch bis Zeitpunkt t (Teilstunden anteilig)
  const C = (t) => {
    let lo = 0, hi = rows.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (rows[m].e <= t) lo = m + 1; else hi = m; }
    let sum = prefix[lo];
    for (let i = lo; i < rows.length && rows[i].s < t; i++) sum += rows[i].v * Math.min(1, (t - rows[i].s) / Math.max(1, rows[i].e - rows[i].s));
    return sum;
  };
  return { C, dataStart, usesDevices: !mainDefs.length };
}

async function computeMeter(hass, settings, mainDefs, meter) {
  const readings = (meter.readings || []).map((r) => ({ ...r, t: new Date(r.ts).getTime() })).sort((a, b) => a.t - b.t);
  const now = Date.now();
  if (!readings.length) return { readings: [], months: [], expectedNow: null };
  const first = new Date(readings[0].t);
  const firstMonth = new Date(first.getFullYear(), first.getMonth(), 1);
  const start = new Date(Math.min(firstMonth.getTime(), readings[0].t)); start.setMinutes(0, 0, 0);
  const cons = await buildConsumption(hass, settings, mainDefs, start.getTime(), now);
  const { C } = cons;
  const expectedAt = (t) => {
    let ref = readings[0];
    for (const r of readings) if (r.t <= t) ref = r;
    return { value: ref.value + C(t) - C(ref.t), ref };
  };
  const out = readings.map((r, i) => {
    if (i === 0) return { ...r };
    const prev = readings[i - 1];
    const measured = C(r.t) - C(prev.t);
    const expected = prev.value + measured;
    const meterUse = r.value - prev.value;
    return { ...r, expected, dev: r.value - expected, measured, meterUse };
  });
  const last = readings[readings.length - 1];
  const nowExp = expectedAt(now);
  const months = [];
  const stored = new Map((meter.monthly || []).map((m) => [m.month, m]));
  for (let d = new Date(firstMonth); d.getTime() <= now; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
    const key = monthKey(d);
    const ok = cons.dataStart !== null && d.getTime() >= cons.dataStart - 3.6e6;
    months.push({ month: key, ts: d.getTime(), computed: ok ? expectedAt(d.getTime()).value : null, stored: stored.get(key) || null });
  }
  // gespeicherte Monate, die vor der ersten Ablesung liegen, trotzdem zeigen
  for (const m of meter.monthly || []) if (!months.some((x) => x.month === m.month)) {
    const [y, mo] = m.month.split("-").map(Number);
    months.push({ month: m.month, ts: new Date(y, mo - 1, 1).getTime(), computed: null, stored: m });
  }
  months.sort((a, b) => a.ts - b.ts);
  return {
    readings: out, months, last, now,
    expectedNow: nowExp.value, measuredSinceLast: C(now) - C(last.t),
    totalMeter: last.value - readings[0].value, totalMeasured: C(last.t) - C(readings[0].t),
    dataStart: cons.dataStart, usesDevices: cons.usesDevices,
  };
}

const METER_CSS = `
.hero2 { border-radius:16px; padding:16px 18px; background: rgba(245,158,11,.12); box-shadow: inset 0 0 0 1px rgba(245,158,11,.35); }
.hero2 .l { font-size:.75rem; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color: var(--secondary-text-color); }
.hero2 .v { font-size:2.1rem; font-weight:750; letter-spacing:-.01em; font-variant-numeric: tabular-nums; margin-top:2px; }
.hero2 .v small { font-size:1rem; font-weight:600; color: var(--secondary-text-color); margin-left:4px; }
.hero2 .s { font-size:.8rem; color: var(--secondary-text-color); margin-top:4px; line-height:1.45; }
.card2 { border-radius:16px; padding:14px; background: var(--hs-surface); }
.card2 h3 { margin:0 0 10px; font-size:.95rem; display:flex; align-items:center; gap:8px; }
.card2 h3 .r { margin-left:auto; }
.addgrid { display:grid; grid-template-columns: 1.2fr 1.3fr; gap:10px; }
.addgrid .full { grid-column: 1 / -1; }
@media (max-width: 480px) { .addgrid { grid-template-columns: 1fr; } }
td.n, th.n { text-align:right; font-variant-numeric: tabular-nums; white-space:nowrap; }
.dev { font-weight:700; }
.dev.ok { color:#16a34a; }
.dev.warn { color: var(--warning-color, #f59e0b); }
.dev.bad { color: var(--error-color, #ef4444); }
.muted { color: var(--secondary-text-color); font-size:.78rem; }
.tag.save { background: rgba(34,197,94,.14); color:#16a34a; }
tr.cur td { font-weight:600; }
`;

class HaStromMeterDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._meter = null;
    this._calc = null;
    this._loading = true;
    this._note = null;
    this._confirm = null;
    this._form = { value: "", when: "", note: "" };
  }

  connectedCallback() {
    const ha = document.querySelector("home-assistant");
    if (ha) {
      const cs = getComputedStyle(ha);
      for (const v of ["--card-background-color", "--primary-text-color", "--secondary-text-color", "--secondary-background-color",
        "--divider-color", "--primary-color", "--error-color", "--warning-color", "--paper-font-body1_-_font-family"]) {
        const val = cs.getPropertyValue(v);
        if (val) this.style.setProperty(v, val.trim());
      }
    }
    const n = new Date();
    this._form.when = `${toDateInput(n)}T${pad(n.getHours())}:${pad(n.getMinutes())}`;
    this.shadowRoot.addEventListener("click", (e) => this._onClick(e));
    this.shadowRoot.addEventListener("input", (e) => { const k = e.target?.dataset?.f; if (k) this._form[k] = e.target.value; });
    this._key = (e) => { if (e.key === "Escape") this._close(); };
    window.addEventListener("keydown", this._key);
    this._render();
    this._reload();
  }
  disconnectedCallback() { window.removeEventListener("keydown", this._key); }
  _close() { this.remove(); this.onClose && this.onClose(); }

  async _reload(recalc = false) {
    this._loading = true; this._render();
    try {
      this._meter = await this.hass.callWS({ type: "ha_strom/meter/get" });
      this._calc = await computeMeter(this.hass, this.settings, this.mainDefs, this._meter);
      // fehlende Monatsersten automatisch speichern (bzw. alle bei „neu berechnen“)
      const todo = this._calc.months.filter((m) => m.computed !== null && (recalc || !m.stored));
      if (todo.length) {
        this._meter = await this.hass.callWS({ type: "ha_strom/meter/monthly", replace: recalc, entries: todo.map((m) => ({ month: m.month, value: Math.round(m.computed * 10) / 10 })) });
        const stored = new Map(this._meter.monthly.map((m) => [m.month, m]));
        for (const m of this._calc.months) m.stored = stored.get(m.month) || null;
      }
    } catch (err) {
      this._note = { type: "bad", text: errText(err) };
    }
    this._loading = false;
    this._render();
  }

  _devHtml(dev, base) {
    if (dev === undefined) return `<span class="muted">Startwert</span>`;
    const pct = base > 0 ? (dev / base) * 100 : 0;
    const cls = Math.abs(pct) <= 3 ? "ok" : Math.abs(pct) <= 10 ? "warn" : "bad";
    return `<span class="dev ${cls}">${dev >= 0 ? "+" : "−"}${fmtMeter(Math.abs(dev))} kWh</span>${base > 0 ? `<div class="muted">${dev >= 0 ? "+" : "−"}${fmtNum(Math.abs(pct), 1)} %</div>` : ""}`;
  }

  _render() {
    const c = this._calc;
    const when = (t, withTime = true) => new Date(t).toLocaleString("de-DE", withTime ? { dateStyle: "medium", timeStyle: "short" } : { dateStyle: "medium" });
    let hero;
    if (this._loading && !c) hero = `<div class="hero2"><div class="l">Erwarteter Zählerstand jetzt</div><div class="v"><span class="spin"></span></div></div>`;
    else if (!c || !c.readings.length) hero = `<div class="hero2"><div class="l">Noch kein Zählerstand</div>
      <div class="s" style="font-size:.9rem;color:var(--primary-text-color)">Lies deinen Hausstromzähler ab und trage den Stand unten ein. Ab dann rechnet HA-Strom mit und zeigt dir jederzeit, welcher Stand auf dem Zähler stehen sollte.</div></div>`;
    else hero = `<div class="hero2"><div class="l">Erwarteter Zählerstand jetzt</div>
      <div class="v">${fmtMeter(c.expectedNow)}<small>kWh</small></div>
      <div class="s">Letzte Ablesung ${when(c.last.t)}: <b>${fmtMeter(c.last.value)} kWh</b> + seitdem gemessen <b>${fmtKwh(c.measuredSinceLast)} kWh</b>${c.usesDevices ? "<br>Hinweis: Ohne Gesamtzähler wird die Summe der Geräte verwendet." : ""}</div></div>`;

    const add = `<div class="card2"><h3>${svgIcon(P.plus, 18)}Zählerstand eintragen</h3>
      <div class="addgrid">
        <label class="f">Zählerstand<div class="suffix"><input type="text" inputmode="decimal" autocomplete="off" data-f="value" value="${esc(this._form.value)}" placeholder="${c?.expectedNow ? fmtMeter(c.expectedNow).replace(/\./g, "") : "z. B. 23456,7"}"><span>kWh</span></div></label>
        <label class="f">Abgelesen am<input type="datetime-local" data-f="when" value="${esc(this._form.when)}"></label>
        <label class="f full">Notiz (optional)<input data-f="note" value="${esc(this._form.note)}" placeholder="z. B. Jahresablesung Netzbetreiber"></label>
      </div>
      <div class="btnrow"><button class="btn prim" data-act="add">${svgIcon(P.save, 16)}Zählerstand speichern</button></div>
      ${this._note ? `<div class="note ${this._note.type || ""}">${this._note.html || esc(this._note.text)}</div>` : ""}</div>`;

    let list = "";
    if (c?.readings.length) {
      const rows = [...c.readings].reverse().map((r) => `<tr>
        <td class="t">${when(r.t)}${r.note ? `<div class="muted">${esc(r.note)}</div>` : ""}</td>
        <td class="n"><b>${fmtMeter(r.value)}</b></td>
        <td class="n">${r.expected !== undefined ? fmtMeter(r.expected) : "–"}</td>
        <td class="n">${this._devHtml(r.dev, r.meterUse)}</td>
        <td class="a">${this.hass?.user?.is_admin ? `<button class="btn danger sm ${this._confirm === r.id ? "confirm" : ""}" data-act="del" data-id="${esc(r.id)}">${this._confirm === r.id ? "Wirklich?" : svgIcon(P.del, 16)}</button>` : ""}</td></tr>`).join("");
      const sum = c.readings.length > 1 ? (() => {
        const pct = c.totalMeter > 0 ? (c.totalMeasured / c.totalMeter) * 100 : 0;
        return `<div class="muted" style="margin-top:10px">Seit der ersten Ablesung: laut Zähler <b>${fmtMeter(c.totalMeter)} kWh</b>, in HA-Strom gemessen <b>${fmtMeter(c.totalMeasured)} kWh</b> (${fmtNum(pct, 1)} %).</div>`;
      })() : "";
      list = `<div class="card2"><h3>${svgIcon(P.table, 18)}Ablesungen <span class="muted r">${c.readings.length}</span></h3>
        <div class="tablewrap"><table><tr><th>Abgelesen</th><th class="n">Zähler</th><th class="n">Erwartet</th><th class="n">Abweichung</th><th></th></tr>${rows}</table></div>${sum}</div>`;
    }

    let months = "";
    if (c?.months.length) {
      const ms = c.months;
      const rows = ms.map((m, i) => {
        const val = m.stored ? m.stored.value : m.computed;
        const next = ms[i + 1];
        const nextVal = next ? (next.stored ? next.stored.value : next.computed) : c.expectedNow;
        const use = val !== null && nextVal !== null ? nextVal - val : null;
        const d = new Date(m.ts);
        const cur = !next;
        return `<tr class="${cur ? "cur" : ""}"><td class="t">1. ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}</td>
          <td class="n">${val === null ? `<span class="muted">keine Messdaten</span>` : `<b>${fmtMeter(val)}</b>`}</td>
          <td class="n">${use === null ? "–" : `${fmtKwh(use)} kWh${cur ? `<div class="muted">bisher</div>` : ""}`}</td>
          <td class="a">${m.stored ? `<span class="tag save">gespeichert</span>` : val !== null ? `<span class="tag auto">berechnet</span>` : ""}</td></tr>`;
      }).reverse().join("");
      months = `<div class="card2"><h3>${svgIcon(P.cal, 18)}Zählerstand am Monatsersten
          <button class="btn sec sm r" data-act="recalc" ${this._loading ? "disabled" : ""}>${svgIcon(P.refresh, 15)}Neu berechnen</button></h3>
        <div class="tablewrap"><table><tr><th>Stichtag</th><th class="n">Zählerstand</th><th class="n">Verbrauch im Monat</th><th></th></tr>${rows}</table></div>
        <div class="muted" style="margin-top:8px">Jeder Monatserste wird automatisch berechnet und gespeichert. „Neu berechnen“ übernimmt neue Ablesungen in alle Monatswerte.</div></div>`;
    }

    const scroll = this.shadowRoot.querySelector(".body")?.scrollTop || 0;
    this.shadowRoot.innerHTML = `<style>${DIALOG_CSS}${METER_CSS}</style>
      <div class="backdrop" data-act="close"></div>
      <div class="dlg" role="dialog" aria-label="Stromzähler-Abgleich">
        <div class="dh"><div class="badge">${svgIcon(P.meter, 22)}</div><h2>Stromzähler-Abgleich</h2>
          <button class="iconbtn" data-act="close" title="Schließen">${svgIcon(P.close)}</button></div>
        <div class="body">${hero}${add}${list}${months}
          ${this._loading && c ? `<div class="muted"><span class="spin"></span> Wird berechnet …</div>` : ""}</div>
      </div>`;
    const body = this.shadowRoot.querySelector(".body");
    if (body) body.scrollTop = scroll;
  }

  async _onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const a = el.dataset.act;
    if (a !== "del") this._confirm = null;
    if (a === "close") return this._close();
    if (a === "recalc") return this._reload(true);
    if (a === "del") {
      if (this._confirm !== el.dataset.id) { this._confirm = el.dataset.id; return this._render(); }
      this._confirm = null;
      try { await this.hass.callWS({ type: "ha_strom/meter/delete", reading_id: el.dataset.id }); }
      catch (err) { this._note = { type: "bad", text: errText(err) }; }
      return this._reload(true);
    }
    if (a === "add") {
      const raw = String(this._form.value).trim().replace(/\s/g, "");
      // „23.456,7“ / „23456,7“ (deutsch) oder „23456.7“
      const value = Number(raw.includes(",") ? raw.replace(/\./g, "").replace(",", ".") : raw);
      const when = new Date(this._form.when);
      if (!this._form.value || Number.isNaN(value)) { this._note = { type: "bad", text: "Bitte den Zählerstand in kWh eintragen." }; return this._render(); }
      if (Number.isNaN(when.getTime()) || when.getTime() > Date.now() + 6e4) { this._note = { type: "bad", text: "Bitte ein gültiges Datum eintragen (nicht in der Zukunft)." }; return this._render(); }
      // Ablesung „jetzt“ (letzte 15 Min.) direkt mit dem erwarteten Stand vergleichen;
      // ältere Ablesungen zeigen ihre Abweichung in der Liste
      const before = this._calc?.readings.length && when.getTime() >= this._calc.last.t && Date.now() - when.getTime() < 15 * 6e4;
      el.disabled = true;
      try {
        await this.hass.callWS({ type: "ha_strom/meter/add", ts: when.toISOString(), value, note: this._form.note || "" });
        const dev = before ? value - this._calc.expectedNow : null;
        this._note = dev === null
          ? { type: "ok", text: `Zählerstand ${fmtMeter(value)} kWh gespeichert.` }
          : { type: Math.abs(dev) <= Math.max(1, this._calc.measuredSinceLast * 0.05) ? "ok" : "bad", html: `Gespeichert: <b>${fmtMeter(value)} kWh</b> · erwartet waren ${fmtMeter(this._calc.expectedNow)} kWh → Abweichung <b>${dev >= 0 ? "+" : "−"}${fmtMeter(Math.abs(dev))} kWh</b>` };
        this._form.value = ""; this._form.note = "";
        const n = new Date();
        this._form.when = `${toDateInput(n)}T${pad(n.getHours())}:${pad(n.getMinutes())}`;
      } catch (err) {
        this._note = { type: "bad", text: errText(err) };
      }
      return this._reload(true);
    }
  }
}


/* ------------------------------------------------------------------ */
/*  Geräte-Übersicht (Klick auf ein Gerät)                             */
/* ------------------------------------------------------------------ */
/* Leistungsverlauf (5-Minuten-Mittelwerte) aller Leistungssensoren eines Geräts in W */
async function loadPowerCurve(hass, ids, start, end, invert) {
  if (!ids.length || end <= start) return [];
  const res = await hass.callWS({
    type: "recorder/statistics_during_period",
    start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(),
    period: "5minute", statistic_ids: ids, types: ["mean", "max"], units: { power: "W" },
  });
  const map = new Map();
  for (const id of ids) {
    for (const r of res?.[id] || []) {
      const t = toMs(r.start);
      let mean = Number(r.mean) || 0, max = r.max != null ? Number(r.max) : mean;
      if (invert) { mean = Math.abs(mean); max = Math.abs(max); }
      const cur = map.get(t) || { t, w: 0, max: 0, n: 0 };
      cur.w += mean; cur.max += max; cur.n++;
      map.set(t, cur);
    }
  }
  // nur Zeitpunkte, an denen alle Sensoren Werte haben
  return [...map.values()].filter((x) => x.n === ids.length).sort((a, b) => a.t - b.t);
}
/* Leistungssensoren eines Geräts (eigener Leistungssensor, sonst passend gesucht) */
function devicePowerIds(hass, d) {
  const ids = [];
  for (const sn of deviceSensors(d)) {
    const id = sensorKind(hass, sn.entity_id) === "power" ? sn.entity_id : sn.power_entity || findPowerSensor(hass, sn.entity_id);
    if (!id) return [];
    ids.push(id);
  }
  return [...new Set(ids)];
}

const DEVICE_CSS = `
.dlg { width:min(760px, 100vw); }
.dh .badge { width:42px; height:42px; border-radius:13px; }
.dh .ht { flex:1; min-width:0; }
.dh h2 { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.dh .hs { font-size:.78rem; color: var(--secondary-text-color); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.live { display:inline-flex; align-items:center; gap:6px; padding:6px 10px; border-radius:999px; font-size:.82rem; font-weight:700; flex:none;
  font-variant-numeric: tabular-nums; background: rgba(127,127,127,.14); color: var(--secondary-text-color); }
.live.on { background: rgba(245,158,11,.16); color: var(--primary-text-color); }
.live .dot { width:7px; height:7px; border-radius:50%; background: rgba(127,127,127,.6); }
.live.on .dot { background:#4ade80; animation: pulse 2s infinite; }
@keyframes pulse { 0%{box-shadow:0 0 0 0 rgba(74,222,128,.6)} 70%{box-shadow:0 0 0 7px rgba(74,222,128,0)} 100%{box-shadow:0 0 0 0 rgba(74,222,128,0)} }
.body { gap:12px; padding:14px 16px 20px; }
.tabs { display:grid; grid-template-columns: repeat(4, 1fr) 52px; gap:4px; padding:4px; border-radius:14px; background: var(--hs-surface); flex:none; }
.tab { border:none; background:transparent; color: var(--secondary-text-color); font: inherit; font-size:.86rem; font-weight:600; padding:8px 4px;
  border-radius:10px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.tab.active { background: var(--card-background-color, #fff); color: var(--primary-text-color); box-shadow: 0 1px 4px rgba(0,0,0,.18); }
.mnav { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:4px; border-radius:14px; background: var(--hs-surface); flex:none; }
.mbtn { width:40px; height:36px; border:none; border-radius:10px; cursor:pointer; display:grid; place-items:center; background: var(--card-background-color, #fff);
  color: var(--primary-text-color); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
.mbtn:disabled { opacity:.35; cursor:default; box-shadow:none; background:transparent; }
.mname { font-size:1rem; display:flex; align-items:center; gap:8px; text-align:center; }
.mname b { font-weight:700; }
.mnow { font-size:.68rem; font-weight:700; text-transform:uppercase; letter-spacing:.05em; padding:2px 7px; border-radius:999px; background: rgba(245,158,11,.16); }
.custom { display:flex; gap:8px; align-items:flex-end; flex-wrap:wrap; flex:none; }
.custom label { display:flex; flex-direction:column; font-size:.75rem; color: var(--secondary-text-color); gap:3px; flex:1; min-width:130px; font-weight:600; }
.stats { display:grid; grid-template-columns: repeat(4, 1fr); gap:8px; flex:none; }
@media (max-width: 560px) { .stats { grid-template-columns: 1fr 1fr; } }
.stat { border-radius:14px; padding:11px 12px; background: var(--hs-surface); min-width:0; }
.stat .l { font-size:.7rem; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color: var(--secondary-text-color); }
.stat .v { font-size:1.35rem; font-weight:750; margin-top:3px; font-variant-numeric: tabular-nums; white-space:nowrap; }
.stat .v small { font-size:.8rem; font-weight:600; color: var(--secondary-text-color); margin-left:3px; }
.stat .s { font-size:.74rem; color: var(--secondary-text-color); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.up { color: var(--error-color, #ef4444); } .down { color: #16a34a; }
.chartbox { position:relative; border-radius:16px; padding:14px 14px 8px; background: var(--hs-surface); flex:none; }
.chartbox h3 { margin:0 0 10px; font-size:.92rem; display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.legend { margin-left:auto; display:flex; gap:12px; font-size:.72rem; font-weight:500; color: var(--secondary-text-color); }
.legend span { display:inline-flex; align-items:center; gap:5px; }
.legend i { width:10px; height:10px; border-radius:3px; display:inline-block; }
.legend i.ln { height:3px; border-radius:2px; background:#f59e0b; }
.chart { position:relative; }
.chart svg { display:block; width:100%; overflow:visible; }
.chart .ax { fill: var(--secondary-text-color, #888); }
.chart .gl { stroke: var(--divider-color, rgba(127,127,127,.3)); }
.chart .ph { fill: var(--secondary-text-color, #888); }
.chart .col { cursor:pointer; }
.chart .col:hover .bg, .chart .col.hl .bg { fill: rgba(127,127,127,.12); }
.tip { position:absolute; pointer-events:none; background: var(--card-background-color, #fff); color: var(--primary-text-color, #111);
  border:1px solid var(--divider-color, rgba(127,127,127,.3)); border-radius:12px; padding:9px 12px; font-size:.82rem; line-height:1.4;
  min-width:160px; white-space:nowrap; box-shadow: 0 8px 24px rgba(0,0,0,.22); z-index:3; display:none; }
.tip .th { font-weight:700; margin-bottom:3px; }
.tip .tr { display:flex; justify-content:space-between; gap:14px; font-variant-numeric: tabular-nums; }
.tip .tr span:first-child { color: var(--secondary-text-color); }
.hint { font-size:.75rem; color: var(--secondary-text-color); margin-top:6px; line-height:1.4; }
.sens { border-radius:16px; padding:12px 14px; background: var(--hs-surface); flex:none; }
.sens h3 { margin:0 0 6px; font-size:.88rem; }
.srow { display:flex; align-items:center; gap:8px; font-size:.8rem; padding:4px 0; color: var(--primary-text-color); }
.srow span { color: var(--secondary-text-color); margin-left:auto; text-align:right; font-variant-numeric: tabular-nums; }
.srow code { font-size:.74rem; color: var(--secondary-text-color); }
.loadbar { height:3px; border-radius:3px; overflow:hidden; background: rgba(127,127,127,.15); position:relative; flex:none; }
.loadbar::after { content:""; position:absolute; inset:0; width:35%; background: var(--primary-color, #03a9f4); animation: slide 1s ease-in-out infinite; }
@keyframes slide { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
`;

class HaStromDeviceDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._period = "day";
    this._offset = 0;
    const now = new Date();
    this._custom = { from: toDateInput(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6)), to: toDateInput(now) };
    this._data = null;
    this._loading = true;
  }
  set hass(h) {
    this._hass = h;
    const el = this.shadowRoot?.querySelector("[data-live]");
    if (el && this.device) {
      const w = deviceLiveW(h, this.device);
      if (w !== null) { el.querySelector("b").textContent = fmtW(w); el.classList.toggle("on", w >= 2); }
    }
  }
  get hass() { return this._hass; }

  connectedCallback() {
    const ha = document.querySelector("home-assistant");
    if (ha) {
      const cs = getComputedStyle(ha);
      for (const v of ["--card-background-color", "--primary-text-color", "--secondary-text-color", "--secondary-background-color",
        "--divider-color", "--primary-color", "--error-color", "--warning-color", "--paper-font-body1_-_font-family"]) {
        const val = cs.getPropertyValue(v);
        if (val) this.style.setProperty(v, val.trim());
      }
    }
    this.shadowRoot.addEventListener("click", (e) => this._onClick(e));
    this.shadowRoot.addEventListener("change", (e) => { const k = e.target?.dataset?.custom; if (k) this._custom[k] = e.target.value; });
    this.shadowRoot.addEventListener("mousemove", (e) => this._onHover(e));
    this.shadowRoot.addEventListener("touchstart", (e) => this._onHover(e), { passive: true });
    this.shadowRoot.addEventListener("mouseout", (e) => { if (!e.relatedTarget?.closest?.(".chart")) this._hideTip(); });
    this._key = (e) => { if (e.key === "Escape") this._close(); };
    window.addEventListener("keydown", this._key);
    this._render();
    this._load();
  }
  disconnectedCallback() { window.removeEventListener("keydown", this._key); this._ro?.disconnect(); }
  _close() { this.remove(); this.onClose && this.onClose(); }

  _range(offset = this._offset) {
    if (this._period !== "custom") return buildRange(this._period, this._custom, offset);
    const r = buildRange("custom", this._custom, 0);
    if (!offset) return r;
    // Vergleichszeitraum gleicher Länge direkt davor
    const len = r.end - r.start;
    const from = new Date(r.start.getTime() - len), to = new Date(r.start.getTime() - 864e5);
    return buildRange("custom", { from: toDateInput(from), to: toDateInput(to) }, 0);
  }

  async _load() {
    const hass = this._hass, dev = this.device;
    const settings = { ...this.settings, devices: [dev] };
    const range = this._range();
    const prev = this._range(this._period === "custom" ? 1 : this._offset - 1);
    this._loading = true;
    this._render();
    const token = (this._token = Symbol());
    try {
      const pids = devicePowerIds(hass, dev);
      const [cur, before, curve] = await Promise.all([
        loadEnergy(hass, settings, range, []),
        loadEnergy(hass, settings, prev, []).catch(() => null),
        range.step === "hour" && pids.length ? loadPowerCurve(hass, pids, range.start.getTime(), Math.min(range.end.getTime(), Date.now()), dev.invert).catch(() => []) : Promise.resolve([]),
      ]);
      if (token !== this._token) return;
      const now = Date.now();
      const running = range.start.getTime() <= now && range.end.getTime() > now;
      const elapsed = now - range.start.getTime();
      let prevTotal = null;
      if (before) {
        const d = before.devices[0];
        prevTotal = running
          ? d.series.reduce((a, v, i) => a + (before.range.buckets[i].start < before.range.start.getTime() + elapsed ? v : 0), 0)
          : d.total;
      }
      this._data = { range, dev: cur.devices[0], prevTotal, prevRange: prev, running, curve, anomalies: cur.anomalies.length, loadedAt: now };
      this._error = null;
    } catch (e) {
      if (token !== this._token) return;
      this._error = e?.message || String(e);
    }
    this._loading = false;
    this._render();
  }

  _navLabel() {
    const r = this._range();
    const s = r.start, now = new Date();
    const yr = (d) => d.getFullYear() !== now.getFullYear() ? ` ${d.getFullYear()}` : "";
    if (this._period === "day") {
      const tag = this._offset === 0 ? "heute" : this._offset === -1 ? "gestern" : "";
      return { html: `<b>${s.toLocaleDateString("de-DE", { weekday: "long" })}</b> ${s.toLocaleDateString("de-DE", { day: "numeric", month: "long" })}${yr(s)}`, tag };
    }
    if (this._period === "week") {
      const e = new Date(r.end.getTime() - 1);
      const kw = isoWeek(s);
      return { html: `<b>KW ${kw}</b> ${s.toLocaleDateString("de-DE", { day: "numeric", month: "short" })} – ${e.toLocaleDateString("de-DE", { day: "numeric", month: "short" })}${yr(e)}`, tag: this._offset === 0 ? "aktuell" : this._offset === -1 ? "letzte" : "" };
    }
    if (this._period === "month") return { html: `<b>${MONTHS_LONG[s.getMonth()]}</b> ${s.getFullYear()}`, tag: this._offset === 0 ? "aktuell" : "" };
    if (this._period === "year") return { html: `<b>${s.getFullYear()}</b>`, tag: this._offset === 0 ? "aktuell" : "" };
    return { html: "", tag: "" };
  }

  _compareWord() {
    return { day: "Vortag", week: "Vorwoche", month: "Vormonat", year: "Vorjahr", custom: "Zeitraum davor" }[this._period];
  }

  _render() {
    const dev = this.device || {};
    const color = dev.color || "#7c5cff";
    const name = dev.name || friendly(this._hass, dev.entity_id);
    const price = (Number(this.settings?.price_ct) || 0) / 100;
    const d = this._data;
    const live = deviceLiveW(this._hass, dev);
    const sensors = deviceSensors(dev);

    const tabs = [["day", "Tag"], ["week", "Woche"], ["month", "Monat"], ["year", "Jahr"], ["custom", svgIcon(P.cal, 19)]]
      .map(([k, l]) => `<button class="tab ${this._period === k ? "active" : ""}" data-act="period" data-period="${k}" ${k === "custom" ? `title="Zeitraum wählen" aria-label="Zeitraum wählen"` : ""}>${l}</button>`).join("");
    let nav = "";
    if (this._period === "custom") {
      nav = `<div class="custom">
        <label>Von<input type="date" data-custom="from" value="${this._custom.from}" max="${toDateInput(new Date())}"></label>
        <label>Bis<input type="date" data-custom="to" value="${this._custom.to}" max="${toDateInput(new Date())}"></label>
        <button class="btn prim" data-act="apply">Anzeigen</button></div>`;
    } else {
      const nl = this._navLabel();
      nav = `<div class="mnav">
        <button class="mbtn" data-act="prev" title="Zurück">${svgIcon(P.chevronLeft, 22)}</button>
        <div class="mname">${nl.html}${nl.tag ? `<span class="mnow">${nl.tag}</span>` : ""}</div>
        <button class="mbtn" data-act="next" title="Weiter" ${this._offset >= 0 ? "disabled" : ""}>${svgIcon(P.chevronRight, 22)}</button></div>`;
    }

    let stats = "", chart = "", hint = "";
    if (d) {
      const x = d.dev, r = d.range;
      const total = x.total;
      // Spitze
      let mi = -1, mv = 0;
      x.series.forEach((v, i) => { if (v > mv) { mv = v; mi = i; } });
      let peakV = "–", peakS = "noch kein Verbrauch";
      if (mi >= 0) {
        const bd = new Date(r.buckets[mi].start);
        peakV = `${fmtKwh(mv)}<small>kWh</small>`;
        peakS = r.step === "hour" ? `${pad(bd.getHours())}–${pad((bd.getHours() + 1) % 24)} Uhr` : r.step === "day" ? bd.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short" }) : `${MONTHS_LONG[bd.getMonth()]} ${bd.getFullYear()}`;
      }
      const maxW = d.curve.length ? Math.max(...d.curve.map((c) => c.max)) : null;
      if (maxW !== null && maxW > 0 && r.step === "hour") {
        const at = d.curve.find((c) => c.max === maxW);
        peakV = fmtW(maxW).replace(/ (k?W)$/, "<small>$1</small>");
        peakS = `höchster Wert um ${new Date(at.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} Uhr`;
      }
      // Durchschnitt
      const elapsedH = Math.max(1 / 60, (Math.min(Date.now(), r.end.getTime()) - r.start.getTime()) / 3.6e6);
      const avgW = (total / elapsedH) * 1000;
      const avgS = r.step === "hour" ? `Ø ${fmtW(avgW)} Leistung` : `Ø ${fmtKwh(total / Math.max(1, elapsedH / 24))} kWh pro Tag`;
      // Vergleich
      let cmpV = "–", cmpS = `kein Wert für ${this._compareWord()}`;
      if (d.prevTotal !== null && d.prevTotal > 0.0005) {
        const diff = total - d.prevTotal;
        const pct = (diff / d.prevTotal) * 100;
        cmpV = `<span class="${diff > 0.0005 ? "up" : diff < -0.0005 ? "down" : ""}">${diff >= 0 ? "+" : "−"}${fmtNum(Math.abs(pct), Math.abs(pct) < 10 ? 1 : 0)}<small>%</small></span>`;
        cmpS = `${this._compareWord()}: ${fmtKwh(d.prevTotal)} kWh`;
      } else if (d.prevTotal !== null) cmpS = `${this._compareWord()}: kein Verbrauch`;
      stats = `<div class="stats">
        <div class="stat"><div class="l">Verbrauch</div><div class="v">${fmtKwh(total)}<small>kWh</small></div><div class="s">${esc(avgS)}</div></div>
        <div class="stat"><div class="l">Kosten</div><div class="v">${fmtEur(total * price)}</div><div class="s">${fmtNum(Number(this.settings?.price_ct) || 0, 2)} ct/kWh</div></div>
        <div class="stat"><div class="l">Spitze</div><div class="v">${peakV}</div><div class="s">${esc(peakS)}</div></div>
        <div class="stat" title="${d?.running ? `Verglichen bis zum gleichen Zeitpunkt (${esc(this._compareWord())})` : ""}"><div class="l">Vergleich</div><div class="v">${cmpV}</div><div class="s">${esc(cmpS)}</div></div>
      </div>`;
      const title = r.step === "hour" ? "Tagesverlauf" : r.step === "day" ? "Verlauf pro Tag" : "Verlauf pro Monat";
      const unitWord = r.step === "hour" ? "kWh je Stunde" : r.step === "day" ? "kWh je Tag" : "kWh je Monat";
      chart = `<div class="chartbox"><h3>${svgIcon(P.chartBar, 18)}${title}
          <span class="legend"><span><i style="background:${esc(color)}"></i>${unitWord}</span>${d.curve.length ? `<span><i class="ln"></i>Leistung</span>` : ""}</span></h3>
        <div class="chart"><svg viewBox="0 0 300 200"></svg><div class="tip"></div></div>
        ${r.step === "hour" && !d.curve.length ? `<div class="hint">${devicePowerIds(this._hass, dev).length ? "Für diesen Tag gibt es keine 5-Minuten-Leistungswerte mehr (Home Assistant hebt sie standardmäßig ca. 10 Tage auf)." : "Tipp: Mit einem Leistungssensor (W) in den Einstellungen siehst du hier zusätzlich die Leistungskurve."}</div>` : ""}
        ${d.anomalies ? `<div class="hint">${d.anomalies} unplausible${d.anomalies === 1 ? "r" : ""} Messwert${d.anomalies === 1 ? "" : "e"} ignoriert.</div>` : ""}</div>`;
    }
    const log = deviceLog(dev).filter((e) => e.until);
    const sens = `<div class="sens"><h3>Sensoren</h3>
      ${sensors.map((sn, i) => {
        const pid = sensorKind(this._hass, sn.entity_id) === "power" ? "" : sn.power_entity || findPowerSensor(this._hass, sn.entity_id);
        const w = livePowerW(this._hass, sensorKind(this._hass, sn.entity_id) === "power" ? sn.entity_id : pid);
        return `<div class="srow">${svgIcon(P.flash, 15)}<div>${esc(friendly(this._hass, sn.entity_id))}<br><code>${esc(sn.entity_id)}${pid ? ` · ${esc(pid)}` : ""}</code></div><span>${w !== null ? fmtW(dev.invert ? Math.abs(w) : w) : ""}</span></div>`;
      }).join("")}
      ${log.map((e) => `<div class="srow" style="opacity:.75">${svgIcon(P.refresh, 15)}<div>Früher: ${esc(friendly(this._hass, e.entity_id))}<br><code>${esc(e.entity_id)}</code></div><span>bis ${new Date(e.to).toLocaleDateString("de-DE")}</span></div>`).join("")}</div>`;

    const scroll = this.shadowRoot.querySelector(".body")?.scrollTop || 0;
    this.shadowRoot.innerHTML = `<style>${DIALOG_CSS}${DEVICE_CSS}</style>
      <div class="backdrop" data-act="close"></div>
      <div class="dlg" role="dialog" aria-label="${esc(name)}">
        <div class="dh"><div class="badge" style="background:${esc(color)}22;color:${esc(color)}"><ha-icon icon="${esc(deviceIcon(dev))}"></ha-icon></div>
          <div class="ht"><h2>${esc(name)}</h2><div class="hs">${sensors.length > 1 ? `${sensors.length} Sensoren zusammengefasst` : esc(friendly(this._hass, dev.entity_id))}</div></div>
          ${live !== null ? `<span class="live ${live >= 2 ? "on" : ""}" data-live><span class="dot"></span><b>${fmtW(live)}</b></span>` : ""}
          <button class="iconbtn" data-act="close" title="Schließen">${svgIcon(P.close)}</button></div>
        <div class="body">
          <div class="tabs">${tabs}</div>${nav}
          ${this._loading ? `<div class="loadbar"></div>` : ""}
          ${this._error ? `<div class="note bad">Fehler beim Laden: ${esc(this._error)}</div>` : ""}
          ${stats}${chart}${sens}
        </div>
      </div>`;
    const body = this.shadowRoot.querySelector(".body");
    if (body) body.scrollTop = scroll;
    this._drawChart();
    if (!this._ro) {
      this._ro = new ResizeObserver(() => {
        const w = Math.round(this.shadowRoot.querySelector(".chart")?.clientWidth || 0);
        if (w && Math.abs(w - (this._chartW || 0)) > 6) this._drawChart();
      });
    }
    this._ro.disconnect();
    const ch = this.shadowRoot.querySelector(".chart");
    if (ch) this._ro.observe(ch);
  }

  _drawChart() {
    const box = this.shadowRoot.querySelector(".chart");
    const d = this._data;
    if (!box || !d) return;
    const W = Math.max(260, Math.round(box.clientWidth) || 600);
    this._chartW = W;
    const H = W < 460 ? 190 : 240, top = 10, bottom = 20, left = d.curve.length ? 44 : 0, right = 54;
    const ch = H - top - bottom;
    const r = d.range, n = r.buckets.length;
    const series = d.dev.series;
    const color = this.device.color || "#7c5cff";
    const max = Math.max(...series, 0.001);
    const plotW = W - left - right;
    const slot = plotW / n;
    const bw = Math.max(2, Math.min(slot * 0.66, 34));
    const now = Date.now();
    let out = "";
    // Raster + Achsen
    const maxW = d.curve.length ? Math.max(...d.curve.map((c) => c.w), 1) : 0;
    [0.5, 1].forEach((f) => {
      const y = top + ch - ch * f;
      out += `<line x1="${left}" x2="${left + plotW}" y1="${y}" y2="${y}" class="gl" stroke-dasharray="3 4"/>
        <text x="${W}" y="${y + 3.5}" text-anchor="end" font-size="10" class="ax">${fmtKwh(max * f)} kWh</text>`;
      if (maxW) out += `<text x="0" y="${y + 3.5}" font-size="10" class="ax" fill="#f59e0b" style="fill:#d98a0b">${fmtW(maxW * f)}</text>`;
    });
    out += `<line x1="${left}" x2="${left + plotW}" y1="${top + ch}" y2="${top + ch}" class="gl"/>`;
    // Balken
    series.forEach((v, i) => {
      const b = r.buckets[i];
      const x = left + i * slot + (slot - bw) / 2;
      const future = b.start > now;
      const h = (v / max) * ch;
      out += `<g class="col" data-i="${i}"><rect class="bg" x="${left + i * slot}" y="0" width="${slot}" height="${H - bottom}" fill="transparent" rx="5"/>`;
      if (future || v <= 0.0005) out += `<rect x="${x}" y="${top + ch - 3}" width="${bw}" height="3" rx="1.5" class="ph" style="fill-opacity:${future ? ".12" : ".25"}"/>`;
      else out += `<path d="${roundedTop(x, top + ch - h, bw, h, Math.min(4, bw / 2))}" fill="${esc(color)}" fill-opacity="${d.curve.length ? ".55" : ".85"}"/>`;
      out += `</g>`;
    });
    // Leistungskurve
    if (d.curve.length) {
      const t0 = r.start.getTime(), span = r.end.getTime() - t0;
      const px = (t) => left + ((t + 150000 - t0) / span) * plotW; // Mitte des 5-Minuten-Fensters
      const py = (w) => top + ch - (Math.max(0, w) / maxW) * ch;
      const pts = d.curve.map((c) => `${px(c.t).toFixed(1)},${py(c.w).toFixed(1)}`);
      const base = (top + ch).toFixed(1);
      out += `<defs><linearGradient id="dvA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59e0b" stop-opacity=".25"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></linearGradient></defs>
        <path d="M${px(d.curve[0].t).toFixed(1)},${base} L${pts.join(" L")} L${px(d.curve[d.curve.length - 1].t).toFixed(1)},${base} Z" fill="url(#dvA)" pointer-events="none"/>
        <path d="M${pts.join(" L")}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>`;
    }
    // Beschriftung
    const lab = (i, t) => `<text x="${left + i * slot + slot / 2}" y="${H - 4}" text-anchor="middle" font-size="11" class="ax">${t}</text>`;
    r.buckets.forEach((b, i) => {
      const dt = new Date(b.start);
      if (r.step === "hour") { if (dt.getHours() % 3 === 0) out += lab(i, `${dt.getHours()}`); }
      else if (r.step === "day") {
        if (n <= 7) out += lab(i, dt.toLocaleDateString("de-DE", { weekday: "short" }).replace(".", ""));
        else { const every = n > 45 ? 14 : n > 20 ? 5 : n > 10 ? 2 : 1; if (n <= 31 ? (dt.getDate() === 1 || dt.getDate() % every === 0) && dt.getDate() <= 30 : i % every === 0) out += lab(i, n <= 31 ? `${dt.getDate()}` : `${dt.getDate()}.${dt.getMonth() + 1}.`); }
      } else out += lab(i, n <= 12 ? MONTHS_SHORT[dt.getMonth()].slice(0, n <= 6 ? 3 : 1) : (i % 3 === 0 ? `${MONTHS_SHORT[dt.getMonth()]} ${String(dt.getFullYear()).slice(2)}` : ""));
    });
    const svg = box.querySelector("svg");
    svg.outerHTML = `<svg viewBox="0 0 ${W} ${H}" style="height:${H}px">${out}</svg>`;
  }

  _onHover(ev) {
    const col = ev.target?.closest?.(".col");
    const tip = this.shadowRoot.querySelector(".tip");
    const d = this._data;
    if (!col || !tip || !d) return this._hideTip();
    const i = Number(col.dataset.i);
    const r = d.range, b = r.buckets[i];
    const v = d.dev.series[i];
    const price = (Number(this.settings?.price_ct) || 0) / 100;
    const dt = new Date(b.start);
    const label = r.step === "hour" ? `${dt.toLocaleDateString("de-DE", { day: "numeric", month: "short" })} · ${pad(dt.getHours())}:00–${pad((dt.getHours() + 1) % 24)}:00 Uhr`
      : r.step === "day" ? dt.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }) : `${MONTHS_LONG[dt.getMonth()]} ${dt.getFullYear()}`;
    let rows = `<div class="tr"><span>Verbrauch</span><b>${fmtKwh(v)} kWh</b></div><div class="tr"><span>Kosten</span><span>${fmtEur(v * price)}</span></div>`;
    const pts = d.curve.filter((c) => c.t >= b.start && c.t < b.end);
    if (pts.length) {
      rows += `<div class="tr"><span>Ø Leistung</span><span>${fmtW(pts.reduce((a, c) => a + c.w, 0) / pts.length)}</span></div>
        <div class="tr"><span>Höchstwert</span><span>${fmtW(Math.max(...pts.map((c) => c.max)))}</span></div>`;
    } else if (r.step === "hour" && b.start <= Date.now()) {
      const hrs = Math.max(1 / 60, (Math.min(b.end, Date.now()) - b.start) / 3.6e6);
      rows += `<div class="tr"><span>Ø Leistung</span><span>${fmtW((v / hrs) * 1000)}</span></div>`;
    }
    const sum = d.dev.total;
    if (sum > 0) rows += `<div class="tr"><span>Anteil</span><span>${fmtNum((v / sum) * 100, 1)} %</span></div>`;
    tip.innerHTML = `<div class="th">${esc(label)}</div>${rows}`;
    this.shadowRoot.querySelectorAll(".col.hl").forEach((e) => e.classList.remove("hl"));
    col.classList.add("hl");
    const chart = this.shadowRoot.querySelector(".chart");
    const cr = chart.getBoundingClientRect(), br = col.getBoundingClientRect();
    tip.style.display = "block";
    const tw = tip.offsetWidth;
    let lft = br.right - cr.left + 8;
    if (lft + tw > cr.width) lft = br.left - cr.left - tw - 8;
    tip.style.left = `${Math.max(0, Math.min(cr.width - tw, lft))}px`;
    tip.style.top = `0px`;
  }
  _hideTip() {
    const tip = this.shadowRoot?.querySelector(".tip");
    if (tip) tip.style.display = "none";
    this.shadowRoot?.querySelectorAll(".col.hl").forEach((e) => e.classList.remove("hl"));
  }

  _onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const a = el.dataset.act;
    if (a === "close") return this._close();
    if (a === "period") {
      if (el.dataset.period === this._period) return;
      this._period = el.dataset.period;
      this._offset = 0;
      this._data = null;
      if (this._period === "custom") { this._render(); return; }
      return this._load();
    }
    if (a === "prev" || a === "next") {
      this._offset = Math.min(0, this._offset + (a === "next" ? 1 : -1));
      this._data = null;
      return this._load();
    }
    if (a === "apply") { this._data = null; return this._load(); }
  }
}
function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y0) / 864e5 + 1) / 7);
}
function roundedTop(x, y, w, h, r) {
  r = Math.min(r, h);
  return `M${x},${y + h} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + w - r},${y} Q${x + w},${y} ${x + w},${y + r} L${x + w},${y + h} Z`;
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

if (!customElements.get("ha-strom-popup")) customElements.define("ha-strom-popup", HaStromPopup);
if (!customElements.get("ha-strom-mini-card")) {
  customElements.define("ha-strom-mini-card", HaStromMiniCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "ha-strom-mini-card",
    name: "HA-Strom Mini",
    description: "Kompakt: Stromverbrauch heute in kWh und €. Antippen öffnet die große HA-Strom-Übersicht.",
    preview: false,
    documentationURL: "https://github.com/domiundergroun/HA-Strom",
  });
}
if (!customElements.get("ha-strom-mini-wide-card")) {
  customElements.define("ha-strom-mini-wide-card", HaStromMiniWideCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "ha-strom-mini-wide-card",
    name: "HA-Strom Mini (breit)",
    description: "Über die ganze Breite (4 Kacheln): Verbrauch heute in kWh und €, Tagesverlauf und Live-Verbrauch. Antippen öffnet die große Übersicht.",
    preview: false,
    documentationURL: "https://github.com/domiundergroun/HA-Strom",
  });
}
if (!customElements.get("ha-strom-meter-dialog")) customElements.define("ha-strom-meter-dialog", HaStromMeterDialog);
if (!customElements.get("ha-strom-device-dialog")) customElements.define("ha-strom-device-dialog", HaStromDeviceDialog);
