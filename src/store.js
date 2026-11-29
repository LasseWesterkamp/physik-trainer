// Lokaler Speicher (offline-first). Alles liegt in localStorage; sync.js gleicht mit Supabase ab.
import { review, adjustLevel, dayKey } from './srs.js';

const KEY = 'physiktrainer:v1';
const DEFAULT_SETTINGS = { theme: 'auto', level: 'auto', autoLevel: 1, u: 0 };

function fresh() {
  return { items: {}, days: {}, settings: { ...DEFAULT_SETTINGS }, recent: [], sync: { lastPull: 0, lastPush: 0 } };
}

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const s = JSON.parse(raw);
    return { ...fresh(), ...s, settings: { ...DEFAULT_SETTINGS, ...(s.settings || {}) } };
  } catch {
    return fresh();
  }
}

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => localStorage.setItem(KEY, JSON.stringify(state)), 50);
}
function emit(kind) {
  save();
  listeners.forEach((cb) => cb(kind));
}

export const store = {
  get state() { return state; },
  onChange(cb) { listeners.add(cb); return () => listeners.delete(cb); },
  item(id) { return state.items[id]; },

  /** Ergebnis für ein Element speichern. graded=true: zählt fürs automatische Niveau */
  record(id, grade, { graded = true } = {}) {
    const now = Date.now();
    state.items[id] = review(state.items[id], grade, now);
    const dk = dayKey(now);
    const d = state.days[dk] || { n: 0, ok: 0 };
    state.days[dk] = { n: d.n + 1, ok: d.ok + (grade === 'good' ? 1 : 0), u: now };
    if (graded) {
      state.recent = [...state.recent, grade === 'good'].slice(-12);
      if (state.settings.level === 'auto') {
        const r = adjustLevel(state.settings.autoLevel, state.recent);
        if (r.level !== state.settings.autoLevel) {
          state.settings = { ...state.settings, autoLevel: r.level, u: now };
          state.levelChanged = r.level;
        }
        state.recent = r.recent;
      }
    }
    emit('item');
  },

  takeLevelChange() {
    const l = state.levelChanged;
    delete state.levelChanged;
    return l;
  },

  get settings() { return state.settings; },
  setSetting(k, v) {
    state.settings = { ...state.settings, [k]: v, u: Date.now() };
    emit('settings');
  },

  /** Effektives Niveau (1–3) */
  level() {
    const s = state.settings;
    return s.level === 'auto' ? s.autoLevel : Number(s.level);
  },

  // --- für den Sync ---
  replaceFromRemote({ items = {}, days = {}, settings }) {
    for (const [id, st] of Object.entries(items)) {
      if (!state.items[id] || (state.items[id].u || 0) < (st.u || 0)) state.items[id] = st;
    }
    for (const [k, d] of Object.entries(days)) {
      if (!state.days[k] || (state.days[k].u || 0) < (d.u || 0)) state.days[k] = d;
    }
    if (settings && (settings.u || 0) > (state.settings.u || 0)) state.settings = { ...DEFAULT_SETTINGS, ...settings };
    emit('remote');
  },
  setSync(patch) {
    state.sync = { ...state.sync, ...patch };
    save();
  },

  exportJson() { return JSON.stringify(state); },
  importJson(json) {
    const s = JSON.parse(json);
    if (!s.items) throw new Error('Keine gültige Fortschrittsdatei');
    this.replaceFromRemote(s);
  },
  reset() {
    state = fresh();
    localStorage.removeItem(KEY);
    emit('reset');
  },
};

/** Lernserie: aufeinanderfolgende Tage mit mindestens einer Antwort (heute oder gestern endend) */
export function streak(days, now = Date.now()) {
  let n = 0;
  let t = now;
  if (!days[dayKey(t)]) t -= 86400000; // heute noch nichts? dann ab gestern zählen
  while (days[dayKey(t)]) { n++; t -= 86400000; }
  return n;
}
