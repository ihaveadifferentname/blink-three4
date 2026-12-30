// The page /status: asks the public feed of blink.statuspage.io and shows the answer in our own design.
// It only reads. Nothing about the visitor is sent or kept.
(() => {
  const FEED = 'https://blink.statuspage.io/api/v2/';
  const page = document.querySelector('[data-status]');
  if (!page) return;
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const words = JSON.parse(page.dataset.words), lang = words.lang;
  // How bad: 0 fine, 1 slow, 2 partly down, 3 down
  const LEVEL = { operational: 0, under_maintenance: 0, degraded_performance: 1, partial_outage: 2, major_outage: 3, none: 0, maintenance: 0, minor: 1, major: 2, critical: 3 };
  const WORD = { operational: words.works, under_maintenance: words.working, degraded_performance: words.slow, partial_outage: words.partly, major_outage: words.down };
  const MOOD = { operational: 'ok', under_maintenance: 'working', degraded_performance: 'slow', partial_outage: 'down', major_outage: 'down' };
  const NAMES = ['ok', 'slow', 'partly', 'down'];
  const date = (d, o = { day: 'numeric', month: 'long', year: 'numeric' }) => new Intl.DateTimeFormat(lang, o).format(d);
  const show = (state) => {
    [...page.children].forEach((el) => { el.hidden = el.dataset.state !== state; });
    page.dataset.world = page.querySelector(`[data-state="${state}"] .hero`).className.match(/\bw-(\w+)/)[1]; // for the circle of the logo
    dispatchEvent(new Event('scroll'));
  };
  const make = (tag, text, cls) => { const el = document.createElement(tag); if (text) el.textContent = text; if (cls) el.className = cls; return el; };
  const span = (ms) => {
    const minutes = Math.max(1, Math.round(ms / 6e4)), unit = (n, u) => new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: 'long' }).format(n);
    return minutes < 90 ? unit(minutes, 'minute') : minutes < 48 * 60 ? unit(Math.round(minutes / 60), 'hour') : unit(Math.round(minutes / 1440), 'day');
  };
  const ask = (name) => fetch(`${FEED}${name}.json`, { credentials: 'omit' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

  function now({ status, components, scheduled_maintenances: plans = [], incidents = [] }) {
    const worst = Math.max(0, ...components.map((c) => LEVEL[c.status] ?? 0));
    const works = components.some((c) => c.status === 'under_maintenance');
    const state = { none: worst ? ['', 'minor', 'major', 'critical'][worst] : works ? 'maintenance' : 'ok', minor: 'minor', major: 'major', critical: 'critical', maintenance: 'maintenance' }[status.indicator] ?? 'ok';
    show(state === 'ok' && incidents.length ? 'minor' : state);
    $$('[data-time]').forEach((el) => { el.textContent = words.checked.replace('{time}', date(new Date(), { hour: '2-digit', minute: '2-digit' })); });
    const list = $('.service-list');
    components.filter((c) => !c.group && c.showcase).forEach((c) => {
      let el = $(`[data-service="${c.id}"]`);
      if (!el) { el = list.lastElementChild.cloneNode(true); el.dataset.service = c.id; el.querySelector('strong').textContent = c.name; list.append(el); }
      el.dataset.mood = MOOD[c.status] ?? 'ok';
      el.querySelector('[data-word]').textContent = WORD[c.status] ?? c.status;
    });
    const plan = plans.find((p) => p.status !== 'completed');
    if (plan) { const box = $('[data-plan]'); box.append(make('strong', `${words.planned}: ${date(new Date(plan.scheduled_for), { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}`), make('span', plan.name)); box.lastChild.lang = 'en'; box.hidden = false; }
  }

  // Which level an incident had, and from when to when
  function levels(incident) {
    const updates = [...incident.incident_updates].sort((a, b) => new Date(a.display_at) - new Date(b.display_at));
    const end = incident.resolved_at ? new Date(incident.resolved_at) : new Date(), state = {}, out = [];
    updates.forEach((u, i) => {
      (u.affected_components ?? []).forEach((c) => { state[c.code] = LEVEL[c.new_status] ?? 0; });
      const from = new Date(i ? u.display_at : incident.started_at ?? incident.created_at), to = updates[i + 1] ? new Date(updates[i + 1].display_at) : end;
      const known = Object.values(state);
      if (to > from) out.push({ from, to, level: known.length ? Math.max(...known) : LEVEL[incident.impact] ?? 0 });
    });
    return out;
  }

  function past({ incidents }) {
    const cells = $$('[data-comb] .cell'), first = new Date(); first.setHours(0, 0, 0, 0); first.setDate(first.getDate() - cells.length + 1);
    const days = cells.map((el, i) => { const from = new Date(first); from.setDate(from.getDate() + i); const to = new Date(from); to.setDate(to.getDate() + 1); return { el, from, to, level: 0, names: [] }; });
    incidents.filter((x) => x.impact !== 'maintenance').forEach((x) => levels(x).forEach(({ from, to, level }) => {
      if (level) days.forEach((d) => { if (from < d.to && to > d.from) { d.level = Math.max(d.level, level); if (!d.names.includes(x.name)) d.names.push(x.name); } });
    }));
    const say = $('[data-day]');
    days.forEach((d, i) => {
      const day = i === days.length - 1 ? words.today : date(d.from), text = `${day}: ${d.names.join(', ') || words.noProblem}`;
      d.el.dataset.level = NAMES[d.level];
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title'); title.textContent = text; d.el.prepend(title);
      d.el.querySelector('.gone').setAttribute('d', ['', 'M-40-40H40V-6H-40Z', 'M-40-40H40V8H-40Z', 'M-40-40H40V40H-40Z'][d.level]);
      d.el.addEventListener('pointerenter', () => { say.textContent = text; });
      d.el.addEventListener('click', () => { say.textContent = text; });
    });
    $('[data-count]').textContent = words.goodDays.replace('{n}', days.filter((d) => !d.level).length);

    $('[data-incidents]').replaceChildren(...incidents.slice(0, 5).map((x) => {
      const from = new Date(x.started_at ?? x.created_at), box = make('details'), top = make('summary'), name = make('strong', x.name); name.lang = 'en';
      top.append(make('span', date(from)), name, make('em', x.resolved_at ? words.took.replace('{time}', span(new Date(x.resolved_at) - from)) : words.open));
      box.append(top); box.lang = lang;
      x.incident_updates.forEach((u) => { const p = make('p', u.body); p.lang = 'en'; p.prepend(make('span', date(new Date(u.display_at), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))); box.append(p); });
      return box;
    }));
  }

  ask('summary').then(now).catch(() => { show('failed'); $('.services').hidden = true; });
  ask('incidents').then(past).catch(() => { $('.honeycomb').hidden = true; });
})();
