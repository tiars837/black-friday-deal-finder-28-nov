import { CHECKED_ON, CATEGORIES, STORES, DEALS, discountPct, saveAmount, money } from './deals.js';

const VERDICT_LABEL = {
  real: 'REAL DEAL',
  strong: 'STRONG PRICE',
  routine: 'ROUTINE SALE'
};

const state = {
  q: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  sort: 'discount'
};

const $ = (sel) => document.querySelector(sel);
const grid = $('#grid');
const countLine = $('#count-line');
const emptyBox = $('#empty');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function filteredDeals() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.name + ' ' + d.category + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || saveAmount(b) - saveAmount(a),
    saving: (a, b) => saveAmount(b) - saveAmount(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale
  };
  return list.sort(by[state.sort] || by.discount);
}

function cardHtml(d) {
  const pct = discountPct(d);
  const save = saveAmount(d);
  return `<article class="card" data-id="${esc(d.id)}" tabindex="0" role="button" aria-label="${esc(d.name)} details">
    <div class="card-top">
      <span class="chip cat">${esc(d.category)}</span>
      <span class="chip store">${esc(d.store)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <h3 class="name">${esc(d.name)}</h3>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual">${money(d.usual)}</span>
    </div>
    <div class="save-line">You save ${money(save)}</div>
    <div class="verdict ${d.verdict}">${VERDICT_LABEL[d.verdict]}</div>
    <div class="meta">Checked ${CHECKED_ON} &middot; ${esc(d.source)}</div>
    <a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

function render() {
  const list = filteredDeals();
  grid.innerHTML = list.map(cardHtml).join('');
  countLine.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  emptyBox.hidden = list.length !== 0;
  grid.querySelectorAll('.card').forEach((card) => {
    const open = () => openDeal(card.getAttribute('data-id'));
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      open();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
}

function renderStats() {
  const totalSave = DEALS.reduce((s, d) => s + saveAmount(d), 0);
  const maxPct = Math.max(...DEALS.map(discountPct));
  const realCount = DEALS.filter((d) => d.verdict === 'real').length;
  $('#stat-deals').textContent = DEALS.length;
  $('#stat-stores').textContent = STORES.length;
  $('#stat-max').textContent = maxPct + '%';
  $('#stat-save').textContent = money(totalSave);
  $('#stat-real').textContent = realCount;
}

function renderChips() {
  const wrap = $('#cat-chips');
  const cats = ['All', ...CATEGORIES];
  wrap.innerHTML = cats.map((c) => `<button type="button" class="chip-btn${state.category === c ? ' active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  wrap.querySelectorAll('.chip-btn').forEach((b) => {
    b.addEventListener('click', () => { state.category = b.getAttribute('data-cat'); renderChips(); render(); });
  });
}

function openDeal(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return;
  const pct = discountPct(d);
  const save = saveAmount(d);
  $('#modal-body').innerHTML = `
    <div class="card-top">
      <span class="chip cat">${esc(d.category)}</span>
      <span class="chip store">${esc(d.store)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <h2 class="modal-name">${esc(d.name)}</h2>
    <div class="prices big"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span></div>
    <div class="save-line">You save ${money(save)} (${pct}% off the usual price)</div>
    <div class="verdict ${d.verdict}">${VERDICT_LABEL[d.verdict]}</div>
    <p class="note">${esc(d.note)}</p>
    <dl class="facts">
      <div><dt>Store</dt><dd>${esc(d.store)}</dd></div>
      <div><dt>Sale price</dt><dd>${money(d.sale)}</dd></div>
      <div><dt>Usual price</dt><dd>${money(d.usual)}</dd></div>
      <div><dt>Discount</dt><dd>${pct}% (${money(save)} off)</dd></div>
      <div><dt>Price checked</dt><dd>${CHECKED_ON}</dd></div>
      <div><dt>Price read at</dt><dd>${esc(d.source)}</dd></div>
    </dl>
    <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">View this deal at ${esc(d.store)} &rarr;</a>
    <p class="fineprint">Prices can change fast on Black Friday. Check the price at the store before you buy.</p>`;
  $('#modal').hidden = false;
  document.body.classList.add('modal-open');
}

function closeDeal() {
  $('#modal').hidden = true;
  document.body.classList.remove('modal-open');
}

function readHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('q')) { state.q = h.get('q'); $('#search').value = state.q; }
  if (h.get('cat') && (h.get('cat') === 'All' || CATEGORIES.includes(h.get('cat')))) state.category = h.get('cat');
  if (h.get('store') && (h.get('store') === 'All' || STORES.includes(h.get('store')))) { state.store = h.get('store'); $('#store-filter').value = state.store; }
  if (h.get('min')) { const m = parseInt(h.get('min'), 10); if ([0, 20, 30, 40, 50].includes(m)) { state.minDiscount = m; $('#discount-filter').value = String(m); } }
  if (h.get('sort') && ['discount', 'saving', 'priceAsc', 'priceDesc'].includes(h.get('sort'))) { state.sort = h.get('sort'); $('#sort').value = state.sort; }
  return h.get('deal');
}

function bind() {
  $('#search').addEventListener('input', (e) => { state.q = e.target.value; render(); });
  $('#store-filter').addEventListener('change', (e) => { state.store = e.target.value; render(); });
  $('#discount-filter').addEventListener('change', (e) => { state.minDiscount = parseInt(e.target.value, 10); render(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#reset').addEventListener('click', () => {
    state.q = ''; state.category = 'All'; state.store = 'All'; state.minDiscount = 0; state.sort = 'discount';
    $('#search').value = ''; $('#store-filter').value = 'All'; $('#discount-filter').value = '0'; $('#sort').value = 'discount';
    renderChips(); render();
  });
  $('#modal-close').addEventListener('click', closeDeal);
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeDeal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDeal(); });
}

const dealId = readHash();
renderStats();
renderChips();
bind();
render();
if (dealId) openDeal(dealId);
