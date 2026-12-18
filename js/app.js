/* FL Home & Hardware – clickable mockup (customer app). Vanilla JS, placeholder data only. */
(function () {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => 'J$' + Math.round(n).toLocaleString('en-US');
const prod = id => FL.products.find(p => p.id === id);
const rent = id => FL.rentals.find(r => r.id === id);
const perm = id => FL.permits.find(p => p.id === id);
const zone = id => FL.zones.find(z => z.id === id);
const EST = { 'x-ac': 78000, 'x-solar': 95000, 'x-gen': 185000, 'x-fridge': 240000 };
const SOON = '';

/* ---------- icons ---------- */
const P = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
  toolbox: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 012-2h2a2 2 0 012 2v2"/><path d="M3 13h18"/><path d="M11 12v3h2v-3"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.3 7.5L12 12l8.7-4.5M12 22V12"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  bell: '<path d="M6 9a6 6 0 0112 0c0 6 2 7 2 8H4c0-1 2-2 2-8z"/><path d="M10 20a2 2 0 004 0"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  store: '<path d="M4 9l1-5h14l1 5"/><path d="M4 9a3 3 0 006 0 3 3 0 006 0 3 3 0 004 0"/><path d="M5 12v8h14v-8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
  sync: '<path d="M20 11a8 8 0 00-14-4L4 9M4 4v5h5"/><path d="M4 13a8 8 0 0014 4l2-2M20 20v-5h-5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  building: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 12h18M12 4v16"/>',
  electronics: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
  appliances: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M6 10h12M9 6v2M9 13v3"/>',
  household: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><rect x="10" y="13" width="4" height="7"/>',
  car: '<path d="M5 16v-5l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.3" r=".9"/><circle cx="16.5" cy="13.3" r=".9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  dash: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
};
const ic = (n, st) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${st ? ` style="${st}"` : ''} aria-hidden="true">${P[n] || ''}</svg>`;
const swoosh = (w) => `<svg class="swoosh-line" viewBox="0 0 220 40" style="width:${w || 120}px" aria-hidden="true"><defs><linearGradient id="sg${w || 120}" x1="0" x2="1"><stop offset="0" stop-color="#016BC0"/><stop offset=".5" stop-color="#016BC0"/><stop offset=".5" stop-color="#F80208"/><stop offset="1" stop-color="#F80208"/></linearGradient></defs><path d="M2 30C50 2 160 -2 218 14 160 8 60 14 2 30z" fill="url(#sg${w || 120})"/></svg>`;

const IC3 = {
  bag: '<path d="M17 24h37l4 36H13z" fill="#CFCFCF"/><path d="M14 21h36l4 36H10z" fill="#fff"/><path d="M14 21h36l1 9H13z" fill="#EDEDED"/><path d="M23 24v-6a9 9 0 0118 0v6" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
  wrench: '<g transform="translate(5 5) scale(2.3)"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" fill="#C9D9EA" stroke="#C9D9EA" stroke-width="1.2" stroke-linejoin="round" transform="translate(.9 .9)"/><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" fill="#fff" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></g>',
  toolbox: '<rect x="9" y="26" width="48" height="32" rx="6" fill="#BEBEBE"/><rect x="7" y="23" width="48" height="32" rx="6" fill="#fff"/><path d="M7 38h48v-9a6 6 0 00-6-6H13a6 6 0 00-6 6z" fill="#EDEDED"/><path d="M21 23v-4a4 4 0 014-4h12a4 4 0 014 4v4" fill="none" stroke="#fff" stroke-width="5"/><rect x="24" y="33" width="14" height="10" rx="3" fill="#fff" stroke="#D5D5D5" stroke-width="1.5"/>',
};
const ic3 = n => `<svg viewBox="0 0 64 64" aria-hidden="true">${IC3[n]}</svg>`;
const catIcon = (n, i) => ic(n, 'color:' + (i % 2 ? 'var(--blue)' : 'var(--red)'));

/* ---------- date helpers ---------- */
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fd = s => pd(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const fdl = s => pd(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const TODAY = ymd(new Date());
const dayIdx = s => Math.round(pd(s).getTime() / 86400000);
const diffDays = (a, b) => dayIdx(b) - dayIdx(a) + 1;
function busy(toolId, dstr) {
  const ti = FL.rentals.findIndex(r => r.id === toolId);
  if (((dayIdx(dstr) + ti * 4) % 13 + 13) % 13 < 3) return true;
  return S.rentals.some(r => r.tool === toolId && r.status >= 1 && r.status < 3 && dstr >= r.from && dstr <= r.to);
}

/* ---------- state ---------- */
const S = Object.assign({
  mode: 'customer', tab: 'home',
  stacks: { home: [{ s: 'home' }], shop: [{ s: 'shop' }], repairs: [{ s: 'repairs' }], rentals: [{ s: 'rentals' }], orders: [{ s: 'orders' }] },
  cart: [], tmp: {}, hl: false, unreadClear: 0,
  prefs: { orders: true, repairs: true, rentals: true, quotes: true, offers: false },
  staff: { view: 'dashboard', drawer: null, pq: '', pcat: 'all', last: null },
  counters: { order: 1043, repair: 2208, rental: 3311, quote: 4106 },
}, FL.seed());
FL.S = S;
const DEMO = { name: 'Marcia Brown', email: 'marcia@example.com', phone: '876 555 0142', pw: 'demo1234' };
S.user = null; S.users = [Object.assign({}, DEMO)];
const own = () => ['orders', 'repairs', 'rentals', 'quotes', 'notifs'].forEach(k => S[k].forEach(x => { x.owner = DEMO.email; }));
own();
const mine = arr => S.user ? arr.filter(x => x.owner === S.user.email) : [];
const me = () => S.user || {};
const initials = u => u.name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const first = () => (S.user ? S.user.name.split(/\s+/)[0] : '');
let THEME = 'light'; try { THEME = localStorage.getItem('fl-theme') || 'light'; } catch (e) { }
function applyTheme() { document.documentElement.dataset.theme = THEME; let m = document.querySelector('meta[name=color-scheme]'); if (m) m.content = THEME === 'dark' ? 'dark' : 'light'; }
const TABS = ['home', 'shop', 'repairs', 'rentals', 'orders'];
const cur = () => S.stacks[S.tab][S.stacks[S.tab].length - 1];
const unread = () => mine(S.notifs).filter(n => !n.read).length;
const cartCount = () => S.cart.reduce((n, l) => n + l.qty, 0);
const unit = l => { const p = prod(l.id); return p.price + (l.opt && /Wall/.test(l.opt) ? 4500 : 0); };
const subtotal = items => items.reduce((n, l) => n + unit(l) * l.qty, 0);
function calcFee(type, zid, items) {
  if (type === 'pickup') return 0;
  const sub = subtotal(items); let fee = zone(zid).fee;
  const large = items.reduce((n, l) => n + (prod(l.id).large ? l.qty : 0), 0);
  return fee + large * FL.surcharge();
}
FL.surcharge = () => FL.largeSurcharge;
const orderTotal = o => subtotal(o.items) + o.fee;
const statusLabel = o => FL.orderSteps[o.type][o.status];

/* ---------- navigation ---------- */
function go(s, p) { S.stacks[S.tab].push({ s, p }); render(true); }
function back() { const st = S.stacks[S.tab]; if (st.length > 1) { st.pop(); render(true); } }
function replace(s, p) { const st = S.stacks[S.tab]; st[st.length - 1] = { s, p }; render(true); }
function tab(t) { if (S.tab === t) { S.stacks[t] = [S.stacks[t][0]]; } else { S.anim = TABS.indexOf(t) > TABS.indexOf(S.tab) ? 'l' : 'r'; } S.tab = t; render(true); }
function swipe(k) { const el = $('#screen'); el.classList.remove('anim-l', 'anim-r', 'anim-in'); void el.offsetWidth; el.classList.add('anim-' + k); }
function open(t, screens) { S.mode = 'customer'; if (S.tab !== t) S.anim = TABS.indexOf(t) > TABS.indexOf(S.tab) ? 'l' : 'r'; S.tab = t; S.stacks[t] = screens.map(x => typeof x === 'string' ? { s: x } : x); closeLayer(); render(true); }
function openTarget(g) {
  if (!g) return;
  const [k, id] = g;
  const m = {
    order: () => open('orders', ['orders', { s: 'order', p: id }]),
    'repair-track': () => open('repairs', ['repairs', { s: 'repair-track', p: id }]),
    'rental-req': () => open('rentals', ['rentals', { s: 'rental-req', p: id }]),
    'rental-requests': () => open('rentals', ['rentals', 'rental-requests']),
    quote: () => open('orders', ['orders', { s: 'quote', p: id }]),
    product: () => open('shop', ['shop', { s: 'product', p: id }]),
    notifs: () => open('home', ['home', 'notifs']),
  };
  (m[k] || (() => { }))();
}
function requireAuth(next) {
  if (S.user) return false;
  S.tmp.after = next; S.tmp.au = { mode: 'in', name: '', email: '', phone: '', pw: '', err: {} }; go('auth'); return true;
}
function toast(msg, act) {
  const t = $('#toast');
  t.innerHTML = `<div class="toast">${ic('check')}<span>${msg}</span>${act ? `<button data-a="${act[1]}" data-v="${act[2] || ''}">${act[0]}</button>` : ''}</div>`;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.innerHTML = ''; }, 3200);
}
function sheet(html) { $('#layer').innerHTML = `<div class="overlay" data-a="overlay"><div class="sheet"><div class="grab"></div>${html}</div></div>`; }
function closeLayer() { $('#layer').innerHTML = ''; }

/* ---------- push notifications ---------- */
const PUSH_ICON = '<img src="img/logo-mark.jpg" alt="">';
function pushCard(n) {
  return `<div class="pcard"><div class="pi">${PUSH_ICON}</div><div class="pt"><div class="ph"><span>FL Home &amp; Hardware</span><span>now</span></div><b>${esc(n.title)}</b><span class="pb">${esc(n.body)}</span></div></div>`;
}
function push(n, silentStaff) {
  const rec = Object.assign({ id: Date.now() + Math.random(), kind: 'order', icon: 'bell', ago: 'Just now', read: false, owner: S.user ? S.user.email : '' }, n);
  S.notifs.unshift(rec);
  if (S.mode === 'customer') {
    renderBar(); renderTabs();
    if (S.user && rec.owner !== S.user.email) return;
    const el = $('#push');
    el.innerHTML = `<button style="width:100%" data-a="pushOpen" data-v="${rec.id}">${pushCard(rec)}</button>`;
    el.classList.add('show'); clearTimeout(push.t); push.t = setTimeout(() => el.classList.remove('show'), 5200);
    renderBar(); renderTabs();
  } else if (!silentStaff) {
    S.staff.last = rec; FL.staffUpdate && FL.staffUpdate();
  }
}
FL.push = push;
const PUSHES = {
  order: { title: 'Out for delivery', body: 'Order FL-1042 is on its way. Expect your driver today.', go: ['order', 'FL-1042'], icon: 'truck' },
  pack: { title: 'Order packed', body: 'Order FL-1042 is packed and ready.', go: ['order', 'FL-1042'], icon: 'box' },
  repair: { title: 'Your repair is ready', body: 'RP-2207 · Refrigerator. Collect any time before 5 pm.', go: ['repair-track', 'RP-2207'], icon: 'wrench', kind: 'repair' },
  rental: { title: 'Rental confirmed', body: 'Pressure Washer is booked. Bring your ID and J$15,000 deposit.', go: ['rental-req', 'RT-3310'], icon: 'toolbox', kind: 'rental' },
  quote: { title: 'Your quote is ready', body: 'Window AC · permit steps and total are in the app.', go: ['quote', 'QT-4105'], icon: 'doc', kind: 'quote' },
  permit: { title: 'Permit approved', body: 'QT-4105 has been approved. We are ordering your item now.', go: ['quote', 'QT-4105'], icon: 'shield', kind: 'quote' },
  stock: { title: 'Back in stock', body: 'Steel Wheelbarrow 90 L is available again.', go: ['product', 'p-barrow'], icon: 'bag', kind: 'offers' },
};
FL.PUSHES = PUSHES;

/* ---------- small components ---------- */
function timeline(steps, curIdx, opts = {}) {
  return `<div class="tl">${steps.map((s, i) => {
    const cls = i < curIdx ? 'done' : i === curIdx ? 'cur' : '';
    const sub = opts.subs && opts.subs[i] ? `<small>${opts.subs[i]}</small>` : '';
    const soon = opts.soon && opts.soon.includes(i) ? ' ' + SOON : '';
    return `<div class="st ${cls}"><div class="dotc">${i < curIdx ? ic('check') : ''}</div><div><b>${esc(s)}${soon}</b>${sub}</div></div>`;
  }).join('')}</div>`;
}
function stockTag(p) {
  if (p.stock === 0) return '<span class="badge k">Out of stock</span>';
  if (p.stock <= 5) return `<span class="badge y">Only ${p.stock} left</span>`;
  return '<span class="badge g">In stock</span>';
}
function pcard(p) {
  const tags = (p.badge ? `<span class="tag sale">${p.badge}</span>` : '') + (p.stock === 0 ? '<span class="tag out">Sold out</span>' : p.stock <= 5 ? '<span class="tag low">Low stock</span>' : '');
  return `<button class="pc" data-a="product" data-v="${p.id}"><div class="ph"><img src="img/${p.img}.jpg" alt="${esc(p.name)}" style="object-position:${p.pos || 'center'}"><div class="tags">${tags}</div></div><div class="bd"><span class="br">${esc(p.brand)}</span><span class="nm">${esc(p.name)}</span><span class="price">${fmt(p.price)}${p.was ? `<span class="was">${fmt(p.was)}</span>` : ''}</span></div></button>`;
}
function rentRow(r) {
  return `<button class="lrow" data-a="rental" data-v="${r.id}"><div class="lph"><img src="img/${r.img}.jpg" alt="${esc(r.name)}"></div><div class="grow gap8" style="align-content:center;gap:4px"><div><span class="tag rent">For rent</span></div><b class="head" style="font-size:14.5px">${esc(r.name)}</b><div class="price">${fmt(r.rate)} <span style="font-family:var(--body);font-weight:700;font-size:13px;color:var(--ink)">/ day</span></div><span class="small mute">${esc(r.tag)} · ${esc(r.fuel)}</span></div></button>`;
}
function permRow(x) {
  return `<button class="lrow" data-a="permit" data-v="${x.id}"><div class="lph"><img src="img/${x.img}.jpg" alt="${esc(x.name)}"></div><div class="grow" style="display:grid;gap:4px;align-content:center"><div><span class="tag permit">Quote only</span></div><b class="head" style="font-size:14.5px">${esc(x.name)}</b><div class="price" style="font-size:14px">${x.est}</div><span class="small mute">Lead time ${x.lead}</span></div></button>`;
}
function field(label, bind, o = {}) {
  const v = bind.split('.').reduce((a, k) => a == null ? '' : a[k], S) ?? '';
  const err = o.err ? ' err' : '';
  const input = o.type === 'textarea'
    ? `<textarea id="f-${bind}" data-bind="${bind}" placeholder="${esc(o.ph || '')}">${esc(v)}</textarea>`
    : o.type === 'select'
      ? `<select id="f-${bind}" data-bind="${bind}">${o.opts.map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`
      : `<input id="f-${bind}" data-bind="${bind}" type="${o.type || 'text'}" value="${esc(v)}" placeholder="${esc(o.ph || '')}" inputmode="${o.im || 'text'}" autocomplete="${o.ac || 'off'}"${o.max ? ` maxlength="${o.max}"` : ''}>`;
  return `<div class="field${err}"><label for="f-${bind}">${label}${o.soon ? ' ' + SOON : ''}</label>${input}${o.hint ? `<span class="hint">${o.hint}</span>` : ''}<span class="e">${o.msg || 'This field is required'}</span></div>`;
}
function setBind(path, val) {
  const keys = path.split('.'); let o = S; keys.slice(0, -1).forEach(k => { o = o[k]; }); o[keys[keys.length - 1]] = val;
}
const demoBox = (txt, a, v, label) => `<div class="soon-box" style="border-color:#9aa5b1;background:#F3F6F9"><div class="sb-h">${ic('gear', 'width:18px;height:18px')} Preview next update</div><p class="small mute" style="margin-bottom:8px">${txt}</p><button class="btn dark sm" data-a="${a}" data-v="${v}">${label}</button></div>`;
const tagFor = n => ({ 0: 'k', 1: '', 2: 'y', 3: 'g', 4: 'g' }[n] || '');

/* ---------- screens ---------- */
const SC = {};
const TITLES = {
  shop: 'Shop', repairs: 'Repairs', rentals: 'Tool rentals', orders: 'My orders', cart: 'Your cart', checkout: 'Checkout', search: 'Search',
  delivery: 'Delivery & pickup', notifs: 'Notifications', 'repair-new': 'Book a repair', 'repair-done': 'Request sent',
  'repair-track': 'Repair job', 'rental-new': 'Request rental', 'rental-done': 'Request sent', 'rental-requests': 'My rental requests', 'rental-req': 'Rental request',
  permits: 'Restricted items', 'quote-new': 'Request a quote', 'quote-done': 'Quote requested', quote: 'Permit & quote status', confirm: 'Order placed', order: 'Order status',
  product: 'Product', category: 'Category', account: 'My account', rental: 'Rent a tool', permit: 'Permit item',
};
function titleOf(e) {
  if (e.s === 'auth') return S.tmp.au && S.tmp.au.mode === 'up' ? 'Create account' : 'Sign in';
  if (e.s === 'category') return (FL.categories.find(c => c.id === e.p) || {}).name || 'Category';
  if (e.s === 'order') return 'Order ' + e.p;
  return TITLES[e.s] || 'FL Home & Hardware';
}

SC.home = () => {
  const act = [];
  mine(S.orders).filter(o => o.status < 4).forEach(o => act.push(`<button class="status-card" data-a="order" data-v="${o.id}">${ic('box', 'width:26px;height:26px;color:var(--blue)')}<div class="grow"><b class="small mute" style="display:block">Order ${o.id}</b><b>${statusLabel(o)}</b></div><span class="badge">${ic('chev', 'width:14px;height:14px')}</span></button>`));
  mine(S.repairs).filter(r => r.stage < 4).forEach(r => act.push(`<button class="status-card" data-a="repairTrack" data-v="${r.id}">${ic('wrench', 'width:26px;height:26px;color:var(--red)')}<div class="grow"><b class="small mute" style="display:block">Repair ${r.id} · ${esc(r.item)} ${SOON}</b><b>${FL.repairStages[r.stage]}</b></div><span class="badge">${ic('chev', 'width:14px;height:14px')}</span></button>`));
  mine(S.rentals).filter(r => r.status < 3).forEach(r => act.push(`<button class="status-card" data-a="rentalReq" data-v="${r.id}">${ic('toolbox', 'width:26px;height:26px;color:var(--ink)')}<div class="grow"><b class="small mute" style="display:block">Rental ${r.id} · ${esc(rent(r.tool).name)}</b><b>${FL.rentalStatus[r.status]} · ${fd(r.from)}</b></div><span class="badge">${ic('chev', 'width:14px;height:14px')}</span></button>`));
  const feat = ['e-tv65', 'p-drill', 'a-fridge', 'c-pump', 'h-fan', 'p-ladder'].map(prod);
  return `
  <div class="hero">
    <svg class="swoosh" viewBox="0 0 220 90" style="width:170px;right:6px;top:10px" aria-hidden="true"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#2a8be0"/><stop offset=".5" stop-color="#016BC0"/><stop offset=".5" stop-color="#F80208"/><stop offset="1" stop-color="#F80208"/></linearGradient></defs><path d="M4 76C30 14 150 -6 216 40 168 24 82 36 4 76z" fill="url(#hg)"/></svg>
    <div class="eyebrow">${S.user ? `Welcome back, ${esc(first())}` : 'Welcome to FL Home &amp; Hardware'}</div>
    <h1>BUILD. FIX.<br><em>STOCK UP.</em></h1>
    ${searchBar('hq', 'hsug', 'Search tools, TVs, fridges…', 'margin:0 0 14px;position:relative;z-index:1')}
    <button class="ask-ai" data-a="aiOpen">${robot('float')}<span><b>Ask FL Assistant</b><small>Type or talk · products, repairs, rentals</small></span>${ic('mic')}</button>
    <div class="big3">
      <button class="shop" data-a="tab" data-v="shop"><span class="ic">${ic3('bag')}</span><span><b>Shop</b><small>Building supplies, electronics, appliances & more</small></span><span class="arrow">${ic('chev', 'width:14px;height:14px')}</span></button>
      <button class="rep" data-a="tab" data-v="repairs"><span class="ic">${ic3('wrench')}</span><span><b>Repairs</b><small>Send photos, we fix it</small></span><span class="arrow">${ic('chev', 'width:14px;height:14px')}</span></button>
      <button class="ren" data-a="tab" data-v="rentals"><span class="ic">${ic3('toolbox')}</span><span><b>Rentals</b><small>Tools by the day</small></span><span class="arrow">${ic('chev', 'width:14px;height:14px')}</span></button>
    </div>
  </div>
  <div class="sec"><div class="sec-h"><h2>Popular right now</h2><a data-a="tab" data-v="shop">View all</a></div>
    <div class="hscroll ctr" data-loop="${feat.length}">${[0, 1, 2].map(() => feat.map(pcard).join('')).join('')}</div></div>
  <div class="sec sub" style="padding-top:12px"><div class="sec-h"><h2>Departments</h2><a data-a="tab" data-v="shop">Browse all</a></div>
    <div class="cats sm">${FL.categories.map((c, i) => `<button class="cat" data-a="category" data-v="${c.id}">${catIcon(c.icon, i)}${c.name}</button>`).join('')}</div></div>
  ${!S.user ? `<div class="sec"><button class="status-card" data-a="authOpen">${ic('user', 'width:26px;height:26px;color:var(--blue)')}<div class="grow"><b>Sign in or create an account</b><div class="small mute">Track orders, repairs and rentals in one place</div></div>${ic('chev', 'width:18px;height:18px')}</button></div>` : act.length ? `<div class="sec"><div class="sec-h"><h2>Your activity</h2><a data-a="tab" data-v="orders">See all</a></div><div class="gap8">${act.slice(0, 3).join('')}</div></div>` : ''}
  <div class="sec gap12">
    <button class="pro" data-a="permits"><span class="pro-stripe"></span><span class="pro-body"><span class="pro-ic"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#fff"/><circle cx="32" cy="32" r="19" fill="none" stroke="#F80208" stroke-width="7"/><path d="M19 45L45 19" stroke="#F80208" stroke-width="7" stroke-linecap="round"/></svg></span><span class="pro-tx"><em>We handle the permits</em><b>Restricted items</b><span class="pro-p">Some items can’t be brought in without an import permit: ACs, generators, solar batteries and more. We take care of all the permit paperwork for you.</span></span></span><span class="pro-cta">Check an item ${ic('chev', 'width:16px;height:16px')}</span></button>
    <button class="status-card" data-a="delivery">${ic('truck', 'width:26px;height:26px;color:var(--red)')}<div class="grow"><b>Delivery or store pickup</b><div class="small mute">Pickup is free · delivery from ${fmt(FL.zones[1].fee)}</div></div>${ic('chev', 'width:18px;height:18px')}</button>
  </div>
  <div style="height:28px"></div>`;
};

SC.shop = () => `
  <div class="pad" style="padding-bottom:4px">${searchBar('sq', 'ssug', 'Search products, tools, restricted items', '')}</div>
  <div class="sec" style="padding-top:10px"><div class="sec-h"><h2>Departments</h2></div>
    <div class="cats">${FL.categories.map((c, i) => `<button class="cat" data-a="category" data-v="${c.id}">${catIcon(c.icon, i)}${c.name}</button>`).join('')}<button class="cat" data-a="permits">${catIcon('doc', 5)}Restricted items</button></div></div>
  <div class="sec"><div class="sec-h"><h2>All products</h2><span class="small mute">${FL.products.filter(p => !p.hidden).length} items</span></div>
    <div class="pgrid">${FL.products.filter(p => !p.hidden).map(pcard).join('')}</div></div>`;

SC.category = id => {
  const c = FL.categories.find(x => x.id === id); const sort = S.tmp.sort || 'feat';
  let list = FL.products.filter(p => p.cat === id && !p.hidden);
  if (sort === 'lo') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'hi') list = [...list].sort((a, b) => b.price - a.price);
  if (S.tmp.stockOnly) list = list.filter(p => p.stock > 0);
  return `<div class="pad" style="padding-bottom:6px"><div class="row" style="gap:12px"><span style="width:44px;height:44px;border-radius:12px;background:var(--surf);display:grid;place-items:center;border:1px solid var(--line)">${catIcon(c.icon, 1).replace('<svg', '<svg width="26" height="26"')}</span><div><h2>${c.name}</h2><span class="small mute">${c.blurb}</span></div></div></div>
  <div class="pill-row"><button class="pill${sort === 'feat' ? ' on' : ''}" data-a="sort" data-v="feat">Featured</button><button class="pill${sort === 'lo' ? ' on' : ''}" data-a="sort" data-v="lo">Price: low–high</button><button class="pill${sort === 'hi' ? ' on' : ''}" data-a="sort" data-v="hi">Price: high–low</button><button class="pill${S.tmp.stockOnly ? ' on' : ''}" data-a="stockOnly">In stock only</button></div>
  <div class="pad" style="padding-top:6px">${list.length ? `<div class="pgrid">${list.map(pcard).join('')}</div>` : `<div class="empty">${ic('box')}<h3>Nothing here yet</h3><p>Try another filter.</p></div>`}</div>`;
};

function searchMatch(q) {
  const t = q.trim().toLowerCase(); if (!t) return { ps: [], rs: [], xs: [] };
  const syn = { tv: 'television', fridge: 'refrigerator', ac: 'air conditioner', vacuum: 'vac', hoover: 'vac' };
  const words = t.split(/\s+/).map(w => syn[w] ? [w, syn[w]] : [w]);
  const hit = s => { const hay = s.toLowerCase(); return words.every(alts => alts.some(x => hay.includes(x))); };
  return {
    ps: FL.products.filter(p => !p.hidden && hit([p.name, p.brand, p.desc, p.sku, FL.categories.find(c => c.id === p.cat).name].join(' '))),
    rs: FL.rentals.filter(r => hit([r.name, r.tag, r.desc, 'rent rental hire'].join(' '))),
    xs: FL.permits.filter(x => hit([x.name, x.desc, 'import permit quote restricted'].join(' '))),
  };
}
function searchBar(id, sug, ph, style) {
  return `<label class="search" style="${style}">${ic('search')}<input id="${id}" data-input="sb" data-sug="${sug}" enterkeyhint="search" inputmode="search" placeholder="${esc(ph)}" autocomplete="off" aria-label="Search"></label><div id="${sug}"></div>`;
}
function suggestHTML(q) {
  if (!q.trim()) return '';
  const { ps, rs, xs } = searchMatch(q);
  const rows = [...ps.slice(0, 3).map(p => ['product', p.id, p.name, p.img, fmt(p.price)]), ...rs.slice(0, 2).map(r => ['rental', r.id, r.name, r.img, 'For rent']), ...xs.slice(0, 1).map(x => ['permit', x.id, x.name, x.img, 'Quote only'])].slice(0, 5);
  return `<div class="sug">${rows.map(r => `<button class="sug-row" data-a="${r[0]}" data-v="${r[1]}"><img src="img/${r[3]}.jpg" alt=""><span class="grow"><b>${esc(r[2])}</b><small>${r[4]}</small></span>${ic('chev', 'width:16px;height:16px')}</button>`).join('')}<button class="sug-all" data-a="runSearch" data-q="${esc(q)}">${ic('search', 'width:16px;height:16px')} See all results for “${esc(q)}”</button></div>`;
}
function searchResults(q) {
  if (!q.trim()) return '';
  const { ps, rs, xs } = searchMatch(q);
  if (!ps.length && !rs.length && !xs.length) return `<div class="empty">${ic('search')}<h3>No results for “${esc(q)}”</h3><p style="margin-bottom:14px">Can’t find it? We can source it for you.</p><div class="gap8"><button class="btn red block" data-a="permits">Request a quote</button><button class="btn out block" data-a="tab" data-v="repairs">Book a repair instead</button><button class="btn ghost block" data-a="aiOpen">${robot('xs')} Ask FL Assistant</button></div></div>`;
  return `<div class="pad gap16">${ps.length ? `<div><div class="sec-h"><h2>Products (${ps.length})</h2></div><div class="pgrid">${ps.map(pcard).join('')}</div></div>` : ''}${rs.length ? `<div><div class="sec-h"><h2>Tools for rent (${rs.length})</h2></div><div class="gap8">${rs.map(rentRow).join('')}</div></div>` : ''}${xs.length ? `<div><div class="sec-h"><h2>Restricted items (${xs.length})</h2></div><div class="gap8">${xs.map(permRow).join('')}</div></div>` : ''}</div>`;
}
function searchMore() {
  return `<div class="sec"><div class="sec-h"><h2>Popular searches</h2></div><div class="dayrow">${['TV', 'Drill', 'Fridge', 'Ladder', 'Car vacuum', 'Pressure washer', 'Air conditioner', 'Paint'].map(x => `<button class="pill" data-a="searchTerm" data-v="${x}">${x}</button>`).join('')}</div></div>
  <div class="sec"><div class="sec-h"><h2>Quick links</h2></div><div class="gap8"><button class="status-card" data-a="tab" data-v="repairs">${ic('wrench', 'width:24px;height:24px;color:var(--blue)')}<b class="grow">Book a repair</b>${ic('chev', 'width:18px;height:18px')}</button><button class="status-card" data-a="tab" data-v="rentals">${ic('toolbox', 'width:24px;height:24px')}<b class="grow">Rent a tool</b>${ic('chev', 'width:18px;height:18px')}</button></div></div><div style="height:28px"></div>`;
}
SC.search = () => `<div class="pad" style="background:var(--surf);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:2;padding-bottom:18px"><label class="search" style="margin-bottom:0">${ic('search')}<input id="q" data-input="sb" enterkeyhint="search" inputmode="search" value="${esc(S.tmp.q || '')}" placeholder="Search products, tools, restricted items" autocomplete="off" aria-label="Search"></label></div><div id="results">${searchResults(S.tmp.q || '')}</div>${searchMore()}`;

SC.product = id => {
  const p = prod(id); const qty = S.tmp.qty || 1; const rel = FL.products.filter(x => x.cat === p.cat && x.id !== p.id && !x.hidden).slice(0, 4);
  const opt = S.tmp.opt || (p.opts ? p.opts[0] : null);
  const eta = p.large ? 'Large item: delivery surcharge applies' : 'Free pickup in ~2 hours';
  return `<div class="gal"><img src="img/${p.img}.jpg" alt="${esc(p.name)}" style="object-position:${p.pos || 'center'}"><div class="tags">${p.badge ? `<span class="tag sale">${p.badge}</span>` : ''}</div></div>
  <div class="pd"><span class="small mute bold">${esc(p.brand)} · ${p.sku}</span><h1>${esc(p.name)}</h1>
    <div class="row between" style="margin-bottom:12px"><div class="price" style="font-size:22px">${fmt(p.price)}${p.was ? `<span class="was">${fmt(p.was)}</span>` : ''}</div>${stockTag(p)}</div>
    <p style="margin-bottom:14px">${esc(p.desc)}</p>
    ${p.opts ? `<div class="lbl" style="margin-bottom:6px">Mounting</div><div class="opt" style="margin-bottom:14px">${p.opts.map(o => `<button class="${o === opt ? 'on' : ''}" data-a="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : ''}
    <div class="row between" style="margin-bottom:14px"><span class="lbl">Quantity</span><div class="stepper"><button data-a="qty" data-v="-1" aria-label="Less">−</button><span>${qty}</span><button data-a="qty" data-v="1" aria-label="More">+</button></div></div>
    <button class="status-card" data-a="delivery" style="margin-bottom:16px">${ic('truck', 'width:24px;height:24px;color:var(--red)')}<div class="grow"><b>Delivery or pickup</b><div class="small mute">${eta}</div></div>${ic('chev', 'width:18px;height:18px')}</button>
    <h3 style="margin-bottom:8px;font-size:15px">Specifications</h3><dl class="kv" style="margin-bottom:18px">${p.specs.map(s => `<dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd>`).join('')}</dl>
    ${rel.length ? `<h3 style="margin-bottom:10px;font-size:15px">You may also like</h3><div class="hscroll">${rel.map(pcard).join('')}</div>` : ''}
  </div>
  <div class="stickybar">${p.stock === 0 ? `<button class="btn out block" data-a="notify" data-v="${p.id}">${ic('bell')} Notify me when back</button>` : `<div style="min-width:92px"><div class="small mute">Total</div><b class="head">${fmt((p.price + (opt && /Wall/.test(opt) ? 4500 : 0)) * qty)}</b></div><button class="btn red grow" data-a="addCart" data-v="${p.id}">${ic('cart')} Add to cart</button>`}</div>`;
};

SC.cart = () => {
  if (!S.cart.length) return `<div class="empty">${ic('cart')}<h3>Your cart is empty</h3><p style="margin-bottom:16px">Add some tools, appliances or electronics.</p><button class="btn red" data-a="tab" data-v="shop">Start shopping</button><div style="margin-top:12px"><button class="btn ghost sm" data-a="sampleCart">Add sample items</button></div></div>`;
  const f = S.tmp.cf || (S.tmp.cf = { type: 'delivery', zone: 'neg' });
  const sub = subtotal(S.cart), fee = calcFee(f.type, f.zone, S.cart);
  return `<div class="pad gap12">
  <div class="card list-card">${S.cart.map((l, i) => { const p = prod(l.id); return `<div class="item"><div class="mini"><img src="img/${p.img}.jpg" alt="" style="object-position:${p.pos || 'center'}"></div><div class="grow"><b style="display:block;font-size:13.5px;line-height:1.25;color:var(--ink)">${esc(p.name)}</b>${l.opt ? `<span class="small mute">${esc(l.opt)}</span><br>` : ''}<span class="price" style="font-size:14px">${fmt(unit(l))}</span><div class="row" style="margin-top:6px"><div class="stepper"><button data-a="cartQty" data-v="${i}" data-v2="-1" aria-label="Less">−</button><span>${l.qty}</span><button data-a="cartQty" data-v="${i}" data-v2="1" aria-label="More">+</button></div><button class="link" style="margin-left:auto;color:var(--dred)" data-a="cartRemove" data-v="${i}">Remove</button></div></div></div>`; }).join('')}</div>
  <div class="card p"><div class="row between" style="margin-bottom:10px"><b class="head" style="font-size:15px">Delivery or pickup</b><a class="link" data-a="delivery">Details</a></div>
    <div class="seg" style="margin-bottom:10px"><button class="${f.type === 'delivery' ? 'on' : ''}" data-a="cfType" data-v="delivery">${ic('truck', 'width:16px;height:16px;vertical-align:-3px')} Delivery</button><button class="${f.type === 'pickup' ? 'on' : ''}" data-a="cfType" data-v="pickup">${ic('store', 'width:16px;height:16px;vertical-align:-3px')} Pickup</button></div>
    ${f.type === 'delivery' ? `<div class="field" style="margin-bottom:8px"><label for="cz">Delivery area</label><select id="cz" data-change="cfZone">${FL.zones.filter(z => z.id !== 'pickup').map(z => `<option value="${z.id}"${z.id === f.zone ? ' selected' : ''}>${z.name} · ${fmt(z.fee)}</option>`).join('')}</select></div>
    <div class="soon-box small"><div class="sb-h">Delivery fee rules ${SOON}</div>Delivery fee depends on your area · large-item surcharge ${fmt(FL.largeSurcharge)} each.</div>` : `<div class="small"><b>Free</b> · ready in about 2 hours at the store counter. We’ll send a push when your order is ready.</div>`}
  </div>
  <div class="card p gap8"><div class="row between"><span>Subtotal (${cartCount()} items)</span><b>${fmt(sub)}</b></div><div class="row between"><span>${f.type === 'pickup' ? 'Pickup' : 'Delivery'}</span><b>${fee ? fmt(fee) : 'Free'}</b></div><div class="hr" style="margin:2px 0"></div><div class="row between"><b class="head">Total</b><b class="head price" style="font-size:19px">${fmt(sub + fee)}</b></div><span class="small mute">Prices include GCT.</span></div>
  </div><div class="stickybar"><button class="btn red block" data-a="checkout">Checkout · ${fmt(sub + fee)}</button></div>`;
};

function co() {
  if (!S.tmp.co) { const f = S.tmp.cf || { type: 'delivery', zone: 'neg' }; S.tmp.co = { step: 1, type: f.type, zone: f.zone === 'pickup' ? 'neg' : f.zone, name: me().name || '', phone: me().phone || '', email: me().email || '', addr: '', notes: '', card: '', exp: '', cvc: '', cname: '', err: {} }; }
  return S.tmp.co;
}
SC.checkout = () => {
  const c = co(); const fee = calcFee(c.type, c.zone, S.cart), sub = subtotal(S.cart); const e = c.err || {};
  const bar = `<div class="stepbar">${[1, 2, 3].map(i => `<i class="${i < c.step ? 'done' : i === c.step ? 'on' : ''}"></i>`).join('')}</div><div class="pad" style="padding-bottom:0"><span class="small mute bold">STEP ${c.step} OF 3 · ${['Delivery or pickup', 'Your details', 'Payment & review'][c.step - 1].toUpperCase()}</span></div>`;
  let body = '';
  if (c.step === 1) {
    body = `<div class="gap8"><button class="radio${c.type === 'pickup' ? ' on' : ''}" data-a="coType" data-v="pickup"><span class="rd"></span><span class="grow"><b>${ic('store', 'width:17px;height:17px;vertical-align:-3px')} Store pickup</b><div class="small mute">FL Home & Hardware, Negril, Westmoreland · ready in ~2 hours</div></span><b class="red">Free</b></button>
    ${FL.zones.filter(z => z.id !== 'pickup').map(z => `<button class="radio${c.type === 'delivery' && c.zone === z.id ? ' on' : ''}" data-a="coZone" data-v="${z.id}"><span class="rd"></span><span class="grow"><b>${ic('truck', 'width:17px;height:17px;vertical-align:-3px')} ${z.name}</b><div class="small mute">${z.eta}${z.note ? ' · ' + z.note : ''}</div></span><b>${fmt(z.fee)}</b></button>`).join('')}</div>
    <div class="soon-box small" style="margin-top:12px"><div class="sb-h">Delivery fee rules ${SOON}</div>Fees are set by area. A ${fmt(FL.largeSurcharge)} surcharge applies to each large item such as a fridge or washer.</div>`;
  } else if (c.step === 2) {
    body = `${field('Full name', 'tmp.co.name', { err: e.name, ac: 'name' })}${field('Mobile number', 'tmp.co.phone', { err: e.phone, im: 'tel', ac: 'tel', hint: 'Used for delivery and pickup updates' })}${field('Email (optional)', 'tmp.co.email', { type: 'email', ac: 'email' })}
    ${c.type === 'delivery' ? `${field('Delivery address', 'tmp.co.addr', { type: 'textarea', ph: 'Street, community, landmark', err: e.addr, msg: 'Add a delivery address' })}` : `<div class="demo-note">${ic('store', 'width:18px;height:18px;flex:none')}<span>Pickup at Negril, Westmoreland. Bring ID and your order number.</span></div>`}
    ${field('Order notes (optional)', 'tmp.co.notes', { type: 'textarea', ph: 'Gate code, best time to call…' })}`;
  } else {
    body = `<div class="demo-note" style="margin-bottom:12px">${ic('lock', 'width:18px;height:18px;flex:none')}<span>Pay securely by card.</span></div>
    ${field('Card number', 'tmp.co.card', { im: 'numeric', ph: '4242 4242 4242 4242', max: 19, err: e.card, msg: 'Enter a valid card number' })}
    <div class="two">${field('Expiry', 'tmp.co.exp', { ph: 'MM/YY', max: 5, im: 'numeric', err: e.exp, msg: 'MM/YY' })}${field('CVC', 'tmp.co.cvc', { ph: '123', max: 4, im: 'numeric', err: e.cvc, msg: '3–4 digits' })}</div>
    ${field('Name on card', 'tmp.co.cname', { err: e.cname })}
    <button class="btn ghost sm" data-a="testCard" style="margin-bottom:14px">Use sample card</button>
    <div class="card p gap8"><b class="head" style="font-size:15px">Order summary</b>${S.cart.map(l => `<div class="row between small"><span>${l.qty} × ${esc(prod(l.id).name)}</span><b>${fmt(unit(l) * l.qty)}</b></div>`).join('')}<div class="hr" style="margin:2px 0"></div>
      <div class="row between small"><span>${c.type === 'pickup' ? 'Pickup' : 'Delivery · ' + zone(c.zone).name}</span><b>${fee ? fmt(fee) : 'Free'}</b></div><div class="row between"><b class="head">Total</b><b class="head price" style="font-size:19px">${fmt(sub + fee)}</b></div></div>`;
  }
  return `${bar}<div class="pad">${body}</div><div class="stickybar">${c.step > 1 ? `<button class="btn out" data-a="coBack" style="min-width:90px">Back</button>` : ''}<button class="btn red grow" data-a="coNext" id="conext">${c.step === 3 ? 'Pay ' + fmt(sub + fee) : 'Continue'}</button></div>`;
};

SC.confirm = id => {
  const o = S.orders.find(x => x.id === id);
  return `<div class="pad" style="text-align:center;padding-top:30px"><div class="check">${ic('check')}</div><h1 style="font-size:23px;margin-bottom:6px">Thank you, ${esc(o.name.split(' ')[0])}!</h1><p class="mute" style="margin-bottom:14px">Order <span class="ref">${o.id}</span> is confirmed.</p>
  <div class="card p" style="text-align:left;margin-bottom:12px"><div class="row" style="gap:10px;margin-bottom:8px">${ic(o.type === 'pickup' ? 'store' : 'truck', 'width:24px;height:24px;color:var(--blue)')}<div><b>${o.type === 'pickup' ? 'Store pickup' : 'Delivery · ' + zone(o.zone).name}</b><div class="small mute">${o.type === 'pickup' ? 'We’ll push you when it’s ready (~2 hrs)' : zone(o.zone).eta}</div></div></div><div class="hr"></div><div class="row between"><span>Total paid</span><b class="head">${fmt(orderTotal(o))}</b></div></div>
  <div class="demo-note" style="text-align:left;margin-bottom:14px">${ic('bell', 'width:18px;height:18px;flex:none')}<span>You’ll get a push notification at each step. A preview is on its way…</span></div>
  <div class="gap8"><button class="btn red block" data-a="order" data-v="${o.id}">Track order</button><button class="btn out block" data-a="tab" data-v="shop">Continue shopping</button></div></div>`;
};

SC.orders = () => {
  if (!S.user) return authPrompt('Sign in to see your orders, repairs, rentals and permit quotes.');
  const hub = S.tmp.hub || 'orders';
  const tabs = [['orders', 'Orders'], ['repairs', 'Repairs'], ['rentals', 'Rentals'], ['quotes', 'Permit quotes']];
  let body = '';
  if (hub === 'orders') body = mine(S.orders).length ? mine(S.orders).map(o => `<button class="lrow" data-a="order" data-v="${o.id}"><div class="mini" style="width:68px;height:60px"><img src="img/${prod(o.items[0].id).img}.jpg" alt=""></div><div class="grow" style="display:grid;gap:3px"><div class="row between"><b>${o.id}</b><span class="badge ${tagFor(o.status)}">${statusLabel(o)}</span></div><span class="small mute">${fdl(o.date)} · ${o.items.reduce((n, i) => n + i.qty, 0)} items · ${o.type === 'pickup' ? 'Pickup' : 'Delivery'}</span><b class="price" style="font-size:14px">${fmt(orderTotal(o))}</b></div></button>`).join('') : `<div class="empty">${ic('box')}<h3>No orders yet</h3></div>`;
  if (hub === 'repairs') body = mine(S.repairs).map(r => `<button class="lrow" data-a="repairTrack" data-v="${r.id}"><div class="mini" style="width:68px;height:60px">${r.photos[0] ? `<img src="${r.photos[0]}" alt="">` : ''}</div><div class="grow" style="display:grid;gap:3px"><div class="row between"><b>${r.id}</b><span class="badge ${r.stage === 4 ? 'g' : ''}">${FL.repairStages[r.stage]}</span></div><span class="small mute">${esc(r.item)} · ${fdl(r.date)}</span><span class="small">Job tracking ${SOON}</span></div></button>`).join('') + `<button class="btn blue block" data-a="repairNew">${ic('wrench')} Book a repair</button>`;
  if (hub === 'rentals') body = (mine(S.rentals).length ? mine(S.rentals).map(r => `<button class="lrow" data-a="rentalReq" data-v="${r.id}"><div class="mini" style="width:68px;height:60px"><img src="img/${rent(r.tool).img}.jpg" alt=""></div><div class="grow" style="display:grid;gap:3px"><div class="row between"><b>${r.id}</b><span class="badge ${r.status ? 'g' : 'y'}">${FL.rentalStatus[r.status]}</span></div><span class="small mute">${esc(rent(r.tool).name)}</span><span class="small">${fd(r.from)} → ${fd(r.to)}</span></div></button>`).join('') : '') + `<button class="btn dark block" data-a="tab" data-v="rentals">${ic('toolbox')} Rent a tool</button>`;
  if (hub === 'quotes') body = mine(S.quotes).map(q => `<button class="lrow" data-a="quote" data-v="${q.id}"><div class="mini" style="width:68px;height:60px"><img src="img/${perm(q.item).img}.jpg" alt=""></div><div class="grow" style="display:grid;gap:3px"><div class="row between"><b>${q.id}</b><span class="badge ${q.status >= 3 ? 'g' : 'y'}">${FL.quoteStatus[q.status]}</span></div><span class="small mute">${esc(perm(q.item).name)} × ${q.qty}</span><span class="small">Permit status ${SOON}</span></div></button>`).join('') + `<button class="btn red block" data-a="permits">${ic('doc')} Request a quote</button>`;
  return `<div class="pill-row" style="padding-top:12px">${tabs.map(t => `<button class="pill${hub === t[0] ? ' on' : ''}" data-a="hub" data-v="${t[0]}">${t[1]}</button>`).join('')}</div><div class="pad gap8">${body}</div>`;
};

SC.order = id => {
  const o = S.orders.find(x => x.id === id); const steps = FL.orderSteps[o.type];
  const subs = steps.map((s, i) => i <= o.status ? (i === 0 ? fdl(o.date) : i === o.status ? 'Updated just now' : 'Done') : '');
  return `<div class="pad gap12">
  <div class="card p"><div class="row between"><div><span class="small mute">Order</span><div class="head" style="font-size:19px">${o.id}</div></div><span class="badge ${tagFor(o.status)}" style="font-size:13px">${statusLabel(o)}</span></div></div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:14px">Order progress</b>${timeline(steps, o.status >= 4 ? 5 : o.status, { subs })}</div>
  <div class="card p"><div class="row" style="gap:10px">${ic(o.type === 'pickup' ? 'store' : 'truck', 'width:24px;height:24px;color:var(--blue)')}<div><b>${o.type === 'pickup' ? 'Store pickup' : 'Delivery · ' + zone(o.zone).name}</b><div class="small mute">${o.type === 'pickup' ? 'Negril, Westmoreland' : esc(o.addr || 'Address on file')}</div></div></div></div>
  <div class="card list-card">${o.items.map(l => { const p = prod(l.id); return `<div class="item"><div class="mini"><img src="img/${p.img}.jpg" alt=""></div><div class="grow"><b style="font-size:13.5px;color:var(--ink)">${esc(p.name)}</b><div class="small mute">Qty ${l.qty}</div></div><b>${fmt(unit(l) * l.qty)}</b></div>`; }).join('')}<div class="item"><span class="grow mute">${o.type === 'pickup' ? 'Pickup' : 'Delivery'}</span><b>${o.fee ? fmt(o.fee) : 'Free'}</b></div><div class="item"><b class="grow head">Total paid</b><b class="head price">${fmt(orderTotal(o))}</b></div></div>
  <div class="row" style="gap:8px"><button class="btn out grow sm" data-a="toast" data-v="Calling the store…">${ic('phone')} Call store</button><button class="btn out grow sm" data-a="tab" data-v="shop">Shop again</button></div>
  ${o.status < 4 ? demoBox('See how the next order update and push notification look.', 'advOrder', o.id, 'Advance to next stage') : ''}</div>`;
};

SC.repairs = () => `
  <div style="background:var(--blue);color:#fff;padding:18px 14px 20px"><h1 style="color:#fff;font-size:22px">Repairs done in store</h1><p style="margin:6px 0 14px;opacity:.95;font-size:14px">Appliances, TVs, power tools and car accessories. Send photos of the problem and we’ll get back to you.</p><button class="btn block" style="background:var(--surf);color:var(--blue)" data-a="repairNew">${ic('camera')} Book a repair</button></div>
  <div class="sec"><div class="sec-h"><h2>How it works</h2></div><div class="card p">${[['Tell us what’s wrong', 'Fill in the form and add up to 4 photos.'], ['We review & call you', 'A technician confirms drop-off or pickup.'], ['Track your job', 'See each stage, approve the quote and get a push when it’s ready.']].map((s, i) => `<div class="row" style="align-items:flex-start;margin-bottom:${i < 2 ? 12 : 0}px"><span class="head" style="width:28px;height:28px;border-radius:50%;background:${i === 2 ? '#FFF1C2' : 'var(--blue)'};color:${i === 2 ? '#7A4B00' : '#fff'};display:grid;place-items:center;flex:none;font-size:13px">${i + 1}</span><div><b>${s[0]}${i === 2 ? ' ' + SOON : ''}</b><div class="small mute">${s[1]}</div></div></div>`).join('')}</div></div>
  <div class="sec"><div class="sec-h"><h2>What we repair</h2></div><div class="cats">${[['appliances', 'Fridges & washers'], ['electronics', 'TVs & electronics'], ['toolbox', 'Power tools'], ['car', 'Car accessories'], ['household', 'Small appliances'], ['wrench', 'Other']].map((c, i) => `<button class="cat" data-a="repairNew" data-v="${c[1]}">${catIcon(c[0], i)}${c[1]}</button>`).join('')}</div></div>
  <div class="sec"><div class="sec-h"><h2>My repair jobs</h2><a data-a="hubOpen" data-v="repairs">See all</a></div><div class="gap8">${!S.user ? `<button class="status-card" data-a="authOpen">${ic('user', 'width:24px;height:24px;color:var(--blue)')}<b class="grow">Sign in to see your repair jobs</b>${ic('chev', 'width:18px;height:18px')}</button>` : ''}${mine(S.repairs).map(r => `<button class="lrow" data-a="repairTrack" data-v="${r.id}"><div class="mini" style="width:68px;height:60px">${r.photos[0] ? `<img src="${r.photos[0]}" alt="">` : ''}</div><div class="grow" style="display:grid;gap:3px"><div class="row between"><b>${r.id}</b><span class="badge">${FL.repairStages[r.stage]}</span></div><span class="small mute">${esc(r.item)}</span><span class="small">Live job tracking ${SOON}</span></div></button>`).join('')}</div></div><div style="height:16px"></div>`;

const RP_ITEMS = ['Refrigerator', 'Washing machine', 'TV', 'Microwave', 'Power tool', 'Car accessory', 'Small appliance', 'Other'];
SC['repair-new'] = () => {
  const d = S.tmp.rp || (S.tmp.rp = { item: 'Refrigerator', brand: '', issue: '', photos: [], mode: 'dropoff', name: 'Marcia Brown', phone: '876 555 0142', err: {} });
  const e = d.err || {};
  return `<div class="pad">
  ${field('What needs fixing?', 'tmp.rp.item', { type: 'select', opts: RP_ITEMS })}${field('Brand / model (optional)', 'tmp.rp.brand', { ph: 'e.g. LG GR-B 14 cu ft' })}${field('Describe the problem', 'tmp.rp.issue', { type: 'textarea', ph: 'What’s happening? When did it start?', err: e.issue, msg: 'Please describe the problem' })}
  <div class="field"><label>Photos <span class="mute" style="font-weight:600">(${d.photos.length}/4)</span></label>
    <label class="upload" for="rpfile">${ic('upload')}<b>Tap to add photos</b><div class="small mute">Take a photo or choose from your gallery</div></label>
    <input class="sr" type="file" id="rpfile" accept="image/*" multiple data-change="rpFiles">
    ${d.photos.length ? `<div class="thumbs">${d.photos.map((p, i) => `<div class="th"><img src="${p.src}" alt="Photo ${i + 1}"><button data-a="rpRemove" data-v="${i}" aria-label="Remove photo">×</button></div>`).join('')}</div>` : ''}
    <div><button class="btn ghost sm" data-a="rpSample" style="margin-top:8px">${ic('camera')} Add a sample photo</button></div></div>
  <div class="field"><label>How will you get it to us?</label><div class="gap8"><button class="radio${d.mode === 'dropoff' ? ' on' : ''}" data-a="rpMode" data-v="dropoff"><span class="rd"></span><span><b>I’ll drop it off</b><div class="small mute">Bring it to the store during opening hours</div></span></button><button class="radio${d.mode === 'pickup' ? ' on' : ''}" data-a="rpMode" data-v="pickup"><span class="rd"></span><span><b>Collect from me</b><div class="small mute">We’ll quote the pickup fee when we call</div></span></button></div></div>
  ${field('Your name', 'tmp.rp.name', { err: e.name })}${field('Mobile number', 'tmp.rp.phone', { im: 'tel', err: e.phone })}
  </div><div class="stickybar"><button class="btn blue block" data-a="rpSubmit">Send repair request</button></div>`;
};
SC['repair-done'] = id => {
  const r = S.repairs.find(x => x.id === id);
  return `<div class="pad" style="text-align:center;padding-top:30px"><div class="check">${ic('check')}</div><h1 style="font-size:22px;margin-bottom:6px">Repair request sent</h1><p class="mute" style="margin-bottom:12px">Reference <span class="ref">${r.id}</span></p><p style="margin-bottom:16px">Our technician will review your ${r.photos.length} photo${r.photos.length === 1 ? '' : 's'} and call you within one business day.</p>
  <div class="gap8"><button class="btn blue block" data-a="repairTrack" data-v="${r.id}">Track this job ${SOON.replace('tag soon', 'tag soon" style="background:var(--surf)')}</button><button class="btn out block" data-a="tab" data-v="home">Back to home</button></div></div>`;
};
SC['repair-track'] = id => {
  const r = S.repairs.find(x => x.id === id);
  return `<div class="pad gap12">
  <div class="soon-box"><div class="sb-h">Repair job tracking ${SOON}</div><span class="small">Follow each stage, approve your quote and get a push when your repair is ready.</span></div>
  <div class="card p"><div class="row between"><div><span class="small mute">Job</span><div class="head" style="font-size:19px">${r.id}</div></div><span class="badge ${r.stage === 4 ? 'g' : ''}">${FL.repairStages[r.stage]}</span></div><div class="small mute" style="margin-top:6px">${esc(r.item)}${r.brand ? ' · ' + esc(r.brand) : ''} · ${r.mode === 'dropoff' ? 'Drop-off' : 'Collection'}</div></div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:14px">Progress</b>${timeline(FL.repairStages, r.stage >= 4 ? 5 : r.stage, { subs: FL.repairStages.map((s, i) => i < r.stage ? 'Done' : i === r.stage ? 'Updated just now' : '') })}</div>
  ${r.stage >= 2 ? `<div class="card p"><div class="row between"><b>Repair quote</b><b class="head price">${fmt(r.quote || 12500)}</b></div><div class="small mute" style="margin:4px 0 10px">Compressor start relay + labour. 90-day repair warranty.</div>${r.approved ? '<span class="badge g">Quote approved</span>' : `<div class="row"><button class="btn red sm grow" data-a="approveQuote" data-v="${r.id}">Approve quote</button><button class="btn out sm grow" data-a="toast" data-v="Declined (demo)">Decline</button></div>`}</div>` : ''}
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:8px">Your photos</b><div class="thumbs" style="margin:0">${r.photos.map(p => `<div class="th"><img src="${p}" alt=""></div>`).join('')}</div><p class="small" style="margin-top:8px">“${esc(r.issue)}”</p></div>
  ${r.stage < 4 ? demoBox('See how the next repair update and push notification look.', 'advRepair', r.id, 'Advance to next stage') : ''}</div>`;
};

SC.rentals = () => `
  <div style="background:var(--black);color:#fff;padding:18px 14px 20px"><h1 style="color:#fff;font-size:22px">Tools for rent</h1><p style="margin:6px 0 4px;opacity:.9;font-size:14px">Rent by the day. Pick your dates and send a request. We confirm by phone or push.</p><div class="small" style="margin-bottom:12px;opacity:.9">Live availability on every tool ${SOON}</div><div class="row"><button class="btn red grow" data-a="rentalPickFirst">${ic('toolbox')} Rent a tool</button><button class="btn grow" style="background:var(--surf);color:var(--ink)" data-a="rentalRequests">My requests</button></div></div>
  <div class="pad gap8">${FL.rentals.map(rentRow).join('')}</div>`;

function calHTML(toolId) {
  const c = S.tmp.cal; const first = new Date(c.y, c.m, 1); const dim = new Date(c.y, c.m + 1, 0).getDate(); const off = (first.getDay() + 6) % 7;
  let cells = ''; for (let i = 0; i < off; i++) cells += '<div></div>';
  for (let d = 1; d <= dim; d++) {
    const s = ymd(new Date(c.y, c.m, d)); let cls = 'd';
    if (s < TODAY) cls += ' past'; else if (busy(toolId, s)) cls += ' na'; else cls += ' ok';
    if (s === TODAY) cls += ' today';
    if (c.from && s === c.from || c.to && s === c.to) cls += ' sel'; else if (c.from && c.to && s > c.from && s < c.to) cls += ' in';
    cells += `<div class="${cls}" ${cls.includes(' ok') ? `data-a="calDay" data-v="${s}" role="button"` : ''}>${d}</div>`;
  }
  return `<div class="cal"><div class="ch"><button data-a="calNav" data-v="-1" aria-label="Previous month">‹</button><span>${first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span><button data-a="calNav" data-v="1" aria-label="Next month">›</button></div><div class="dow">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => `<span>${x}</span>`).join('')}</div><div class="days">${cells}</div>
  <div class="legend"><span><i style="background:var(--surf);border:1px solid #ccc"></i>Available</span><span><i style="background:#eaeae7"></i>Booked</span><span><i style="background:var(--blue)"></i>Your dates</span></div></div>`;
}
SC.rental = id => {
  const r = rent(id); const c = S.tmp.cal; const days = c.from && c.to ? diffDays(c.from, c.to) : 0;
  return `<div class="gal"><img src="img/${r.img}.jpg" alt="${esc(r.name)}"><div class="tags"><span class="tag rent">For rent</span></div></div>
  <div class="pd"><span class="small mute bold">${esc(r.tag)} · ${esc(r.fuel)}</span><h1>${esc(r.name)}</h1><div class="price" style="font-size:22px;margin-bottom:8px">${fmt(r.rate)} <span style="font-family:var(--body);font-size:15px;color:var(--ink)">/ day</span></div><p style="margin-bottom:16px">${esc(r.desc)}</p>
    <div class="row between" style="margin-bottom:8px"><h3 style="font-size:16px">Pick your dates</h3><span class="small">Live availability ${SOON}</span></div>${calHTML(id)}
    <div class="card p gap8" style="margin:14px 0">${days ? `<div class="row between"><span>${fd(c.from)} → ${fd(c.to)}</span><b>${days} day${days > 1 ? 's' : ''}</b></div><div class="row between"><span>Rental (${days} × ${fmt(r.rate)})</span><b class="head price">${fmt(days * r.rate)}</b></div>` : '<span class="mute">Tap a start date, then an end date.</span>'}</div>
    <div class="soon-box gap8" style="margin-bottom:16px"><div class="sb-h">Deposit & late fee terms ${SOON}</div>
      <div class="row between small"><span>Refundable deposit</span><b>${fmt(r.deposit)}</b></div><div class="row between small"><span>Late return fee</span><b>${fmt(r.late)} / day</b></div><div class="small mute">We’ll go over deposit and late fees when we confirm your booking. Deposit is collected at pickup.</div></div>
    <h3 style="font-size:15px;margin-bottom:6px">What you’ll need</h3><ul class="small" style="padding-left:18px;margin-bottom:8px;display:grid;gap:3px"><li>Valid photo ID (driver’s licence, passport or national ID)</li><li>Vehicle suitable to carry the tool, or ask for delivery</li><li>Return clean and on time to avoid extra charges</li></ul></div>
  <div class="stickybar"><div style="min-width:86px"><div class="small mute">${days ? days + ' day' + (days > 1 ? 's' : '') : 'From'}</div><b class="head">${fmt(days ? days * r.rate : r.rate)}</b></div><button class="btn red grow" data-a="rentalNext" data-v="${r.id}">${days ? 'Request this tool' : 'Choose dates'}</button></div>`;
};
SC['rental-new'] = id => {
  const r = rent(id); const c = S.tmp.cal; const days = diffDays(c.from, c.to); const d = S.tmp.rt || (S.tmp.rt = { mode: 'pickup', name: me().name || '', phone: me().phone || '', idt: 'Driver’s licence', notes: '', err: {} }); const e = d.err || {};
  return `<div class="pad"><div class="card p row" style="margin-bottom:14px;gap:12px"><div class="mini" style="width:72px;height:62px"><img src="img/${r.img}.jpg" alt=""></div><div class="grow"><b style="display:block">${esc(r.name)}</b><div class="small mute">${fd(c.from)} → ${fd(c.to)} · ${days} day${days > 1 ? 's' : ''}</div><b class="price" style="font-size:15px">${fmt(days * r.rate)}</b></div><button class="link" data-a="back">Edit</button></div>
  <div class="field"><label>Pickup or delivery?</label><div class="gap8"><button class="radio${d.mode === 'pickup' ? ' on' : ''}" data-a="rtMode" data-v="pickup"><span class="rd"></span><span class="grow"><b>Pick up in store</b><div class="small mute">Free · bring ID</div></span></button><button class="radio${d.mode === 'delivery' ? ' on' : ''}" data-a="rtMode" data-v="delivery"><span class="rd"></span><span class="grow"><b>Deliver to me</b><div class="small mute">Fee from ${fmt(FL.zones[1].fee)} · confirmed on call ${SOON}</div></span></button></div></div>
  ${field('Your name', 'tmp.rt.name', { err: e.name })}${field('Mobile number', 'tmp.rt.phone', { im: 'tel', err: e.phone })}${field('Photo ID you’ll bring', 'tmp.rt.idt', { type: 'select', opts: ['Driver’s licence', 'Passport', 'National ID'] })}${field('Notes (optional)', 'tmp.rt.notes', { type: 'textarea', ph: 'Job type, delivery address…' })}
  <div class="soon-box small"><div class="sb-h">Deposit ${SOON}</div>Deposit of <b>${fmt(r.deposit)}</b> is collected at pickup and returned when you bring the tool back.</div></div>
  <div class="stickybar"><button class="btn red block" data-a="rtSubmit">Send rental request</button></div>`;
};
SC['rental-done'] = id => {
  const r = S.rentals.find(x => x.id === id);
  return `<div class="pad" style="text-align:center;padding-top:30px"><div class="check">${ic('check')}</div><h1 style="font-size:22px;margin-bottom:6px">Request received</h1><p class="mute" style="margin-bottom:10px">Reference <span class="ref">${r.id}</span></p><p style="margin-bottom:6px"><b>${esc(rent(r.tool).name)}</b></p><p class="mute" style="margin-bottom:16px">${fd(r.from)} → ${fd(r.to)}<br>We’ll confirm availability and send you a push.</p><div class="gap8"><button class="btn dark block" data-a="rentalReq" data-v="${r.id}">View request</button><button class="btn out block" data-a="tab" data-v="home">Back to home</button></div></div>`;
};
SC['rental-requests'] = () => !S.user ? authPrompt('Sign in to see your rental requests.') : `<div class="pad gap8">${mine(S.rentals).length ? mine(S.rentals).map(r => `<button class="lrow" data-a="rentalReq" data-v="${r.id}"><div class="mini" style="width:68px;height:60px"><img src="img/${rent(r.tool).img}.jpg" alt=""></div><div class="grow" style="display:grid;gap:3px"><div class="row between"><b>${r.id}</b><span class="badge ${r.status ? 'g' : 'y'}">${FL.rentalStatus[r.status]}</span></div><span class="small mute">${esc(rent(r.tool).name)}</span><span class="small">${fd(r.from)} → ${fd(r.to)}</span></div></button>`).join('') : `<div class="empty">${ic('toolbox')}<h3>No rental requests</h3></div>`}<button class="btn dark block" data-a="tab" data-v="rentals">${ic('toolbox')} Rent a tool</button></div>`;
SC['rental-req'] = id => {
  const q = S.rentals.find(x => x.id === id); const r = rent(q.tool); const days = diffDays(q.from, q.to);
  return `<div class="pad gap12"><div class="card p"><div class="row between"><div><span class="small mute">Request</span><div class="head" style="font-size:19px">${q.id}</div></div><span class="badge ${q.status ? 'g' : 'y'}">${FL.rentalStatus[q.status]}</span></div><div class="row" style="margin-top:10px"><div class="mini"><img src="img/${r.img}.jpg" alt=""></div><div><b>${esc(r.name)}</b><div class="small mute">${fd(q.from)} → ${fd(q.to)} · ${days} day${days > 1 ? 's' : ''} · ${q.mode === 'pickup' ? 'Pickup' : 'Delivery'}</div></div></div></div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:14px">Status</b>${timeline(FL.rentalStatus, q.status >= 3 ? 4 : q.status)}</div>
  <div class="card p gap8"><div class="row between"><span>Rental total</span><b>${fmt(days * r.rate)}</b></div><div class="soon-box gap8"><div class="sb-h">Deposit & late fees ${SOON}</div><div class="row between small"><span>Deposit ${q.status >= 2 ? '(held)' : '(due at pickup)'}</span><b>${fmt(r.deposit)}</b></div><div class="row between small"><span>Late fee if returned after ${fd(q.to)}</span><b>${fmt(r.late)} / day</b></div><button class="btn ghost sm" data-a="payDeposit">Pay deposit online</button></div></div>
  ${q.status < 3 ? demoBox('See how the next rental update and push notification look.', 'advRental', q.id, 'Advance to next status') : ''}</div>`;
};

SC.permits = () => `
  <div style="background:var(--black);color:#fff;padding:18px 14px 20px"><span class="tag permit" style="background:var(--surf);color:var(--ink)">We handle the permit paperwork · quote only</span><h1 style="color:#fff;font-size:22px;margin-top:8px">Restricted items</h1><p style="margin:6px 0 0;opacity:.92;font-size:14px">These items need an import permit before they can be brought in. We handle all the paperwork: there’s no checkout here, just request a quote and we take it from there.</p></div>
  <div class="sec"><div class="sec-h"><h2>How it works</h2></div><div class="card p">${[['Request a quote', 'Tell us what you need.', ''], ['We confirm the permit rules', 'We reply with your price and permit steps.', ''], ['Upload your permit documents', 'Send your ID and permit forms in the app.', 1], ['Approval & ordering', 'See approval status. We order and ship with FL Logistic.', 1]].map((s, i) => `<div class="row" style="align-items:flex-start;margin-bottom:${i < 3 ? 12 : 0}px"><span class="head" style="width:28px;height:28px;border-radius:50%;background:${s[2] ? '#FFF1C2' : 'var(--black)'};color:${s[2] ? '#7A4B00' : '#fff'};display:grid;place-items:center;flex:none;font-size:13px">${i + 1}</span><div><b>${s[0]}${s[2] ? ' ' + SOON : ''}</b><div class="small mute">${s[1]}</div></div></div>`).join('')}</div></div>
  <div class="sec"><div class="sec-h"><h2>Items</h2><a data-a="hubOpen" data-v="quotes">My quotes</a></div><div class="gap8">${FL.permits.map(permRow).join('')}</div></div><div style="height:16px"></div>`;
SC.permit = id => {
  const x = perm(id);
  return `<div class="gal"><img src="img/${x.img}.jpg" alt="${esc(x.name)}"><div class="tags"><span class="tag permit">Quote only</span></div></div>
  <div class="pd"><span class="small mute bold">${x.permit}</span><h1>${esc(x.name)}</h1><div class="price" style="font-size:20px;margin-bottom:8px">${x.est} <span class="small mute" style="font-family:var(--body);font-weight:600">estimate, final quote on request</span></div><p style="margin-bottom:14px">${esc(x.desc)}</p>
    <div class="card p gap8" style="margin-bottom:14px"><div class="row" style="gap:10px">${ic('shield', 'width:24px;height:24px;color:var(--dred)')}<b>Permit information</b></div><ul class="small" style="padding-left:18px;display:grid;gap:4px"><li>Typical lead time: <b>${x.lead}</b></li><li>You’ll need a valid ID and TRN</li><li>We confirm which permits apply to this exact model</li><li>Freight from the southeastern US with FL Logistic Excel</li></ul></div>
    <div class="soon-box gap8"><div class="sb-h">Permit upload & approval status ${SOON}</div><span class="small">After your quote, upload your permit documents and follow the approval status in the app.</span></div></div>
  <div class="stickybar"><div style="min-width:86px"><div class="small mute">No checkout</div><b class="head">Quote only</b></div><button class="btn red grow" data-a="quoteNew" data-v="${x.id}">Request a quote</button></div>`;
};
SC['quote-new'] = id => {
  const x = perm(id); const d = S.tmp.qt || (S.tmp.qt = { item: id, qty: 1, note: '', name: me().name || '', phone: me().phone || '', email: me().email || '', err: {} }); const e = d.err || {};
  return `<div class="pad"><div class="card p row" style="margin-bottom:14px;gap:12px"><div class="mini" style="width:72px;height:62px"><img src="img/${x.img}.jpg" alt=""></div><div class="grow"><b>${esc(x.name)}</b><div class="small mute">${x.permit}</div></div></div>
  <div class="field"><label>Quantity</label><div class="stepper" style="width:max-content"><button data-a="qtQty" data-v="-1">−</button><span>${d.qty}</span><button data-a="qtQty" data-v="1">+</button></div></div>
  ${field('Model, size or capacity', 'tmp.qt.note', { type: 'textarea', ph: 'e.g. 12,000 BTU for a bedroom, white', err: e.note, msg: 'Tell us what you need' })}${field('Your name', 'tmp.qt.name', { err: e.name })}${field('Mobile number', 'tmp.qt.phone', { im: 'tel', err: e.phone })}${field('Email', 'tmp.qt.email', { type: 'email' })}
  <div class="demo-note">${ic('info', 'width:18px;height:18px;flex:none')}<span>This is a quote request only. You won’t be charged.</span></div></div><div class="stickybar"><button class="btn red block" data-a="qtSubmit">Send quote request</button></div>`;
};
SC['quote-done'] = id => {
  const q = S.quotes.find(x => x.id === id);
  return `<div class="pad" style="text-align:center;padding-top:30px"><div class="check">${ic('check')}</div><h1 style="font-size:22px;margin-bottom:6px">Quote requested</h1><p class="mute" style="margin-bottom:12px">Reference <span class="ref">${q.id}</span></p><p style="margin-bottom:16px">We’ll reply with a price, permit requirements and timeline for your ${esc(perm(q.item).name)}.</p><div class="gap8"><button class="btn red block" data-a="quote" data-v="${q.id}">Permit & quote status ${SOON.replace('tag soon', 'tag soon" style="background:var(--surf)')}</button><button class="btn out block" data-a="tab" data-v="home">Back to home</button></div></div>`;
};
SC.quote = id => {
  const q = S.quotes.find(x => x.id === id); const x = perm(q.item); const est = EST[x.id] * q.qty; const fr = Math.round(est * 0.12 / 100) * 100;
  const subs = ['Request received', 'Total and permit steps sent', 'Upload ID & permit forms', 'Approval status from our team', 'FL Logistic freight to Jamaica'].map((s, i) => i < q.status ? 'Done' : i === q.status ? s : s);
  return `<div class="pad gap12"><div class="card p"><div class="row between"><div><span class="small mute">Quote</span><div class="head" style="font-size:19px">${q.id}</div></div><span class="badge ${q.status >= 3 ? 'g' : 'y'}">${FL.quoteStatus[q.status]}</span></div><div class="row" style="margin-top:10px"><div class="mini"><img src="img/${x.img}.jpg" alt=""></div><div><b>${esc(x.name)} × ${q.qty}</b><div class="small mute">“${esc(q.note)}”</div></div></div></div>
  ${q.status >= 1 ? `<div class="card p gap8"><b class="head" style="font-size:15px">Your quote</b><div class="row between small"><span>Item</span><b>${fmt(est)}</b></div><div class="row between small"><span>Freight (FL Logistic)</span><b>${fmt(fr)}</b></div><div class="row between small"><span>Permit handling</span><b>${fmt(5000)}</b></div><div class="hr" style="margin:2px 0"></div><div class="row between"><b class="head">Estimated total</b><b class="head price">${fmt(est + fr + 5000)}</b></div></div>` : '<div class="demo-note">' + ic('clock', 'width:18px;height:18px;flex:none') + '<span>We usually reply within one business day.</span></div>'}
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:14px">Progress</b>${timeline(FL.quoteStatus, q.status >= 4 ? 5 : q.status, { subs, soon: [2, 3] })}</div>
  <div class="soon-box gap8"><div class="sb-h">Permit documents ${SOON}</div>${q.docs.length ? q.docs.map(d => `<div class="row small"><span class="badge ${q.status >= 3 ? 'g' : 'y'}">${q.status >= 3 ? 'Approved' : 'In review'}</span><span class="grow" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d)}</span></div>`).join('') : '<span class="small">No documents uploaded yet.</span>'}
    <label class="upload" for="qfile" style="padding:12px">${ic('upload')}<b>Upload permit or ID</b><div class="small mute">PDF, JPG or PNG</div></label><input class="sr" type="file" id="qfile" accept="image/*,.pdf" data-change="qtFile" data-v="${q.id}">
    <div class="row between"><span class="small bold">Approval status</span><span class="badge ${q.status >= 3 ? 'g' : q.docs.length ? 'y' : 'k'}">${q.status >= 3 ? 'Approved' : q.docs.length ? 'Pending review' : 'Waiting for documents'}</span></div></div>
  ${q.status < 4 ? demoBox('See how each quote and permit update looks.', 'advQuote', q.id, 'Advance to next stage') : ''}</div>`;
};

function authPrompt(msg) {
  return `<div class="empty" style="padding-top:60px">${ic('user')}<h3>Sign in to continue</h3><p style="margin-bottom:18px">${msg}</p><div class="gap8"><button class="btn red block" data-a="authOpen">Sign in</button><button class="btn out block" data-a="authOpen" data-v="up">Create account</button></div></div>`;
}
SC.auth = () => {
  const d = S.tmp.au || (S.tmp.au = { mode: 'in', name: '', email: '', phone: '', pw: '', err: {} }); const up = d.mode === 'up'; const e = d.err || {};
  return `<div class="pad" style="padding-top:26px"><div style="text-align:center;margin-bottom:22px"><img src="img/logo-mark.jpg" alt="" style="width:86px;margin:0 auto 10px;mix-blend-mode:multiply"><h1 style="font-size:22px">${up ? 'Create your account' : 'Welcome back'}</h1><p class="mute small" style="margin-top:6px">${up ? 'Track orders, repairs and rentals, and check out faster.' : 'Sign in to check out and track your orders.'}</p></div>
  <div class="seg"><button class="${up ? '' : 'on'}" data-a="auMode" data-v="in">Sign in</button><button class="${up ? 'on' : ''}" data-a="auMode" data-v="up">Create account</button></div>
  ${up ? field('Full name', 'tmp.au.name', { err: e.name, ac: 'name' }) : ''}${field('Email', 'tmp.au.email', { type: 'email', err: e.email, msg: 'Enter a valid email', ac: 'email' })}${up ? field('Mobile number', 'tmp.au.phone', { im: 'tel', err: e.phone, ac: 'tel', msg: 'Enter your mobile number' }) : ''}${field('Password', 'tmp.au.pw', { type: 'password', err: e.pw, msg: up ? 'Use at least 6 characters' : 'Enter your password', ac: up ? 'new-password' : 'current-password' })}
  ${e.form ? `<div class="demo-note" style="background:#FDE0E1;color:#9B0006;margin-bottom:14px">${ic('info', 'width:18px;height:18px;flex:none')}<span>${e.form}</span></div>` : ''}
  <button class="btn red block" data-a="auSubmit">${up ? 'Create account' : 'Sign in'}</button>
  ${up ? '' : `<button class="btn ghost block" style="margin-top:12px" data-a="demoLogin">Use sample account</button>`}
  <p class="small mute" style="text-align:center;margin-top:18px">${up ? 'Already have an account? <a class="link" data-a="auMode" data-v="in">Sign in</a>' : 'New here? <a class="link" data-a="auMode" data-v="up">Create an account</a>'}</p></div>`;
};
SC.account = () => {
  if (!S.user) return authPrompt('Sign in to manage your account.');
  const u = S.user; const pf = S.tmp.pf || (S.tmp.pf = { name: u.name, phone: u.phone });
  const row = (icn, t, sub, a, v) => `<button class="status-card" data-a="${a}" data-v="${v || ''}">${ic(icn, 'width:24px;height:24px;color:var(--blue)')}<div class="grow"><b>${t}</b><div class="small mute">${sub}</div></div>${ic('chev', 'width:18px;height:18px')}</button>`;
  return `<div class="pad gap12"><div class="card p row" style="gap:16px"><span class="avatar big">${esc(initials(u))}</span><div class="grow"><b class="head" style="font-size:18px;display:block">${esc(u.name)}</b><div class="small mute">${esc(u.email)}</div><div class="small mute">${esc(u.phone)}</div></div></div>
  <div class="gap8">${row('box', 'My orders', mine(S.orders).length + ' orders', 'hubOpen', 'orders')}${row('wrench', 'Repair jobs', mine(S.repairs).length + ' jobs', 'hubOpen', 'repairs')}${row('toolbox', 'Rental requests', mine(S.rentals).length + ' requests', 'hubOpen', 'rentals')}${row('doc', 'Permit quotes', mine(S.quotes).length + ' quotes', 'hubOpen', 'quotes')}${row('bell', 'Notifications', unread() + ' unread', 'bell')}</div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:6px">Appearance</b><button class="row between" style="width:100%;padding:9px 0;text-align:left" data-a="theme" role="switch" aria-checked="${THEME === 'dark'}"><span>Dark mode<br><span class="small mute">Easier on the eyes at night</span></span><span class="sw${THEME === 'dark' ? ' on' : ''}"></span></button></div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:14px">Your details</b>${field('Full name', 'tmp.pf.name', {})}${field('Mobile number', 'tmp.pf.phone', { im: 'tel' })}<button class="btn dark block sm" data-a="pfSave">Save changes</button></div>
  <button class="btn out block" data-a="signOut">Sign out</button></div>`;
};
SC.delivery = () => `<div class="pad gap12">
  <div class="card p"><div class="row" style="gap:12px">${ic('store', 'width:30px;height:30px;color:var(--blue)')}<div class="grow"><b class="head" style="font-size:16px">Store pickup · Free</b><div class="small mute">Ready in about 2 hours. FL Home & Hardware, Negril, Westmoreland. Open Monday to Saturday, 9 am – 5 pm.</div></div></div></div>
  <div class="card"><div class="row between" style="padding:14px 14px 8px"><b class="head" style="font-size:16px">${ic('truck', 'width:22px;height:22px;vertical-align:-5px;color:var(--red)')} Delivery fees</b><span>${SOON}</span></div>
    ${FL.zones.filter(z => z.id !== 'pickup').map(z => `<div class="row between" style="padding:11px 14px;border-top:1px solid var(--line)"><div><b>${z.name}</b><div class="small mute">${z.eta}</div></div><b>${fmt(z.fee)}</b></div>`).join('')}</div>
  <div class="soon-box gap8"><div class="sb-h">Delivery fee rules ${SOON}</div><div class="small">• Fees are set by area, starting from Negril</div><div class="small">• ${fmt(FL.largeSurcharge)} surcharge per large item (fridges, washers, ladders, plywood)</div><div class="small">• Remote areas quoted at checkout</div></div>
  <div class="card p row" style="gap:12px">${ic('doc', 'width:26px;height:26px;color:var(--dred)')}<div class="small"><b>Restricted items</b> are quoted separately.</div></div>
  <button class="btn red block" data-a="tab" data-v="shop">Start shopping</button></div>`;

SC.notifs = () => {
  const keys = [['orders', 'Order updates'], ['repairs', 'Repair updates'], ['rentals', 'Rental confirmations'], ['quotes', 'Permit & quote updates'], ['offers', 'Offers & back-in-stock']];
  return `<div class="pad gap12">
  <div class="card list-card">${mine(S.notifs).length ? mine(S.notifs).map(n => `<button class="item" style="width:100%;text-align:left;${n.read ? '' : 'background:#F3F9FF'}" data-a="notifOpen" data-v="${n.id}"><span class="ic" style="width:40px;height:40px;border-radius:10px;background:var(--mist);display:grid;place-items:center;flex:none;color:var(--blue)">${ic(n.icon || 'bell', 'width:22px;height:22px')}</span><div class="grow"><b style="display:block;color:var(--ink);font-size:14px">${esc(n.title)}</b><span class="small mute">${esc(n.body)}</span><div class="small mute" style="margin-top:2px">${n.ago}</div></div>${n.read ? '' : '<span class="dot" style="width:9px;height:9px;border-radius:50%;background:var(--blue)"></span>'}</button>`).join('') : '<div class="empty">' + ic('bell') + '<h3>No notifications</h3></div>'}</div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:10px">Push notification settings</b>${keys.map(k => `<button class="row between" style="width:100%;padding:9px 0;text-align:left" data-a="pref" data-v="${k[0]}"><span>${k[1]}</span><span class="sw${S.prefs[k[0]] ? ' on' : ''}"></span></button>`).join('')}</div>
  <div class="card p"><b class="head" style="font-size:15px;display:block;margin-bottom:10px">Preview a push notification</b><div class="dayrow">${Object.keys(PUSHES).map(k => `<button class="pill" data-a="firePush" data-v="${k}">${PUSHES[k].title}</button>`).join('')}</div></div></div>`;
};


/* ---------- actions ---------- */
function newRp(label) {
  const m = { 'Fridges & washers': 'Refrigerator', 'TVs & electronics': 'TV', 'Power tools': 'Power tool', 'Car accessories': 'Car accessory', 'Small appliances': 'Small appliance', Other: 'Other' };
  S.tmp.rp = { item: m[label] || 'Refrigerator', brand: '', issue: '', photos: [], mode: 'dropoff', name: me().name || '', phone: me().phone || '', err: {} };
}
const A = {
  tab: el => { tab(el.dataset.v); },
  back: () => back(),
  overlay: (el, e) => { if (e.target === el) closeLayer(); },
  closeSheet: () => closeLayer(),
  toast: el => toast(el.dataset.v),
  searchOpen: () => { S.tmp.q = ''; S.anim = 'in'; go('search'); const q = $('#q'); q && q.focus(); },
  runSearch: el => {
    const inp = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.input === 'sb' ? document.activeElement : null;
    const q = el && el.dataset && el.dataset.q !== undefined ? el.dataset.q : (inp ? inp.value : (S.tmp.q || '')); S.tmp.q = q; hideKb(); if (inp) inp.blur();
    if (cur().s === 'search') { const r = $('#results'); if (r) { r.innerHTML = SKRES; setTimeout(() => { if ($('#results') === r) setHTML(r, searchResults(S.tmp.q || '')); }, 260); } return; }
    S.anim = 'in'; go('search'); { const r = $('#results'); if (r && q.trim()) { r.innerHTML = SKRES; setTimeout(() => { if ($('#results') === r) setHTML(r, searchResults(S.tmp.q || '')); }, 260); } }
  },
  authOpen: el => { S.tmp.after = null; S.tmp.au = { mode: el && el.dataset && el.dataset.v === 'up' ? 'up' : 'in', name: '', email: '', phone: '', pw: '', err: {} }; go('auth'); },
  auMode: el => { const d = S.tmp.au; d.mode = el.dataset.v; d.err = {}; render(false); renderBar(); },
  demoLogin: () => { S.tmp.au.email = DEMO.email; S.tmp.au.pw = DEMO.pw; A.auSubmit(); },
  auSubmit: () => {
    const d = S.tmp.au, up = d.mode === 'up', err = {}; const email = d.email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) err.email = 1;
    if (up) { if (d.name.trim().length < 2) err.name = 1; if (d.phone.replace(/\D/g, '').length < 7) err.phone = 1; if (d.pw.length < 6) err.pw = 1; } else if (!d.pw) err.pw = 1;
    if (!Object.keys(err).length) {
      const ex = S.users.find(u => u.email === email);
      if (up && ex) err.form = 'An account with this email already exists. Try signing in instead.';
      if (!up && !ex) err.form = 'We couldn’t find an account with that email. Create one to get started.';
      if (!up && ex && ex.pw !== d.pw) err.form = 'That password doesn’t match. Please try again.';
    }
    d.err = err; if (Object.keys(err).length) { render(false); return; }
    let u; if (up) { u = { name: d.name.trim(), email, phone: d.phone.trim(), pw: d.pw }; S.users.push(u); } else u = S.users.find(x => x.email === email);
    S.user = { name: u.name, email: u.email, phone: u.phone }; S.tmp.au = null; S.tmp.pf = null;
    const nx = S.tmp.after; S.tmp.after = null; back(); toast(up ? 'Account created. Welcome!' : 'Signed in as ' + u.name.split(' ')[0]);
    if (up) setTimeout(() => push({ title: 'Welcome to FL Home & Hardware', body: 'Your account is ready. Orders, repairs and rentals will show up here.', icon: 'bell', kind: 'offers' }), 1600);
    if (nx) setTimeout(() => A[nx]({ dataset: {} }), 60);
  },
  account: () => { if (!S.user) { A.authOpen({ dataset: {} }); return; } if (cur().s === 'account') return; S.tmp.pf = null; go('account'); },
  pfSave: () => { const p = S.tmp.pf; if (p.name.trim().length < 2) { toast('Please enter your name'); return; } const u = S.users.find(x => x.email === S.user.email); u.name = S.user.name = p.name.trim(); u.phone = S.user.phone = p.phone.trim(); render(false); toast('Details saved'); },
  theme: () => { THEME = THEME === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('fl-theme', THEME); } catch (e) { } applyTheme(); render(false); },
  signOut: () => { S.user = null; S.tmp = {}; S.cart = []; TABS.forEach(t => { S.stacks[t] = [S.stacks[t][0]]; }); S.tab = 'home'; render(true); toast('You’re signed out'); },
  searchTerm: el => { S.tmp.q = el.dataset.v; const q = $('#q'); if (q) q.value = el.dataset.v; const r = $('#results'); if (r) { r.innerHTML = SKRES; setTimeout(() => { if ($('#results') === r) setHTML(r, searchResults(S.tmp.q || '')); }, 260); } $('#screen').scrollTo({ top: 0, behavior: 'smooth' }); },
  category: el => { S.tmp.sort = 'feat'; S.tmp.stockOnly = false; go('category', el.dataset.v); },
  sort: el => { S.tmp.sort = el.dataset.v; render(false); },
  stockOnly: () => { S.tmp.stockOnly = !S.tmp.stockOnly; render(false); },
  product: el => { S.tmp.qty = 1; S.tmp.opt = null; go('product', el.dataset.v); },
  opt: el => { S.tmp.opt = el.dataset.v; render(false); },
  qty: el => { S.tmp.qty = Math.max(1, Math.min(9, (S.tmp.qty || 1) + Number(el.dataset.v))); render(false); },
  addCart: el => {
    const id = el.dataset.v, p = prod(id), opt = S.tmp.opt || (p.opts ? p.opts[0] : null); const qty = S.tmp.qty || 1;
    const ex = S.cart.find(l => l.id === id && l.opt === opt); if (ex) ex.qty += qty; else S.cart.push({ id, qty, opt });
    S.tmp.qty = 1; renderBar(); renderTabs(); render(false); toast('Added to cart', ['View cart', 'cart']);
  },
  cart: () => go('cart'),
  sampleCart: () => { S.cart.push({ id: 'p-drill', qty: 1, opt: null }, { id: 'a-fridge', qty: 1, opt: null }); render(false); renderBar(); },
  cartQty: el => { const l = S.cart[+el.dataset.v]; l.qty = Math.max(1, Math.min(9, l.qty + Number(el.dataset.v2))); render(false); renderBar(); },
  cartRemove: el => { S.cart.splice(+el.dataset.v, 1); render(false); renderBar(); },
  cfType: el => { S.tmp.cf.type = el.dataset.v; render(false); },
  cfZone: el => { S.tmp.cf.zone = el.value; render(false); },
  notify: el => toast('We’ll push you when it’s back'),
  delivery: () => go('delivery'),
  checkout: () => { if (requireAuth('checkout')) return; S.tmp.co = null; co(); go('checkout'); },
  coType: el => { const c = co(); c.type = el.dataset.v; render(false); },
  coZone: el => { const c = co(); c.type = 'delivery'; c.zone = el.dataset.v; render(false); },
  coBack: () => { const c = co(); c.step--; c.err = {}; render(true); },
  testCard: () => { const c = co(); Object.assign(c, { card: '4242 4242 4242 4242', exp: '12/29', cvc: '123', cname: c.name || 'Marcia Brown' }); render(false); },
  coNext: () => {
    const c = co(); const err = {};
    if (c.step === 2) { if (!c.name.trim()) err.name = 1; if (c.phone.replace(/\D/g, '').length < 7) err.phone = 1; if (c.type === 'delivery' && !c.addr.trim()) err.addr = 1; }
    if (c.step === 3) { if (c.card.replace(/\D/g, '').length < 13) err.card = 1; if (!/^\d\d\/\d\d$/.test(c.exp)) err.exp = 1; if (!/^\d{3,4}$/.test(c.cvc)) err.cvc = 1; if (!c.cname.trim()) err.cname = 1; }
    c.err = err; if (Object.keys(err).length) { render(false); const f = $('.field.err input,.field.err textarea'); f && f.focus(); return; }
    if (c.step < 3) { c.step++; render(true); return; }
    const b = $('#conext'); b.disabled = true; b.innerHTML = '<span class="spinner"></span> Processing…';
    setTimeout(() => {
      const items = S.cart.map(l => ({ id: l.id, qty: l.qty, opt: l.opt })); const fee = calcFee(c.type, c.zone, S.cart);
      const o = { id: 'FL-' + (S.counters.order++), date: TODAY, status: 1, type: c.type, zone: c.type === 'pickup' ? 'pickup' : c.zone, name: c.name, phone: c.phone, addr: c.addr, items, fee, paid: true, owner: S.user.email };
      S.orders.unshift(o); S.cart = []; S.tmp.co = null; S.tmp.cf = null;
      const st = S.stacks[S.tab]; st.length = 1; go('confirm', o.id);
      setTimeout(() => push({ title: 'Payment confirmed', body: `Order ${o.id} is confirmed. We’re getting it ready.`, go: ['order', o.id], icon: 'check' }), 2200);
    }, 1300);
  },
  hub: el => { S.tmp.hub = el.dataset.v; render(false); },
  hubOpen: el => { S.tmp.hub = el.dataset.v; tab('orders'); },
  order: el => { go('order', el.dataset.v); },
  advOrder: el => {
    const o = S.orders.find(x => x.id === el.dataset.v); if (o.status >= 4) return; o.status++; render(false);
    push(orderPush(o));
  },
  repairNew: el => { newRp(el.dataset.v); go('repair-new'); },
  rpFiles: el => { const d = S.tmp.rp; [...el.files].slice(0, 4 - d.photos.length).forEach(f => d.photos.push({ src: URL.createObjectURL(f), name: f.name })); el.value = ''; render(false); },
  rpSample: () => { const d = S.tmp.rp; if (d.photos.length < 4) d.photos.push({ src: ['img/fridge1.jpg', 'img/washer2.jpg', 'img/micro2.jpg', 'img/tv2.jpg'][d.photos.length], name: 'sample.jpg' }); render(false); },
  rpRemove: el => { S.tmp.rp.photos.splice(+el.dataset.v, 1); render(false); },
  rpMode: el => { S.tmp.rp.mode = el.dataset.v; render(false); },
  rpSubmit: () => {
    const d = S.tmp.rp; const err = {}; if (d.issue.trim().length < 5) err.issue = 1; if (!d.name.trim()) err.name = 1; if (d.phone.replace(/\D/g, '').length < 7) err.phone = 1;
    d.err = err; if (Object.keys(err).length) { render(false); return; }
    if (requireAuth('rpSubmit')) return;
    const r = { id: 'RP-' + (S.counters.repair++), item: d.item, brand: d.brand, issue: d.issue, photos: d.photos.map(p => p.src), mode: d.mode, stage: 0, name: d.name, phone: d.phone, date: TODAY, owner: S.user.email };
    S.repairs.unshift(r); S.tmp.rp = null; replace('repair-done', r.id);
    setTimeout(() => push({ title: 'Repair request received', body: `${r.id} · ${r.item}. A technician will call you shortly.`, go: ['repair-track', r.id], icon: 'wrench', kind: 'repair' }), 1800);
  },
  repairTrack: el => { if (S.tab !== 'repairs') { open('repairs', ['repairs', { s: 'repair-track', p: el.dataset.v }]); } else go('repair-track', el.dataset.v); },
  advRepair: el => { const r = S.repairs.find(x => x.id === el.dataset.v); if (r.stage >= 4) return; r.stage++; render(false); push(repairPush(r)); },
  approveQuote: el => { const r = S.repairs.find(x => x.id === el.dataset.v); r.approved = true; render(false); toast('Quote approved'); },
  rentalPickFirst: () => A.rental({ dataset: { v: FL.rentals[0].id } }),
  rental: el => { const d = new Date(); S.tmp.cal = { tool: el.dataset.v, y: d.getFullYear(), m: d.getMonth(), from: null, to: null }; go('rental', el.dataset.v); },
  calNav: el => { const c = S.tmp.cal; c.m += Number(el.dataset.v); if (c.m < 0) { c.m = 11; c.y--; } if (c.m > 11) { c.m = 0; c.y++; } render(false); },
  calDay: el => {
    const c = S.tmp.cal, s = el.dataset.v;
    if (!c.from || (c.from && c.to) || s < c.from) { c.from = s; c.to = null; }
    else { let ok = true; for (let i = dayIdx(c.from); i <= dayIdx(s); i++) { if (busy(c.tool, ymd(new Date(i * 86400000 + 12 * 3600000)))) ok = false; } if (ok) c.to = s; else { c.from = s; c.to = null; toast('Those dates include a booked day'); } }
    render(false);
  },
  rentalNext: el => { const c = S.tmp.cal; if (!(c.from && c.to)) { if (c.from && !c.to) c.to = c.from; else { toast('Pick a start and end date'); return; } } S.tmp.rt = null; go('rental-new', el.dataset.v); },
  rtMode: el => { S.tmp.rt.mode = el.dataset.v; render(false); },
  rtSubmit: () => {
    const d = S.tmp.rt, c = S.tmp.cal; const err = {}; if (!d.name.trim()) err.name = 1; if (d.phone.replace(/\D/g, '').length < 7) err.phone = 1; d.err = err; if (Object.keys(err).length) { render(false); return; }
    if (requireAuth('rtSubmit')) return;
    const r = { id: 'RT-' + (S.counters.rental++), tool: c.tool, from: c.from, to: c.to, mode: d.mode, status: 0, name: d.name, phone: d.phone, date: TODAY, owner: S.user.email }; S.rentals.unshift(r); replace('rental-done', r.id);
    setTimeout(() => push({ title: 'Rental request received', body: `${rent(r.tool).name} · ${fd(r.from)}. We’ll confirm shortly.`, go: ['rental-req', r.id], icon: 'toolbox', kind: 'rental' }), 1800);
  },
  rentalRequests: () => go('rental-requests'),
  rentalReq: el => { if (S.tab !== 'rentals') open('rentals', ['rentals', { s: 'rental-req', p: el.dataset.v }]); else go('rental-req', el.dataset.v); },
  advRental: el => { const q = S.rentals.find(x => x.id === el.dataset.v); if (q.status >= 3) return; q.status++; render(false); push(rentalPush(q)); },
  payDeposit: () => toast('Deposit paid. Thank you!'),
  permits: () => go('permits'),
  permit: el => go('permit', el.dataset.v),
  quoteNew: el => { S.tmp.qt = null; go('quote-new', el.dataset.v); },
  qtQty: el => { const d = S.tmp.qt; d.qty = Math.max(1, Math.min(9, d.qty + Number(el.dataset.v))); render(false); },
  qtSubmit: () => {
    const d = S.tmp.qt; const err = {}; if (d.note.trim().length < 3) err.note = 1; if (!d.name.trim()) err.name = 1; if (d.phone.replace(/\D/g, '').length < 7) err.phone = 1; d.err = err; if (Object.keys(err).length) { render(false); return; }
    if (requireAuth('qtSubmit')) return;
    const q = { id: 'QT-' + (S.counters.quote++), item: d.item, qty: d.qty, note: d.note, status: 0, name: d.name, phone: d.phone, email: d.email, date: TODAY, docs: [], owner: S.user.email }; S.quotes.unshift(q); S.tmp.qt = null; replace('quote-done', q.id);
    setTimeout(() => push({ title: 'Quote request received', body: `${q.id} · ${perm(q.item).name}. We’ll reply within one business day.`, go: ['quote', q.id], icon: 'doc', kind: 'quote' }), 1800);
  },
  quote: el => { if (S.tab !== 'orders') { S.tmp.hub = 'quotes'; open('orders', ['orders', { s: 'quote', p: el.dataset.v }]); } else go('quote', el.dataset.v); },
  qtFile: el => { const q = S.quotes.find(x => x.id === el.dataset.v); if (el.files[0]) { q.docs.push(el.files[0].name); render(false); toast('Document uploaded (demo)'); } el.value = ''; },
  advQuote: el => { const q = S.quotes.find(x => x.id === el.dataset.v); if (q.status >= 4) return; q.status++; if (q.status === 3 && !q.docs.length) q.docs.push('permit-application.pdf'); render(false); push(quotePush(q)); },
  pref: el => { S.prefs[el.dataset.v] = !S.prefs[el.dataset.v]; render(false); },
  firePush: el => push(Object.assign({}, PUSHES[el.dataset.v])),
  notifOpen: el => { const n = S.notifs.find(x => String(x.id) === el.dataset.v); n.read = true; renderBar(); renderTabs(); if (n.go) openTarget(n.go); else render(false); },
  pushOpen: el => { $('#push').classList.remove('show'); const n = S.notifs.find(x => String(x.id) === el.dataset.v); if (n) { n.read = true; openTarget(n.go); } },
  bell: () => { go('notifs'); },
  guideToggle: () => $('#guide').classList.toggle('open'),
  mode: el => { setMode(el.dataset.v); },
  jump: el => jump(el.dataset.v),
  hl: () => { S.hl = !S.hl; document.body.classList.toggle('hl-soon', S.hl); buildGuide(); },
  resetDemo: () => { Object.assign(S, FL.seed(), { cart: [], tmp: {}, user: null, users: [Object.assign({}, DEMO)], stacks: { home: [{ s: 'home' }], shop: [{ s: 'shop' }], repairs: [{ s: 'repairs' }], rentals: [{ s: 'rentals' }], orders: [{ s: 'orders' }] }, tab: 'home' }); own(); closeLayer(); render(true); toast('Reset'); },
};
function orderPush(o) {
  const s = o.status; const t = o.type;
  const m = { 1: ['Payment confirmed', 'Thanks! We’re getting your order ready.'], 2: ['Order packed', `Order ${o.id} is packed and ready.`], 3: t === 'pickup' ? ['Ready for pickup', `Order ${o.id} is ready at the counter. Bring ID.`] : ['Out for delivery', `Order ${o.id} is on its way. Expect your driver today.`], 4: t === 'pickup' ? ['Order collected', 'Thanks for shopping with FL Home & Hardware.'] : ['Delivered', `Order ${o.id} was delivered. Enjoy!`] }[s];
  return { title: m[0], body: m[1], go: ['order', o.id], icon: s === 3 ? 'truck' : 'box', kind: 'order', owner: o.owner };
}
function repairPush(r) { const m = ['Repair request received', 'Item received in store', 'Quote ready to approve', 'Repair in progress', 'Your repair is ready'][r.stage]; return { title: m, body: `${r.id} · ${r.item}${r.stage === 4 ? '. Collect any time before 5 pm.' : ''}`, go: ['repair-track', r.id], icon: 'wrench', kind: 'repair', owner: r.owner }; }
function rentalPush(q) { const m = [null, ['Rental confirmed', `${rent(q.tool).name} is booked for ${fd(q.from)}. Bring ID and deposit.`], ['Tool handed over', 'Enjoy! Please return by ' + fd(q.to) + '.'], ['Rental returned', 'Thanks! Your deposit is being released.']][q.status]; return { title: m[0], body: m[1], go: ['rental-req', q.id], icon: 'toolbox', kind: 'rental', owner: q.owner }; }
function quotePush(q) { const m = [null, ['Your quote is ready', `${q.id} · ${perm(q.item).name}. See price and permit steps.`], ['Permit documents needed', 'Please upload your ID and permit forms.'], ['Permit approved', `${q.id} has been approved.`], ['Shipping with FL Logistic', 'Your item is on its way from the US.']][q.status]; return { title: m[0], body: m[1], go: ['quote', q.id], icon: 'doc', kind: 'quote', owner: q.owner }; }
FL.orderPush = orderPush; FL.repairPush = repairPush; FL.rentalPush = rentalPush; FL.quotePush = quotePush;

/* ---------- rendering ---------- */
function renderBar() {
  const st = S.stacks[S.tab]; const e = st[st.length - 1]; const root = st.length === 1; const bar = $('#appbar');
  const bell = `<button class="ib" data-a="bell" aria-label="Notifications">${ic('bell')}${unread() ? `<span class="dot">${unread()}</span>` : ''}</button>`;
  const cartB = `<button class="ib" data-a="cart" aria-label="Cart">${ic('cart')}${cartCount() ? `<span class="dot">${cartCount()}</span>` : ''}</button>`;
  const userB = `<button class="ib" data-a="account" aria-label="${S.user ? 'My account' : 'Sign in'}">${S.user ? `<span class="avatar">${esc(initials(S.user))}</span>` : ic('user')}</button>`;
  if (root) {
    const t = S.tab === 'home';
    bar.innerHTML = `<div class="brand" data-a="tab" data-v="home" role="button"><img src="img/logo-mark.jpg" alt="FL Home & Hardware logo">${t ? '<b>Home &amp;<br>Hardware</b>' : `<span class="ttl">${titleOf(e)}</span>`}</div>${t ? '' : `<button class="ib" data-a="searchOpen" aria-label="Search">${ic('search')}</button>`}${bell}${cartB}${userB}`;
  } else {
    bar.innerHTML = `<button class="ib" data-a="back" aria-label="Back">${ic('back')}</button><span class="ttl">${esc(titleOf(e))}</span>${e.s === 'search' ? '' : `<button class="ib" data-a="searchOpen" aria-label="Search">${ic('search')}</button>`}${cartB}`;
  }
}
function renderTabs() {
  const T = [['home', 'Home', 'home'], ['shop', 'Shop', 'bag'], ['repairs', 'Repairs', 'wrench'], ['rentals', 'Rentals', 'toolbox'], ['orders', 'Orders', 'box']];
  const active = mine(S.orders).filter(o => o.status < 4).length;
  $('#tabs').innerHTML = T.map(t => `<button class="${S.tab === t[0] ? 'on' : ''}" data-a="tab" data-v="${t[0]}" aria-label="${t[1]}">${ic(t[2])}<span>${t[1]}</span>${t[0] === 'orders' && active ? `<span class="dot">${active}</span>` : ''}</button>`).join('');
}
function syncAttrs(x, y) {
  for (const at of [...x.attributes]) if (!y.hasAttribute(at.name) && !(x.nodeName === 'IMG' && at.name === 'class')) x.removeAttribute(at.name);
  for (const at of [...y.attributes]) if (x.getAttribute(at.name) !== at.value && !(x.nodeName === 'IMG' && at.name === 'class')) x.setAttribute(at.name, at.value);
}
function morph(a, b) {
  const ac = [...a.childNodes], bc = [...b.childNodes];
  bc.forEach((y, i) => {
    const x = ac[i];
    if (!x) { a.appendChild(y); return; }
    if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); return; }
    if (x.nodeType !== 1) { if (x.data !== y.data) x.data = y.data; return; }
    if (x.nodeName === 'IMG' && x.getAttribute('src') !== y.getAttribute('src')) { a.replaceChild(y, x); return; }
    syncAttrs(x, y);
    if (x.nodeName === 'IMG') return;
    morph(x, y);
    const live = document.activeElement === x;
    if (x.nodeName === 'INPUT' && x.type !== 'file') { if (!live) { x.value = y.getAttribute('value') || ''; } x.checked = y.hasAttribute('checked'); }
    else if (x.nodeName === 'TEXTAREA' && !live) x.value = y.textContent;
    else if (x.nodeName === 'SELECT') { const i2 = [...y.options].findIndex(o => o.hasAttribute('selected')); if (i2 >= 0) x.selectedIndex = i2; }
  });
  while (a.childNodes.length > bc.length) a.removeChild(a.lastChild);
}
function setHTML(el, html) { const t = document.createElement(el.tagName); t.innerHTML = html; morph(el, t); }
function initLoops() {
  document.querySelectorAll('.hscroll[data-loop]').forEach(el => {
    if (el._loop) return; el._loop = true;
    const n = +el.dataset.loop, kids = el.children; if (!n || kids.length < n * 3) return;
    const setW = () => kids[n].offsetLeft - kids[0].offsetLeft;
    el.style.scrollBehavior = 'auto'; el.scrollLeft = setW();
    let t = 0;
    el.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const w = setW(); if (!w) return; if (el.scrollLeft < w * 0.5) el.scrollLeft += w; else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w; }, 90); }, { passive: true });
    // mouse drag (desktop preview); touch keeps native swipe
    let down = null, moved = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, l: el.scrollLeft }; moved = false; });
    window.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 4 && !moved) { moved = true; el.style.scrollSnapType = 'none'; } if (moved) el.scrollLeft = down.l - dx; });
    window.addEventListener('pointerup', () => { if (!down) return; down = null; if (moved) { el.style.scrollSnapType = ''; } });
    el.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  });
}
function render(toTop) {
  if (S.mode !== 'customer') return;
  const st = S.stacks[S.tab]; const e = st[st.length - 1]; const scr = $('#screen'); const y = scr.scrollTop;
  const fn = SC[e.s]; scr.style.scrollBehavior = 'auto';
  if (toTop) scr.innerHTML = fn ? fn(e.p) : ''; else setHTML(scr, fn ? fn(e.p) : '');
  scr.scrollTop = toTop ? 0 : y; scr.style.scrollBehavior = '';
  renderBar(); renderTabs();
  if (toTop) hideKb();
  if (S.anim) { swipe(S.anim); S.anim = null; }
  initLoops(); aiFab();
}

/* ---------- guide + modes ---------- */
const JUMPS = [
  ['Customer app', [
    ['Home', 'home'], ['Sign in / sign up', 'auth'], ['My account', 'account'], ['Categories', 'category'], ['Search', 'search'], ['Product page', 'product'], ['Cart', 'cart'], ['Checkout', 'checkout'], ['Delivery & pickup', 'delivery'], ['Order status', 'order'], ['Notifications', 'notifs']]],
  ['Repairs', [['Repair request + photos', 'repair-new'], ['Job tracking', 'repair-track', 1]]],
  ['Tool rentals', [['Tool list', 'rentals'], ['Dates & availability', 'rental', 1], ['Deposit & late fees', 'rental', 1], ['My requests', 'rental-requests']]],
  ['Permit items', [['Items & info', 'permits'], ['Quote request', 'quote-new'], ['Permit upload & approval', 'quote', 1]]],
];
function jump(k) {
  if (['order', 'repair-track', 'quote', 'rental-requests', 'checkout', 'notifs', 'account'].includes(k) && !S.user) S.user = { name: DEMO.name, email: DEMO.email, phone: DEMO.phone };
  S.mode = 'customer'; setMode('customer', true); closeLayer();
  const ensureCart = () => { if (!S.cart.length) S.cart.push({ id: 'p-drill', qty: 1, opt: null }, { id: 'a-fridge', qty: 1, opt: null }); };
  const calFor = id => { const d = new Date(); const from = ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 5)); const to = ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7)); S.tmp.cal = { tool: id, y: d.getFullYear(), m: d.getMonth(), from, to }; };
  switch (k) {
    case 'home': open('home', ['home']); break;
    case 'auth': S.user = null; S.tmp.au = null; S.tmp.after = null; open('home', ['home', 'auth']); break;
    case 'account': S.tmp.pf = null; open('home', ['home', 'account']); break;
    case 'category': S.tmp.sort = 'feat'; open('shop', ['shop', { s: 'category', p: 'building' }]); break;
    case 'search': S.tmp.q = 'tv'; open('shop', ['shop', 'search']); break;
    case 'product': S.tmp.qty = 1; S.tmp.opt = null; open('shop', ['shop', { s: 'product', p: 'e-tv65' }]); break;
    case 'cart': ensureCart(); S.tmp.cf = null; open('shop', ['shop', 'cart']); break;
    case 'checkout': ensureCart(); S.tmp.co = null; S.tmp.cf = null; co(); open('shop', ['shop', 'cart', 'checkout']); break;
    case 'delivery': open('shop', ['shop', 'delivery']); break;
    case 'order': open('orders', ['orders', { s: 'order', p: 'FL-1042' }]); break;
    case 'notifs': open('home', ['home', 'notifs']); break;
    case 'repair-new': newRp(); open('repairs', ['repairs', 'repair-new']); break;
    case 'repair-track': open('repairs', ['repairs', { s: 'repair-track', p: 'RP-2207' }]); break;
    case 'rentals': open('rentals', ['rentals']); break;
    case 'rental': calFor('r-pw'); open('rentals', ['rentals', { s: 'rental', p: 'r-pw' }]); setTimeout(() => { const s = $('#screen'); const el = [...s.querySelectorAll('.soon-box')][0]; el && el.scrollIntoView({ block: 'center' }); }, 30); break;
    case 'rental-requests': open('rentals', ['rentals', 'rental-requests']); break;
    case 'permits': open('shop', ['shop', 'permits']); break;
    case 'quote-new': S.tmp.qt = null; open('shop', ['shop', 'permits', { s: 'permit', p: 'x-ac' }, { s: 'quote-new', p: 'x-ac' }]); break;
    case 'quote': open('orders', ['orders', { s: 'quote', p: 'QT-4105' }]); S.tmp.hub = 'quotes'; break;
  }
  $('#guide').classList.remove('open');
}
function buildGuide() {
  const g = $('#guide');
  g.innerHTML = `<button class="g-close" data-a="guideToggle" aria-label="Close">×</button>
  <div class="g-logo"><img src="img/logo-mark.jpg" alt=""><div><h1>FL Home & Hardware</h1><div class="small mute">App preview</div></div></div>
  <p class="sub">Tap through every screen of the app.</p>
  <div class="seg"><button class="${S.mode === 'customer' ? 'on' : ''}" data-a="mode" data-v="customer">Customer app</button><button class="${S.mode === 'staff' ? 'on' : ''}" data-a="mode" data-v="staff">Store admin</button></div>
  ${JUMPS.map(sec => `<div class="g-sec">${sec[0]}</div><div class="g-list">${sec[1].map(j => `<button class="g-chip" data-a="jump" data-v="${j[1]}">${j[0]}</button>`).join('')}</div>`).join('')}
  <div class="g-sec">Store admin</div><div class="g-list">${[['Products', 'products'], ['Orders', 'orders'], ['Repair requests', 'repairs'], ['Rental requests', 'rentals'], ['Permit approvals', 'permits', 1], ['Stock & POS sync', 'sync', 1]].map(j => `<button class="g-chip" data-a="staffGo" data-v="${j[1]}">${j[0]}</button>`).join('')}</div>
  <div class="g-sec">Push notification preview</div><div class="g-push">${[['order', 'truck'], ['repair', 'wrench'], ['rental', 'toolbox'], ['quote', 'doc'], ['permit', 'shield']].map(k => `<button data-a="guidePush" data-v="${k[0]}">${ic(k[1], 'width:18px;height:18px;color:var(--blue)')}${PUSHES[k[0]].title}</button>`).join('')}</div>
  <div class="g-list" style="margin-top:12px"><button class="g-chip" data-a="resetDemo">Reset demo data</button></div>`;
}
function buildGuideState() { /* guide is static except the mode/hl toggles */ }
A.guidePush = el => { if (S.mode !== 'customer') setMode('customer'); push(Object.assign({}, PUSHES[el.dataset.v])); $('#guide').classList.remove('open'); };
A.staffGo = el => { S.staff.view = el.dataset.v; setMode('staff'); $('#guide').classList.remove('open'); };

function setMode(m, quiet) {
  if (m !== 'customer' && typeof AI !== 'undefined' && AI.open) aiClose();
  S.mode = m; $('#phone').hidden = m !== 'customer'; $('#staff').hidden = m !== 'staff';
  if (m === 'customer') render(false); else FL.staffUpdate && FL.staffUpdate();
  buildGuide(); aiFab();
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const fn = A[el.dataset.a] || (FL.staffActions && FL.staffActions[el.dataset.a]);
  if (fn) { e.preventDefault(); fn(el, e); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[role=button][data-a]')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('change', e => {
  const t = e.target; if (t.dataset && t.dataset.change) { const fn = A[t.dataset.change] || (FL.staffActions && FL.staffActions[t.dataset.change]); fn && fn(t, e); }
  else if (t.dataset && t.dataset.sbind) { FL.staffActions.sbind(t); }
});
document.addEventListener('input', e => {
  const t = e.target; if (!t.dataset) return;
  if (t.dataset.input === 'sb') { S.tmp.q = t.value; if (t.dataset.sug) { const s = document.getElementById(t.dataset.sug); if (s) setHTML(s, suggestHTML(t.value)); } else { const r = $('#results'); if (r) setHTML(r, searchResults(t.value)); } return; }
  if (t.dataset.sinput) { FL.staffActions.sinput(t); return; }
  if (t.dataset.bind) {
    let v = t.value;
    if (t.dataset.bind === 'tmp.co.card') { v = v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); t.value = v; }
    if (t.dataset.bind === 'tmp.co.exp') { v = v.replace(/[^\d]/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); t.value = v; }
    setBind(t.dataset.bind, v);
  }
});

document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.input === 'sb') { e.preventDefault(); A.runSearch(); } });

/* ---------- on-screen keyboard (desktop preview; real devices use their own) ---------- */
const COARSE = window.matchMedia && matchMedia('(pointer:coarse)').matches;
let kbTarget = null;
const SKEL = `<div class="sk-wrap"><div class="sk" style="height:300px;border-radius:0"></div><div class="pad gap12"><div class="sk" style="height:22px;width:48%"></div><div class="sk-row"><div class="sk" style="height:190px"></div><div class="sk" style="height:190px"></div></div><div class="sk" style="height:22px;width:36%"></div><div class="sk" style="height:72px"></div><div class="sk" style="height:72px"></div></div></div>`;
const SKRES = `<div class="pad gap12 sk-wrap"><div class="sk" style="height:22px;width:40%"></div><div class="sk-row"><div class="sk" style="height:200px"></div><div class="sk" style="height:200px"></div></div></div>`;
function boot() { $('#screen').innerHTML = SKEL; setTimeout(() => render(true), 650); }
function buildKb() {
  const rows = ['1234567890', 'qwertyuiop', 'asdfghjkl'];
  const key = (k, cls, lbl) => `<button class="k ${cls || ''}" data-k="${k}" tabindex="-1">${lbl || k}</button>`;
  $('#kb').innerHTML = rows.map(r => `<div class="kr">${r.split('').map(c => key(c)).join('')}</div>`).join('')
    + `<div class="kr">${'zxcvbnm'.split('').map(c => key(c)).join('')}${key('back', 'fn', '⌫')}</div><div class="kr">${key('.', 'fn')}${key('space', 'sp', 'space')}${key('go', 'go', 'search')}</div>`;
  $('#kb').addEventListener('mousedown', e => e.preventDefault());
  $('#kb').addEventListener('click', e => {
    const b = e.target.closest('.k'); if (!b || !kbTarget) return; const k = b.dataset.k; const t = kbTarget;
    if (k === 'go') { if (t.dataset.input === 'ai') A.aiSend(); else A.runSearch(); return; }
    t.value = k === 'back' ? t.value.slice(0, -1) : k === 'space' ? t.value + ' ' : t.value + k;
    t.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
function showKb(t) { if (COARSE) return; kbTarget = t; $('#kb').classList.add('show'); $('#phone').classList.add('kb-open'); setTimeout(() => t.scrollIntoView({ block: 'nearest' }), 30); }
function hideKb() { $('#kb').classList.remove('show'); $('#phone').classList.remove('kb-open'); kbTarget = null; }
document.addEventListener('focusin', e => { if (e.target.dataset && (e.target.dataset.input === 'sb' || e.target.dataset.input === 'ai')) showKb(e.target); });
document.addEventListener('focusout', e => { if (e.target.dataset && (e.target.dataset.input === 'sb' || e.target.dataset.input === 'ai')) setTimeout(() => { const f = document.activeElement; if (!(f && f.dataset && (f.dataset.input === 'sb' || f.dataset.input === 'ai'))) hideKb(); }, 120); });
document.addEventListener('click', e => { if (!e.target.closest('#kb') && !e.target.closest('.search') && !e.target.closest('.ai-bar') && e.target.id !== 'ai' && $('#kb').classList.contains('show')) hideKb(); });

/* image skeletons: images pulse until loaded, then fade in */
function markImg(im) { if (im.classList.contains('ok')) return; if (im.complete && im.naturalWidth) im.classList.add('ok'); else if (im.complete) im.classList.add('ok'); }
document.addEventListener('load', e => { if (e.target.tagName === 'IMG') e.target.classList.add('ok', 'fade'); }, true);
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.classList.add('ok'); }, true);
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.tagName === 'IMG') markImg(n); else n.querySelectorAll && n.querySelectorAll('img').forEach(markImg); } }))).observe(document.body, { childList: true, subtree: true });
document.querySelectorAll('img').forEach(markImg);

/* ---------- FL Assistant (text + voice) ---------- */
Object.assign(P, {
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0"/><path d="M12 18v3"/>',
  send: '<path d="M4 12l16-8-6 17-3-7-7-2z"/>',
  speaker: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7"/><path d="M19 6a8.5 8.5 0 010 12"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6"/><path d="M22 9l-5 6"/>',
  refresh: '<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',
});
const robot = c => `<svg class="robot${c ? ' ' + c : ''}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="21" y="52" width="22" height="9" rx="4.5" fill="#016BC0"/><rect x="8" y="33" width="7" height="13" rx="3.5" fill="#016BC0"/><rect x="49" y="33" width="7" height="13" rx="3.5" fill="#016BC0"/><rect x="13" y="22" width="38" height="32" rx="12" fill="#fff" stroke="#C3C7CD" stroke-width="1.5"/><path d="M19 49c6 2.5 20 2.5 26 0" stroke="#E6E8EB" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="18" y="29" width="28" height="19" rx="9.5" fill="#141412"/><g class="rb-eyes"><ellipse cx="26" cy="37.5" rx="3.2" ry="4.2" fill="#6FD0FF"/><ellipse cx="38" cy="37.5" rx="3.2" ry="4.2" fill="#6FD0FF"/></g><path class="rb-mouth" d="M28.5 43.6q3.5 3 7 0" stroke="#6FD0FF" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M16 24c0-9.5 7-15.5 16-15.5S48 14.500 48 24z" fill="#F80208"/><rect x="29.500" y="8.500" width="5" height="13" rx="2.500" fill="#fff" opacity=".92"/><rect x="11.500" y="21.500" width="41" height="5.500" rx="2.750" fill="#D10007"/><path d="M21 15c2-2.500 5-4 8-4.300" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`;
const AI = { open: false, msgs: [], busy: false, speak: false, voice: false, rec: null, sim: null };
const AI_CHIPS = ['Find a product', 'Rent a tool', 'Book a repair', 'Restricted items', 'Opening hours', 'Delivery fees', 'Track my order'];
const AI_SAMPLES = ['Do you have a pressure washer to rent?', 'What time do you open?', 'How much is delivery to Montego Bay?', 'I need a drill for a small job'];
const STORE_PHONE = '(876) 555-0100';

function storeOpen() {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Jamaica', weekday: 'short', hour: 'numeric', hour12: false, minute: 'numeric' }).formatToParts(new Date());
  const g = t => p.find(x => x.type === t).value; const d = g('weekday'), h = +g('hour') % 24 + (+g('minute')) / 60;
  const open = d !== 'Sun' && h >= 9 && h < 17;
  return { open, d, h };
}
function hoursText() {
  const s = storeOpen();
  const now = s.open ? 'We’re open right now and close at 5 pm today.' : (s.d === 'Sat' && s.h >= 17) || s.d === 'Sun' ? 'We’re closed right now and reopen Monday at 9 am.' : s.h < 9 ? 'We’re closed right now and open at 9 am today.' : 'We’re closed for the day and reopen tomorrow at 9 am.';
  return `Our hours are Monday to Saturday, 9 am to 5 pm, and we’re closed on Sundays. ${now}`;
}
function aiBuild() {
  $('#ai').innerHTML = `<div class="ai-head"><span class="ai-av">${robot()}</span><div class="grow"><b>FL Assistant</b><small><i class="ai-dot"></i>Online · text or voice</small></div>
    <button class="ib" data-a="aiSpeak" aria-label="Read replies aloud" aria-pressed="false" id="aispk">${ic('mute')}</button><button class="ib" data-a="aiReset" aria-label="New chat">${ic('refresh')}</button><button class="ib" data-a="aiClose" aria-label="Close">${ic('close')}</button></div>
  <div class="ai-body" id="aibody"></div><div class="ai-chips" id="aichips"></div>
  <form class="ai-bar" id="aibar" autocomplete="off"><input id="aiq" data-input="ai" placeholder="Ask me anything…" enterkeyhint="send" aria-label="Message FL Assistant"><button type="button" class="ai-mic" data-a="aiMic" aria-label="Speak">${ic('mic')}</button><button type="submit" class="ai-send" aria-label="Send">${ic('send')}</button></form>
  <div class="ai-voice" id="aivoice" hidden><div class="ai-orb"><i></i><i></i><i></i><span>${robot('listen')}</span></div><b id="aivs">Listening…</b><p id="aivt" class="ai-vt">Go ahead, I’m listening.</p>
    <div class="ai-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ai-vb"><button class="btn out" data-a="aiVoiceCancel">Cancel</button><button class="btn red" data-a="aiVoiceSend">Send</button></div></div>`;
  $('#aifab').innerHTML = robot('float') + '<span>Ask</span>';
  $('#aibar').addEventListener('submit', e => { e.preventDefault(); A.aiSend(); });
}
function aiMsgHTML(m) {
  if (m.r === 'u') return `<div class="m u"><div class="bub">${esc(m.t)}</div></div>`;
  return `<div class="m a"><span class="ai-av sm">${robot()}</span><div class="bub">${m.h || esc(m.t)}${m.cards ? `<div class="ai-cards">${m.cards}</div>` : ''}${m.acts ? `<div class="ai-acts">${m.acts.map(a => `<button class="${a[3] || 'ai-act'}" data-a="${a[1]}" data-v="${esc(a[2] == null ? '' : a[2])}">${esc(a[0])}</button>`).join('')}</div>` : ''}</div></div>`;
}
function aiPaint() {
  const b = $('#aibody'); if (!b) return;
  b.innerHTML = (AI.msgs.length <= 1 ? `<div class="ai-hero">${robot('big float')}<b>FL Assistant</b><small>Your Home &amp; Hardware helper</small></div>` : '') + AI.msgs.map(aiMsgHTML).join('') + (AI.busy ? `<div class="m a"><span class="ai-av sm">${robot('think')}</span><div class="bub typing"><i></i><i></i><i></i></div></div>` : '');
  b.scrollTop = b.scrollHeight;
  $('#aispk').innerHTML = ic(AI.speak ? 'speaker' : 'mute'); $('#aispk').setAttribute('aria-pressed', AI.speak);
}
function aiGreeting() {
  const n = S.user ? ` ${first()}` : '';
  AI.msgs = [{ r: 'a', t: '', h: `Hi${esc(n)}! I’m the FL assistant. I can help you find products, book a repair, rent a tool, check delivery fees or track an order. You can type or tap the mic and talk to me.` }];
}
function aiChips() {
  $('#aichips').innerHTML = AI_CHIPS.map(c => `<button class="ai-chip" data-a="aiAsk" data-v="${esc(c)}">${esc(c)}</button>`).join('');
}
function aiOpen() {
  if (!AI.msgs.length) aiGreeting();
  AI.open = true; const el = $('#ai'); el.hidden = false; void el.offsetWidth; el.classList.add('show'); $('#aifab').hidden = true;
  aiPaint(); aiChips();
}
function aiClose() { AI.open = false; aiStopVoice(true); const el = $('#ai'); el.classList.remove('show'); hideKb(); setTimeout(() => { if (!AI.open) el.hidden = true; }, 300); aiFab(); if (window.speechSynthesis) speechSynthesis.cancel(); }
function aiFab() { const f = $('#aifab'); if (!f) return; f.hidden = AI.open || S.mode !== 'customer' || !!$('#screen .stickybar') || (cur().s === 'auth'); }

const STOP = /\b(do you (have|sell|stock)|have you got|i (need|want|am looking for|'m looking for|would like)|looking for|show me|find me|find|search for|can i (get|buy|see)|how much (is|are|for)|price of|prices for|a|an|the|some|any|please|for|to|of|me|got)\b/g;
const ZONEHINT = [[/montego|mobay|st\.? james|savanna|sav-la|st\.? elizabeth|black river/, 'stj'], [/westmoreland|hanover|lucea|sav/, 'wes'], [/negril|green island|whitehall|orange bay/, 'neg'], [/kingston|st\.? andrew|spanish town|portmore|mandeville|ocho rios|clarendon|st\.? ann|other/, 'far']];
function aiCards(list) {
  return list.map(x => `<button class="ai-card" data-a="${x.a}" data-v="${x.id}"><img src="img/${x.img}.jpg" alt=""><span class="grow"><b>${esc(x.name)}</b><small>${x.sub}</small></span>${ic('chev', 'width:16px;height:16px')}</button>`).join('');
}
function aiThink(q) {
  const t = q.toLowerCase().trim(); const sig = S.user ? first() : '';
  const R = (text, o) => Object.assign({ t: text, h: esc(text) }, o || {});
  if (/^(hi|hello|hey|yo|good (morning|afternoon|evening)|wah gwan|greetings)\b/.test(t)) return R(`Hello${sig ? ' ' + sig : ''}! What can I help you with today?`);
  if (/\b(thanks|thank you|cheers|nuh problem|appreciate)\b/.test(t)) return R('You’re welcome! Anything else I can help with?');
  if (/\b(bye|goodbye|see you|that.s all)\b/.test(t)) return R('Take care! I’m here whenever you need me.');
  if (/\b(hours?|open|close|closing|closed|time)\b/.test(t) && !/rent|repair|order/.test(t)) return R(hoursText(), { acts: [['Delivery & pickup', 'delivery']] });
  if (/\b(where|address|located|location|directions|find you|store)\b/.test(t) && !/order|my /.test(t)) return R('We’re based in Negril, Westmoreland. You can pick up orders in store, Monday to Saturday, 9 am to 5 pm.', { acts: [['Delivery & pickup', 'delivery']] });
  if (/\b(deliver|delivery|shipping|ship|fee|pickup|pick up|collect)\b/.test(t)) {
    const hit = ZONEHINT.find(z => z[0].test(t)); const lines = FL.zones.filter(z => z.id !== 'pickup');
    if (hit) { const z = zone(hit[1]); return R(`Delivery to ${z.name} is ${fmt(z.fee)} and usually arrives ${z.eta.toLowerCase()}. Large items like fridges add ${fmt(FL.largeSurcharge)} each. Pickup in Negril is free.`, { acts: [['See all delivery areas', 'delivery']] }); }
    return R(`Pickup in Negril is free and ready in about 2 hours. Delivery starts at ${fmt(lines[0].fee)} within Negril: ${lines.map(z => `${z.name} ${fmt(z.fee)}`).join(' · ')}. Large items add ${fmt(FL.largeSurcharge)} each.`, { acts: [['Delivery details', 'delivery']] });
  }
  if (/\b(order|track|parcel|package|status)\b|where.?s my/.test(t)) {
    if (!S.user) return R('I can look that up once you’re signed in.', { acts: [['Sign in', 'authOpen', 'in', 'ai-act primary']] });
    const o = mine(S.orders)[0]; if (!o) return R('You don’t have any orders yet. Want to browse the shop?', { acts: [['Open shop', 'tab', 'shop']] });
    return R(`Your latest order ${o.id} is “${statusLabel(o)}”. ${o.type === 'pickup' ? 'We’ll message you when it’s ready.' : 'We’ll send a notification as it moves along.'}`, { acts: [['View order', 'order', o.id, 'ai-act primary'], ['All orders', 'tab', 'orders']] });
  }
  if (/\b(permit|import|restricted|licen[cs]e|customs|prohibit)/.test(t) || /\b(solar|generator|air.?con|a\/?c|ac unit)\b/.test(t) && /permit|import|quote/.test(t)) return R('Some items, like air conditioners, generators and solar batteries, need an import permit. We handle all the permit paperwork for you. Just request a quote and we’ll reply with your price and the permit steps.', { cards: aiCards(FL.permits.slice(0, 3).map(x => ({ a: 'permit', id: x.id, img: x.img, name: x.name, sub: 'Quote only' }))), acts: [['Restricted items', 'permits', '', 'ai-act primary']] });
  if (/\b(repair|fix|broken|not working|won.?t (turn|start|work)|leak|cracked|service)\b/.test(t)) return R('We repair fridges, TVs, washers, small appliances and power tools. Send a few photos and a short description, and a technician will review it and call you. You can drop the item off or ask about pickup.', { acts: [['Start a repair request', 'repairNew', '', 'ai-act primary'], ['How repairs work', 'tab', 'repairs']] });
  if (/\b(rent|rental|hire|borrow|by the day|per day)\b/.test(t)) {
    const q2 = t.replace(/\b(rent|rental|hire|borrow|a|an|the|to|for|do you|have|any|tools?|can i|i want|i need|by the day|per day)\b/g, ' ').replace(/\s+/g, ' ').trim();
    let rs = q2 ? searchMatch(q2).rs : []; if (!rs.length) rs = FL.rentals.slice(0, 3);
    return R(rs.length && q2 && searchMatch(q2).rs.length ? `Yes, you can rent ${rs.length === 1 ? 'this' : 'these'} by the day:` : 'Here are some popular tools you can rent by the day:', { cards: aiCards(rs.slice(0, 3).map(r => ({ a: 'rental', id: r.id, img: r.img, name: r.name, sub: `${fmt(r.rate)}/day · ${fmt(r.deposit)} deposit` }))), acts: [['See all rentals', 'tab', 'rentals']] });
  }
  if (/\b(pay|payment|card|visa|mastercard|cash|checkout)\b/.test(t)) return R('You can pay securely by card at checkout, or pay in store when you pick up. Rental deposits are collected at pickup.', { acts: [['Go to cart', 'cart']] });
  if (/\b(sign ?in|log ?in|account|password|register|sign ?up)\b/.test(t)) return R(S.user ? `You’re signed in as ${S.user.email}. You can update your details in your account.` : 'You can create an account in under a minute to track orders, repairs and rentals.', { acts: S.user ? [['My account', 'account']] : [['Sign in', 'authOpen', 'in', 'ai-act primary'], ['Create account', 'authOpen', 'up']] });
  if (/\b(human|person|agent|call|phone|speak to|talk to|staff|contact|whatsapp)\b/.test(t)) return R(`You can call the store on ${STORE_PHONE}, Monday to Saturday, 9 am to 5 pm. I’m also happy to keep helping here.`);
  if (/^(find a product|browse|shop|products?)$/.test(t)) return R('What are you looking for? Try “drill”, “TV”, “paint” or “pressure washer”, or browse a department.', { acts: [['Open shop', 'tab', 'shop', 'ai-act primary']] });
  // product search
  const term = t.replace(STOP, ' ').replace(/[?.!,]/g, ' ').replace(/\s+/g, ' ').trim();
  if (term.length > 1) {
    const m = searchMatch(term);
    const tot = m.ps.length + m.rs.length + m.xs.length;
    if (tot) {
      const cards = [...m.ps.slice(0, 3).map(p => ({ a: 'product', id: p.id, img: p.img, name: p.name, sub: fmt(p.price) + (p.stock === 0 ? ' · sold out' : '') })), ...m.rs.slice(0, 1).map(r => ({ a: 'rental', id: r.id, img: r.img, name: r.name, sub: 'For rent · ' + fmt(r.rate) + '/day' })), ...m.xs.slice(0, 1).map(x => ({ a: 'permit', id: x.id, img: x.img, name: x.name, sub: 'Quote only' }))].slice(0, 4);
      return R(`I found ${tot} match${tot > 1 ? 'es' : ''} for “${term}”. Here ${cards.length > 1 ? 'are the top ones' : 'is the best one'}:`, { cards: aiCards(cards), acts: [[`See all results`, 'aiSearch', term, 'ai-act primary']] });
    }
    return R(`I couldn’t find “${term}” in the store right now. We can often source items for you, so you can request a quote or call us on ${STORE_PHONE}.`, { acts: [['Request a quote', 'permits'], ['Browse shop', 'tab', 'shop']] });
  }
  return R('I can help with products, repairs, tool rentals, restricted items, delivery and your orders. What would you like to do?');
}
function aiReplyAloud(text) {
  if (!AI.speak || !window.speechSynthesis) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.rate = 1.02; speechSynthesis.speak(u); } catch (e) { }
}
function aiSend(text, fromVoice) {
  text = (text || '').trim(); if (!text || AI.busy) return;
  AI.msgs.push({ r: 'u', t: text }); AI.busy = true; aiPaint(); $('#ai .ai-head .robot').classList.add('think');
  const wait = 650 + Math.min(900, text.length * 14);
  setTimeout(() => { const r = aiThink(text); AI.msgs.push(Object.assign({ r: 'a' }, r)); AI.busy = false; if (AI.open) { aiPaint(); $('#ai .ai-head .robot').classList.remove('think'); } if (fromVoice) { const was = AI.speak; AI.speak = true; aiReplyAloud(r.t); AI.speak = was; } else aiReplyAloud(r.t); }, wait);
}
/* voice: real speech recognition where available, guided demo otherwise */
function aiStartVoice() {
  if (AI.busy) return; AI.voice = true; hideKb(); const v = $('#aivoice'); v.hidden = false; void v.offsetWidth; v.classList.add('show');
  $('#aivs').textContent = 'Listening…'; $('#aivt').textContent = 'Go ahead, I’m listening.'; AI.heard = '';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let started = false;
  if (SR && !window.__noSR) {
    try {
      const r = new SR(); r.lang = 'en-US'; r.interimResults = true; r.continuous = false; AI.rec = r;
      r.onresult = e => { let s = ''; for (const x of e.results) s += x[0].transcript; AI.heard = s; $('#aivt').textContent = s; if (e.results[e.results.length - 1].isFinal) setTimeout(() => AI.voice && aiVoiceSend(), 350); };
      r.onerror = () => { if (AI.voice && !AI.heard) aiSimVoice(); };
      r.onend = () => { if (AI.voice && AI.heard) aiVoiceSend(); else if (AI.voice && !AI.sim) aiSimVoice(); };
      r.onaudiostart = () => clearTimeout(AI.vt);
      clearTimeout(AI.vt); AI.vt = setTimeout(() => { if (AI.voice && !AI.heard) { try { r.onend = r.onerror = null; r.abort(); } catch (e) { } AI.rec = null; aiSimVoice(); } }, 3500);
      r.start(); started = true;
    } catch (e) { started = false; }
  }
  if (!started) aiSimVoice();
}
function aiSimVoice() {
  if (AI.sim || !AI.voice) return; const phrase = AI_SAMPLES[(AI.sampleI = ((AI.sampleI || 0) + 1) % AI_SAMPLES.length)]; const words = phrase.split(' '); let i = 0;
  AI.sim = setInterval(() => { if (!AI.voice) { clearInterval(AI.sim); AI.sim = null; return; } i++; AI.heard = words.slice(0, i).join(' '); $('#aivt').textContent = AI.heard; if (i >= words.length) { clearInterval(AI.sim); AI.sim = null; $('#aivs').textContent = 'Got it'; setTimeout(() => AI.voice && aiVoiceSend(), 650); } }, 230);
}
function aiStopVoice(quiet) {
  AI.voice = false; clearTimeout(AI.vt); if (AI.sim) { clearInterval(AI.sim); AI.sim = null; }
  if (AI.rec) { try { AI.rec.onend = AI.rec.onerror = null; AI.rec.stop(); } catch (e) { } AI.rec = null; }
  const v = $('#aivoice'); if (v) { v.classList.remove('show'); setTimeout(() => { if (!AI.voice) v.hidden = true; }, 220); }
}
function aiVoiceSend() { const t = AI.heard; aiStopVoice(); if (t && t.trim()) aiSend(t, true); }
Object.assign(A, {
  aiOpen: () => aiOpen(), aiClose: () => aiClose(),
  aiSend: () => { const i = $('#aiq'); const v = i.value; i.value = ''; hideKb(); i.blur(); aiSend(v); },
  aiAsk: el => aiSend(el.dataset.v),
  aiMic: () => aiStartVoice(), aiVoiceCancel: () => aiStopVoice(), aiVoiceSend: () => { if (AI.heard && AI.heard.trim()) aiVoiceSend(); else aiStopVoice(); },
  aiSpeak: () => { AI.speak = !AI.speak; if (!AI.speak && window.speechSynthesis) speechSynthesis.cancel(); aiPaint(); toast(AI.speak ? 'Replies will be read aloud' : 'Read aloud is off'); },
  aiReset: () => { aiStopVoice(true); AI.busy = false; aiGreeting(); aiPaint(); },
  aiSearch: el => { S.tmp.q = el.dataset.v; A.runSearch({ dataset: { q: el.dataset.v } }); },
});
// actions tapped inside the assistant close it first so the screen behind is visible
document.addEventListener('click', e => { const b = e.target.closest('#ai [data-a]'); if (!b) return; const n = b.dataset.a; if (!/^ai(Open|Send|Ask|Mic|Voice|Speak|Reset|Close)/.test(n) && A[n]) { AI.open = false; $('#ai').classList.remove('show'); setTimeout(() => { if (!AI.open) $('#ai').hidden = true; }, 300); aiStopVoice(true); aiFab(); } }, true);

/* ---------- boot ---------- */
FL.api = { S, ic, esc, fmt, fd, fdl, prod, rent, perm, zone, push, pushCard, SOON, toast, render, TODAY, orderTotal, statusLabel, busy, ymd, dayIdx, EST };
FL.makeStaff && FL.makeStaff(FL.api);
buildKb(); aiBuild(); buildGuide(); applyTheme(); boot();
// splash
(function () {
  const sp = document.createElement('div'); sp.style.cssText = 'position:absolute;inset:0;background:#141412;z-index:90;display:grid;place-items:center;transition:opacity .5s .9s;border-radius:inherit';
  sp.innerHTML = '<img src="img/logo-dark.jpg" alt="" style="width:62%;max-width:260px">';
  $('#phone').appendChild(sp); requestAnimationFrame(() => { sp.style.opacity = 0; setTimeout(() => sp.remove(), 1600); });
})();
})();
