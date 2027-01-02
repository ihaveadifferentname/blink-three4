// The bag of the shop. It stays in the browser of the visitor (localStorage) and is sent nowhere.
// The payment is switched off (`pay` in src/data/shop.json): the last button says so. When it is on, src/scripts/shop-pay.ts takes over from there.
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const bag = $('.bag'), open = $('.bag-open'), KEY = 'blink-shop-bag';
  if (!bag?.showModal) return;
  document.documentElement.classList.add('js-shop');
  const read = () => { try { const x = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(x) ? x.filter((i) => thing(i.id) && i.n > 0 && (!i.what || what(i)) && (!i.pick || pick(i))) : []; } catch { return []; } };
  const thing = (id) => $$('.thing').find((t) => t.dataset.id === id);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} };
  // The circular economies have a shirt and a cap on one card: `what` says which one, with its own price
  const what = (i, t = thing(i.id)) => $(`[name="what"][value="${i.what}"]`, t)?.dataset, price = (i) => +(what(i) ?? thing(i.id).dataset).price;
  // A thing of a partner can have several designs: `pick`. Prices like $33.33: counted in cents
  const pick = (i, t = thing(i.id)) => $(`[name="pick"][value="${i.pick}"]`, t)?.dataset, money = (x) => `$${x.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 })}`, cents = (x) => Math.round(x * 100) / 100, sum = () => cents(items.reduce((n, i) => n + i.n * price(i), 0));
  let items = read();
  const same = (a, b) => a.id === b.id && a.what === b.what && a.pick === b.pick && a.color === b.color && a.size === b.size && a.who === b.who && a.lang === b.lang;

  // Kids and babies have their own sizes; what is for adults is written as before
  const fit = (form) => { const who = form.get('who') ?? 'adults', size = form.get('what') === 'cap' ? null : form.get(`size-${who}`); return size ? { size, who: who === 'adults' ? undefined : who } : {}; };
  const choice = (i, t) => $(`[name="who"][value="${i.who}"]`, t)?.dataset, sizeWords = (i, t) => $(`[name="size-adults"][value="${i.size}"]`, t)?.dataset.words ?? (i.who ? `${choice(i, t)?.words}, ${i.size} ${$(`.sizes-${i.who}`, t)?.dataset.unit}` : i.size);

  function draw() {
    const count = items.reduce((n, i) => n + i.n, 0);
    open.hidden = !count;
    open.classList.toggle('is-full', count > 0);
    const old = $('b', open), badge = old.cloneNode();
    badge.textContent = count;
    old.replaceWith(badge);
    $('.bag-empty').hidden = count > 0;
    $('.bag-end').hidden = !count;
    if ($('.bag-last')) $('.bag-last').hidden = true;
    $('.bag-total b').textContent = money(sum());
    document.dispatchEvent(new CustomEvent('shop:changed')); // the payment adds the shipping to it
    $('.bag-list').replaceChildren(...items.map((i) => line(i)));
  }

  // One line of the bag: picture, name, how many, price. `paid`: the same in the order that is paid, there nothing can be changed any more
  function line(i, paid) {
    const row = $('template', bag).content.firstElementChild.cloneNode(true), t = thing(i.id), pic = $(i.what ? `.garment-${i.what}` : i.pick ? `[data-pick="${i.pick}"]` : '.thing-pic, .turntable > img', t)?.cloneNode(true);
    const [less, more] = $$('.bag-count button', row), change = (n) => { i.n += n; items = items.filter((x) => x.n > 0); save(); draw(); };
    if (pic) $('.bag-pic', row).append(pic);
    if (i.lang) $('.bag-pic', row).dataset.ask = i.lang;
    if (i.who) $('.bag-pic', row).classList.add(`for-${i.who}`);
    if (i.color) $('.bag-pic', row).classList.add(`cloth-${i.color}`);
    $('strong', row).textContent = t.dataset.name;
    $('.bag-words > span', row).textContent = [choice(i, t)?.kind ?? what(i, t)?.words ?? t.dataset.kind, pick(i, t)?.words, $(`[name="color"][value="${i.color}"]`, t)?.dataset.words, sizeWords(i, t), $(`option[value="${i.lang}"]`, t)?.textContent].filter(Boolean).join(', ');
    $('.bag-count b', row).textContent = paid ? `× ${i.n}` : i.n;
    $('.bag-price', row).textContent = money(cents(i.n * ((paid && i.cost) || price(i)))); // `cost`: what it cost when it was ordered
    if (paid) { [less, more, $('.bag-out', row)].forEach((b) => b.remove()); return row; }
    less.addEventListener('click', () => change(-1));
    more.addEventListener('click', () => change(1));
    $('.bag-out', row).addEventListener('click', () => change(-i.n));
    return row;
  }

  $$('.thing').forEach((t) => {
    t.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(t), one = { id: t.dataset.id, color: form.get('color') ?? undefined, what: form.get('what') ?? undefined, pick: form.get('pick') ?? undefined, ...fit(form), lang: form.get('lang') ?? undefined, n: 1 }, there = items.find((i) => same(i, one));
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
  // For the payment: what is in the bag, and the lines of an order that is paid. After it, the bag is empty
  window.blinkShop = { order: () => ({ items, key: JSON.stringify(items), usd: sum(), parts: items.map((i) => ({ kind: thing(i.id).dataset.ship, n: i.n })) }), lines: (key) => JSON.parse(key).filter((i) => thing(i.id)).map((i) => line(i, true)) };
  document.addEventListener('shop:paid', () => { if (items.length) { items = []; save(); draw(); } });
  // The last step while the shop isn't open: nothing is ordered yet, and the bag says so
  if ($('.bag-last')) $('.bag-pay').addEventListener('click', () => { const last = $('.bag-last'); last.hidden = false; last.scrollIntoView({ block: 'end' }); });

  // Not every design comes in every size: what is sold out at the partner can't be chosen
  $$('.picks').forEach((p) => {
    const sizes = $$('[name="size-adults"]', p.closest('.thing')), look = () => { const has = $(':checked', p).dataset.in?.split(' '); if (!has) return; sizes.forEach((s) => { s.disabled = !has.includes(s.value); }); if (!sizes.some((s) => s.checked && !s.disabled)) sizes.find((s) => !s.disabled).checked = true; };
    p.addEventListener('change', look);
    look();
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
