// The journey: Start presents one slide at a time with step-by-step builds; Stop returns to the overview.
// Keys: right, space, page down, click on the right: next; left, page up, click on the left third: back; Home, End;
// F: full screen; G: go to slide; N: speaker notes (data-notes on a slide); B: black screen; Esc: stop.
// ?all: every slide with every build shown, no chrome (for reading or printing). Print always uses the all-slides layout,
// one 1280 x 720 page per slide, even when started mid-presentation; the presentation resumes after printing.
// Kept by cl-2.services.riskmandate.dev (the build); slide content and deck.css by cl-2.services.riskmandate.designer.
(function () {
  const slides = [...document.querySelectorAll('main.deck > .s')];
  if (new URLSearchParams(location.search).has('all')) document.body.classList.add('all');
  const notes = document.createElement('aside'); notes.id = 'notes'; notes.hidden = true; notes.setAttribute('aria-live', 'polite'); document.body.appendChild(notes);
  const showNotes = () => { const t = slides[i] && slides[i].dataset.notes; notes.textContent = ''; const h = document.createElement('b'); h.textContent = 'Notes, slide ' + (i + 1); notes.append(h, document.createTextNode(t || 'No notes for this slide.')); };
  const chrome = document.getElementById('chrome');
  const chapList = document.getElementById('chapters');
  const count = document.getElementById('count');
  const chapters = [];
  slides.forEach(s => { const c = s.dataset.ch || ''; if (!chapters.includes(c)) chapters.push(c); });
  chapters.forEach(c => { const li = document.createElement('li'); li.textContent = c; chapList.appendChild(li); });
  let i = 0, step = 0;
  const maxStep = s => Math.max(0, ...[...s.querySelectorAll('[data-b]')].map(e => +e.dataset.b));
  function render() {
    slides.forEach((s, k) => s.classList.toggle('cur', k === i));
    const s = slides[i];
    s.querySelectorAll('[data-b]').forEach(e => e.classList.toggle('on', +e.dataset.b <= step));
    const ci = chapters.indexOf(s.dataset.ch || '');
    [...chapList.children].forEach((li, k) => { li.classList.toggle('on', k === ci); li.classList.toggle('done', k < ci); });
    count.textContent = (i + 1) + ' / ' + slides.length;
    history.replaceState(null, '', '#' + (i + 1) + (step ? '.' + step : ''));
    showNotes();
  }
  function next() { if (step < maxStep(slides[i])) step++; else if (i < slides.length - 1) { i++; step = 0; } render(); }
  function prev() { if (step > 0) step--; else if (i > 0) { i--; step = maxStep(slides[i]); } render(); }
  function go(n) { i = Math.min(Math.max(0, n), slides.length - 1); step = 0; render(); }
  function start(n) { document.body.classList.add('present'); chrome.hidden = false; go(n || 0); }
  function stop() {
    document.body.classList.remove('present', 'black'); chrome.hidden = true; notes.hidden = true;
    slides.forEach(s => s.classList.remove('cur'));
    if (document.fullscreenElement) document.exitFullscreen();
    history.replaceState(null, '', location.pathname);
    slides[i].scrollIntoView({ block: 'center' });
  }
  const on = () => document.body.classList.contains('present');
  document.getElementById('start').addEventListener('click', () => start(0));
  document.getElementById('print').addEventListener('click', () => window.print());
  document.getElementById('next').addEventListener('click', e => { e.stopPropagation(); next(); });
  document.getElementById('prev').addEventListener('click', e => { e.stopPropagation(); prev(); });
  document.getElementById('stop').addEventListener('click', e => { e.stopPropagation(); stop(); });
  slides.forEach((s, k) => s.addEventListener('dblclick', () => { if (!on()) start(k); }));
  document.querySelector('main.deck').addEventListener('click', e => { if (on() && !e.target.closest('a,iframe,button')) (e.clientX < innerWidth / 3 ? prev : next)(); });
  // Print: the all-slides layout, whatever mode the page is in, then back to where the presenter was.
  let resume = false;
  addEventListener('beforeprint', () => { if (on()) { resume = true; document.body.classList.remove('present'); } });
  addEventListener('afterprint', () => { if (resume) { resume = false; document.body.classList.add('present'); render(); } });
  // Touch: swipe left or right.
  let x0 = null;
  addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => { if (x0 === null || !on()) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) (dx < 0 ? next : prev)(); x0 = null; });
  document.addEventListener('keydown', e => {
    if (!on()) { if (e.key === 'Enter' && e.target === document.body) start(0); return; }
    switch (e.key) {
      case 'ArrowRight': case ' ': case 'PageDown': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'Home': go(0); break;
      case 'End': go(slides.length - 1); break;
      case 'Escape': stop(); break;
      case 'f': case 'F': if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); break;
      case 'n': case 'N': notes.hidden = !notes.hidden; break;
      case 'b': case 'B': case '.': document.body.classList.toggle('black'); break;
      case 'g': case 'G': { const n = parseInt(prompt('Go to slide (1 to ' + slides.length + ')'), 10); if (n) go(n - 1); break; }
    }
  });
  // Hook for nav.js (the designer's controls): go to a slide, step, start and stop from outside.
  window.deck = { slides, start, stop, next, prev, go: n => { if (!on()) start(n); else go(n); }, on, get index() { return i; } };
  const m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
  if (m) { start(+m[1] - 1); step = Math.min(+(m[2] || 0), maxStep(slides[i])); render(); }
})();
