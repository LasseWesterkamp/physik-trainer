// Übungssitzung: eine Folge von Elementen nacheinander, mit Fortschrittsbalken und Zusammenfassung.
import { renderItem } from './items.js';
import { store } from './store.js';
import { setHtml, bar, toast, LEVEL_NAMES, esc } from './ui.js';
import { isDue } from './srs.js';

/** Elemente sinnvoll sortieren: fällige zuerst, dann neue, dann der Rest nach Fälligkeit */
export function prioritize(items, now = Date.now()) {
  const due = [], fresh = [], rest = [];
  for (const it of items) {
    const st = store.item(it.id);
    if (!st) fresh.push(it);
    else if (isDue(st, now)) due.push(it);
    else rest.push(it);
  }
  const r = () => Math.random() - 0.5;
  due.sort((a, b) => store.item(a.id).due - store.item(b.id).due);
  fresh.sort(r);
  rest.sort((a, b) => store.item(a.id).due - store.item(b.id).due);
  return [...due, ...fresh, ...rest];
}

/**
 * @param el Container
 * @param items Liste der Elemente (in Reihenfolge)
 * @param opts { title, showTopic, onFinish, againHref }
 */
export function runSession(el, items, opts = {}) {
  let i = 0;
  const results = [];
  if (!items.length) {
    setHtml(el, `<div class="card empty"><div class="big">🎉</div><p>Hier gibt es gerade nichts zu üben.</p>${opts.emptyHtml || ''}</div>`);
    return;
  }
  const step = () => {
    if (i >= items.length) return finish();
    const it = items[i];
    el.innerHTML = `
      <div class="progress-line"><span class="small muted nowrap">${i + 1} / ${items.length}</span>${bar(i / items.length, ' ')}</div>
      <div class="card item"></div>`;
    renderItem(el.querySelector('.item'), it, {
      mode: 'practice',
      showTopic: opts.showTopic,
      nextLabel: i + 1 < items.length ? 'Weiter' : 'Fertig',
      onGrade(grade) {
        store.record(it.id, grade, { graded: it.type !== 'card' });
        results.push({ it, grade });
        const lc = store.takeLevelChange();
        if (lc) toast(`Niveau angepasst: Stufe ${lc} (${LEVEL_NAMES[lc]})`);
      },
      onNext() { i++; step(); window.scrollTo({ top: 0, behavior: 'instant' }); },
    });
  };
  const finish = () => {
    const good = results.filter((r) => r.grade === 'good').length;
    const bad = results.filter((r) => r.grade === 'bad');
    setHtml(el, `
      <div class="card">
        <h2>Sitzung beendet</h2>
        <p class="hero"><span class="big">${good} / ${results.length}</span><span class="muted">gewusst bzw. richtig</span></p>
        ${bad.length ? `<p class="muted small">Falsch beantwortete Elemente kommen in etwa 10 Minuten wieder unter „Wiederholen“.</p>
          <ul class="small">${bad.map((r) => `<li>${esc(r.it.topic.short || r.it.topic.title)}: ${r.it.type === 'gen' ? esc(r.it.data.title) : r.it.type === 'q' ? 'Verständnisfrage' : 'Karteikarte'}</li>`).join('')}</ul>` : ''}
        <div class="row">
          <button class="btn primary again">Nochmal</button>
          <a class="btn" href="#/">Zur Startseite</a>
        </div>
      </div>`);
    el.querySelector('.again').addEventListener('click', () => (opts.onAgain ? opts.onAgain() : runSession(el, items, opts)));
    opts.onFinish?.(results);
  };
  step();
}
