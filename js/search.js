// The search page: looks through /search-index/<language>.json in the browser.
(async () => {
  const box = document.querySelector('[data-search-results]');
  const query = new URLSearchParams(location.search).get('query')?.trim() ?? '';
  const input = document.querySelector('.hero .search-form input');
  if (input) input.value = query;
  if (!query) return;
  const simple = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
  const words = simple(query).split(/\s+/).filter(Boolean);
  const index = new URL(`../search-index/${box.dataset.searchResults}.json`, document.currentScript.src);
  const pages = await (await fetch(index)).json();
  const score = (p) => {
    const [t, s, x] = [p.t, p.s, p.x].map(simple);
    let n = 0;
    for (const w of words) {
      const hit = (t.includes(w) ? 10 : 0) + (s.includes(w) ? 4 : 0) + (x.includes(w) ? 1 : 0);
      if (!hit) return 0;
      n += hit;
    }
    return n + (t.includes(words.join(' ')) ? 10 : 0);
  };
  const found = pages.map((p) => [score(p), p]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 30);
  document.querySelector('.empty-state').hidden = found.length > 0;
  for (const [, p] of found) {
    const a = Object.assign(document.createElement('a'), { href: p.p, className: 'found-item' });
    a.append(Object.assign(document.createElement('strong'), { textContent: p.t }), Object.assign(document.createElement('span'), { textContent: p.s }));
    box.append(a);
  }
})();
