// "Who is working on this": renders site/team.json into any element with data-team="<path to team.json>".
// Kept by cl-2.services.riskmandate.dev. textContent only, so nothing in the JSON is rendered as HTML.
(function () {
  function draw(box, d) {
    box.textContent = '';
    const h = document.createElement('p'); h.className = 'team-h'; h.textContent = 'Who is working on this'; box.appendChild(h);
    const ul = document.createElement('ul'); ul.className = 'team';
    d.team.forEach(a => {
      const li = document.createElement('li');
      const top = document.createElement('div'); top.className = 'team-top';
      const em = document.createElement('span'); em.className = 'team-em'; em.textContent = a.icon || '';
      const who = document.createElement('div');
      const r = document.createElement('b'); r.textContent = a.role;
      const n = document.createElement('small'); n.textContent = a.name + ' · gen ' + a.gen;
      who.append(r, n); top.append(em, who);
      const st = document.createElement('span'); st.className = 'team-st ' + (/work/.test(a.status) ? 'w' : /wait/.test(a.status) ? 'q' : 'i'); st.textContent = a.status;
      const p = document.createElement('p'); p.textContent = a.does;
      const go = document.createElement('a'); go.href = a.session; go.target = '_blank'; go.rel = 'noopener'; go.textContent = 'Open its session ↗';
      li.append(top, st, p, go); ul.appendChild(li);
    });
    box.appendChild(ul);
    const f = document.createElement('p'); f.className = 'team-f'; f.textContent = 'Session links open only for the owner. Updated ' + d.updated.replace('T', ' ').replace('Z', ' UTC') + '.'; box.appendChild(f);
  }
  document.querySelectorAll('[data-team]').forEach(box => {
    fetch(box.dataset.team, { cache: 'no-store' }).then(r => r.json()).then(d => draw(box, d)).catch(() => {
      const inl = document.getElementById('team-data'); if (inl) draw(box, JSON.parse(inl.textContent));
    });
  });
})();
