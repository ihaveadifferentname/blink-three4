/* The developer pages in two ways: Marketing Speak (.dev-show, colors and pictures) and Developer Mode (.docs, plain, like the
   documentation people know). Only one of them is in the page; the other one waits here, so that nothing is there twice.
   The choice is remembered on this device (localStorage "dev"). public/js/mode.js reads it before the page is drawn.
   Also here: what is on this page (marks where somebody reads), copy buttons, search (Ctrl K) and the menu on phones. */
(() => {
  const root = document.documentElement, box = document.getElementById('dev-docs');
  if (!box) return;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const views = { show: $('.dev-show'), docs: box.content.firstElementChild }, still = matchMedia('(prefers-reduced-motion: reduce)');
  let now = 'show';
  box.remove();
  const press = (is) => $$('[data-dev-is]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.devIs === is));
  const put = (next) => {
    if (next !== now) { views[now].replaceWith(views[next]); now = next; }
    root.dataset.dev = now;
    press(now);
  };

  // ---- Where somebody reads: the last heading that has reached the upper part of the window
  let marks = [];
  const heads = () => $$(now === 'docs' ? '.docs-text :is(h2, h3)[id]' : '.dev-parts > [id], .dev-type[id]');
  const reading = () => {
    const end = innerHeight + scrollY >= root.scrollHeight - 4, edge = end ? innerHeight * 0.75 : Math.min(260, innerHeight * 0.35);
    return heads().findLast((x) => x.getBoundingClientRect().top < edge)?.id;
  };
  const mark = () => {
    const id = reading() ?? marks[0]?.hash.slice(1);
    for (const a of marks) {
      const here = a.getAttribute('href') === `#${id}`;
      if (here === a.hasAttribute('aria-current')) continue;
      if (!here) { a.removeAttribute('aria-current'); continue; }
      a.setAttribute('aria-current', 'location');
// The list stands still while somebody scrolls the page. Only when it is longer than its place and this line is hidden, it moves just far enough.
      const list = a.closest('[data-spy]'), up = a.offsetTop - 6, down = a.offsetTop + a.offsetHeight + 6 - list.clientHeight;
      if (list.scrollTop > up || list.scrollTop < down) list.scrollTo({ top: list.scrollTop > up ? up : down, behavior: still.matches ? 'instant' : 'smooth' });
    }
  };
  let soon = 0;
  addEventListener('scroll', () => { soon ||= requestAnimationFrame(() => { soon = 0; mark(); }); }, { passive: true });

  // ---- The menu shows this page, also when it is far down in a long list
  const toHere = () => {
    const list = $(now === 'docs' ? '.docs-side' : '.dev-side .dev-links'), a = list && $('a[aria-current=page]', list);
    if (!a || !list.clientHeight) return;
    const r = a.getBoundingClientRect(), all = list.getBoundingClientRect();
    if (r.top < all.top + 10 || r.bottom > all.bottom - 10) list.scrollTop += r.top - all.top - list.clientHeight / 2;
  };
  // ---- The bar of Developer Mode gets smaller until everything fits (docs.css)
  const fit = () => {
    const docs = $('.docs'), bar = docs && $('.docs-bar');
    if (!bar) return;
    docs.classList.remove('fit-1', 'fit-2');
    const full = () => bar.scrollWidth > bar.clientWidth + 1;
    if (matchMedia('(max-width: 920px)').matches) docs.classList.add('fit-1', 'fit-2');
    else for (const step of ['fit-1', 'fit-2']) if (full()) docs.classList.add(step);
  };
  addEventListener('resize', fit);
  document.fonts?.ready.then(fit);

  const fresh = () => { fit(); marks = $$('[data-spy] a'); press(now); mark(); };

  // ---- The switch. The same part of the page stays in front of the reader.
  const choose = (next) => {
    if (next === now) return;
    const at = scrollY > 120 ? reading() : undefined;
    try { localStorage.setItem('dev', next); } catch {}
    press(next);
    setTimeout(() => {
      put(next);
      const to = at && document.getElementById(at);
      if (to) to.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
      document.dispatchEvent(new Event('blinkdev:page'));
      toHere();
      $$(`[data-dev-is='${next}']`).find((b) => b.offsetParent)?.focus({ preventScroll: true });
    }, still.matches ? 0 : 190); // the slider arrives first
  };

  // ---- Search: the same list as the search page, only the developer pages
  const simple = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
  let index;
  const find = async () => {
    const dialog = $('.docs-search'), list = $('.docs-found', dialog), query = simple($('input', dialog).value).trim(), words = query.split(/\s+/).filter(Boolean);
    if (!words.length) return list.replaceChildren();
    index ??= fetch(dialog.dataset.index).then((r) => r.json()).then((all) => all.filter((p) => /^(\/[a-z-]+)?\/(dev|api-reference)\//.test(p.p)).map((p) => ({ ...p, look: [p.t, p.s, p.x].map(simple) })));
    const pages = await index.catch(() => { index = undefined; return []; });
    if (simple($('input', dialog).value).trim() !== query) return; // somebody went on typing
    const score = ({ look: [title, short, text] }) => {
      let sum = title === query ? 30 : title.startsWith(query) ? 14 : 0;
      for (const w of words) { const n = (title.includes(w) ? 10 : 0) + (short.includes(w) ? 4 : 0) + (text.includes(w) ? 1 : 0); if (!n) return 0; sum += n; }
      return sum;
    };
    const found = pages.map((p) => [score(p), p]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 12);
    list.replaceChildren(...found.map(([, p]) => {
      const a = Object.assign(document.createElement('a'), { href: p.p });
      a.append(Object.assign(document.createElement('strong'), { textContent: p.t }), Object.assign(document.createElement('span'), { textContent: p.s }));
      return a;
    }));
    if (!found.length) list.textContent = list.dataset.none;
  };
  const search = () => { const dialog = $('.docs-search'); if (!dialog || dialog.open) return; menu(false); dialog.showModal(); $('input', dialog).select(); find(); };

  const menu = (on) => {
    const docs = $('.docs');
    if (!docs) return;
    docs.classList.toggle('is-open', on);
    $('.docs-open').setAttribute('aria-expanded', on);
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) toHere();
  };

  document.addEventListener('click', (e) => {
    const on = (s) => e.target.closest?.(s), lang = $('.docs-lang[open]');
    if (lang && !lang.contains(e.target)) lang.open = false;
    const to = on('[data-dev-is]'), copy = on('.docs-copy');
    if (to) choose(to.dataset.devIs);
    else if (copy) {
      const words = copy.textContent;
      navigator.clipboard.writeText($('pre', copy.parentElement).textContent).then(() => { copy.textContent = copy.dataset.copied; copy.disabled = true; setTimeout(() => { copy.textContent = words; copy.disabled = false; }, 1400); }).catch(() => {});
    } else if (on('.docs-find')) search();
    else if (on('.docs-open')) menu(!$('.docs').classList.contains('is-open'));
    else if (on('.docs-shut') || e.target.matches?.('.docs-search') || on('.docs-found a')) $('.docs-search').close();
    else if (on('.docs-toc-small a')) on('.docs-toc-small').open = false;
  });
  document.addEventListener('input', (e) => { if (e.target.closest?.('.docs-search')) find(); });
  document.addEventListener('submit', (e) => { if (e.target.closest?.('.docs-search')) { e.preventDefault(); $('.docs-found a')?.click(); } });
  document.addEventListener('keydown', (e) => {
    if (now !== 'docs') return;
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); search(); }
    else if (e.key === 'Escape') menu(false);
    else if (/^Arrow(Up|Down)$/.test(e.key) && $('.docs-search')?.open) {
      const all = [$('.docs-search input'), ...$$('.docs-found a')], to = all[all.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)];
      if (to) { e.preventDefault(); to.focus(); }
    }
  });

  // for dev-pages.js and dev-tools.js
  window.blinkDev = { views, toHere, shut: () => menu(false), has: (x) => x.isConnected || Object.values(views).some((v) => v.contains(x)) };
  document.addEventListener('blinkdev:page', fresh);
  put(root.dataset.dev === 'docs' ? 'docs' : 'show');
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $$('kbd', views.docs).forEach((k) => { k.textContent = '⌘ K'; });
  fresh();
  document.addEventListener('DOMContentLoaded', () => { toHere(); mark(); });
})();
