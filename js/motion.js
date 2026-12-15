// Page transitions, scroll reveals, hero parallax and confetti. Respects "reduce motion" settings.
window.Motion = (() => {
  const root = document.documentElement;
  const off = () => root.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = () => { $('#motion').textContent = root.dataset.motion === 'off' ? 'Turn animations on' : 'Turn animations off'; };

  // Pictures only move while they're on screen, which saves battery.
  const picWatch = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)));
  const pics = () => $$('#main .pic, #main .stage').forEach(p => picWatch.observe(p));

  const showWatch = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); showWatch.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
  const REVEAL = '#main :is(h2, .card, .how > div, .tools a, .cat, .duo > *, .empty, .joinband, .nums > *)';

  return {
    pics,
    page(stay) {
      picWatch.disconnect(); showWatch.disconnect(); pics();
      const m = $('#main'); m.classList.remove('enter');
      if (stay || off()) return;
      void m.offsetWidth; m.classList.add('enter');
      $$(REVEAL).filter(e => e.getBoundingClientRect().top > innerHeight).forEach(e => {
        if (e.parentElement.closest('.rv')) return;
        e.classList.add('rv'); e.style.setProperty('--i', [...e.parentElement.children].indexOf(e) % 4); showWatch.observe(e);
      });
    },
    confetti() {
      if (off()) return;
      const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true'); document.body.append(box);
      for (let i = 0; i < 36; i++) {
        const s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 260;
        s.style.background = ['#A3E635', '#ffd75e', '#ff7d5c', '#7fa3d6'][i % 4]; box.append(s);
        s.animate([{ transform: 'translate(0,0) scale(0)' }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 120}px) rotate(${d}deg) scale(1)`, opacity: 1, offset: .45 }, { transform: `translate(${Math.cos(a) * d * 1.2}px,${Math.sin(a) * d + 300}px) rotate(${d * 4}deg) scale(1)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' });
      }
      setTimeout(() => box.remove(), 2300);
    },
    start() {
      label();
      if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => {
        const s = $('.stage'); if (!s || off()) return;
        s.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); s.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3));
      }, { passive: true });
      ACTIONS.motion = () => { const on = root.dataset.motion === 'off'; on ? delete root.dataset.motion : root.dataset.motion = 'off'; try { localStorage.setItem('jobly.motion', on ? 'on' : 'off'); } catch (e) {} if (!on) $$('.rv').forEach(e => e.classList.remove('rv')); label(); };
    }
  };
})();
