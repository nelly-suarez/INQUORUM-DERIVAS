/* Progressive enhancement: scroll reveals, background drift, and motion controls. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const preferenceKey = 'inquorum-motion-paused';
  let userPaused = false;
  try { userPaused = localStorage.getItem(preferenceKey) === 'true'; } catch (_) {}
  const activeAnimations = new Set();
  const seen = new WeakSet();
  const isPaused = () => userPaused || reduce.matches;

  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  const controls = document.createElement('div');
  controls.className = 'motion-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Opciones de navegación y movimiento');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  const topButton = document.createElement('button');
  topButton.type = 'button';
  topButton.className = 'back-to-top';
  topButton.textContent = '↑';
  topButton.setAttribute('aria-label', 'Volver al inicio');
  topButton.hidden = true;
  controls.append(toggle, topButton);
  document.body.append(progress, controls);

  function syncPreference() {
    const paused = isPaused();
    document.body.classList.toggle('motion-paused', paused);
    document.documentElement.style.scrollBehavior = paused ? 'auto' : '';
    toggle.hidden = reduce.matches;
    toggle.textContent = userPaused ? 'Activar animaciones' : 'Pausar animaciones';
    toggle.setAttribute('aria-label', toggle.textContent);
    if (paused) activeAnimations.forEach(animation => animation.cancel());
  }
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    try { localStorage.setItem(preferenceKey, String(userPaused)); } catch (_) {}
    syncPreference();
  });
  reduce.addEventListener('change', syncPreference);
  syncPreference();
  document.body.classList.add('motion-ready');

  function animate(element, frames, options = {}) {
    if (isPaused() || !element.animate) return;
    const animation = element.animate(frames, {
      duration: 750, easing: 'cubic-bezier(.16,1,.3,1)', ...options
    });
    activeAnimations.add(animation);
    const clean = () => activeAnimations.delete(animation);
    animation.addEventListener('finish', clean, { once: true });
    animation.addEventListener('cancel', clean, { once: true });
  }

  // Only animate the masthead when the page starts at the top.
  if (window.scrollY < 80 && !location.hash) {
    document.querySelectorAll('.hero .brand-mark,.hero .brand-year,.hero .brand-title,.hero .brand-web,.detail-brand').forEach((element, index) => {
      animate(element, [
        { opacity: 0, transform: 'translateY(18px) scale(.95)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 1000, delay: index * 100, fill: 'backwards' });
    });
  }

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || seen.has(entry.target)) return;
        seen.add(entry.target);
        reveal.unobserve(entry.target);
        const heading = entry.target.matches('h1,h2,.intro');
        animate(entry.target, [
          { opacity: 0, transform: heading ? 'translateY(20px) scale(.97)' : 'translateY(30px) scale(.975)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ]);
      });
    }, { threshold: .12 });
    document.querySelectorAll('.intro,.symbol,.events>h2,.event-card,.contact-card,.general-contact,.detail-header>h1,.section-heading,.about-panel,.axes li,.program-heading,.participation-card,.venue-card,.detail-contact,.photo-strip img').forEach(element => reveal.observe(element));
    const ambient = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-ambient-visible', entry.isIntersecting));
    });
    document.querySelectorAll('.home-art img').forEach(element => ambient.observe(element));
  }
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('page-inactive', document.hidden);
  });
  document.querySelectorAll('[data-day]').forEach(tab => tab.addEventListener('click', () => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (panel && !panel.hidden) animate(panel, [
      { opacity: .25, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 350 });
  }));
  topButton.addEventListener('click', () => {
    // Move keyboard focus as well as the visual viewport.
    const target = document.querySelector('h1');
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    window.scrollTo({ top: 0, behavior: isPaused() ? 'instant' : 'smooth' });
  });
  let scheduled = false;
  function updateProgress() {
    scheduled = false;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    topButton.hidden = window.scrollY < 500;
  }
  function scheduleProgress() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); }
  }
  window.addEventListener('scroll', scheduleProgress, { passive: true });
  window.addEventListener('resize', scheduleProgress);
  window.addEventListener('load', scheduleProgress);
  updateProgress();
})();
