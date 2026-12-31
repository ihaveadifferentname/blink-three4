/* Blink developer pages: opens the next developer page in the same language without a full reload. The menu stays where it is, only
   what is next to it changes, in both ways to show a page (dev-mode.js). The way back leads to the place where somebody was.
   Loads only developer pages of this same site. Stores nothing and connects nowhere else.
   If anything is unexpected, the browser opens the page the normal way. */
(() => {
  const OK = /^(\/[a-z-]+)?\/(dev|api-reference)\/[a-z0-9-]+\/?$/, got = {}, { views, toHere, shut, page, to, ready } = window.blinkDev ?? {};
  if (!views) return;
  const $ = (s, el) => el.querySelector(s), $$ = (s, el) => [...el.querySelectorAll(s)];
  const kind = (p) => OK.exec(p)?.[2], first = kind(location.pathname);
  let turn = 0, here = location.pathname;
  const area = (u) => { const m = u.origin === location.origin && OK.exec(u.pathname); return m ? `${m[1] ?? ''}/` : ''; };
  const load = (p) => (got[p] ??= fetch(p, { redirect: 'error' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).catch((error) => { delete got[p]; throw error; }));

  // Where somebody was on a page, for the way back
  const places = {};
  let key = history.state?.k ?? `${Date.now()}`;
  history.replaceState({ ...history.state, k: key }, '');
  const old = history.state?.y;
  const keep = () => { if (page() === document.body && history.state?.y !== page().scrollTop) history.replaceState({ ...history.state, k: key, y: page().scrollTop }, ''); };
  let rest = 0;
  addEventListener('scroll', (e) => {
    if (e.target !== document && e.target !== document.body) return;
    places[key] = page().scrollTop;
    clearTimeout(rest);
    rest = setTimeout(keep, 200);
  }, { passive: true, capture: true });
  // The browser itself brings people back only to a place in the window, not to one inside <body>: so the place is kept with the history.
  addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; keep(); });
  const top = (y = 0) => to(y);
  if (old && page() === document.body) top(old);
  ready();
  const spot = (hash) => { const e = hash && document.getElementById(decodeURIComponent(hash.slice(1))); if (e) e.scrollIntoView({ behavior: 'instant' }); else top(); };

  const both = (from, to, s) => { const a = $(s, from), b = $(s, to); if (!a || !b) throw new Error(s); return [a, document.adoptNode(b)]; };
  function change(d) {
    const show = $('.dev-show', d), docs = $('#dev-docs', d)?.content.firstElementChild;
    if (!show || !docs) throw new Error('view');
    if (first !== 'dev' && $('[data-live]', show)) throw new Error('live'); // the tools are on the guides only
    const topic = (x) => $('.dev-topic', x).dataset.topic, other = topic(show) !== topic(views.show);
    const jobs = [['.dev-first', 1], ['.dev-parts', 1], ['.dev-menu-now', 1], ['.dev-side', other], ['.dev-menu-list', other]].filter((x) => x[1]).map(([s]) => both(views.show, show, s));
    const root = $('.docs-side', docs).dataset.root !== $('.docs-side', views.docs).dataset.root;
    jobs.push(both(views.docs, docs, '.docs-main'), both(views.docs, docs, '.docs-bar .docs-tabs'), both(views.docs, docs, '.docs-contact'), both(views.docs, docs, root ? '.docs-side' : '.docs-more .docs-tabs'));
    const onPage = !other && [$('.dev-side .dev-onpage', views.show), $('.dev-side .dev-onpage', show)];
    for (const [a, b] of jobs) a.replaceWith(b);
    if (onPage) { onPage[0]?.remove(); if (onPage[1]) $('.dev-side', views.show).append(document.adoptNode(onPage[1])); }
    const seen = [document, views.show, views.docs];
    for (const a of new Set(seen.flatMap((x) => $$('a.lang-menu-link', x)))) { const b = $(`a.lang-menu-link[hreflang="${a.hreflang}"]`, d); if (b) a.setAttribute('href', b.getAttribute('href')); }
  }
  function here_() {
    for (const a of new Set([...$$('a.dev-side-link', views.show), ...$$('.docs-side li > a', views.docs)])) if (new URL(a.href, location.href).pathname === here) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    for (let x = $('.docs-side a[aria-current=page]', views.docs)?.closest('details'); x; x = x.parentElement.closest('details')) x.open = true;
  }
  function open(u, push, y, byMouse) {
    clearTimeout(rest);
    const mine = ++turn;
    load(u.pathname).then((text) => {
      if (mine !== turn) return;
      const d = new DOMParser().parseFromString(text, 'text/html');
      change(d);
      if (push) { history.scrollRestoration = 'manual'; key = `${Date.now()}`; history.pushState({ k: key }, '', u.href); }
      here = u.pathname;
      document.title = d.title;
      here_();
      shut();
      if (document.querySelector('.dev-menu-mobile.is-open')) document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      document.dispatchEvent(new Event('blinkdev:page'));
      if (y === undefined) spot(u.hash); else top(y);
      if (byMouse) document.activeElement?.blur();
      ready();
      toHere();
    }).catch(() => { if (mine === turn) location.href = u.href; });
  }
  const target = (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || a.hasAttribute('download')) return null;
    const u = new URL(a.href);
    return area(u) && area(u) === area(location) && u.pathname !== here ? u : null;
  };
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const u = target(e);
    if (u) { e.preventDefault(); open(u, true, undefined, e.detail > 0); }
  });
  document.addEventListener('pointerover', (e) => { const u = target(e); if (u) load(u.pathname).catch(() => {}); });
  addEventListener('popstate', (e) => {
    const known = e.state?.k, y = places[known] ?? e.state?.y;
    if (!known) { key = `${Date.now()}`; history.replaceState({ k: key }, ''); return; } // a link to a part of this page: the browser goes there
    key = known;
    if (location.pathname !== here) open(new URL(location.href), false, y);
    else if (y !== undefined) top(y);
  });
})();
