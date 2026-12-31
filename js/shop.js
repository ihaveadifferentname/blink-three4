// The bag of the shop. It stays in the browser of the visitor (localStorage) and is sent nowhere.
// The payment is switched off (`pay` in src/data/shop.json): the last button says so. When it is on, src/scripts/shop-pay.ts takes over from there.
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const bag = $('.bag'), open = $('.bag-open'), KEY = 'blink-shop-bag';
  if (!bag?.showModal) return;
  document.documentElement.classList.add('js-shop');
  const read = () => { try { const x = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(x) ? x.filter((i) => thing(i.id) && i.n > 0 && (!i.what || what(i))) : []; } catch { return []; } };
  const thing = (id) => $$('.thing').find((t) => t.dataset.id === id);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} };
  // The circular economies have a shirt and a cap on one card: `what` says which one, with its own price
  const what = (i, t = thing(i.id)) => $(`[name="what"][value="${i.what}"]`, t)?.dataset, price = (i) => +(what(i) ?? thing(i.id).dataset).price;
  let items = read();
  const same = (a, b) => a.id === b.id && a.what === b.what && a.color === b.color && a.size === b.size && a.who === b.who && a.lang === b.lang;

  // Kids and babies have their own sizes; what is for adults is written as before
  const fit = (form) => { const who = form.get('who') ?? 'adults', size = form.get('what') === 'cap' ? null : form.get(`size-${who}`); return size ? { size, who: who === 'adults' ? undefined : who } : {}; };
  const choice = (i, t) => $(`[name="who"][value="${i.who}"]`, t)?.dataset, sizeWords = (i, t) => (i.who ? `${choice(i, t)?.words}, ${i.size} ${$(`.sizes-${i.who}`, t)?.dataset.unit}` : i.size);

  function draw() {
    const count = items.reduce((n, i) => n + i.n, 0), sum = items.reduce((n, i) => n + i.n * price(i), 0);
    open.hidden = !count;
    open.classList.toggle('is-full', count > 0);
    const old = $('b', open), badge = old.cloneNode();
    badge.textContent = count;
    old.replaceWith(badge);
    $('.bag-empty').hidden = count > 0;
    $('.bag-end').hidden = !count;
    if ($('.bag-last')) $('.bag-last').hidden = true;
    document.dispatchEvent(new CustomEvent('shop:changed'));
    $('.bag-total b').textContent = `$${sum}`;
    $('.bag-list').replaceChildren(...items.map((i) => {
      const row = $('template', bag).content.firstElementChild.cloneNode(true), t = thing(i.id), pic = $(i.what ? `.garment-${i.what}` : '.thing-pic, .turntable > img', t)?.cloneNode(true);
      const [less, more] = $$('.bag-count button', row), change = (n) => { i.n += n; items = items.filter((x) => x.n > 0); save(); draw(); };
      if (pic) $('.bag-pic', row).append(pic);
      if (i.lang) $('.bag-pic', row).dataset.ask = i.lang;
      if (i.who) $('.bag-pic', row).classList.add(`for-${i.who}`);
      if (i.color) $('.bag-pic', row).classList.add(`cloth-${i.color}`);
      $('strong', row).textContent = t.dataset.name;
      $('.bag-words > span', row).textContent = [choice(i, t)?.kind ?? what(i, t)?.words ?? t.dataset.kind, $(`[name="color"][value="${i.color}"]`, t)?.dataset.words, sizeWords(i, t), $(`option[value="${i.lang}"]`, t)?.textContent].filter(Boolean).join(', ');
      $('.bag-count b', row).textContent = i.n;
      $('.bag-price', row).textContent = `$${i.n * price(i)}`;
      less.addEventListener('click', () => change(-1));
      more.addEventListener('click', () => change(1));
      $('.bag-out', row).addEventListener('click', () => change(-i.n));
      return row;
    }));
  }

  $$('.thing').forEach((t) => {
    t.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(t), one = { id: t.dataset.id, color: form.get('color') ?? undefined, what: form.get('what') ?? undefined, ...fit(form), lang: form.get('lang') ?? undefined, n: 1 }, there = items.find((i) => same(i, one));
      if (there) there.n++; else items.push(one);
      save();
      draw();
      const b = $('.into', t), words = (b.dataset.words ??= b.textContent);
      b.textContent = b.dataset.added;
      b.classList.add('is-in');
      clearTimeout(b.wait);
      b.wait = setTimeout(() => { b.textContent = words; b.classList.remove('is-in'); }, 1300);
    });
  });
  $('.bag-clear').addEventListener('click', () => { items = []; save(); draw(); $('.bag-close').focus(); });
  // The same bag in every tab, and also when somebody comes back to this page
  const again = () => { items = read(); draw(); };
  addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) again(); });
  addEventListener('pageshow', (e) => { if (e.persisted) again(); });
  open.addEventListener('click', () => { draw(); bag.showModal(); });
  $('.bag-close').addEventListener('click', () => bag.close());
  bag.addEventListener('click', (e) => { if (e.target === bag) bag.close(); });
  // For the payment: what is in the bag, in words. After it, the bag is empty
  window.blinkShop = { order: () => ({ sum: items.reduce((n, i) => n + i.n * price(i), 0), lines: items.map((i, k) => { const row = $$('.bag-list li')[k]; return `${i.n} × ${$('strong', row).textContent}, ${$('.bag-words > span', row).textContent}`; }) }) };
  document.addEventListener('shop:paid', () => { items = []; save(); draw(); });
  // The last step: nothing is ordered yet. What exists today gets its link to the shop at blinkstuff.com
  if ($('.bag-last')) $('.bag-pay').addEventListener('click', () => {
    const last = $('.bag-last'), order = $('.bag-order'), real = [...new Set(items.map((i) => i.id))].map(thing).filter((t) => t.dataset.page);
    $$('a', order).forEach((a) => a.remove());
    real.forEach((t) => { const a = document.createElement('a'); a.href = `https://blinkstuff.com/product/${t.dataset.page}`; a.target = '_blank'; a.rel = 'noopener'; a.textContent = `${t.dataset.name}, ${t.dataset.kind}`; order.append(a); });
    order.hidden = !real.length;
    last.hidden = false;
    last.scrollIntoView({ block: 'end' });
  });

  // The question on the shirt changes with the language
  $$('.thing select[name="lang"]').forEach((s) => s.addEventListener('change', () => { s.form.dataset.ask = s.value; }));

  // The crochet figures turn around: when somebody points at one, and one after the other while people look at them.
  // The 24 pictures of a turn are loaded only then, and leave again after it.
  const dolls = $$('.turntable');
  if (dolls.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const seen = new Set();
    const turn = async (d, stay) => {
      d.stay = stay;
      if (d.turning) return;
      d.turning = true;
      const img = new Image();
      img.alt = '';
      img.src = d.dataset.turn;
      try { await img.decode(); } catch { d.turning = false; return; }
      d.append(img);
      d.classList.add('is-turning');
      const end = (e) => { if (e.animationName !== 'turn-y' || d.stay) return; img.removeEventListener('animationiteration', end); d.classList.remove('is-turning'); img.remove(); d.turning = false; };
      img.addEventListener('animationiteration', end);
    };
    dolls.forEach((d) => {
      d.addEventListener('pointerenter', () => turn(d, true));
      d.addEventListener('focus', () => turn(d, true));
      ['pointerleave', 'pointercancel', 'blur'].forEach((e) => d.addEventListener(e, () => { d.stay = false; }));
    });
    if (!navigator.connection?.saveData) {
      const look = new IntersectionObserver((list) => list.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))), { threshold: 0.7 });
      dolls.forEach((d) => look.observe(d));
      let last = 0;
      setInterval(() => {
        if (document.hidden || bag.open || dolls.some((d) => d.turning)) return;
        const next = [...seen].sort((a, b) => (a.turned ?? 0) - (b.turned ?? 0) || dolls.indexOf(a) - dolls.indexOf(b))[0];
        if (next) { next.turned = ++last; turn(next, false); }
      }, 700);
    }
  }
  draw();
})();
