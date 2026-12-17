// The F-0044 cell, live: draws the dev's cell.json (schema f0044-cell/1, built by cl-2.services.riskmandate.dev) into every
// element with data-cell="<url>": one row per tier (maestro, conductor, members), a card per agent with its state, what it is
// doing, its behaviour policy and its licence as the record says. Designed by cl-2.services.riskmandate.designer.
// Public fields only; text is set with textContent, never as HTML.
(function () {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const hm = iso => { const m = /T(\d\d:\d\d)/.exec(iso || ''); return m ? m[1] + 'Z' : ''; };
  const day = iso => (iso || '').slice(0, 10);
  const tone = s => /work/i.test(s) ? 'working' : /wait/i.test(s) ? 'waiting' : /paus|block|stop/i.test(s) ? 'paused' : 'idle';
  function card(a) {
    const c = el('div', 'cv-agent st-' + tone(a.state || ''));
    const top = el('div', 'cv-top');
    top.append(el('span', 'cv-dot'), el('span', 'cv-role', a.short || ''), el('span', 'cv-gen', a.gen != null ? 'gen ' + a.gen : ''));
    c.append(top, el('p', 'cv-name', a.role || ''), el('p', 'cv-status', a.state || ''));
    if (a.doing) c.append(el('p', 'cv-last', a.doing));
    const chips = el('p', 'cv-chips');
    if (a.abp) chips.append(el('span', 'chip abp-' + (a.abp.kind || ''), 'ABP: ' + (a.abp.kind || 'none')));
    if (a.lto) chips.append(el('span', 'chip lto-' + (a.lto.state || ''), 'Licence: ' + ({ none: 'not started', issued: 'issued', requested: 'requested' }[a.lto.state] || a.lto.state || 'none')));
    c.append(chips);
    return c;
  }
  function draw(box, d) {
    box.textContent = '';
    const tiers = {};
    (d.agents || []).forEach(a => { (tiers[a.tier || 0] = tiers[a.tier || 0] || []).push(a); });
    Object.keys(tiers).sort().forEach(t => {
      const row = el('div', 'cv-tier t' + t);
      tiers[t].forEach(a => row.append(card(a)));
      box.append(row);
    });
    box.append(el('p', 'cv-foot', 'cell.json as at ' + day(d.as_at) + ' ' + hm(d.as_at) + ' · public records only'));
  }
  document.querySelectorAll('[data-cell]').forEach(box => {
    fetch(box.dataset.cell, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => draw(box, d))
      .catch(() => { box.textContent = ''; box.append(el('p', 'cv-empty', 'The live cell view loads from cell.json, which could not be read.')); });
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
// Licence counts, read live from the licences site (data-ledger="<base url>"): index.json per account, cl-2/ledger.json for
// account B's states, halt.json. The typed values stay if it cannot load. Added by cl-2.f-0044.designer.
(function () {
  document.querySelectorAll('[data-ledger]').forEach(t => {
    const base = t.dataset.ledger, j = u => fetch(base + u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    Promise.all([j('index.json'), j('cl-2/ledger.json'), j('halt.json').catch(() => null)]).then(([idx, led, halt]) => {
      (idx.accounts || []).forEach(a => {
        const row = t.querySelector('[data-acc="' + a.account + '"]'); if (!row) return;
        const set = (k, v) => { const e = row.querySelector('[data-k="' + k + '"]'); if (e && v != null) e.textContent = v; };
        set('licences', a.licences); set('issued', a.issued);
        if (a.account === 'cl-2') {
          const n = s => (led.licences || []).filter(l => l.state === s).length;
          set('expired', n('expired')); set('revoked', n('revoked'));
          const h = halt && (halt.halt || halt.active || halt.in_force);
          set('halt', h ? 'a halt is in force' : 'no halt in force');
        }
      });
      const at = t.parentElement.querySelector('[data-ledger-at]');
      const now = new Date().toISOString();
      if (at) at.textContent = 'Read live from licences-to-operate.sovereignweb.site at ' + now.slice(0, 10) + ' ' + now.slice(11, 16) + 'Z.';
    }).catch(() => {});
  });
})();
