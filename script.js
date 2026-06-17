(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let idx = 0;

  const bar = document.getElementById('progressBar');
  const cur = document.getElementById('cur');
  const totalEl = document.getElementById('total');
  const sectionTag = document.getElementById('sectionTag');
  totalEl.textContent = total;

  const darkClasses = ['slide--cover', 'slide--divider', 'slide--ask', 'slide--end'];

  function render() {
    slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    const isDark = darkClasses.some((c) => slides[idx].classList.contains(c));
    document.body.classList.toggle('on-dark', isDark);
    bar.style.width = ((idx + 1) / total) * 100 + '%';
    cur.textContent = idx + 1;
    sectionTag.textContent = slides[idx].dataset.section || '';
    // reflect in URL hash so refresh stays put
    history.replaceState(null, '', '#' + (idx + 1));
  }

  function go(n) {
    idx = Math.max(0, Math.min(total - 1, n));
    render();
  }
  const next = () => go(idx + 1);
  const prev = () => go(idx - 1);

  document.getElementById('next').addEventListener('click', next);
  document.getElementById('prev').addEventListener('click', prev);

  document.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault(); next(); break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home': go(0); break;
      case 'End': go(total - 1); break;
      case 'f':
      case 'F':
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
        break;
    }
  });

  // touch swipe
  let x0 = null;
  document.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  document.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    x0 = null;
  }, { passive: true });

  // restore from hash
  const start = parseInt((location.hash || '').replace('#', ''), 10);
  if (start >= 1 && start <= total) idx = start - 1;

  render();
})();
