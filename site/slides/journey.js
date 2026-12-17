// The journey: Start presents one slide at a time with step-by-step builds; Stop returns to the overview.
// Keys: right, space, page down, click: next; left, page up: back; Home, End; F: full screen; G: go to slide; Esc: stop.
(function () {
  const slides = [...document.querySelectorAll('main.deck > .s')];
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
  }
  function next() { if (step < maxStep(slides[i])) step++; else if (i < slides.length - 1) { i++; step = 0; } render(); }
  function prev() { if (step > 0) step--; else if (i > 0) { i--; step = maxStep(slides[i]); } render(); }
  function go(n) { i = Math.min(Math.max(0, n), slides.length - 1); step = 0; render(); }
  function start(n) { document.body.classList.add('present'); chrome.hidden = false; go(n || 0); }
  function stop() {
    document.body.classList.remove('present'); chrome.hidden = true;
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
  document.querySelector('main.deck').addEventListener('click', e => { if (on() && !e.target.closest('a,iframe,button')) next(); });
  document.addEventListener('keydown', e => {
    if (!on()) { if (e.key === 'Enter' && e.target === document.body) start(0); return; }
    switch (e.key) {
      case 'ArrowRight': case ' ': case 'PageDown': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'Home': go(0); break;
      case 'End': go(slides.length - 1); break;
      case 'Escape': stop(); break;
      case 'f': case 'F': if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); break;
      case 'g': case 'G': { const n = parseInt(prompt('Go to slide (1 to ' + slides.length + ')'), 10); if (n) go(n - 1); break; }
    }
  });
  const m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
  if (m) { start(+m[1] - 1); step = Math.min(+(m[2] || 0), maxStep(slides[i])); render(); }
})();
