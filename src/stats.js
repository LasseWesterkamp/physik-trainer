// Auswertungen über den gespeicherten Fortschritt
import { TOPICS, ITEMS } from '../content/index.js';
import { store } from './store.js';
import { isDue, mastery } from './srs.js';

export function topicStats(t) {
  let m = 0, seen = 0, due = 0, ok = 0, bad = 0;
  for (const it of t.items) {
    const st = store.item(it.id);
    m += mastery(st);
    if (st) {
      seen++;
      ok += st.ok || 0;
      bad += st.bad || 0;
      if (isDue(st)) due++;
    }
  }
  const n = t.items.length || 1;
  return { mastery: m / n, seen, total: t.items.length, due, ok, bad, accuracy: ok + bad ? ok / (ok + bad) : null };
}

export function areaStats(areaId) {
  const ts = TOPICS.filter((t) => t.area === areaId);
  let m = 0, n = 0;
  for (const t of ts) {
    for (const it of t.items) { m += mastery(store.item(it.id)); n++; }
  }
  return { mastery: n ? m / n : 0, topics: ts.length };
}

export function dueItems(filter = () => true) {
  const out = [];
  for (const it of ITEMS.values()) {
    if (!filter(it)) continue;
    if (isDue(store.item(it.id))) out.push(it);
  }
  return out;
}

export function totals() {
  let answered = 0, mastered = 0, seen = 0;
  for (const [id, st] of Object.entries(store.state.items)) {
    if (!ITEMS.has(id)) continue;
    seen++;
    answered += st.n || 0;
    if ((st.b || 0) >= 4) mastered++;
  }
  return { answered, mastered, seen, total: ITEMS.size };
}

/** Schwächste Themen: niedrige Trefferquote bei bereits geübten Themen */
export function weakTopics(limit = 5) {
  return TOPICS.map((t) => ({ t, s: topicStats(t) }))
    .filter((x) => x.s.seen > 0 && x.s.accuracy !== null)
    .sort((a, b) => a.s.accuracy - b.s.accuracy || a.s.mastery - b.s.mastery)
    .filter((x) => x.s.accuracy < 0.75)
    .slice(0, limit);
}
