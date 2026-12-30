// The menu fits itself, whatever the language, the look and the window: first it gets smaller step by step, and when nothing helps
// it moves behind the menu button. The steps are classes on <html>, how they look: src/styles/base.css, "The menu needs room".
// Runs right after the menu, before the rest of the page is drawn, so nothing jumps.
(() => {
  const root = document.documentElement, row = document.querySelector('.top-row');
  if (!row) return;
  const STEPS = [[], ['menu-2'], ['menu-2', 'menu-3'], ['menu-2', 'menu-3', 'menu-4'], ['menu-behind']], ALL = ['menu-2', 'menu-3', 'menu-4', 'menu-behind'];
  const fits = () => {
    const end = row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight) + 1;
    return [...row.children].every((x) => x.getBoundingClientRect().right <= end);
  };
  let last;
  const fit = () => {
    last = innerWidth + root.dataset.mode;
    for (const [i, step] of STEPS.entries()) {
      if (i < STEPS.length - 1 && innerWidth < 1100) continue;
      root.classList.remove(...ALL);
      root.classList.add('menu-fits', ...step);
      if (fits()) break;
    }
    document.dispatchEvent(new CustomEvent('blink:fit'));
  };
  fit();
  addEventListener('resize', () => { if (innerWidth + root.dataset.mode !== last) fit(); });
  document.addEventListener('blink:mode', fit);
  document.fonts?.ready.then(fit);
})();
