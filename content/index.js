// Register aller Themen. Neue Themen: Datei in content/topics/ und generators/ anlegen und hier eintragen.
import { MODULES } from './modules.js';

export const AREAS = [
  { id: 'grund', title: 'Grundwerkzeuge', icon: '📐' },
  { id: 'mech', title: 'Mechanik & Energie', icon: '⚙️' },
  { id: 'elek', title: 'Elektrik & Magnetismus', icon: '⚡' },
  { id: 'owa', title: 'Optik, Akustik, Wärme', icon: '🔭' },
  { id: 'kern', title: 'Atom- & Kernphysik', icon: '⚛️' },
  { id: 'k11', title: 'Klasse 11: Mechanik', icon: '🚀' },
];

export const GRADES = ['5/6', '7/8', '9/10', '11'];

export const TYPES = {
  card: 'Karteikarten',
  q: 'Verständnis',
  gen: 'Rechnen',
};

export const TOPICS = [];
export const ITEMS = new Map();

for (const [topic, gens] of MODULES) {
  const t = { ...topic, generators: gens || [], items: [] };
  t.cards.forEach((c, i) => t.items.push({ id: `${t.id}:c${i + 1}`, type: 'card', topic: t, l: c.l, data: c }));
  t.questions.forEach((q, i) => t.items.push({ id: `${t.id}:q${i + 1}`, type: 'q', topic: t, l: q.l, data: q }));
  t.generators.forEach((g, i) => t.items.push({ id: `${t.id}:g${i + 1}`, type: 'gen', topic: t, l: g.level, data: g }));
  t.items.forEach((it) => ITEMS.set(it.id, it));
  TOPICS.push(t);
}

const AREA_ORDER = Object.fromEntries(AREAS.map((a, i) => [a.id, i]));
const GRADE_ORDER = Object.fromEntries(GRADES.map((g, i) => [g, i]));
TOPICS.sort((a, b) => AREA_ORDER[a.area] - AREA_ORDER[b.area] || GRADE_ORDER[a.grade] - GRADE_ORDER[b.grade]);

export const topicById = (id) => TOPICS.find((t) => t.id === id);
export const areaById = (id) => AREAS.find((a) => a.id === id);
