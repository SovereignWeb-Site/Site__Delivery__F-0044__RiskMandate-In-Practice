// The F-0044 cell, live: draws cell.json (built by cl-2.services.riskmandate.dev) into every element with data-cell="<url>".
// Designed by cl-2.services.riskmandate.designer. Public fields only. The same script and markup serve the slide and the site page.
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const hm = iso => { const m = /T(\d\d:\d\d)/.exec(iso || ''); return m ? m[1] + 'Z' : ''; };
  const day = iso => (iso || '').slice(0, 10);
  function draw(box, d) {
    box.textContent = '';
    const agents = el('div', 'cv-agents');
    (d.agents || []).forEach(a => {
      const c = el('div', 'cv-agent st-' + (a.status || 'idle'));
      const top = el('div', 'cv-top');
      top.append(el('span', 'cv-dot'), el('span', 'cv-role', a.role || ''), el('span', 'cv-gen', a.gen != null ? 'gen ' + a.gen : ''));
      c.append(top, el('p', 'cv-name', (a.name || '').replace(/@.*$/, '')), el('p', 'cv-status', a.status || ''));
      if (a.last) {
        const l = el('p', 'cv-last');
        l.append(el('code', null, (a.last.sha || '').slice(0, 7)), document.createTextNode(' ' + hm(a.last.at) + ' · ' + (a.last.subject || '').slice(0, 80)));
        c.append(l);
      }
      agents.append(c);
    });
    const path = el('ol', 'cv-path');
    ((d.delivery && d.delivery.stages) || []).forEach(s => {
      const li = el('li', 'cv-stage s-' + (s.state || 'next'));
      li.append(el('span', 'cv-sn', s.name || ''), el('span', 'cv-sr', [s.ref ? String(s.ref).slice(0, 12) : '', hm(s.at)].filter(Boolean).join(' · ')));
      path.append(li);
    });
    const foot = el('p', 'cv-foot', 'cell.json, ' + day(d.updated) + ' ' + hm(d.updated) + ' · ' + ((d.delivery && d.delivery.id) || '') + ' · public records only');
    box.append(agents, path, foot);
  }
  document.querySelectorAll('[data-cell]').forEach(box => {
    fetch(box.dataset.cell, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => draw(box, d))
      .catch(() => { box.textContent = ''; box.append(el('p', 'cv-empty', 'The live cell view loads from cell.json, which is not published yet.')); });
  });
  // Observatory counts, read live from its snapshot (data-obs="<snapshot.json url>"); the printed fallback stays if it cannot load.
  document.querySelectorAll('[data-obs]').forEach(box => {
    fetch(box.dataset.obs, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
      const n = { agents: (d.agents || []).length, repos: (d.repos || []).length, cells: Object.keys(d.cells || {}).length, events: (d.events || []).length };
      box.querySelectorAll('[data-n]').forEach(e => { const v = n[e.dataset.n]; if (v != null) e.textContent = v.toLocaleString('en-GB'); });
      const t = box.querySelector('[data-now]'); if (t) t.textContent = 'live, snapshot of ' + day(d.now) + ' ' + hm(d.now) + ', since ' + day(d.from);
    }).catch(() => {});
  });
})();
