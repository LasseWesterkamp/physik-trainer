// Sync mit Supabase: offline-first, last-write-wins pro Element.
// Lokale Daten bleiben die Quelle der Wahrheit; der Server gleicht nur zwischen Geräten ab.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { store } from './store.js';

const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
let client = null;
let user = null;
let status = 'off'; // off | idle | busy | error
let lastError = '';
const listeners = new Set();
let pushTimer = null;
let running = null;

export const syncConfigured = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);
export const syncState = () => ({ status, user, lastError, configured: syncConfigured(), sync: store.state.sync });
export function onSyncChange(cb) { listeners.add(cb); return () => listeners.delete(cb); }
function setStatus(s, err = '') {
  status = s;
  lastError = err;
  listeners.forEach((cb) => cb(syncState()));
}

async function getClient() {
  if (client) return client;
  const { createClient } = await import(SDK);
  client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
  });
  return client;
}

export async function initSync() {
  if (!syncConfigured()) return;
  try {
    const sb = await getClient();
    const { data } = await sb.auth.getSession();
    // ?code=… aus dem Bestätigungslink entfernen
    if (location.search.includes('code=')) history.replaceState(null, '', location.pathname + location.hash);
    handleUser(data.session?.user || null);
    sb.auth.onAuthStateChange((_e, session) => handleUser(session?.user || null));
  } catch (e) {
    setStatus('error', 'Supabase konnte nicht geladen werden (offline?)');
  }
  store.onChange((kind) => {
    if (kind === 'remote' || !user) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(syncNow, 4000);
  });
  addEventListener('online', () => user && syncNow());
  document.addEventListener('visibilitychange', () => {
    if (!user) return;
    if (document.visibilityState === 'hidden') syncNow();
    else syncNow();
  });
}

function handleUser(u) {
  const changed = (u?.id || null) !== (user?.id || null);
  user = u;
  if (!u) { setStatus('off'); return; }
  if (changed) {
    // Anderer Account als beim letzten Sync? Dann alles neu abgleichen.
    if (store.state.sync.userId !== u.id) store.setSync({ userId: u.id, lastPull: null, lastPush: 0 });
    syncNow();
  }
}

export async function signIn(email, password) {
  const sb = await getClient();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(translate(error.message));
}
export async function signUp(email, password) {
  const sb = await getClient();
  const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw new Error(translate(error.message));
  return { needsConfirm: !data.session };
}
export async function magicLink(email) {
  const sb = await getClient();
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw new Error(translate(error.message));
}
export async function signOut() {
  const sb = await getClient();
  await sb.auth.signOut();
  user = null;
  setStatus('off');
}

function translate(m) {
  if (/Invalid login credentials/i.test(m)) return 'E-Mail oder Passwort falsch.';
  if (/Email not confirmed/i.test(m)) return 'Bitte bestätige zuerst deine E-Mail-Adresse (Link im Postfach).';
  if (/User already registered/i.test(m)) return 'Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.';
  if (/Password should be at least/i.test(m)) return 'Das Passwort ist zu kurz (mindestens 6 Zeichen).';
  if (/rate limit/i.test(m)) return 'Zu viele Versuche. Bitte kurz warten.';
  return m;
}

/** Abgleich: erst holen (Server-Zeitstempel), dann eigene Änderungen hochladen */
export function syncNow() {
  if (!user || !navigator.onLine) return Promise.resolve();
  if (running) return running;
  running = doSync().finally(() => { running = null; });
  return running;
}

async function doSync() {
  const sb = await getClient();
  setStatus('busy');
  try {
    const s = store.state.sync;
    const startedAt = Date.now();

    // 1) Holen: alles, was seit dem letzten Abruf auf dem Server angekommen ist
    const items = {}, days = {};
    let maxSynced = s.lastPull || null;
    for (let from = 0; ; from += 1000) {
      let q = sb.from('physik_progress').select('item_id,data,synced_at').order('synced_at').range(from, from + 999);
      if (s.lastPull) q = q.gt('synced_at', s.lastPull);
      const { data, error } = await q;
      if (error) throw error;
      for (const r of data) {
        if (r.item_id.startsWith('_day:')) days[r.item_id.slice(5)] = r.data;
        else items[r.item_id] = r.data;
        if (!maxSynced || r.synced_at > maxSynced) maxSynced = r.synced_at;
      }
      if (data.length < 1000) break;
    }
    const { data: setRow, error: setErr } = await sb.from('physik_settings').select('data').maybeSingle();
    if (setErr) throw setErr;
    store.replaceFromRemote({ items, days, settings: setRow?.data });

    // 2) Hochladen: alles, was sich lokal seit dem letzten Upload geändert hat
    const since = s.lastPush || 0;
    const st = store.state;
    const rows = [];
    for (const [id, v] of Object.entries(st.items)) if ((v.u || 0) > since) rows.push({ item_id: id, data: v, updated_at: new Date(v.u).toISOString() });
    for (const [k, v] of Object.entries(st.days)) if ((v.u || 0) > since) rows.push({ item_id: '_day:' + k, data: v, updated_at: new Date(v.u).toISOString() });
    for (let i = 0; i < rows.length; i += 500) {
      const { error } = await sb.from('physik_progress').upsert(rows.slice(i, i + 500), { onConflict: 'user_id,item_id' });
      if (error) throw error;
    }
    if ((st.settings.u || 0) > since) {
      const { error } = await sb.from('physik_settings').upsert({ data: st.settings, updated_at: new Date(st.settings.u || Date.now()).toISOString() }, { onConflict: 'user_id' });
      if (error) throw error;
    }
    store.setSync({ lastPull: maxSynced, lastPush: startedAt, lastSyncAt: Date.now(), userId: user.id });
    setStatus('idle');
  } catch (e) {
    console.error('Sync-Fehler', e);
    setStatus('error', e.message || String(e));
  }
}
