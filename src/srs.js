// Leitner-System mit 6 Fächern (0–5). Reine Funktionen, ohne Browser-APIs.
export const DAY = 86400000;
export const MAX_BOX = 5;
// Abstand bis zur nächsten Wiederholung in Tagen, je Fach
export const INTERVALS = [0, 1, 3, 7, 14, 30];

export function startOfDay(t) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
export function dayKey(t = Date.now()) {
  const d = new Date(t);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * Ein Element bewerten.
 * grade: 'good' (gewusst/richtig), 'unsure' (unsicher), 'bad' (falsch)
 */
export function review(st, grade, now = Date.now()) {
  const s = st ? { ...st } : { b: 0, n: 0, ok: 0, bad: 0 };
  s.n = (s.n || 0) + 1;
  if (grade === 'good') {
    s.ok = (s.ok || 0) + 1;
    s.b = Math.min((s.b || 0) + 1, MAX_BOX);
    s.due = startOfDay(now) + INTERVALS[s.b] * DAY;
  } else if (grade === 'unsure') {
    s.b = Math.max(1, Math.min(s.b || 0, 2));
    s.due = startOfDay(now) + DAY;
  } else {
    s.bad = (s.bad || 0) + 1;
    s.b = 0;
    s.due = now + 10 * 60000; // in 10 Minuten nochmal
  }
  s.last = now;
  s.u = now;
  return s;
}

/** Fällig, wenn schon einmal gesehen und Fälligkeit bis Ende heute */
export function isDue(st, now = Date.now()) {
  return !!st && st.due !== undefined && st.due < startOfDay(now) + DAY;
}

/** Beherrschung eines Elements zwischen 0 und 1 */
export function mastery(st) {
  return st ? (st.b || 0) / MAX_BOX : 0;
}

/** Automatisches Niveau anhand der letzten Antworten anpassen */
export function adjustLevel(level, recent) {
  if (recent.length < 8) return { level, recent };
  const acc = recent.filter(Boolean).length / recent.length;
  if (acc >= 0.8 && level < 3) return { level: level + 1, recent: [] };
  if (acc <= 0.4 && level > 1) return { level: level - 1, recent: [] };
  return { level, recent: recent.slice(-12) };
}
