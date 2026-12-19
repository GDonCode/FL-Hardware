/* FL Home & Hardware – staff view for the mockup */
window.FL = window.FL || {};
FL.makeStaff = function (api) {
  'use strict';
  const { S, ic, esc, fmt, fd, fdl, prod, rent, perm, SOON, pushCard } = api;
  const root = document.getElementById('staff');
  S.sync = S.sync || { last: '4 min ago', syncing: false, rows: FL.staffSync.map(r => Object.assign({}, r)), opts: { stock: true, sales: true, prices: false }, log: ['Stock sync · 6 SKUs checked · 3 mismatches', 'Sales sync · 12 POS sales imported', 'Connection check · OK'] };
  const NAV = [
    ['dashboard', 'Dashboard', 'dash'], ['products', 'Products', 'list'], ['orders', 'Orders', 'box'], ['repairs', 'Repair requests', 'wrench'],
    ['rentals', 'Rental requests', 'toolbox'], ['verifs', 'ID verifications', 'idcard'], ['projects', 'Turnkey projects', 'project'], ['permits', 'Permit approvals', 'shield', 1], ['delivery', 'Delivery & pickup', 'truck', 1], ['sync', 'Stock & POS sync', 'sync', 1],
  ];
  const TITLE = { dashboard: 'Dashboard', products: 'Products', orders: 'Orders', repairs: 'Repair requests', rentals: 'Rental requests', verifs: 'ID verifications', projects: 'Turnkey projects', permits: 'Permit approvals', delivery: 'Delivery & pickup', sync: 'Stock & POS sync' };
  const sel = (opts, val, attrs) => `<select class="sel-s" ${attrs}>${opts.map((o, i) => `<option value="${i}"${i === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  const count = { orders: () => S.orders.filter(o => o.status < 2).length, repairs: () => S.repairs.filter(r => r.stage < 4).length, rentals: () => S.rentals.filter(r => r.status === 0).length, verifs: () => S.verifs.filter(v => v.status === 'pending').length, projects: () => S.projects.filter(p => p.stage < 2).length, permits: () => S.quotes.filter(q => q.status < 3).length };
  let msgT;
  const msg = t => { S.staff.msg = t; update(); clearTimeout(msgT); msgT = setTimeout(() => { S.staff.msg = null; update(); }, 2600); };

  function lastPush() {
    const n = S.staff.last; if (!n) return '';
    return `<div class="panel"><div class="ph2">${ic('bell', 'width:18px;height:18px;color:var(--blue)')} Push notification sent to customer <span class="tag v1" style="margin-left:auto">Preview</span></div><div class="pb2"><div class="pushprev">${pushCard(n)}</div><div class="row" style="margin-top:10px"><button class="wpbtn sec2" data-a="sViewPhone">View on phone</button><button class="wpbtn sec2" data-a="sDismissPush">Dismiss</button></div></div></div>`;
  }
  const soonBanner = (t, d) => '';
  const _unusedBanner = (t, d) => `<div class="soon-box" style="margin-bottom:16px"><div class="sb-h">${t} ${SOON}</div><span class="small">${d}</span></div>`;

  /* ---- views ---- */
  const V = {};
  V.dashboard = () => {
    const low = FL.products.filter(p => p.stock <= 5).length;
    const act = [];
    S.orders.forEach(o => act.push({ d: o.date, t: `Order ${o.id} · ${esc(o.name)}`, s: api.statusLabel(o), v: 'orders', i: 'box' }));
    S.repairs.forEach(r => act.push({ d: r.date, t: `Repair ${r.id} · ${esc(r.item)}`, s: FL.repairStages[r.stage], v: 'repairs', i: 'wrench' }));
    S.rentals.forEach(r => act.push({ d: r.date, t: `Rental ${r.id} · ${esc(rent(r.tool).name)}`, s: FL.rentalStatus[r.status], v: 'rentals', i: 'toolbox' }));
    S.quotes.forEach(q => act.push({ d: q.date, t: `Quote ${q.id} · ${esc(perm(q.item).name)}`, s: FL.quoteStatus[q.status], v: 'permits', i: 'shield' }));
    S.verifs.forEach(v => act.push({ d: v.date, t: `ID check ${v.id} · ${esc(v.name)}`, s: v.status, v: 'verifs', i: 'idcard' }));
    S.projects.forEach(p => act.push({ d: p.date, t: `Project ${p.id} · ${esc(p.type)}`, s: FL.projectStages[p.stage], v: 'projects', i: 'project' }));
    act.sort((a, b) => b.d.localeCompare(a.d));
    const mism = S.sync.rows.filter(r => r.online !== r.pos).length;
    return `${lastPush()}<div class="kpis">
      <button class="kpi" data-a="sNav" data-v="orders"><b>${count.orders()}</b><span>New orders to pack</span></button>
      <button class="kpi r" data-a="sNav" data-v="repairs"><b>${count.repairs()}</b><span>Open repair requests</span></button>
      <button class="kpi k" data-a="sNav" data-v="rentals"><b>${count.rentals()}</b><span>Rentals awaiting confirm</span></button>
      <button class="kpi" data-a="sNav" data-v="verifs"><b>${count.verifs()}</b><span>IDs to verify</span></button>
      <button class="kpi k" data-a="sNav" data-v="projects"><b>${count.projects()}</b><span>New turnkey projects</span></button>
      <button class="kpi y" data-a="sNav" data-v="permits"><b>${count.permits()}</b><span>Permit quotes open ${SOON}</span></button>
      <button class="kpi r" data-a="sNav" data-v="products"><b>${low}</b><span>Low / out of stock</span></button></div>
    <div class="panel"><div class="ph2">Recent activity</div><div>${act.slice(0, 7).map(a => `<button class="row" style="width:100%;padding:11px 14px;border-bottom:1px solid #f0f0f1;text-align:left" data-a="sNav" data-v="${a.v}">${ic(a.i, 'width:20px;height:20px;color:var(--blue)')}<span class="grow"><b style="color:var(--ink)">${a.t}</b><div class="small mute">${fdl(a.d)}</div></span><span class="badge">${esc(a.s)}</span></button>`).join('')}</div></div>
    <div class="panel"><div class="ph2">${ic('sync', 'width:18px;height:18px')} Stock & POS sync ${SOON}</div><div class="pb2 row"><span><span class="${mism ? 'warn-dot' : 'ok-dot'}"></span><b>${mism ? mism + ' mismatches' : 'In sync'}</b> · last sync ${S.sync.last}</span><button class="wpbtn sec2" style="margin-left:auto" data-a="sNav" data-v="sync">Open</button></div></div>
    `;
  };

  V.products = () => {
    const q = (S.staff.pq || '').toLowerCase(), c = S.staff.pcat;
    const list = FL.products.filter(p => (c === 'all' || p.cat === c) && (!q || (p.name + p.sku).toLowerCase().includes(q)));
    return `${lastPush()}<div class="panel"><div class="ph2"><input class="in-s" style="min-width:200px" placeholder="Search products…" value="${esc(S.staff.pq || '')}" data-sinput="pq"><select class="sel-s" data-change="sPcat"><option value="all">All categories</option>${FL.categories.map(x => `<option value="${x.id}"${c === x.id ? ' selected' : ''}>${x.name}</option>`).join('')}</select><span class="small mute">${FL.products.length} of 100 products (catalogue limit)</span><button class="wpbtn" style="margin-left:auto" data-a="sAdd">${ic('plus', 'width:15px;height:15px')} Add product</button></div>
    <div class="twrap"><table class="t" id="ptable"><thead><tr><th></th><th>Product</th><th>SKU</th><th>Price (J$)</th><th>Stock</th><th>Published</th><th></th></tr></thead><tbody>${prodRows(list)}</tbody></table></div></div>`;
  };
  function prodRows(list) {
    return list.map(p => `<tr><td><img class="tn" src="img/${p.img}.jpg" alt="" style="object-position:${p.pos || 'center'}"></td><td class="w"><b style="color:var(--ink)">${esc(p.name)}</b><div class="small mute">${FL.categories.find(x => x.id === p.cat).name}</div></td><td class="small">${p.sku}</td>
      <td><input class="in-s num" style="width:84px" type="number" min="0" value="${p.price}" data-change="sPrice" data-v="${p.id}" aria-label="Price"></td>
      <td><input class="in-s num" type="number" min="0" value="${p.stock}" data-change="sStock" data-v="${p.id}" aria-label="Stock"> ${p.stock === 0 ? '<span class="tag out">Out</span>' : p.stock <= 5 ? '<span class="tag low">Low</span>' : ''}</td>
      <td><button class="sw${p.hidden ? '' : ' on'}" data-a="sPub" data-v="${p.id}" aria-label="Toggle published"></button></td><td><button class="wpbtn sec2" data-a="sEdit" data-v="${p.id}">Edit</button></td></tr>`).join('') || '<tr><td colspan="7" class="mute" style="text-align:center;padding:24px">No products match.</td></tr>';
  }

  V.orders = () => `${lastPush()}<div class="panel"><div class="ph2">Orders <span class="small mute" style="font-weight:600">Changing a status notifies the customer by push</span></div><div class="twrap"><table class="t"><thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Fulfilment</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>${S.orders.map(o => `<tr><td><button class="link" data-a="sDrawer" data-t="order" data-v="${o.id}">#${o.id}</button></td><td>${fdl(o.date)}</td><td>${esc(o.name)}<div class="small mute">${esc(o.phone)}</div></td><td>${o.type === 'pickup' ? 'Pickup' : 'Delivery · ' + esc(api.zone(o.zone).name)}</td><td><b>${fmt(api.orderTotal(o))}</b></td><td><span class="badge g">Paid · card</span></td><td>${sel(FL.orderSteps[o.type], o.status, `data-change="sOrderSet" data-v="${o.id}"`)}</td></tr>`).join('')}</tbody></table></div></div>`;

  V.repairs = () => `${lastPush()}${soonBanner('Repair job stages & customer tracking', 'Customers send repair requests with photos today. Stage updates they can follow in the app are coming soon.')}<div class="panel"><div class="ph2">Repair requests</div><div class="twrap"><table class="t"><thead><tr><th>Request</th><th>Item</th><th>Photos</th><th>Customer</th><th>Hand-in</th><th>Stage ${SOON}</th></tr></thead><tbody>${S.repairs.map(r => `<tr><td><button class="link" data-a="sDrawer" data-t="repair" data-v="${r.id}">${r.id}</button><div class="small mute">${fdl(r.date)}</div></td><td class="w" style="min-width:180px"><b style="color:var(--ink)">${esc(r.item)}</b><div class="small mute" style="max-width:220px">${esc(r.issue)}</div></td><td><div class="photo-row">${r.photos.slice(0, 2).map(p => `<img src="${p}" alt="">`).join('')}${r.photos.length > 2 ? `<span class="small mute">+${r.photos.length - 2}</span>` : ''}</div></td><td>${esc(r.name)}<div class="small mute">${esc(r.phone)}</div></td><td>${r.mode === 'dropoff' ? 'Drop-off' : 'Collect'}</td><td>${sel(FL.repairStages, r.stage, `data-change="sRepairSet" data-v="${r.id}"`)}</td></tr>`).join('')}</tbody></table></div></div>`;

  V.verifs = () => `${lastPush()}<div class="panel"><div class="ph2">Rental ID verification <span class="small mute" style="font-weight:600">Approving notifies the customer by push · Photos auto-delete 7 days after return (30 days if unrented) · Approval lasts 6 months</span></div><div class="twrap"><table class="t"><thead><tr><th>Check</th><th>Customer</th><th>ID</th><th>Documents</th><th>Operator licence</th><th>Decision</th></tr></thead><tbody>${S.verifs.map(v => `<tr><td><b>${v.id}</b><div class="small mute">${fdl(v.date)}</div></td><td>${esc(v.name)}<div class="small mute">${esc(v.phone || v.owner)}</div></td><td>${esc(v.idType)}<div class="small mute">${esc(v.idNum)}</div></td><td class="small">${v.files.map(esc).join('<br>')}</td><td>${v.machinery ? 'Provided' : '<span class="mute">None</span>'}</td><td>${sel(['Pending review', 'Approved', 'Request changes'], ['pending', 'verified', 'changes'].indexOf(v.status), `data-change="sVerifSet" data-v="${v.id}"`)}</td></tr>`).join('')}</tbody></table></div></div>`;
  V.projects = () => `${lastPush()}<div class="panel"><div class="ph2">Turnkey projects <span class="small mute" style="font-weight:600">Moving a stage notifies the customer by push</span></div><div class="twrap"><table class="t"><thead><tr><th>Project</th><th>Type</th><th>Site</th><th>Budget</th><th>Customer</th><th>Stage</th></tr></thead><tbody>${S.projects.map(p => `<tr><td><b>${p.id}</b><div class="small mute">${fdl(p.date)}</div></td><td class="w" style="min-width:150px"><b style="color:var(--ink)">${esc(p.type)}</b><div class="small mute" style="max-width:220px">${esc(p.note || '')}</div></td><td>${esc(p.place)}<div class="small mute">${esc(p.timeline)}</div></td><td>${esc(p.budget)}</td><td>${esc(p.name)}<div class="small mute">${esc(p.phone)}</div></td><td>${sel(FL.projectStages, p.stage, `data-change="sProjSet" data-v="${p.id}"`)}</td></tr>`).join('')}</tbody></table></div></div>`;
  V.rentals = () => {
    const d0 = new Date(), days = Array.from({ length: 14 }, (_, i) => api.ymd(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i)));
    return `${lastPush()}<div class="panel"><div class="ph2">Rental requests <span class="small mute" style="font-weight:600">Confirm bookings by phone or push</span></div><div class="twrap"><table class="t"><thead><tr><th>Request</th><th>Tool</th><th>Dates</th><th>Customer</th><th>Deposit ${SOON}</th><th>Late fee ${SOON}</th><th>Status</th></tr></thead><tbody>${S.rentals.map(r => { const t = rent(r.tool); return `<tr><td><b>${r.id}</b><div class="small mute">${fdl(r.date)}</div></td><td>${esc(t.name)}</td><td>${fd(r.from)} → ${fd(r.to)}</td><td>${esc(r.name)}<div class="small mute">${esc(r.phone)}</div></td><td>${fmt(t.deposit)}</td><td>${fmt(t.late)}/day</td><td>${sel(FL.rentalStatus, r.status, `data-change="sRentalSet" data-v="${r.id}"`)}</td></tr>`; }).join('')}</tbody></table></div></div>
    <div class="panel"><div class="ph2">Live availability · next 14 days ${SOON}</div><div class="twrap"><table class="t" style="min-width:640px"><thead><tr><th>Tool</th>${days.map(d => `<th style="padding:9px 4px;text-align:center">${new Date(d + 'T00:00').getDate()}</th>`).join('')}</tr></thead><tbody>${FL.rentals.map(t => `<tr><td style="white-space:nowrap"><b>${esc(t.name)}</b></td>${days.map(d => `<td style="padding:6px 3px"><div style="height:18px;border-radius:4px;background:${api.busy(t.id, d) ? '#E4B53A' : '#cfe8d8'}" title="${api.busy(t.id, d) ? 'Booked' : 'Available'}"></div></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="pb2 small mute"><span class="ok-dot" style="background:#9fd3b4"></span>Available <span class="warn-dot" style="margin-left:12px"></span>Booked</div></div>`;
  };

  V.permits = () => `${lastPush()}${soonBanner('Permit document review & approval', 'Quote requests are collected today. Permit upload, approvals and customer-visible approval status are coming soon.')}<div class="panel"><div class="ph2">Quote requests & permit approvals</div><div class="twrap"><table class="t"><thead><tr><th>Quote</th><th>Item</th><th>Customer</th><th>Documents ${SOON}</th><th>Stage</th><th>Approval ${SOON}</th></tr></thead><tbody>${S.quotes.map(q => `<tr><td><b>${q.id}</b><div class="small mute">${fdl(q.date)}</div></td><td class="w" style="min-width:170px"><b style="color:var(--ink)">${esc(perm(q.item).name)} × ${q.qty}</b><div class="small mute" style="max-width:200px">${esc(q.note)}</div></td><td>${esc(q.name)}<div class="small mute">${esc(q.phone)}</div></td><td>${q.docs.length ? q.docs.map(d => `<div class="small">${ic('doc', 'width:14px;height:14px;vertical-align:-2px')} ${esc(d)}</div>`).join('') : '<span class="mute small">None yet</span>'}</td><td>${sel(FL.quoteStatus, q.status, `data-change="sQuoteSet" data-v="${q.id}"`)}</td><td>${q.status >= 3 ? '<span class="badge g">Approved</span>' : `<button class="wpbtn ok" data-a="sApprove" data-v="${q.id}">Approve</button> <button class="wpbtn dg" data-a="sReject" data-v="${q.id}">Request changes</button>`}</td></tr>`).join('')}</tbody></table></div></div>`;

  V.delivery = () => `${soonBanner('Delivery fee rules', 'Delivery fees are set per area, starting from the Negril store. Large-item surcharges are coming soon. Edits here already update the customer app.')}<div class="panel"><div class="ph2">Delivery zones & fees</div><div class="twrap"><table class="t"><thead><tr><th>Zone</th><th>ETA</th><th>Fee (J$)</th></tr></thead><tbody>${FL.zones.map(z => `<tr><td><b>${esc(z.name)}</b></td><td>${z.eta}</td><td>${z.id === 'pickup' ? '<b>Free</b>' : `<input class="in-s num" style="width:90px" type="number" min="0" value="${z.fee}" data-change="sZoneFee" data-v="${z.id}">`}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="panel"><div class="ph2">Rules ${SOON}</div><div class="pb2 gap12"><label class="row">Large-item surcharge each (J$) <input class="in-s num" style="width:100px" type="number" value="${FL.largeSurcharge}" data-change="sSurcharge"></label></div></div>`;

  V.sync = () => {
    const rows = S.sync.rows, mism = rows.filter(r => r.online !== r.pos).length;
    return `${soonBanner('Stock & point-of-sale syncing', 'Stock is updated by hand today. Two-way sync with the store POS will keep online and counter stock matching.')}
    <div class="kpis"><div class="kpi"><b><span class="${S.sync.syncing ? 'warn-dot' : 'ok-dot'}" style="width:14px;height:14px"></span>${S.sync.syncing ? 'Syncing…' : 'Connected'}</b><span>[POS system] ↔ WooCommerce</span></div><div class="kpi y"><b>${mism}</b><span>SKUs out of sync</span></div><div class="kpi k"><b style="font-size:19px;line-height:32px">${S.sync.last}</b><span>Last full sync</span></div></div>
    <div class="panel"><div class="ph2">Sync settings</div><div class="pb2 gap12">${[['stock', 'Two-way stock counts'], ['sales', 'Import POS sales (reduces online stock)'], ['prices', 'Push price changes to POS']].map(o => `<button class="row" style="text-align:left" data-a="sSyncOpt" data-v="${o[0]}"><span class="sw${S.sync.opts[o[0]] ? ' on' : ''}"></span>${o[1]}</button>`).join('')}<div><button class="wpbtn" data-a="sSyncNow" ${S.sync.syncing ? 'disabled' : ''}>${S.sync.syncing ? '<span class="spinner"></span> Syncing…' : ic('sync', 'width:15px;height:15px') + ' Sync now'}</button></div></div></div>
    <div class="panel"><div class="ph2">Stock comparison</div><div class="twrap"><table class="t"><thead><tr><th>SKU</th><th>Product</th><th>Online</th><th>POS</th><th>Status</th><th></th></tr></thead><tbody>${rows.map((r, i) => `<tr><td class="small">${r.sku}</td><td>${esc(r.name)}</td><td>${r.online}</td><td>${r.pos}</td><td>${r.online === r.pos ? '<span class="badge g">In sync</span>' : '<span class="badge y">Mismatch</span>'}</td><td>${r.online === r.pos ? '' : `<button class="wpbtn sec2" data-a="sUsePos" data-v="${i}">Use POS count</button>`}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="panel"><div class="ph2">Sync log</div><div class="pb2 small gap8">${S.sync.log.map(l => `<div>${ic('check', 'width:14px;height:14px;vertical-align:-2px;color:var(--ok)')} ${esc(l)}</div>`).join('')}</div></div>`;
  };

  /* ---- drawer ---- */
  function drawer() {
    const d = S.staff.drawer; if (!d) return '';
    let head = '', body = '', foot = '';
    if (d.t === 'product' || d.t === 'new') {
      const p = d.t === 'product' ? prod(d.v) : { name: '', cat: 'building', price: '', stock: 10, img: 'padlock', desc: '' };
      head = d.t === 'new' ? 'Add product' : 'Edit product';
      body = `<div class="field"><label>Product name</label><input id="sd-name" value="${esc(p.name)}"></div><div class="two"><div class="field"><label>Price (J$)</label><input id="sd-price" type="number" value="${p.price}"></div><div class="field"><label>Stock</label><input id="sd-stock" type="number" value="${p.stock}"></div></div><div class="field"><label>Category</label><select id="sd-cat">${FL.categories.map(c => `<option value="${c.id}"${c.id === p.cat ? ' selected' : ''}>${c.name}</option>`).join('')}</select></div><div class="field"><label>Photo</label><select id="sd-img">${Object.keys(FL.credits).map(k => `<option value="${k}"${k === p.img ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select><span class="hint">Photos are managed in the store admin media library.</span></div><div class="field"><label>Description</label><textarea id="sd-desc">${esc(p.desc)}</textarea></div>`;
      foot = `<button class="wpbtn" data-a="sSave" data-t="${d.t}" data-v="${d.v || ''}">${d.t === 'new' ? 'Publish' : 'Update'}</button><button class="wpbtn sec2" data-a="sClose">Cancel</button>`;
    } else if (d.t === 'order') {
      const o = S.orders.find(x => x.id === d.v); head = 'Order #' + o.id;
      body = `<div class="gap12"><div><b>${esc(o.name)}</b><div class="small mute">${esc(o.phone)}</div></div><div><b>${o.type === 'pickup' ? 'Store pickup' : 'Delivery · ' + esc(api.zone(o.zone).name)}</b><div class="small mute">${esc(o.addr || '[Store address]')}</div></div><div class="card list-card" style="border-radius:8px">${o.items.map(l => { const p = prod(l.id); return `<div class="item"><div class="mini"><img src="img/${p.img}.jpg" alt=""></div><div class="grow"><b style="color:var(--ink);font-size:13px">${esc(p.name)}</b><div class="small mute">Qty ${l.qty}</div></div><b>${fmt(p.price * l.qty)}</b></div>`; }).join('')}<div class="item"><span class="grow mute">Shipping</span><b>${o.fee ? fmt(o.fee) : 'Free'}</b></div><div class="item"><b class="grow">Total</b><b>${fmt(api.orderTotal(o))}</b></div></div><div><label class="lbl">Status</label><br>${sel(FL.orderSteps[o.type], o.status, `data-change="sOrderSet" data-v="${o.id}"`)}</div></div>`;
      foot = '<button class="wpbtn sec2" data-a="sClose">Close</button>';
    } else if (d.t === 'repair') {
      const r = S.repairs.find(x => x.id === d.v); head = 'Repair ' + r.id;
      body = `<div class="gap12"><div><b>${esc(r.item)}</b> ${r.brand ? '· ' + esc(r.brand) : ''}<div class="small">“${esc(r.issue)}”</div></div><div class="thumbs" style="margin:0">${r.photos.map(p => `<div class="th"><img src="${p}" alt=""></div>`).join('')}</div><div><b>${esc(r.name)}</b><div class="small mute">${esc(r.phone)} · ${r.mode === 'dropoff' ? 'Drop-off' : 'Collect from customer'}</div></div><div><label class="lbl">Stage ${SOON}</label><br>${sel(FL.repairStages, r.stage, `data-change="sRepairSet" data-v="${r.id}"`)}</div></div>`;
      foot = '<button class="wpbtn sec2" data-a="sClose">Close</button>';
    }
    return `<div class="drawer"><div class="dh"><span class="grow">${head}</span><button class="ib" style="width:32px;height:32px" data-a="sClose" aria-label="Close">${ic('close', 'width:18px;height:18px')}</button></div><div class="db">${body}</div><div class="df">${foot}</div></div>`;
  }

  function layout() {
    const v = S.staff.view; const body = V[v] ? V[v]() : '';
    return `<aside class="st-side"><div class="wp"><img src="img/logo-mark.jpg" alt=""><span style="font-size:13px;line-height:1.1">FL Home &amp;<br>Hardware<div class="small" style="color:#a7aaad;font-weight:600">Store admin</div></span></div>
      ${NAV.map(n => `${n[0] === 'permits' ? '<div class="sep"></div>' : ''}<button class="${v === n[0] ? 'on' : ''}" data-a="sNav" data-v="${n[0]}">${ic(n[2])}<span>${n[1]}</span>${count[n[0]] && count[n[0]]() ? `<span class="cnt">${count[n[0]]()}</span>` : ''}</button>`).join('')}
      <div style="margin-top:auto;padding:12px"><button class="wpbtn sec2" style="width:100%;justify-content:center" data-a="mode" data-v="customer">← Customer app</button></div></aside>
    <section class="st-main"><div class="st-top"><h1>${TITLE[v]}</h1><span class="small mute">Store manager</span></div><div class="st-body">${body}${drawer()}${S.staff.msg ? `<div class="toast" style="position:sticky;bottom:0;margin-top:12px;animation:none;left:auto;right:auto">${ic('check')}<span>${esc(S.staff.msg)}</span></div>` : ''}</div></section>`;
  }
  function update() {
    if (S.mode !== 'staff') return;
    const body = root.querySelector('.st-body'); const y = body ? body.scrollTop : 0;
    root.innerHTML = layout(); const nb = root.querySelector('.st-body'); if (nb) nb.scrollTop = y;
  }
  FL.staffUpdate = update;
  api.push.staff = update;

  /* ---- actions (data-a / data-change) ---- */
  const notify = p => { api.push(p); };
  FL.staffActions = {
    sNav: el => { S.staff.view = el.dataset.v; S.staff.drawer = null; update(); },
    sClose: () => { S.staff.drawer = null; update(); },
    sDrawer: el => { S.staff.drawer = { t: el.dataset.t, v: el.dataset.v }; update(); },
    sEdit: el => { S.staff.drawer = { t: 'product', v: el.dataset.v }; update(); },
    sAdd: () => { S.staff.drawer = { t: 'new' }; update(); },
    sSave: el => {
      const g = id => document.getElementById(id).value; const name = g('sd-name').trim(); if (!name) { msg('Please enter a product name'); return; }
      if (el.dataset.t === 'new') { const n = FL.products.length + 1; FL.products.push({ id: 'p-new' + n, cat: g('sd-cat'), name, brand: 'FL', price: +g('sd-price') || 0, img: g('sd-img'), stock: +g('sd-stock') || 0, sku: 'NEW-' + (9000 + n), desc: g('sd-desc'), specs: [['Added', 'Just now']] }); S.staff.drawer = null; msg('Product published. It now shows in the app.'); }
      else { const p = prod(el.dataset.v); Object.assign(p, { name, cat: g('sd-cat'), price: +g('sd-price') || 0, stock: +g('sd-stock') || 0, img: g('sd-img'), desc: g('sd-desc') }); S.staff.drawer = null; msg('Product updated'); }
    },
    sPrice: el => { prod(el.dataset.v).price = Math.max(0, +el.value || 0); msg('Price updated'); },
    sStock: el => { prod(el.dataset.v).stock = Math.max(0, +el.value || 0); msg('Stock updated'); },
    sPub: el => { const p = prod(el.dataset.v); p.hidden = !p.hidden; msg(p.hidden ? 'Product hidden from the app' : 'Product published'); },
    sPcat: el => { S.staff.pcat = el.value; update(); },
    sinput: el => { S.staff.pq = el.value; const tb = root.querySelector('#ptable tbody'); const q = el.value.toLowerCase(), c = S.staff.pcat; tb.innerHTML = prodRows(FL.products.filter(p => (c === 'all' || p.cat === c) && (!q || (p.name + p.sku).toLowerCase().includes(q)))); },
    sOrderSet: el => { const o = S.orders.find(x => x.id === el.dataset.v); o.status = +el.value; notify(FL.orderPush(o)); update(); },
    sVerifSet: el => { const v = S.verifs.find(x => x.id === el.dataset.v); v.status = ['pending', 'verified', 'changes'][+el.value]; if (v.status !== 'pending') notify(FL.verifPush(v)); update(); },
    sProjSet: el => { const p = S.projects.find(x => x.id === el.dataset.v); p.stage = +el.value; notify(FL.projectPush(p)); update(); },
    sRepairSet: el => { const r = S.repairs.find(x => x.id === el.dataset.v); r.stage = +el.value; notify(FL.repairPush(r)); update(); },
    sRentalSet: el => { const r = S.rentals.find(x => x.id === el.dataset.v); r.status = +el.value; if (r.status === 0) { update(); return; } notify(FL.rentalPush(r)); update(); },
    sQuoteSet: el => { const q = S.quotes.find(x => x.id === el.dataset.v); q.status = +el.value; if (q.status === 3 && !q.docs.length) q.docs.push('permit-application.pdf'); if (q.status === 0) { update(); return; } notify(FL.quotePush(q)); update(); },
    sApprove: el => { const q = S.quotes.find(x => x.id === el.dataset.v); q.status = 3; if (!q.docs.length) q.docs.push('permit-application.pdf'); notify(FL.quotePush(q)); update(); },
    sReject: el => { const q = S.quotes.find(x => x.id === el.dataset.v); q.status = 2; notify(FL.quotePush(q)); update(); },
    sZoneFee: el => { FL.zones.find(z => z.id === el.dataset.v).fee = Math.max(0, +el.value || 0); msg('Delivery fee updated. The customer app now uses it.'); },
    sSurcharge: el => { FL.largeSurcharge = Math.max(0, +el.value || 0); msg('Large-item surcharge updated'); },
    sSyncOpt: el => { S.sync.opts[el.dataset.v] = !S.sync.opts[el.dataset.v]; update(); },
    sSyncNow: () => {
      S.sync.syncing = true; update();
      setTimeout(() => { S.sync.rows.forEach(r => { r.online = r.pos; }); S.sync.rows.forEach(r => { const p = FL.products.find(x => x.sku === r.sku); if (p) p.stock = r.pos; }); S.sync.syncing = false; S.sync.last = 'Just now'; S.sync.log.unshift('Full sync · stock aligned to POS · 0 mismatches'); update(); }, 1500);
    },
    sUsePos: el => { const r = S.sync.rows[+el.dataset.v]; r.online = r.pos; const p = FL.products.find(x => x.sku === r.sku); if (p) p.stock = r.pos; S.sync.log.unshift(`${r.sku} set to POS count (${r.pos})`); update(); },
    sViewPhone: () => { document.querySelector('[data-a="mode"][data-v="customer"]').click(); setTimeout(() => { const n = S.staff.last; if (n) { const el = document.getElementById('push'); el.innerHTML = `<button style="width:100%" data-a="pushOpen" data-v="${n.id}">${pushCard(n)}</button>`; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 5200); } }, 120); },
    sDismissPush: () => { S.staff.last = null; update(); },
    sbind: () => { },
  };
};
