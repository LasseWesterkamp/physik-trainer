// Einheiten: Dimension, Umrechnungsfaktor in die SI-Basiseinheit, TeX-Darstellung.
// [dimension, faktor, tex, offset]
const RAW = {
  // Länge
  'm': ['len', 1, '\\mathrm{m}'],
  'km': ['len', 1e3, '\\mathrm{km}'],
  'dm': ['len', 1e-1, '\\mathrm{dm}'],
  'cm': ['len', 1e-2, '\\mathrm{cm}'],
  'mm': ['len', 1e-3, '\\mathrm{mm}'],
  'µm': ['len', 1e-6, '\\mu\\mathrm{m}'],
  'nm': ['len', 1e-9, '\\mathrm{nm}'],
  // Fläche
  'm²': ['area', 1, '\\mathrm{m^2}'],
  'km²': ['area', 1e6, '\\mathrm{km^2}'],
  'dm²': ['area', 1e-2, '\\mathrm{dm^2}'],
  'cm²': ['area', 1e-4, '\\mathrm{cm^2}'],
  'mm²': ['area', 1e-6, '\\mathrm{mm^2}'],
  // Volumen
  'm³': ['vol', 1, '\\mathrm{m^3}'],
  'dm³': ['vol', 1e-3, '\\mathrm{dm^3}'],
  'l': ['vol', 1e-3, '\\mathrm{l}'],
  'cm³': ['vol', 1e-6, '\\mathrm{cm^3}'],
  'ml': ['vol', 1e-6, '\\mathrm{ml}'],
  // Zeit
  's': ['time', 1, '\\mathrm{s}'],
  'ms': ['time', 1e-3, '\\mathrm{ms}'],
  'min': ['time', 60, '\\mathrm{min}'],
  'h': ['time', 3600, '\\mathrm{h}'],
  'd': ['time', 86400, '\\mathrm{d}'],
  'a': ['time', 3.156e7, '\\mathrm{a}'],
  // Geschwindigkeit
  'm/s': ['v', 1, '\\mathrm{\\tfrac{m}{s}}'],
  'km/h': ['v', 1 / 3.6, '\\mathrm{\\tfrac{km}{h}}'],
  'km/s': ['v', 1e3, '\\mathrm{\\tfrac{km}{s}}'],
  // Beschleunigung / Ortsfaktor
  'm/s²': ['acc', 1, '\\mathrm{\\tfrac{m}{s^2}}'],
  'N/kg': ['acc', 1, '\\mathrm{\\tfrac{N}{kg}}'],
  // Masse
  'kg': ['mass', 1, '\\mathrm{kg}'],
  'g': ['mass', 1e-3, '\\mathrm{g}'],
  'mg': ['mass', 1e-6, '\\mathrm{mg}'],
  't': ['mass', 1e3, '\\mathrm{t}'],
  // Kraft
  'N': ['force', 1, '\\mathrm{N}'],
  'mN': ['force', 1e-3, '\\mathrm{mN}'],
  'kN': ['force', 1e3, '\\mathrm{kN}'],
  'MN': ['force', 1e6, '\\mathrm{MN}'],
  // Dichte
  'kg/m³': ['dens', 1, '\\mathrm{\\tfrac{kg}{m^3}}'],
  'g/cm³': ['dens', 1000, '\\mathrm{\\tfrac{g}{cm^3}}'],
  // Druck
  'Pa': ['pres', 1, '\\mathrm{Pa}'],
  'hPa': ['pres', 100, '\\mathrm{hPa}'],
  'kPa': ['pres', 1e3, '\\mathrm{kPa}'],
  'MPa': ['pres', 1e6, '\\mathrm{MPa}'],
  'bar': ['pres', 1e5, '\\mathrm{bar}'],
  // Energie
  'J': ['energy', 1, '\\mathrm{J}'],
  'kJ': ['energy', 1e3, '\\mathrm{kJ}'],
  'MJ': ['energy', 1e6, '\\mathrm{MJ}'],
  'Wh': ['energy', 3600, '\\mathrm{Wh}'],
  'kWh': ['energy', 3.6e6, '\\mathrm{kWh}'],
  'eV': ['energy', 1.602e-19, '\\mathrm{eV}'],
  'keV': ['energy', 1.602e-16, '\\mathrm{keV}'],
  'MeV': ['energy', 1.602e-13, '\\mathrm{MeV}'],
  // Leistung
  'W': ['power', 1, '\\mathrm{W}'],
  'mW': ['power', 1e-3, '\\mathrm{mW}'],
  'kW': ['power', 1e3, '\\mathrm{kW}'],
  'MW': ['power', 1e6, '\\mathrm{MW}'],
  // Elektrik
  'V': ['volt', 1, '\\mathrm{V}'],
  'mV': ['volt', 1e-3, '\\mathrm{mV}'],
  'kV': ['volt', 1e3, '\\mathrm{kV}'],
  'A': ['curr', 1, '\\mathrm{A}'],
  'mA': ['curr', 1e-3, '\\mathrm{mA}'],
  'Ω': ['res', 1, '\\Omega'],
  'kΩ': ['res', 1e3, '\\mathrm{k}\\Omega'],
  'MΩ': ['res', 1e6, '\\mathrm{M}\\Omega'],
  'C': ['charge', 1, '\\mathrm{C}'],
  'mAh': ['charge', 3.6, '\\mathrm{mAh}'],
  'Ah': ['charge', 3600, '\\mathrm{Ah}'],
  'T': ['bfield', 1, '\\mathrm{T}'],
  'mT': ['bfield', 1e-3, '\\mathrm{mT}'],
  'µT': ['bfield', 1e-6, '\\mu\\mathrm{T}'],
  'µA': ['curr', 1e-6, '\\mu\\mathrm{A}'],
  'kA': ['curr', 1e3, '\\mathrm{kA}'],
  'GW': ['power', 1e9, '\\mathrm{GW}'],
  'GBq': ['act', 1e9, '\\mathrm{GBq}'],
  'µs': ['time', 1e-6, '\\mu\\mathrm{s}'],
  'µSv/h': ['doserate', 1e-6, '\\mathrm{\\tfrac{\\mu Sv}{h}}'],
  'mSv/h': ['doserate', 1e-3, '\\mathrm{\\tfrac{mSv}{h}}'],
  // Frequenz / Winkelgeschwindigkeit
  'Hz': ['freq', 1, '\\mathrm{Hz}'],
  'kHz': ['freq', 1e3, '\\mathrm{kHz}'],
  'MHz': ['freq', 1e6, '\\mathrm{MHz}'],
  '1/s': ['omega', 1, '\\mathrm{\\tfrac{1}{s}}'],
  'rad/s': ['omega', 1, '\\mathrm{\\tfrac{rad}{s}}'],
  // Temperatur (absolut: °C hat Offset)
  'K': ['temp', 1, '\\mathrm{K}', 0],
  '°C': ['temp', 1, '{}^\\circ\\mathrm{C}', 273.15],
  // Sonstiges
  '°': ['angle', 1, '{}^\\circ'],
  'N/m': ['spring', 1, '\\mathrm{\\tfrac{N}{m}}'],
  'N/cm': ['spring', 100, '\\mathrm{\\tfrac{N}{cm}}'],
  'kg·m/s': ['mom', 1, '\\mathrm{kg\\cdot\\tfrac{m}{s}}'],
  'Ns': ['mom', 1, '\\mathrm{N\\,s}'],
  'Nm': ['torque', 1, '\\mathrm{N\\,m}'],
  'Bq': ['act', 1, '\\mathrm{Bq}'],
  'kBq': ['act', 1e3, '\\mathrm{kBq}'],
  'MBq': ['act', 1e6, '\\mathrm{MBq}'],
  'Sv': ['dose', 1, '\\mathrm{Sv}'],
  'mSv': ['dose', 1e-3, '\\mathrm{mSv}'],
  'µSv': ['dose', 1e-6, '\\mu\\mathrm{Sv}'],
  'J/(kg·K)': ['spheat', 1, '\\mathrm{\\tfrac{J}{kg\\cdot K}}'],
  'kJ/(kg·K)': ['spheat', 1e3, '\\mathrm{\\tfrac{kJ}{kg\\cdot K}}'],
  'J/kg': ['latent', 1, '\\mathrm{\\tfrac{J}{kg}}'],
  'kJ/kg': ['latent', 1e3, '\\mathrm{\\tfrac{kJ}{kg}}'],
  'dpt': ['refr', 1, '\\mathrm{dpt}'],
  '1': ['none', 1, ''],
  '%': ['none', 0.01, '\\%'],
};

export const UNITS = Object.fromEntries(
  Object.entries(RAW).map(([k, [d, f, tex, o]]) => [k, { key: k, dim: d, f, tex, o: o || 0 }])
);

export const DIM_NAMES = {
  len: 'Länge', area: 'Fläche', vol: 'Volumen', time: 'Zeit', v: 'Geschwindigkeit',
  acc: 'Beschleunigung', mass: 'Masse', force: 'Kraft', dens: 'Dichte', pres: 'Druck',
  energy: 'Energie', power: 'Leistung', volt: 'Spannung', curr: 'Stromstärke',
  res: 'Widerstand', charge: 'Ladung', bfield: 'magnetische Flussdichte', freq: 'Frequenz',
  omega: 'Winkelgeschwindigkeit', temp: 'Temperatur', angle: 'Winkel', spring: 'Federkonstante',
  mom: 'Impuls', torque: 'Drehmoment', act: 'Aktivität', dose: 'Äquivalentdosis',
  spheat: 'spezifische Wärmekapazität', latent: 'spezifische Umwandlungswärme',
  refr: 'Brechkraft', doserate: 'Dosisleistung', none: 'Größe ohne Einheit',
};

// Typische Verwechslungen: Diese Dimensionen kommen als Ablenker ins Auswahlmenü.
const CONFUSE = {
  len: ['area', 'time'], area: ['len', 'vol'], vol: ['area', 'mass'], time: ['len', 'freq'],
  v: ['acc', 'len'], acc: ['v', 'force'], mass: ['force', 'dens'], force: ['mass', 'energy'],
  dens: ['mass', 'pres'], pres: ['force', 'energy'], energy: ['power', 'force'],
  power: ['energy', 'force'], volt: ['curr', 'res'], curr: ['volt', 'charge'],
  res: ['volt', 'curr'], charge: ['curr', 'energy'], bfield: ['force', 'curr'],
  freq: ['time', 'omega'], omega: ['freq', 'v'], temp: ['energy'], angle: ['none'],
  spring: ['force', 'energy'], mom: ['energy', 'force'], torque: ['energy', 'force'],
  act: ['time', 'freq'], dose: ['energy', 'act'], spheat: ['energy', 'latent'],
  latent: ['energy', 'spheat'], refr: ['len'], doserate: ['dose', 'act'], none: ['angle'],
};

export function unitTex(key) {
  const u = UNITS[key];
  if (!u) throw new Error(`Unbekannte Einheit: ${key}`);
  return u.tex;
}

export function unitLabel(key) {
  return key === '1' ? 'ohne Einheit' : key;
}

/** Wert in SI-Basiseinheit umrechnen. delta=true: Temperaturdifferenz (kein Offset). */
export function toSI(val, key, delta = false) {
  const u = UNITS[key];
  return val * u.f + (delta ? 0 : u.o);
}

/** Auswahlliste für das Einheiten-Menü: alle Einheiten derselben Dimension + Ablenker */
export function unitOptions(key, extra = []) {
  const u = UNITS[key];
  const set = new Set(Object.values(UNITS).filter((x) => x.dim === u.dim).map((x) => x.key));
  for (const d of CONFUSE[u.dim] || []) {
    const first = Object.values(UNITS).find((x) => x.dim === d);
    if (first) set.add(first.key);
  }
  extra.forEach((k) => set.add(k));
  return [...set];
}

const SUPMAP = { '⁻': '-', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };

/** Zahl einlesen: akzeptiert Komma/Punkt, 1,5e3, 1,5·10^3, 1.5*10^-3, 1,5·10³ */
export function parseNumber(str) {
  if (typeof str !== 'string') return NaN;
  let s = str.trim().replace(/\s+/g, '').replace(/[−–]/g, '-');
  s = s.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + m.split('').map((c) => SUPMAP[c]).join(''));
  s = s.replace(/,/g, '.');
  const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:[eE]([+-]?\d+)|[·*x×]10\^?\(?([+-]?\d+)\)?)?$/);
  if (!m) return NaN;
  const base = parseFloat(m[1]);
  const exp = m[2] ?? m[3];
  return exp !== undefined ? base * 10 ** parseInt(exp, 10) : base;
}

/**
 * Antwort prüfen.
 * @returns {{ok:boolean, unitError:boolean, numberOk:boolean, invalid:boolean}}
 */
export function checkAnswer({ value, unit }, { answer, unit: expUnit, delta = false, exact = false, tol = 0.02, lockUnit = false }) {
  const x = typeof value === 'number' ? value : parseNumber(value);
  if (!isFinite(x)) return { ok: false, invalid: true, unitError: false, numberOk: false };
  // Umrechnungsaufgaben: Ergebnis muss in der gefragten Einheit stehen
  if (lockUnit && unit !== expUnit) return { ok: false, invalid: false, unitError: false, lockedUnit: true, numberOk: false };
  const ue = UNITS[unit];
  const ee = UNITS[expUnit];
  if (!ue || ue.dim !== ee.dim) {
    // Zahl stimmt evtl., aber Einheit passt nicht zur gesuchten Größe
    const numberOk = Math.abs(x - answer) <= Math.abs(answer) * tol;
    return { ok: false, invalid: false, unitError: true, numberOk };
  }
  // Eingabe in die erwartete Einheit umrechnen und dort vergleichen
  // (wichtig für °C: 11 °C statt 10 °C ist falsch, obwohl es in Kelvin nur 0,35 % Abweichung sind)
  const a = answer;
  const b = (toSI(x, unit, delta) - (delta ? 0 : ee.o)) / ee.f;
  const absTol = ee.dim === 'temp' ? 0.05 : 0;
  // relative Toleranz (sonst würden winzige Größen wie 10⁻¹⁵ N immer akzeptiert)
  const numberOk = exact
    ? Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a))
    : Math.abs(a - b) <= Math.max(Math.abs(a) * tol * (1 + 1e-9), absTol, a === 0 ? 1e-12 : 0);
  return { ok: numberOk, invalid: false, unitError: false, numberOk };
}
