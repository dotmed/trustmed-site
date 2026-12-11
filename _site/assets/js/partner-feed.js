(() => {
  document.querySelectorAll('[data-feedback-banner]').forEach(banner => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    banner.querySelectorAll('.tm-feedback-banner__track').forEach(track => {
      const group = track.querySelector('.tm-feedback-banner__group');
      const copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      // Logo copies stay hidden from assistive technology but support hover.
      copy.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach(element => {
        element.setAttribute('tabindex', '-1');
      });
      track.append(copy);
      track.style.setProperty('--feedback-duration', `${group.children.length * 11}s`);
    });
    const logos = [...banner.querySelectorAll('.tm-network-reach__logo')];
    let previousLogo;
    let highlightTimer;
    const clearHighlight = () => logos.forEach(logo => logo.classList.remove('is-highlighted'));
    const highlightNext = () => {
      clearHighlight();
      if (motion.matches || document.hidden || banner.classList.contains('is-paused') || logos.some(logo => logo.matches(':hover'))) return;
      const visible = logos.filter(logo => {
        const rect = logo.getBoundingClientRect();
        const viewport = logo.closest('.tm-feedback-banner__viewport').getBoundingClientRect();
        return rect.left >= viewport.left + 24 && rect.right <= viewport.right - 24 &&
          rect.top >= 0 && rect.bottom <= innerHeight && logo.querySelector('img').alt !== previousLogo;
      });
      if (!visible.length) return;
      const selected = visible[Math.floor(Math.random() * visible.length)];
      selected.classList.add('is-highlighted');
      previousLogo = selected.querySelector('img').alt;
    };
    const syncHighlights = () => {
      clearInterval(highlightTimer);
      clearHighlight();
      if (!motion.matches && !document.hidden && !banner.classList.contains('is-paused')) {
        highlightTimer = setInterval(highlightNext, 4000);
      }
    };
    banner.addEventListener('pointerover', event => {
      if (event.target.closest('.tm-network-reach__logo')) clearHighlight();
    });
    document.addEventListener('visibilitychange', syncHighlights);
    syncHighlights();
    banner.classList.add('is-animated');
    banner.addEventListener('focusin', () => {
      banner.classList.add('is-paused');
      syncHighlights();
    });
    banner.addEventListener('focusout', event => {
      if (!banner.contains(event.relatedTarget)) {
        banner.classList.remove('is-paused');
        syncHighlights();
      }
    });
    motion.addEventListener('change', syncHighlights);
  });
})();
