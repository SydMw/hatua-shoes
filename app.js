{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const page = document.body.dataset.page, q = new URLSearchParams(location.search);
const ksh = n => 'KSh ' + n.toLocaleString('en-KE');
const find = id => PRODUCTS.find(p => p.id === id);
const both = a => a.join(' and ');

// ---------- Bag (kept in this browser) ----------
const KEY = 'shoe-shop-bag';
let bag = [];
const load = () => {
  try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch { bag = []; }
  if (!Array.isArray(bag)) bag = [];
  bag = bag.filter(i => { const p = i && find(i.id); return p && p.colours[i.c] && p.sizes.includes(i.size) && !p.soldOut.includes(i.size) && i.qty > 0; });
};
const count = () => { $('#bagCount').textContent = bag.reduce((n, i) => n + i.qty, 0); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {} count(); };
load();
const chat = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

// ---------- Header and footer ----------
const here = page === 'shop' ? (q.get('for') || 'All') : page;
const nav = [['All', 'All shoes', 'shop.html'], ['Men', 'Men', 'shop.html?for=Men'], ['Women', 'Women', 'shop.html?for=Women'], ['Kids', 'Kids', 'shop.html?for=Kids'], ['help', 'Help', 'help.html']];
const links = l => l.map(([k, t, h]) => `<a href="${h}"${k === here ? ' aria-current="page"' : ''}>${t}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin', `${SHOP.draft ? '<div class="draft"><p>Draft shop. The name, shoes, prices and stock are samples.</p></div>' : ''}
<header class="top"><a class="logo" href="index.html">${SHOP.name}</a><nav aria-label="Main">${links(nav)}</nav><a class="bag" href="bag.html">Bag <b id="bagCount">0</b></a></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer class="band"><div class="cols"><div><a class="logo" href="index.html">${SHOP.name}</a>
<p>${[SHOP.place, SHOP.hours, SHOP.phone && 'Call ' + SHOP.phone].filter(Boolean).join('<br>') || 'Shoes for work, school and the weekend.'}</p></div>
<nav aria-label="Shop">${links(nav.slice(0, 4))}</nav><nav aria-label="Help"><a href="help.html#size">Find your size</a><a href="help.html#order">How to order</a><a href="help.html#fit">Wrong size</a><a href="${chat('Hello, I have a question about a shoe.')}" target="_blank" rel="noopener">Ask on WhatsApp</a></nav></div></footer>`);
count();

const card = (p, i) => `<a class="card" href="product.html?id=${p.id}"><div class="pic t${i % 3}">${shoeSvg(p)}</div>
<div class="line"><h3>${p.name}</h3><span class="price">${ksh(p.price)}</span></div>
<span class="note">${both(p.for).replace(' W', ' w')}, ${p.colours.length} ${p.colours.length > 1 ? 'colours' : 'colour'}</span></a>`;

// ---------- Size finder: EU size = (foot length in cm + 1.5) x 1.5 ----------
if ($('#foot')) {
  const work = () => {
    const cm = parseFloat($('#foot').value), out = $('#footOut');
    if (!cm) { out.textContent = ''; return; }
    const eu = Math.ceil((cm + 1.5) * 1.5 - 0.25);
    out.textContent = eu < 24 || eu > 46 ? 'We do not stock that size. Check the length is in centimetres.' : `Try EU size ${eu}`;
    $('#footLink').hidden = eu < 24 || eu > 46; $('#footLink').href = 'shop.html?size=' + eu; $('#footLink').textContent = `See shoes in size ${eu}`;
  };
  $('#foot').addEventListener('input', work); work();
}

if (page === 'home') {
  const p = find('kasi');
  const draw = c => {
    $('#heroShoe').innerHTML = shoe(p.style, p.colours[c]);
    $$('#heroSw button').forEach((b, i) => b.setAttribute('aria-pressed', i === c));
    $('#heroLink').href = `product.html?id=${p.id}&c=${c}`;
  };
  $('#heroSw').innerHTML = p.colours.map(c => `<button class="sw" style="background:linear-gradient(135deg,${c[1]} 50%,${c[2]} 50%)" aria-label="${c[0]}"></button>`).join('');
  $$('#heroSw button').forEach((b, i) => b.onclick = () => draw(i));
  draw(0);
  $('#feature').innerHTML = PRODUCTS.filter(p => p.featured && p.id !== 'kasi').slice(0, 6).map(card).join('');
  $$('[data-shoe]').forEach(e => { const [id, c] = e.dataset.shoe.split(':'); e.innerHTML = shoeSvg(find(id), +c); });
}

if (page === 'shop') {
  const uniq = a => [...new Set(a)];
  const fill = (id, list) => $(id).insertAdjacentHTML('beforeend', list.map(v => `<option>${v}</option>`).join(''));
  fill('#for', ['Men', 'Women', 'Kids']); fill('#type', uniq(PRODUCTS.map(p => p.type)).sort()); fill('#sz', uniq(PRODUCTS.flatMap(p => p.sizes)).sort((a, b) => a - b));
  const fields = { for: '#for', type: '#type', size: '#sz', sort: '#sort', q: '#find' };
  for (const k in fields) if (q.get(k)) { $(fields[k]).value = q.get(k); if ($(fields[k]).selectedIndex === -1) $(fields[k]).selectedIndex = 0; }
  const show = () => {
    const v = {}; for (const k in fields) v[k] = $(fields[k]).value.trim();
    const words = v.q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = PRODUCTS.filter(p => (!v.for || p.for.includes(v.for)) && (!v.type || p.type === v.type) && (!v.size || p.sizes.includes(+v.size) && !p.soldOut.includes(+v.size))
      && words.every(w => `${p.name} ${p.type} ${p.for.join(' ')} ${p.text} ${p.made} ${p.colours.map(c => c[0]).join(' ')}`.toLowerCase().includes(w)));
    if (v.sort) list.sort((a, b) => v.sort === 'low' ? a.price - b.price : b.price - a.price);
    $('#title').textContent = v.for ? `Shoes for ${v.for.toLowerCase()}` : 'All shoes';
    $('#count').textContent = `${list.length} ${list.length === 1 ? 'shoe' : 'shoes'}${v.size ? ' in stock in size ' + v.size : ''}`;
    $('#list').innerHTML = list.map(card).join(''); $('#none').hidden = list.length > 0;
    $$('header nav a').forEach((a, i) => i < 4 && (nav[i][0] === (v.for || 'All') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const u = new URLSearchParams(Object.entries(v).filter(e => e[1])).toString();
    history.replaceState(null, '', location.pathname + (u ? '?' + u : ''));
  };
  $('.filters').addEventListener('input', show); $('.filters').addEventListener('submit', e => e.preventDefault());
  $('#clear').onclick = () => { $('.filters').reset(); show(); };
  show();
}

if (page === 'product') {
  const p = find(q.get('id'));
  if (!p) $('main').innerHTML = '<section class="band"><div class="empty"><h1>We could not find that shoe</h1><p>It may have sold out.</p><a class="btn" href="shop.html">See all shoes</a></div></section>';
  else {
    document.title = `${p.name}, ${SHOP.name}`;
    let c = p.colours[+q.get('c')] ? +q.get('c') : 0, size = null;
    $('#name').textContent = p.name; $('#price').textContent = ksh(p.price); $('#text').textContent = p.text;
    $('#made').textContent = p.made; $('#type').textContent = `${p.type} for ${both(p.for).toLowerCase()}`;
    $('#cols').innerHTML = p.colours.map(k => `<button type="button" class="sw" style="background:linear-gradient(135deg,${k[1]} 50%,${k[2]} 50%)" aria-label="${k[0]}"></button>`).join('');
    $('#sizes').innerHTML = p.sizes.map(s => `<button type="button" ${p.soldOut.includes(s) ? `disabled aria-label="${s}, sold out"` : ''}>${s}</button>`).join('');
    const draw = () => {
      $('#pic').innerHTML = shoeSvg(p, c); $('#colName').textContent = p.colours[c][0];
      $$('#cols button').forEach((b, i) => b.setAttribute('aria-pressed', i === c));
      $$('#sizes button').forEach((b, i) => b.setAttribute('aria-pressed', p.sizes[i] === size));
      $('#ask').href = chat(`Hello, I have a question about the ${p.name} (${p.colours[c][0]}${size ? ', size ' + size : ''}).`);
    };
    const say = (t, ok) => { $('#msg').className = 'msg' + (ok ? ' ok' : ''); $('#msg').innerHTML = t; };
    $$('#cols button').forEach((b, i) => b.onclick = () => { c = i; draw(); say(''); });
    $$('#sizes button').forEach((b, i) => b.onclick = () => { size = p.sizes[i]; draw(); say(''); });
    $('#add').onclick = () => {
      if (!size) return say('Choose a size first.');
      load();
      const had = bag.find(i => i.id === p.id && i.c === c && i.size === size);
      had ? had.qty++ : bag.push({ id: p.id, c, size, qty: 1 });
      save(); say(`Size ${size} is in your bag. <a href="bag.html">Go to bag</a>`, true);
    };
    draw();
    const near = o => (o.type === p.type) * 2 + o.for.some(f => p.for.includes(f));
    $('#more').innerHTML = PRODUCTS.filter(o => o !== p).sort((a, b) => near(b) - near(a)).slice(0, 4).map(card).join('');
  }
}

if (page === 'bag') {
  const total = () => bag.reduce((n, i) => n + i.qty * find(i.id).price, 0);
  const show = () => {
    $('#full').hidden = !bag.length; $('#none').hidden = !!bag.length;
    $('#items').innerHTML = bag.map((i, n) => { const p = find(i.id); return `<div class="item"><a class="pic" href="product.html?id=${p.id}&c=${i.c}">${shoeSvg(p, i.c)}</a>
      <div><h3>${p.name}</h3><span class="note">${p.colours[i.c][0]}, size ${i.size}</span><div class="qty"><button data-n="${n}" data-d="-1" aria-label="One less ${p.name}">−</button><span>${i.qty}</span><button data-n="${n}" data-d="1" aria-label="One more ${p.name}">+</button><button class="rm" data-n="${n}" data-d="0">Remove</button></div></div>
      <span class="price">${ksh(p.price * i.qty)}</span></div>`; }).join('');
    $('#total').textContent = ksh(total());
  };
  $('#items').onclick = e => { const b = e.target.closest('button'); if (!b) return;
    const i = bag[b.dataset.n], d = +b.dataset.d; d ? i.qty += d : i.qty = 0;
    bag = bag.filter(i => i.qty > 0); save(); show(); };
  const how = () => { const d = $('#deliver').checked; $('#whereBox').hidden = !d; $('#where').required = d; };
  $$('[name=how]').forEach(r => r.onchange = how); how();
  $('#order').onsubmit = e => {
    e.preventDefault();
    const name = $('#who').value.trim(), where = $('#where').value.trim(), note = $('#extra').value.trim(), d = $('#deliver').checked;
    if (!name) { $('#who').value = ''; return $('#order').reportValidity(); }
    if (d && !where) { $('#where').value = ''; return $('#order').reportValidity(); }
    const text = [`Hello ${SHOP.name}, I would like to order:`, '', ...bag.map((i, n) => { const p = find(i.id); return `${n + 1}. ${p.name}, ${p.colours[i.c][0]}, size ${i.size}, ${i.qty} ${i.qty > 1 ? 'pairs' : 'pair'}: ${ksh(p.price * i.qty)}`; }),
      '', `Total for shoes: ${ksh(total())}`, `Name: ${name}`, d ? `Deliver to: ${where}` : 'I will collect from the shop', ...(note ? [`Note: ${note}`] : [])].join('\n');
    const url = chat(text); $('#again').href = url; $('#sent').hidden = false; window.open(url, '_blank', 'noopener');
  };
  $('#empty').onclick = () => { bag = []; save(); show(); };
  show();
  addEventListener('storage', () => { load(); count(); show(); });
}

if (page === 'help') $('#table').innerHTML = range(24, 46).map(e => `<tr><td>${e}</td><td>${(e / 1.5 - 1.5).toFixed(1)} cm</td></tr>`).reduce((a, r, i) => { a[i < 12 ? 0 : 1] += r; return a; }, ['', '']).map(r => `<table><thead><tr><th>EU size</th><th>Foot length up to</th></tr></thead><tbody>${r}</tbody></table>`).join('');
}
