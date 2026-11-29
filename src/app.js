// Einstieg: Router, Navigation, Service Worker, Sync
import { home, topics, topic, practice, review, progress } from './views/main.js';
import { testView } from './views/test.js';
import { settings } from './views/settings.js';
import { ICONS } from './ui.js';
import { store } from './store.js';
import { dueItems } from './stats.js';
import { applyTheme } from './theme.js';
import { initSync, onSyncChange } from './sync.js';

const ROUTES = {
  '': home,
  themen: topics,
  thema: topic,
  ueben: practice,
  wiederholen: review,
  test: testView,
  fortschritt: progress,
  einstellungen: settings,
};
const NAV = [
  ['', 'Start', ICONS.home],
  ['themen', 'Themen', ICONS.book],
  ['wiederholen', 'Wiederholen', ICONS.repeat],
  ['test', 'Test', ICONS.test],
  ['fortschritt', 'Fortschritt', ICONS.chart],
];
// Diese Seiten dürfen bei Daten-Änderungen von anderen Geräten neu gezeichnet werden
const PASSIVE = new Set(['', 'themen', 'fortschritt', 'wiederholen']);

const viewRoot = document.getElementById('view');
const nav = document.getElementById('nav');
document.getElementById('settings-link').innerHTML = ICONS.gear;
let current = null;

function parse() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  return { name: parts[0] || '', params: parts.slice(1), query: new URLSearchParams(qs) };
}

function renderNav(name) {
  const due = dueItems().length;
  nav.innerHTML = NAV.map(([r, label, icon]) => {
    const active = name === r || (r === 'themen' && (name === 'thema' || name === 'ueben'));
    const badge = r === 'wiederholen' && due ? `<span class="badge">${due > 99 ? '99+' : due}</span>` : '';
    return `<a href="#/${r}" aria-label="${label}" class="${active ? 'active' : ''}" ${active ? 'aria-current="page"' : ''}>${icon}<span>${label}</span>${badge}</a>`;
  }).join('');
}

function route() {
  const r = parse();
  const view = ROUTES[r.name] || home;
  current = r;
  renderNav(r.name);
  // Frischer Container pro Seite: keine hängenden Event-Listener aus der vorherigen Ansicht
  const el = document.createElement('div');
  viewRoot.replaceChildren(el);
  view(el, r.params, r.query);
  viewRoot.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

addEventListener('hashchange', route);
store.onChange((kind) => {
  if (!current) return;
  renderNav(current.name);
  if (kind === 'remote' && PASSIVE.has(current.name)) route();
  if (kind === 'remote') applyTheme();
});

const dot = document.getElementById('sync-dot');
onSyncChange((s) => {
  dot.className = 'sync-dot ' + ({ idle: 'on', busy: 'busy', error: 'err' }[s.status] || '');
  dot.title = s.user ? `Sync: ${s.status === 'error' ? 'Fehler' : 'aktiv'} (${s.user.email})` : '';
});

applyTheme();
route();
initSync();

if ('serviceWorker' in navigator && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
