// Dark, light or playful. Runs before the page is drawn, so that nobody sees the wrong look first.
// The look is on <html>: data-mode="dark | light | playful", and data-look="calm" for dark and light (src/styles/modes.css).
// To try it: ?mode=light at the end of the address.
// On developer pages also data-dev="show | docs": Marketing Speak or Developer Mode (public/js/dev-mode.js). To try it: ?dev=docs.
(() => {
  const root = document.documentElement, MODES = ['dark', 'light', 'playful'];
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  let mode = root.dataset.mode;
  try { mode = localStorage.getItem('mode') ?? mode; } catch {}
  mode = new URLSearchParams(location.search).get('mode') ?? mode;
  if (!MODES.includes(mode)) mode = root.dataset.mode;

  const set = (next) => {
    mode = next;
    root.dataset.mode = mode;
    if (mode === 'playful') delete root.dataset.look; else root.dataset.look = 'calm';
    $$('[data-mode-is]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modeIs === mode));
  };
  set(mode);
  if (/^(\/[a-z-]+)?\/(dev|api-reference)\//.test(location.pathname)) {
    let dev = 'show';
    const asked = new URLSearchParams(location.search).get('dev');
    try { if (asked) localStorage.setItem('dev', asked); dev = localStorage.getItem('dev') ?? dev; } catch { dev = asked ?? dev; }
    root.dataset.dev = dev === 'docs' ? 'docs' : 'show';
    document.addEventListener('blinkdev:page', () => set(mode));
  }
  document.addEventListener('DOMContentLoaded', () => {
    set(mode);
    if (mode !== 'playful') $$('[data-calm-color]').forEach((x) => { const color = x.querySelector(`[value='${x.dataset.calmColor}']`); if (color) color.checked = true; });
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-mode-is]');
    if (!b) return;
    try { localStorage.setItem('mode', b.dataset.modeIs); } catch {}
    set(b.dataset.modeIs);
    document.dispatchEvent(new CustomEvent('blink:mode', { detail: mode }));
  });
})();
