/* The tools on the developer pages: requests that people can send from the page, and the decoder for Lightning invoices.
   Nothing is stored. The API key stays in this page's memory and goes only to Blink's API. The words: src/data/dev-tools.json.
   What each request sends is the same as on dev.blink.sv before (github.com/blinkbitcoin/dev.blink.sv, src/components). */
(() => {
  const box = document.getElementById('live-words');
  if (!box) return;
  const t = JSON.parse(box.textContent), $ = (s, el = document) => el.querySelector(s);
  const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) k === 'class' ? (e.className = v) : k in e && k !== 'list' ? (e[k] = v) : e.setAttribute(k, v); e.append(...kids.filter((x) => x != null)); return e; };
  const API = { test: 'https://api.staging.blink.sv/graphql', main: 'https://api.blink.sv/graphql' };

  // ---- Requests. `f`: the fields, `v`: the variables made of them. `pay`: money leaves the account.
  const WALLETS = (more) => `query Me {\n  me {\n    defaultAccount {\n      wallets {\n${more}      }\n    }\n  }\n}`;
  const paid = (name, type) => `mutation ${name[0].toUpperCase() + name.slice(1)}($input: ${type}!) {\n  ${name}(input: $input) {\n    status\n    errors {\n      code\n      message\n      path\n    }\n  }\n}`;
  const invoice = (name) => `mutation ${name[0].toUpperCase() + name.slice(1)}($input: ${name[0].toUpperCase() + name.slice(1)}Input!) {\n  ${name}(input: $input) {\n    invoice {\n      paymentRequest\n      paymentHash\n      paymentSecret\n      satoshis\n    }\n    errors {\n      message\n    }\n  }\n}`;
  const probe = (name) => `mutation ${name}($input: ${name[0].toUpperCase() + name.slice(1)}Input!) {\n  ${name}(input: $input) {\n    errors {\n      message\n    }\n    amount\n  }\n}`;
  const chain = (name) => `mutation ${name}($input: ${name[0].toUpperCase() + name.slice(1)}Input!) {\n  ${name}(input: $input) {\n    errors {\n      message\n    }\n    status\n  }\n}`;
  const fee = (name, unit) => `query ${name}($walletId: WalletId!, $address: OnChainAddress!, $amount: ${unit}!) {\n  ${name}(walletId: $walletId, address: $address, amount: $amount) {\n    amount\n  }\n}`;
  const NEW = 'mutation onChainAddressCreate($input: OnChainAddressCreateInput!) {\n  onChainAddressCreate(input: $input) {\n    address\n    errors {\n      message\n    }\n  }\n}';
  const ids = WALLETS('        id\n        walletCurrency\n        balance\n');
  const OPS = {
    GetBalance: { q: WALLETS('        walletCurrency\n        balance\n') }, GetBalanceWithPending: { q: WALLETS('        walletCurrency\n        balance\n        pendingIncomingBalance\n') }, GetWalletDataBtc: { q: ids }, GetWalletDataUsd: { q: ids },
    LnInvoiceCreate: { q: invoice('lnInvoiceCreate'), f: ['sats', 'btc'], v: (x) => ({ input: { amount: x.sats, walletId: x.btc } }) }, LnUsdInvoiceCreate: { q: invoice('lnUsdInvoiceCreate'), f: ['cents', 'usd'], v: (x) => ({ input: { amount: x.cents, walletId: x.usd } }) },
    LnInvoiceCreateOnBehalfOfRecipient: { q: invoice('lnInvoiceCreateOnBehalfOfRecipient'), f: ['sats', 'btc'], v: (x) => ({ input: { amount: x.sats, recipientWalletId: x.btc } }) }, LnUsdInvoiceCreateOnBehalfOfRecipient: { q: invoice('lnUsdInvoiceCreateOnBehalfOfRecipient'), f: ['cents', 'usd'], v: (x) => ({ input: { amount: x.cents, recipientWalletId: x.usd } }) },
    LnInvoiceFeeProbe: { q: probe('lnInvoiceFeeProbe'), f: ['invoice', 'btc'], v: (x) => ({ input: { paymentRequest: x.invoice, walletId: x.btc } }) }, LnUsdInvoiceFeeProbe: { q: probe('lnUsdInvoiceFeeProbe'), f: ['invoice', 'usd'], v: (x) => ({ input: { paymentRequest: x.invoice, walletId: x.usd } }) },
    LnInvoicePaymentSend: { pay: 1, q: paid('lnInvoicePaymentSend', 'LnInvoicePaymentInput'), f: ['invoice', 'any'], v: (x) => ({ input: { paymentRequest: x.invoice, walletId: x.any } }) },
    LnAddressPaymentSend: { pay: 1, q: paid('lnAddressPaymentSend', 'LnAddressPaymentSendInput'), f: ['lnaddress', 'sats', 'any'], v: (x) => ({ input: { amount: x.sats, lnAddress: x.lnaddress, walletId: x.any } }) },
    LnurlPaymentSend: { pay: 1, q: paid('lnurlPaymentSend', 'LnurlPaymentSendInput'), f: ['lnurl', 'sats', 'any'], v: (x) => ({ input: { amount: x.sats, lnurl: x.lnurl, walletId: x.any } }) },
    OnChainAddressCreateBtc: { q: NEW, f: ['btc'], v: (x) => ({ input: { walletId: x.btc } }) }, OnChainAddressCreateUsd: { q: NEW, f: ['usd'], v: (x) => ({ input: { walletId: x.usd } }) },
    OnChainTxFee: { q: fee('onChainTxFee', 'SatAmount'), f: ['sats', 'address', 'btc'], v: (x) => ({ walletId: x.btc, address: x.address, amount: +x.sats }) }, OnChainUsdTxFee: { q: fee('onChainUsdTxFee', 'CentAmount'), f: ['cents', 'address', 'usd'], v: (x) => ({ walletId: x.usd, address: x.address, amount: +x.cents }) },
    OnChainPaymentSend: { pay: 1, q: chain('onChainPaymentSend'), f: ['sats', 'address', 'btc'], v: (x) => ({ input: { walletId: x.btc, address: x.address, amount: +x.sats } }) }, OnChainUsdPaymentSend: { pay: 1, q: chain('onChainUsdPaymentSend'), f: ['cents', 'address', 'usd'], v: (x) => ({ input: { walletId: x.usd, address: x.address, amount: +x.cents } }) },
    OnChainUsdPaymentSendAsBtcDenominated: { pay: 1, q: chain('onChainUsdPaymentSendAsBtcDenominated'), f: ['sats', 'address', 'usd'], v: (x) => ({ input: { walletId: x.usd, address: x.address, amount: +x.sats } }) },
  };
  const my = { net: 'test', key: '' }, boards = new Set(); // what people typed, for all requests on the page
  const has = window.blinkDev?.has ?? ((x) => x.isConnected); // also in the way to show a page that waits (dev-mode.js)
  const tell = () => boards.forEach((f) => (has(f.at) ? f() : boards.delete(f)));
  const field = (name, label, props = {}) => {
    const input = el('input', { type: 'text', name, autocomplete: 'off', spellcheck: false, value: my[name] ?? '', ...props });
    input.setAttribute('autocapitalize', 'off');
    input.addEventListener('input', () => { my[name] = input.value.trim(); if (name === 'key') { if (/^galoy_staging_/.test(my.key)) my.net = 'test'; else if (/^blink_/.test(my.key)) my.net = 'main'; } tell(); });
    const show = () => { if (document.activeElement !== input && input.value !== (my[name] ?? '')) input.value = my[name] ?? ''; };
    show.at = input;
    boards.add(show);
    return el('label', { class: 'live-field' }, el('span', {}, label), input);
  };
  const copy = (text) => { const b = el('button', { type: 'button', class: 'live-copy' }, t.copy); b.addEventListener('click', () => navigator.clipboard.writeText(text()).then(() => { b.textContent = t.copied; setTimeout(() => { b.textContent = t.copy; }, 1400); }).catch(() => {})); return b; };

  // Network and key. In Developer Mode they stand once at the top of the page, for all requests on it.
  function connect(form) {
    const nets = el('fieldset', { class: 'live-nets' }, el('legend', {}, t.net)), board = el('a', { target: '_blank', rel: 'noopener' }, t.getKey), key = field('key', t.key, { type: 'password', placeholder: 'blink_…  /  galoy_staging_…' });
    const group = `net${++connects}`;
    ['test', 'main'].forEach((k) => { const r = el('input', { type: 'radio', name: group, value: k }); r.addEventListener('change', () => { my.net = k; tell(); }); nets.append(el('label', {}, r, el('span', {}, t[k]))); });
    const show = () => { nets.querySelectorAll('input').forEach((r) => { r.checked = r.value === my.net; }); board.href = my.net === 'test' ? 'https://dashboard.staging.blink.sv' : 'https://dashboard.blink.sv'; };
    show.at = form;
    boards.add(show);
    show();
    form.append(nets, key, el('p', { class: 'live-small' }, `${t.keyNote} `, board));
    return key;
  }
  let connects = 0;

  function sheet(op, plain) {
    const form = el('form', { class: 'live' }), key = plain ? null : connect(form), out = el('pre', { class: 'live-out', tabIndex: 0 }), answer = el('div', { class: 'live-answer', hidden: true }, el('strong', {}, t.answer), out), go = el('button', { class: 'button live-go' }, t.run), curl = el('pre', { tabIndex: 0 }), note = el('p', { class: 'live-note', role: 'status', hidden: true });
    const values = () => (op.v ? op.v(my) : {}), command = () => `curl --request POST --header 'content-type: application/json' \\\n  --header 'X-API-KEY: <YOUR_API_KEY>' \\\n  --url '${API[my.net]}' \\\n  --data '${JSON.stringify({ query: op.q, variables: values() }).replace(/'/g, "'\\''")}'`;
    let sure = false;
    const calm = () => { sure = false; go.textContent = t.run; go.classList.remove('is-sure'); };
    const draw = () => { curl.textContent = command(); calm(); };
    draw.at = form;
    boards.add(draw);
    form.append(...(op.f ?? []).map((n) => field(n, t[n], /sats|cents/.test(n) ? { inputMode: 'numeric' } : {})),
      (op.f ?? []).some((n) => /btc|usd|any/.test(n)) ? el('p', { class: 'live-small' }, t.walletHint) : '', go, note, answer, el('details', { class: 'live-curl', open: !!plain }, el('summary', {}, t.curl), copy(command), curl));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const say = (words) => { note.textContent = words; note.hidden = !words; };
      if (!my.key) { if (key) { say(t.noKey); $('input', key).focus(); } else { note.replaceChildren(el('a', { href: '#docs-connect' }, t.noKey)); note.hidden = false; } return; }
      if (op.pay && my.net === 'main' && !sure) { sure = true; go.textContent = t.sure; go.classList.add('is-sure'); return; }
      calm(); say(t.waiting); go.disabled = true;
      try {
        const r = await fetch(API[my.net], { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-API-KEY': my.key }, body: JSON.stringify({ query: op.q, variables: values() }) });
        const text = await r.text(); let data; try { data = JSON.parse(text); } catch { throw new Error(`${r.status} ${text.slice(0, 200)}`); }
        out.textContent = JSON.stringify(data, null, 2);
        answer.hidden = false; say('');
        for (const w of data?.data?.me?.defaultAccount?.wallets ?? []) if (w.id) { if (w.walletCurrency === 'BTC') { my.btc = w.id; my.any ??= w.id; } if (w.walletCurrency === 'USD') my.usd = w.id; }
        const made = Object.values(data?.data ?? {})[0]; if (made?.invoice?.paymentRequest) my.invoice = made.invoice.paymentRequest; if (typeof made?.address === 'string') my.address = made.address;
        tell();
      } catch (error) { say(`${t.failed} ${error.message}`); }
      go.disabled = false;
    });
    return { form, draw };
  }
  function request(place, op) {
    if (place.closest('.docs')) { const { form, draw } = sheet(op, true); place.replaceChildren(form); draw(); return; }
    const start = el('button', { type: 'button', class: 'button live-start' }, t.tryIt);
    start.addEventListener('click', () => { const { form, draw } = sheet(op); start.replaceWith(form); draw(); $(my.key ? 'input[type=text], .live-go' : 'input[type=password]', form).focus({ preventScroll: true }); });
    place.replaceChildren(start);
  }

  // ---- The decoder. BOLT 11: https://github.com/lightning/bolts/blob/master/11-payment-encoding.md
  const ABC = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l', hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  const bytes = (w, pad) => { const out = []; let v = 0, n = 0; for (const x of w) { v = (v << 5) | x; n += 5; if (n >= 8) { n -= 8; out.push((v >> n) & 255); v &= (1 << n) - 1; } } if (pad && n) out.push((v << (8 - n)) & 255); return Uint8Array.from(out); };
  const num = (w) => w.reduce((a, x) => a * 32 + x, 0), big = (b) => BigInt(`0x${hex(b) || '0'}`), sha = async (b) => new Uint8Array(await crypto.subtle.digest('SHA-256', b));
  const checked = (hrp, w) => { let c = 1; for (const v of [...[...hrp].map((x) => x.charCodeAt(0) >> 5), 0, ...[...hrp].map((x) => x.charCodeAt(0) & 31), ...w]) { const b = c >> 25; c = ((c & 0x1ffffff) << 5) ^ v; [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].forEach((g, i) => { if ((b >> i) & 1) c ^= g; }); } return c === 1; };
  // The node that signed: its public key follows from the signature (secp256k1)
  function signer(hash, sig, rec) {
    const P = 2n ** 256n - 2n ** 32n - 977n, N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n, mod = (a, m = P) => ((a % m) + m) % m;
    const inv = (a, m = P) => { let [x, y, u, v] = [mod(a, m), m, 1n, 0n]; while (x > 1n) { const q = y / x; [x, y, u, v] = [y - q * x, x, v - q * u, u]; } return mod(u, m); };
    const pow = (a, e) => { let r = 1n; for (a = mod(a); e; e >>= 1n, a = mod(a * a)) if (e & 1n) r = mod(r * a); return r; };
    const add = (a, b) => { if (!a) return b; if (!b) return a; if (a[0] === b[0] && mod(a[1] + b[1]) === 0n) return null; const k = a[0] === b[0] ? mod(3n * a[0] * a[0] * inv(2n * a[1])) : mod((b[1] - a[1]) * inv(b[0] - a[0])), x = mod(k * k - a[0] - b[0]); return [x, mod(k * (a[0] - x) - a[1])]; };
    const mul = (p, k) => { let r = null; for (; k; k >>= 1n, p = add(p, p)) if (k & 1n) r = add(r, p); return r; };
    const r = big(sig.slice(0, 32)), s = big(sig.slice(32, 64)), x = r + (rec & 2 ? N : 0n); let y = pow(x ** 3n + 7n, (P + 1n) / 4n); if ((y & 1n) !== BigInt(rec & 1)) y = P - y;
    const i = inv(r, N), G = [0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n, 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n], q = add(mul(G, mod(-big(hash) * i, N)), mul([x, y], mod(s * i, N)));
    return (q[1] & 1n ? '03' : '02') + q[0].toString(16).padStart(64, '0');
  }
  const NETS = { bc: 'mainnet', tbs: 'signet', tb: 'testnet', bcrt: 'regtest' };
  async function decode(text) {
    const s = text.toLowerCase(), cut = s.lastIndexOf('1'), hrp = s.slice(0, cut), w = [...s.slice(cut + 1)].map((c) => ABC.indexOf(c)), m = hrp.match(/^ln(bcrt|bc|tbs|tb)(?:(\d+)([munp])?)?$/);
    if (!m || w.includes(-1) || w.length < 117 || !checked(hrp, w)) throw new Error(t.bad);
    const data = w.slice(0, -6), body = data.slice(0, -104), sig = bytes(data.slice(-104)), o = { network: NETS[m[1]], timestamp: num(body.slice(0, 7)), expiry: 3600, hints: [] };
    if (m[2]) o.millisats = Number((BigInt(m[2]) * { undefined: 100000000000n, m: 100000000n, u: 100000n, n: 100n, p: 1n }[m[3]]) / (m[3] === 'p' ? 10n : 1n));
    for (let i = 7; i + 3 <= body.length;) {
      const tag = ABC[body[i]], len = body[i + 1] * 32 + body[i + 2], v = body.slice(i + 3, i + 3 + len); i += 3 + len;
      if (tag === 'p' && len === 52) o.paymentHash = hex(bytes(v)); if (tag === 'd') o.description = new TextDecoder().decode(bytes(v)); if (tag === 'h' && len === 52) o.descriptionHash = hex(bytes(v)); if (tag === 'x') o.expiry = num(v); if (tag === 'c') o.minFinalCltvExpiry = num(v); if (tag === 'n' && len === 53) o.payee = hex(bytes(v)); if (tag === 's' && len === 52) o.paymentSecret = hex(bytes(v));
      if (tag === 'r') { const b = bytes(v); for (let k = 0; k + 51 <= b.length; k += 51) { const f = new DataView(b.buffer, b.byteOffset + k); o.hints.push({ pubkey: hex(b.slice(k, k + 33)), shortChannelId: `${(b[k + 33] << 16) | (b[k + 34] << 8) | b[k + 35]}x${(b[k + 36] << 16) | (b[k + 37] << 8) | b[k + 38]}x${(b[k + 39] << 8) | b[k + 40]}`, feeBaseMsat: f.getUint32(41), feeProportionalMillionths: f.getUint32(45), cltvExpiryDelta: f.getUint16(49) }); } }
    }
    o.signature = hex(sig.slice(0, 64));
    o.payee ??= signer(await sha(Uint8Array.from([...new TextEncoder().encode(hrp), ...bytes(body, true)])), sig, sig[64]);
    return o;
  }
  // Nodes that some wallets always name in their invoices (list of dev.blink.sv)
  const WALLET = { '038f8f113c580048d847d6949371726653e02b928196bad310e3eda39ff61723f6': 'Muun', '03a6ce61fcaacd38d31d4e3ce2d506602818e3856b4b44faff1dde9642ba705976': 'Muun', '025eee29468652d3a05c7ecb32c50ab5f3d3ebfa2115acccacae905ceaf6f30a23': 'Muun', '025cd6a9c52507da0a3ba832b4f698c73558a8c9e32da10d882b0cefad9cb36a76': 'Muun', '03864ef025fde8fb587d989186ce6a4a186895ee44a926bfc370e2c366597a3f8f': 'Phoenix', '03933884aaf1d6b108397e5efe5c86bcf2d8ca8d2f700eda99db9214fc2712b134': 'Phoenix (testnet)', '02dd3fcdaa17b9bc83bf7138fbea85d0e83385a68b5fc8f9933658c8ee04644f68': 'Fedi', '02a98e8c590a1b5602049d6b21d8f4c8861970aa310762f42eae1b2be88372e924': 'Spark', '039174f846626c6053ba80f5443d0db33da384f1dde135bf7080ba1eec465019c3': 'Spark', '038f83dae5dfcc8566b21d4fd5f28b8cc1d754c95cad6b9009c3e9522ed1156de3': 'Ark (Ark Labs)' };
  const NODES = { mainnet: [['mempool.space', 'https://mempool.space/lightning/node/'], ['amboss.space', 'https://amboss.space/node/'], ['1ml.com', 'https://1ml.com/node/'], ['lightningnetwork.plus', 'https://lightningnetwork.plus/nodes/']], testnet: [['mempool.space', 'https://mempool.space/testnet/lightning/node/'], ['1ml.com', 'https://1ml.com/testnet/node/']], signet: [['mempool.space', 'https://mempool.space/signet/lightning/node/']] };

  function decoder(place) {
    const input = el('textarea', { rows: 4, placeholder: t.paste, spellcheck: false, autocomplete: 'off' }), show = el('div', { class: 'live-show', role: 'status' }), clear = el('button', { type: 'button', class: 'live-copy' }, t.clear), link = el('button', { type: 'button', class: 'live-copy' }, t.share), form = el('form', { class: 'live live-decoder' }, el('label', { class: 'live-field' }, el('span', {}, t.paste), input), el('div', { class: 'live-row' }, el('button', { class: 'button live-go' }, t.decode), clear, link), show);
    input.setAttribute('autocapitalize', 'off');
    const rows = (list) => { const d = el('dl', { class: 'live-list' }); for (const [k, v] of list) if (v != null && v !== '') d.append(el('div', {}, el('dt', {}, k), el('dd', {}, v))); return d; };
    const code = (v) => el('code', {}, v), clean = (v) => v.trim().replace(/^lightning:/i, '');
    const minutes = (n) => (n > 2880 ? `${Math.round(n / 1440)} ${t.days}` : n > 120 ? `${Math.round(n / 60)} ${t.hours}` : `${n} ${t.minutes}`);
    const node = (title, key, net) => {
      const body = el('div'), part = el('section', {}, el('h4', {}, title), body, rows([[t.pubkey, code(key)], [t.explore, NODES[net]?.length ? el('span', { class: 'live-links' }, ...NODES[net].map(([n, u]) => el('a', { href: u + key, target: '_blank', rel: 'noopener' }, n))) : null]]), WALLET[key] ? el('p', {}, t.likely.replace('{w}', WALLET[key])) : null);
      if (net === 'mainnet') fetch(`https://mempool.space/api/v1/lightning/nodes/${key}`, { signal: AbortSignal.timeout(20000) }).then((r) => (r.ok ? r.json() : r.status === 404 ? {} : null)).catch(() => null).then((d) => d && body.append(d.alias != null ? rows([[t.alias, d.alias], [t.channels, String(d.active_channel_count)], [t.capacity, `${d.capacity / 1e8} BTC`]]) : el('p', {}, t.noNode)));
      return part;
    };
    const raw = (o) => el('details', { class: 'live-curl' }, el('summary', {}, t.raw), copy(() => JSON.stringify(o, null, 2)), el('pre', { tabIndex: 0 }, JSON.stringify(o, null, 2)));
    async function read() {
      const text = clean(input.value);
      if (!text) return;
      show.replaceChildren(el('p', {}, t.waiting));
      try {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
          const [user, host] = text.toLowerCase().split('@'), d = await fetch(`https://${host}/.well-known/lnurlp/${encodeURIComponent(user)}`, { signal: AbortSignal.timeout(20000) }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
          let words; try { words = JSON.parse(d.metadata).find(([k]) => k === 'text/plain')?.[1]; } catch {}
          show.replaceChildren(rows([[t.lnaddress, text.toLowerCase()], [t.description, words], [t.min, `${d.minSendable / 1000} sats`], [t.max, `${d.maxSendable / 1000} sats`], [t.comment, d.commentAllowed ? t.chars.replace('{n}', d.commentAllowed) : null], ['Nostr', d.allowsNostr ? '✓' : null], ['Callback', d.callback ? code(d.callback) : null]]), raw(d));
          return;
        }
        const o = await decode(text), left = Math.round((o.timestamp + o.expiry - Date.now() / 1000) / 60), pre = el('input', { type: 'text', autocomplete: 'off', spellcheck: false }), says = el('p', { role: 'status' }), check = el('button', { type: 'button', class: 'live-copy' }, t.check);
        check.addEventListener('click', async () => { const v = pre.value.trim(), ok = /^[0-9a-f]{64}$/i.test(v) && hex(await sha(Uint8Array.from(v.match(/../g), (x) => parseInt(x, 16)))) === o.paymentHash; says.textContent = ok ? t.yes : t.no; });
        show.replaceChildren(rows([[t.net, o.network], [t.amount, o.millisats == null ? t.anyAmount : o.millisats % 1000 ? `${o.millisats} msats` : `${(o.millisats / 1000).toLocaleString('en')} sats`], [t.description, o.description], [t.expiry, (left >= 0 ? t.left : t.gone).replace('{n}', minutes(Math.abs(left)))], [t.created, new Date(o.timestamp * 1000).toISOString().replace('T', ' ').replace(/\.\d+Z/, ' UTC')], [t.hash, code(o.paymentHash)]]),
          node(t.node, o.payee, o.network), ...o.hints.map((x) => node(t.hints, x.pubkey, o.network)), el('section', {}, el('label', { class: 'live-field' }, el('span', {}, t.pre), pre), check, says), raw(o));
      } catch (error) { show.replaceChildren(el('p', { class: 'live-note' }, error.message === t.bad ? t.bad : `${t.failed} ${error.message}`)); }
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); read(); });
    clear.addEventListener('click', () => { input.value = ''; show.replaceChildren(); input.focus(); });
    link.addEventListener('click', () => { const v = clean(input.value); if (!v) return; const u = new URL(location.pathname, location.origin); u.searchParams.set(v.includes('@') ? 'lnaddress' : 'invoice', v); navigator.clipboard.writeText(u.href).then(() => { link.textContent = t.copied; setTimeout(() => { link.textContent = t.share; }, 1400); }).catch(() => {}); });
    place.replaceChildren(form);
    const asked = new URLSearchParams(location.search), given = asked.get('invoice') || asked.get('lnaddress');
    if (given) { input.value = clean(given); read(); }
  }

  const start = () => { top(); document.querySelectorAll('.dev-live:not([data-on])').forEach((p) => { p.dataset.on = '1'; const op = OPS[p.dataset.live]; if (op) request(p, op); else if (p.dataset.live === 'DecoderPage') decoder(p); }); };
  const top = () => document.querySelectorAll('.docs-connect:empty').forEach((p) => { const form = el('div', { class: 'live' }); p.append(form); connect(form); });
  start();
  document.addEventListener('blinkdev:page', start);
})();
