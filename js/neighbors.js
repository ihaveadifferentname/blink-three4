// Blink World: Anybee and the neighbors appear and disappear. Every time a page opens, chance decides again who is where.
//   1. somebody small in a drawing (class "maybe"): the surfer far out, the cat on the roof
//   2. somebody on the edge between two sections, or nobody; sometimes Anybee says something about them
//   3. other people in the pictures: half of them honey badgers, half of them neighbors
//   4. somebody crosses the window. Only Anybee stops and talks. Not for people who switched off motion.
// Drawings: src/art/neighbor-scenes.ts and /cast/….json, words: src/data/anybee.json. Without JavaScript the page shows the drawings it has.
// To try it: ?neighbors at the end of the address (everybody comes out), ?neighbors=cat (who crosses), ?anybee.
(() => {
  // In the dark and the light mode nobody comes. They come when somebody chooses the playful one.
  if (document.documentElement.dataset.look === 'calm') {
    const { src } = document.currentScript;
    const come = ({ detail }) => { if (detail !== 'playful') return; document.removeEventListener('blink:mode', come); document.head.append(Object.assign(document.createElement('script'), { src })); };
    document.addEventListener('blink:mode', come);
    return;
  }
  const stamp = document.currentScript?.src.split('?')[1] ?? ''; // src/lib/stamp.ts
  const asked = new URLSearchParams(location.search), all = asked.has('neighbors') || asked.has('anybee');
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const chance = (p) => Math.random() < p;
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const mix = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
  const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  const lang = location.pathname.match(/^\/(pt-br|es|fr|de|tr|sheng)(\/|$)/)?.[1] ?? 'en';
  let news; // the drawings are loaded once, and only when somebody comes
  const load = () => (news ??= fetch(`/neighbors.json?${stamp}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))));
  const below = (el) => el.getBoundingClientRect().top > innerHeight; // nothing changes before people's eyes

  // How often everybody was here on this visit: whoever people have seen least comes first, so that nobody is always there
  // and nobody never. Only the lion waits longer: he is rare.
  let count = {};
  try { count = JSON.parse(store.get('people')) ?? {}; } catch {}
  const saw = (who) => { who.split('+').forEach((x) => { count[x] = (count[x] ?? 0) + 1; }); store.set('people', JSON.stringify(count)); };
  const often = (who) => { const all = who.split('+'); return all.reduce((n, x) => n + (count[x] ?? 0) * (x === 'lion' ? 3 : 1) + (x === 'lion' ? 1.5 : 0), 0) / all.length; };
  // the names of the drawings on the edges (src/art/neighbor-scenes.ts)
  const NAMES = { catSleep: 'cat', catFish: 'cat', chase: 'squirrel+cat', soup: 'squirrel+cat', manager: 'squirrel', steaks: 'otter', otterSurf: 'otter', surfer: 'lion', kids: 'meerkat', jeep: 'meerkat+penguin', penguins: 'penguin', kg: 'zebra', daniel: 'giraffe', uganda: 'kids' };
  const people = (drawing) => NAMES[drawing] ?? drawing;

  // ---- 1. Small ones in the drawings
  $$('.maybe').forEach((g) => { if (all || chance(0.45)) g.classList.add('is-here'); });

  // ---- 2. On the edges
  // Who was here a moment ago has something else to do now.
  const seen = (store.get('neighbors') ?? '').split(',');
  const met = (name) => { seen.push(name); store.set('neighbors', seen.slice(-5).join(',')); saw(people(name)); };
  const deck = (names) => { const fresh = names.filter((n) => !seen.includes(n)); return mix(fresh.length ? fresh : names).sort((a, b) => often(people(a)) - often(people(b))); };
  const bubble = (words) => { const p = document.createElement('p'), b = document.createElement('b'); p.className = 'ab-says'; b.className = 'ab-name'; b.textContent = 'Anybee'; p.append(b, ` ${words}`); return p; };
  function stand(edge, d) {
    const names = Object.keys(d.cast).filter((n) => !d.rare.includes(n) || chance(0.25));
    const talk = chance(0.3), name = talk ? deck(Object.keys(d.pairs))[0] : deck(names)[0];
    const box = document.createElement('div');
    box.className = `ab ab-edge ab-${edge.side}`;
    box.innerHTML = `<svg class="ab-she" viewBox="0 0 260 200" width="260" height="200" aria-hidden="true"><g class="ab-up">${talk ? (edge.side === 'left' ? `<g transform="matrix(-1 0 0 1 260 0)">${d.pairs[name].replaceAll('<g class="as-is">', '<g transform="scale(-1 1)">')}</g>` : d.pairs[name]) : d.cast[name]}</g></svg>`; // Anybee stands next to her words
    if (talk) box.append(bubble(d.with[lang][name]));
    edge.band.prepend(box);
    met(name);
  }
  // An edge is free if both sections are ordinary ones. The words of the section above say on which side there is room.
  const edges = $$('main > .feature.band').filter((band) => band.previousElementSibling?.matches('.feature.band')).map((band) => {
    const above = band.previousElementSibling, whole = above.matches('.whole-answer');
    return { band, own: band.querySelector(':scope > .ab-edge'), side: whole ? (above.querySelector('.pic-left') ? 'right' : 'left') : above.matches('.flip') ? 'left' : 'right' };
  });
  if (edges.length) {
    let room = all ? 99 : edges.length < 3 ? (chance(0.7) ? 1 : 0) : edges.length < 7 ? 1 + chance(0.4) : 2 + chance(0.5);
    const taken = new Set();
    const free = (i) => all || (!taken.has(i - 1) && !taken.has(i + 1));
    // Anybee's own place on the page: often she is there, often she is not
    edges.forEach((e, i) => { if (!e.own) return; if (!below(e.band) || chance(0.38)) { taken.add(i); room--; } else e.own.remove(); });
    const places = mix(edges.map((e, i) => i)).filter((i) => !taken.has(i) && below(edges[i].band)).filter((i) => room > 0 && free(i) && taken.add(i) && room--);
    if (places.length) load().then((d) => places.forEach((i) => stand(edges[i], d))).catch(() => {});
  }

  // ---- On the edges of the blog lists
  const guests = () => $$('.posts-list > .guest:not([data-met])').forEach((g) => {
    g.dataset.met = '1';
    if (!all && !chance(0.5)) return;
    load().then((d) => { const name = deck(Object.keys(d.cast).filter((n) => !d.rare.includes(n) || chance(0.25)))[0]; g.setAttribute('viewBox', '-70 -42 400 240'); g.innerHTML = d.cast[name]; met(name); }).catch(() => {});
  });
  guests();
  document.addEventListener('blink:more', guests);

  // ---- 3. Who plays in the pictures (src/lib/casting.ts). About half of the pictures on a page belong to the honey badgers,
  // the other half to the neighbors. Last time's cast is remembered, so that a reload shows other people in the same places.
  const seed = +(document.documentElement.dataset.cast ?? 0), pictures = $$('main [data-lead], main [data-leads], .get [data-lead]');
  const lead = (p) => p.dataset.leads?.split(',')[seed] ?? p.dataset.lead, free = pictures.filter((p) => p.dataset.cast && below(p));
  if (free.length && !navigator.connection?.saveData) {
    const key = `cast:${location.pathname}`, last = (store.get(key) ?? '').split(',');
    pictures.filter((p) => !free.includes(p)).forEach((p) => saw(lead(p)));
    const can = free.filter((p) => p.dataset.who.startsWith('badger'));
    // who was a neighbor last time comes first when the honey badgers are handed out
    const room = Math.round(can.length / 2 + (Math.random() - 0.5) * 0.9);
    const badgers = new Set(mix(can).sort((a, b) => (last[free.indexOf(a)] === 'badger') - (last[free.indexOf(b)] === 'badger')).slice(0, room));
    const cast = free.map((p, i) => {
      const who = p.dataset.who.split(',');
      if (badgers.has(p)) return 0;
      const others = mix(who.map((w, k) => [w, k]).filter(([w]) => w !== 'badger')).sort(([a], [b]) => (a === last[i]) - (b === last[i]) || often(a) - often(b));
      saw(others[0][0]);
      return others[0][1];
    });
    store.set(key, free.map((p, i) => p.dataset.who.split(',')[cast[i]]).join());
    // The drawing comes shortly before people get there. If somebody was faster, nothing changes before their eyes.
    const show = async (p) => {
      const i = free.indexOf(p), who = p.dataset.who.split(',')[cast[i]];
      if (who === p.dataset.lead && !p.dataset.who.split(',').slice(cast[i] + 1).includes(who)) return;
      const drawings = await fetch(`/cast/${p.dataset.cast}.json?${stamp}`).then((r) => (r.ok ? r.json() : null)).catch(() => null), box = p.getBoundingClientRect();
      if (!drawings || (box.top < innerHeight && box.bottom > 0)) return;
      const places = p.matches('svg') ? [p] : $$(':scope > svg.buddy, :scope > svg.paw, :scope > svg.over-badger, :scope > svg.over-paws', p);
      places.forEach((svg, k) => { svg.innerHTML = drawings[cast[i]][k]; });
      p.dataset.lead = who;
      $$('.maybe', p).forEach((g) => { if (all || chance(0.45)) g.classList.add('is-here'); });
    };
    const near = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { near.unobserve(e.target); show(e.target); } }), { rootMargin: '1800px 0px', scrollMargin: '1800px 0px' });
    free.forEach((p) => near.observe(p));
  }

  // ---- 4. Across the window
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  if (!all && (Date.now() - (store.get('crossed') || 0) < 150e3 || !chance(0.5))) return;
  const busy = () => document.hidden || document.querySelector('dialog[open], .is-menu-open, .drop.is-open, .ab-walk') || document.activeElement?.matches('input, textarea') || $$('.cookies').some((b) => getComputedStyle(b).display !== 'none');
  const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });
  const go = (box, from, to, ms, easing = 'linear') => box.animate([{ translate: from }, { translate: to }], { duration: ms, easing, fill: 'forwards' }).finished;

  async function silent(d, name) {
    const [drawing, w] = d.crossings[name], box = document.createElement('div');
    box.className = 'ab-walk ab-silent';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<svg class="ab-she" viewBox="0 0 ${w} 200">${drawing}</svg>`;
    box.firstChild.style.setProperty('width', `calc(var(--she) * ${w / 260})`);
    document.body.append(box);
    const own = box.getBoundingClientRect().width;
    await go(box, `${-own - 30}px 0`, `${innerWidth + 30}px 0`, (innerWidth + own + 60) / (name === 'paco' ? 0.34 : name === 'chase' || name === 'jeep' ? 0.23 : name === 'surfer' ? 0.17 : 0.13));
    box.remove();
  }
  async function anybee(d) {
    const way = pick(Object.keys(d.walks)), up = !/bag|broom/.test(way), last = store.get('anybee-line'), line = pick(d.lines[lang].filter((x) => x !== last));
    store.set('anybee-line', line);
    const box = document.createElement('aside'), says = document.createElement('a'), off = document.createElement('button');
    box.className = 'ab ab-edge ab-left ab-walk';
    box.setAttribute('aria-label', 'Anybee');
    box.innerHTML = `<svg class="ab-she" viewBox="0 0 260 200" aria-hidden="true">${d.walks[way]}</svg>`;
    says.className = 'ab-says';
    says.href = $$('.foot a').find((a) => /\/faq$/.test(a.pathname))?.href ?? `${lang === 'en' ? '' : `/${lang}`}/faq`;
    says.append(...bubble(line).childNodes);
    off.type = 'button'; off.className = 'ab-off'; off.textContent = '×'; off.setAttribute('aria-label', '× Anybee');
    box.append(says, off);
    document.body.append(box);
    const she = box.firstChild.getBoundingClientRect().width, stop = Math.max(8, (innerWidth - box.getBoundingClientRect().width - 16) * (0.25 + Math.random() * 0.5)), speed = 0.14;
    let going = false;
    const leave = async () => {
      if (going) return;
      going = true;
      box.classList.remove('is-talking');
      await (up ? go(box, `${stop}px 0`, `${stop}px 110%`, 420) : go(box, `${stop}px 0`, `${innerWidth + 40}px 0`, (innerWidth + 40 - stop) / speed));
      box.remove();
    };
    off.addEventListener('click', leave);
    box.firstChild.addEventListener('click', leave);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') leave(); });
    await (up ? go(box, `${stop}px 110%`, `${stop}px 0`, 560, 'cubic-bezier(0.3, 1.3, 0.5, 1)') : go(box, `${-she - 40}px 0`, `${stop}px 0`, (stop + she + 40) / speed));
    box.classList.add('is-talking');
    await wait(9000);
    while (box.matches(':hover, :focus-within')) await wait(1500);
    leave();
  }
  async function come() {
    if (busy()) { setTimeout(come, 12e3); return; }
    const d = await load().catch(() => null);
    if (!d) return;
    store.set('crossed', Date.now());
    const want = asked.get('neighbors'), name = d.crossings[want] ? want : deck(Object.keys(d.crossings).filter((n) => n !== 'surfer' || chance(0.4)))[0];
    if (asked.has('anybee') || (!d.crossings[want] && chance(0.35))) return anybee(d);
    met(name);
    return silent(d, name);
  }
  setTimeout(come, all ? 1200 : 18e3 + Math.random() * 45e3);
})();
