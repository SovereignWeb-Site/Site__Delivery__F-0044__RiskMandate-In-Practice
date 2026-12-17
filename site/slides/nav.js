// Moving through the slides, made obvious (Dinis, 17 Dec 2026, via b.maestro: "a UX for this presentation ... with mouse and
// keyboard ability to move the slides"). By cl-2.f-0044.designer; works through window.deck (journey.js, the dev's).
// Adds: large previous and next buttons on the slide, a scroll wheel with a debounce, a progress bar, a full-screen button,
// and an overview of every slide to jump to (O, or the Slides button). Keys and swipe stay as journey.js has them.
(function () {
  const d = window.deck; if (!d) return;
  const n = d.slides.length;
  const mk = (tag, attrs, text) => { const e = document.createElement(tag); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (text) e.textContent = text; return e; };

  // 1. Previous and next on the slide, shown while the mouse moves.
  const pv = mk('button', { type: 'button', class: 'nav-side nav-prev', 'aria-label': 'Previous slide' }, '‹');
  const nx = mk('button', { type: 'button', class: 'nav-side nav-next', 'aria-label': 'Next slide' }, '›');
  pv.addEventListener('click', e => { e.stopPropagation(); d.prev(); });
  nx.addEventListener('click', e => { e.stopPropagation(); d.next(); });
  document.body.append(pv, nx);
  let idle;
  addEventListener('mousemove', () => { document.body.classList.add('nav-awake'); clearTimeout(idle); idle = setTimeout(() => document.body.classList.remove('nav-awake'), 2200); });

  // 2. Progress bar.
  const bar = mk('div', { class: 'nav-progress', 'aria-hidden': 'true' }); const fill = mk('span'); bar.append(fill); document.body.append(bar);
  const update = () => { fill.style.width = ((d.index + 1) / n * 100) + '%'; };
  new MutationObserver(update).observe(document.querySelector('main.deck'), { subtree: true, attributes: true, attributeFilter: ['class'] });

  // 3. Buttons in the top bar: Slides (overview) and Full screen.
  const ctl = document.querySelector('.bar-top .ctl');
  const ob = mk('button', { type: 'button', id: 'overview-btn', 'aria-label': 'All slides' }, 'Slides');
  const fb = mk('button', { type: 'button', id: 'full-btn', 'aria-label': 'Full screen' }, '⛶');
  if (ctl) ctl.prepend(ob, fb);
  fb.addEventListener('click', e => { e.stopPropagation(); if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); });

  // 4. Overview: every slide as a card; click or Enter to jump.
  const ov = mk('div', { class: 'nav-overview', role: 'dialog', 'aria-label': 'All slides', hidden: '' });
  const grid = mk('div', { class: 'nav-grid' });
  let lastCh = '';
  d.slides.forEach((s, k) => {
    const ch = s.dataset.ch || '';
    if (ch !== lastCh) { grid.append(mk('p', { class: 'nav-ch' }, ch)); lastCh = ch; }
    const h = s.querySelector('h1, h2, blockquote') || s.querySelector('.tag');
    const b = mk('button', { type: 'button', class: 'nav-card' + (s.classList.contains('dark') ? ' dk' : '') });
    b.append(mk('span', { class: 'nav-n' }, String(k + 1)), mk('span', { class: 'nav-t' }, h ? h.textContent.trim() : 'Slide ' + (k + 1)));
    b.addEventListener('click', e => { e.stopPropagation(); close(); d.go(k); });
    grid.append(b);
  });
  ov.append(mk('p', { class: 'nav-oh' }, 'All slides · click one to go there · Esc to close'), grid);
  document.body.append(ov);
  function open() { ov.hidden = false; const c = grid.querySelectorAll('.nav-card')[d.on() ? d.index : 0]; if (c) c.focus(); }
  function close() { ov.hidden = true; }
  ob.addEventListener('click', e => { e.stopPropagation(); ov.hidden ? open() : close(); });
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  const startBtn = document.getElementById('start');
  if (startBtn) { const sb = mk('button', { type: 'button', id: 'overview-open' }, 'All slides'); sb.addEventListener('click', open); startBtn.after(' ', sb); }

  // 5. Keys this file adds (O for the overview), and Esc closes the overview before it stops the talk.
  addEventListener('keydown', e => {
    if (!ov.hidden && e.key === 'Escape') { e.stopImmediatePropagation(); close(); return; }
    if (!ov.hidden) return;
    if ((e.key === 'o' || e.key === 'O') && !e.ctrlKey && !e.metaKey) { open(); }
  }, true);

  // 6. Scroll wheel or trackpad, one slide step per gesture (debounced).
  let lock = 0;
  addEventListener('wheel', e => {
    if (!d.on() || !ov.hidden || e.target.closest('iframe')) return;
    e.preventDefault();
    const now = Date.now(); if (now < lock || Math.abs(e.deltaY) < 12) return;
    lock = now + 650; (e.deltaY > 0 ? d.next : d.prev)();
  }, { passive: false });

  update();
})();
