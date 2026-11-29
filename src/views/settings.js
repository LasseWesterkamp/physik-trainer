// Einstellungen: Design, Niveau, Sync, Export/Import, Zurücksetzen
import { store } from '../store.js';
import { setHtml, esc, toast } from '../ui.js';
import { syncState, signIn, signUp, magicLink, signOut, syncNow, onSyncChange } from '../sync.js';
import { applyTheme } from '../theme.js';

let unsub = null;

export function settings(el) {
  unsub?.();
  const s = store.settings;
  const ss = syncState();
  const chip = (k, v, l) => `<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="${String(s[k]) === String(v)}">${l}</button>`;
  setHtml(el, `
    <h1>Einstellungen</h1>
    <div class="card">
      <h2>Design</h2>
      <div class="chips">${chip('theme', 'auto', 'Wie System')}${chip('theme', 'light', '☀️ Hell')}${chip('theme', 'dark', '🌙 Dunkel')}</div>
    </div>
    <div class="card">
      <h2>Niveau</h2>
      <div class="chips">${chip('level', 'auto', `Automatisch (Stufe ${s.autoLevel})`)}${chip('level', 1, '1 · Grundlagen')}${chip('level', 2, '2 · Standard')}${chip('level', 3, '3 · LK')}</div>
    </div>
    <div class="card sync-card"></div>
    <div class="card">
      <h2>Daten</h2>
      <p class="small muted">Dein Fortschritt liegt auf diesem Gerät${ss.user ? ' und wird mit deinem Konto synchronisiert' : ''}.</p>
      <div class="row">
        <button class="btn export">Fortschritt exportieren</button>
        <label class="btn">Importieren<input type="file" accept="application/json" class="import" hidden></label>
        <button class="btn bad reset">Alles zurücksetzen</button>
      </div>
    </div>
    <p class="small muted">Physik-Trainer · Inhalte nach dem Kerncurriculum Niedersachsen (Gymnasium) · <a href="./tests/">Selbsttest</a></p>`);

  el.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => {
    const { k, v } = b.dataset;
    store.setSetting(k, k === 'level' && v !== 'auto' ? Number(v) : v);
    if (k === 'theme') applyTheme();
    settings(el);
  }));

  const syncCard = el.querySelector('.sync-card');
  const renderSync = () => {
    const st = syncState();
    if (!st.configured) {
      setHtml(syncCard, `<h2>Sync zwischen Geräten</h2><p class="small muted">Noch nicht eingerichtet: In <code>src/config.js</code> fehlen Supabase-URL und anon Key (siehe README). Die App funktioniert trotzdem vollständig offline auf diesem Gerät.</p>`);
      return;
    }
    if (st.user) {
      const last = st.sync.lastSyncAt ? new Date(st.sync.lastSyncAt).toLocaleString('de-DE') : 'noch nie';
      const label = { idle: '✓ synchronisiert', busy: '⟳ synchronisiere …', error: '⚠ Fehler', off: '' }[st.status];
      setHtml(syncCard, `
        <h2>Sync zwischen Geräten</h2>
        <p>Angemeldet als <b>${esc(st.user.email)}</b></p>
        <p class="small ${st.status === 'error' ? '' : 'muted'}" style="${st.status === 'error' ? 'color:var(--bad)' : ''}">${label} · letzter Abgleich: ${last}${st.lastError ? `<br>${esc(st.lastError)}` : ''}</p>
        <div class="row"><button class="btn primary now">Jetzt synchronisieren</button><button class="btn logout">Abmelden</button></div>`);
      syncCard.querySelector('.now').addEventListener('click', () => syncNow().then(() => toast('Synchronisiert')));
      syncCard.querySelector('.logout').addEventListener('click', async () => { await signOut(); toast('Abgemeldet. Dein Fortschritt bleibt auf diesem Gerät.'); renderSync(); });
      return;
    }
    setHtml(syncCard, `
      <h2>Sync zwischen Geräten</h2>
      <p class="small muted">Melde dich auf Handy und PC mit demselben Konto an, dann wird dein Fortschritt abgeglichen. Bisheriger Fortschritt auf diesem Gerät wird beim ersten Login hochgeladen.</p>
      <form class="auth" autocomplete="on">
        <div class="field"><label for="au-mail">E-Mail</label><input id="au-mail" type="email" autocomplete="email" required></div>
        <div class="field"><label for="au-pw">Passwort</label><input id="au-pw" type="password" autocomplete="current-password" minlength="6"></div>
        <div class="row">
          <button class="btn primary" data-act="in">Anmelden</button>
          <button class="btn" data-act="up">Registrieren</button>
          <button class="btn ghost" data-act="link">Login-Link per E-Mail</button>
        </div>
        <p class="small msg" style="margin-top:8px"></p>
      </form>`);
    const form = syncCard.querySelector('form');
    const msg = form.querySelector('.msg');
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('click', async (e) => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (!act) return;
      e.preventDefault();
      const email = form.querySelector('#au-mail').value.trim();
      const pw = form.querySelector('#au-pw').value;
      if (!email) { msg.textContent = 'Bitte E-Mail eingeben.'; return; }
      if (act !== 'link' && pw.length < 6) { msg.textContent = 'Passwort: mindestens 6 Zeichen.'; return; }
      msg.textContent = '…';
      try {
        if (act === 'in') { await signIn(email, pw); msg.textContent = 'Angemeldet.'; }
        if (act === 'up') {
          const r = await signUp(email, pw);
          msg.textContent = r.needsConfirm ? 'Fast geschafft: Bitte bestätige den Link in deiner E-Mail, danach hier anmelden.' : 'Konto erstellt und angemeldet.';
        }
        if (act === 'link') { await magicLink(email); msg.textContent = 'Link verschickt. Öffne ihn am besten auf diesem Gerät im selben Browser.'; }
      } catch (err) {
        msg.textContent = err.message;
      }
    });
  };
  renderSync();
  unsub = onSyncChange(() => { if (document.body.contains(syncCard)) renderSync(); else unsub?.(); });

  el.querySelector('.export').addEventListener('click', () => {
    const blob = new Blob([store.exportJson()], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `physik-trainer-${new Date().toISOString().slice(0, 10)}.json` });
    a.click();
    URL.revokeObjectURL(a.href);
  });
  el.querySelector('.import').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { store.importJson(await f.text()); toast('Fortschritt importiert'); settings(el); } catch (err) { toast(err.message); }
  });
  el.querySelector('.reset').addEventListener('click', () => {
    if (confirm('Wirklich den gesamten Fortschritt auf diesem Gerät löschen? (Auf dem Server gespeicherte Daten kommen beim nächsten Sync zurück.)')) {
      store.reset();
      toast('Zurückgesetzt');
      settings(el);
    }
  });
}
