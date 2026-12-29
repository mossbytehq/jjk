/* JJ&K home page concept.
   ITEMS are invented samples. Replace them with an import of the real product list. */

// Categories as published on jjkfoods.com. Those with a photo get a tile, the rest a text link.
const CATEGORIES = [
  { id: 'meats', name: 'Meats & seafood', photo: 'meats' },
  { id: 'cheese', name: 'Cheese & dairy', photo: 'cheese' },
  { id: 'bread', name: 'Bread, rolls & pretzels', photo: 'bread' },
  { id: 'noodles', name: 'Dumplings, noodles & spaetzle', photo: 'noodles' },
  { id: 'cookies', name: 'Baked goods & cookies', photo: 'baked' },
  { id: 'candy', name: 'Candy, licorice & marzipan' },
  { id: 'coffee', name: 'Coffee & tea' },
  { id: 'drinks', name: 'Soda & mineral water' },
  { id: 'baking', name: 'Baking aids & spices' },
  { id: 'soups', name: 'Soups, salads & marinades' }
];

const ITEMS = [
  ['coffee', 'Ground coffee, medium roast', '12 × 500 g'], ['coffee', 'Whole bean coffee, mild', '8 × 1 kg'], ['coffee', 'Peppermint tea bags', '10 × 20 ct'],
  ['drinks', 'Sparkling mineral water, glass', '12 × 750 ml'], ['drinks', 'Orange cola soda, cans', '24 × 330 ml'], ['drinks', 'Alcohol-free malt beverage', '24 × 330 ml'],
  ['noodles', 'Egg spaetzle, dried', '12 × 500 g'], ['noodles', 'Potato dumplings, boil in bag', '14 × 200 g'], ['noodles', 'Bread dumplings, boil in bag', '12 × 200 g'],
  ['cheese', 'Smoked cheese, sliced', '10 × 150 g'], ['cheese', 'Butter cheese loaf', '2 × 3 kg'], ['cheese', 'Cultured butter, unsalted', '20 × 250 g'],
  ['meats', 'Bratwurst, fine', '10 × 1 lb'], ['meats', 'Smoked salami, whole', '6 × 2 lb'], ['meats', 'Herring fillets in mustard sauce', '16 × 200 g'],
  ['candy', 'Marzipan bar, dark chocolate', '24 × 100 g'], ['candy', 'Salted licorice', '18 × 200 g'], ['candy', 'Fruit gummies, assorted', '20 × 200 g'],
  ['cookies', 'Gingerbread hearts, glazed', '12 × 300 g'], ['cookies', 'Butter biscuits', '14 × 200 g'], ['cookies', 'Hazelnut wafers', '12 × 400 g'],
  ['baking', 'Vanilla sugar sachets', '30 × 10 ct'], ['baking', 'Sweet paprika, tin', '12 × 5 oz'], ['baking', 'Baking powder sachets', '30 × 10 ct'],
  ['bread', 'Soft pretzels, frozen', '50 × 4 oz'], ['bread', 'Rye bread, whole grain', '12 × 500 g'], ['bread', 'Kaiser rolls, par-baked', '60 × 2 oz'],
  ['soups', 'Lentil soup, can', '6 × 800 g'], ['soups', 'Cucumber salad, jar', '12 × 670 g'], ['soups', 'Sauerbraten marinade mix', '20 × 45 g']
].map(([cat, name, pack], i) => ({ id: 'S-' + (101 + i), cat, name, pack }));

// Brand names as listed on jjkfoods.com/our-brands-3/
const BRANDS = {
  'Sweets': ['Haribo', 'Ritter Sport', 'Milka', 'Niederegger', 'Lindt', 'Katjes', 'Schogetten', 'Ferrero Kinder', 'Merci', 'Reber', 'Storck', 'Toblerone', 'Asbach', 'Carstens', 'Viba', 'Schluckwerder', 'Hitschler', 'Napoleon'],
  'Baking and baked goods': ['Bahlsen', 'Dr. Oetker', 'Manner', 'Mestemacher', 'Coppenrath', 'Kathi', 'Ruf', 'Lorenz', 'Hans Freitag', 'Kuchenmeister', 'Kuechle', 'Carr’s', 'Anna’s', 'Schulte'],
  'Meats': ['Schaller & Weber', 'Forest Pork', 'Meica', 'Bende', 'Geier', 'Piller’s', 'Leidy’s', 'Taylor', 'Pick', 'Teli', 'Adler', 'Field Roast'],
  'Cheese and butter': ['Emmi', 'Jarlsberg', 'Lurpak', 'Kaserei Champignon', 'Bayernland', 'Meggle', 'Landliebe', 'Cabot', 'Almette', 'Alpine Lace', 'Liederkranz', 'Ekte', 'Nordgut'],
  'Seafood': ['King Oscar', 'Abba', 'Ruegenfisch', 'Larsen', 'Richter', 'Norden', 'Kalles', 'Roland', 'Stabburet', 'Royal Sweden', 'Appel', 'Skansen'],
  'Condiments': ['Hengstenberg', 'Kuehne', 'Thomy', 'Hela', 'Develey', 'Haendlemaier’s', 'Maille', 'Inglehoffer', 'Krakus', 'Homann', 'Beaver', 'Pulaski'],
  'Pasta and spaetzle': ['Alb-Gold', 'Bechtle', 'Black Forest Girl', 'Pfanni', 'Maggi', 'Dr. Willi Knoll', 'Kartoffelland', 'Kelemen', 'Werner'],
  'Beverages': ['Gerolsteiner', 'Almdudler', 'Mezzo Mix', 'Paulaner Spezi', 'Jacobs', 'Dallmayr', 'Tchibo', 'Teekanne', 'Karamalz', 'Vita Maltz', 'Onnos Behren', 'Manhattan Special'],
  'Preserves and honey': ['D’Arbo', 'Schwartau', 'Zentis', 'Breitsamer', 'Langnese', 'Hero', 'Staud’s', 'Maintal', 'Nutella', 'MacKay’s'],
  'Health and wellness': ['Nivea Germany', 'Speick', 'Kamill', 'Odol', 'Labello', 'Penaten', 'Badedas', 'Atrix', 'Fa Germany']
};

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const catName = id => CATEGORIES.find(c => c.id === id).name;
const item = id => ITEMS.find(i => i.id === id);
const PAGE = 8;
const KEY = 'jjk-concept-request';

let order = {};            // item id -> { qty, date }
let filter = { q: '', cat: '' };
let expanded = false;

try {
  const saved = JSON.parse(localStorage.getItem(KEY)) || {};
  for (const [id, l] of Object.entries(saved)) if (item(id) && l.qty > 0) order[id] = { qty: Math.min(999, Math.floor(l.qty)), date: String(l.date || '') };
} catch { /* storage unavailable: start empty */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(order)); } catch { /* ignore */ } };

const isoDate = days => { const d = new Date(); d.setDate(d.getDate() + days); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

/* ---------- Categories ---------- */
$('categories').innerHTML = CATEGORIES.filter(c => c.photo).map(c => `
  <button type="button" data-cat="${c.id}" aria-pressed="false" class="group flex flex-col text-left">
    <img src="assets/photos/${c.photo}.jpg" width="480" height="600" alt="" class="aspect-[4/5] w-full rounded-sm object-cover">
    <span class="mt-3 text-lg font-medium leading-snug underline-offset-4 group-hover:underline group-aria-pressed:underline">${esc(c.name)}</span>
  </button>`).join('');
$('moreCategories').innerHTML = CATEGORIES.filter(c => !c.photo).map(c => `
  <button type="button" data-cat="${c.id}" aria-pressed="false" class="border-b border-walnut/30 py-4 text-left text-lg font-medium leading-snug underline-offset-4 hover:underline aria-pressed:underline">${esc(c.name)}</button>`).join('');

document.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
  const same = filter.cat === b.dataset.cat;
  setFilter({ q: '', cat: same ? '' : b.dataset.cat });
  if (!same) $('products').scrollIntoView();
}));

/* ---------- Catalogue ---------- */
$('cat').innerHTML = '<option value="">All categories</option>' + CATEGORIES.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');

function setFilter(next) {
  filter = { ...filter, ...next };
  expanded = false;
  if ($('q2').value !== filter.q) $('q2').value = filter.q;
  $('cat').value = filter.cat;
  document.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === filter.cat));
  renderResults();
}

function control(i) {
  const line = order[i.id];
  return line
    ? `<div class="flex items-center rounded-sm border border-walnut" role="group" aria-label="Cases of ${esc(i.name)}">
        <button type="button" data-step="-1" data-id="${i.id}" class="size-11 rounded-sm text-xl font-bold hover:bg-sage-pale" aria-label="One case fewer">−</button>
        <span class="min-w-9 text-center font-semibold tabular-nums">${line.qty}</span>
        <button type="button" data-step="1" data-id="${i.id}" class="size-11 rounded-sm text-xl font-bold hover:bg-sage-pale" aria-label="One case more">+</button>
      </div>`
    : `<button type="button" data-step="1" data-id="${i.id}" class="btn border border-walnut px-5 whitespace-nowrap text-walnut hover:bg-walnut hover:text-white" aria-label="Add ${esc(i.name)}">Add case</button>`;
}

function renderResults() {
  const words = filter.q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = ITEMS.filter(i => (!filter.cat || i.cat === filter.cat) &&
    words.every(w => `${i.id} ${i.name} ${catName(i.cat)}`.toLowerCase().includes(w)));
  const shown = expanded ? found : found.slice(0, PAGE);
  $('resultCount').textContent = found.length ? `${found.length} sample ${found.length === 1 ? 'product' : 'products'}` : '';
  $('results').innerHTML = shown.map(i => `
    <li class="flex items-center justify-between gap-4 border-b border-rule py-3.5">
      <div class="min-w-0">
        <p class="text-lg leading-snug font-semibold">${esc(i.name)}</p>
        <p class="mt-0.5 flex flex-wrap gap-x-5 text-bark/80"><span>Item ${i.id}</span><span>${i.pack}</span><span>Price by quotation</span></p>
      </div>
      <div class="shrink-0">${control(i)}</div>
    </li>`).join('') || `
    <li class="py-8"><p class="text-lg font-semibold">No sample products match that search.</p>
      <p class="mt-1">Try a broader word such as “bread”, or clear the filters.</p>
      <button type="button" data-clear class="btn mt-4 border border-walnut text-walnut hover:bg-walnut hover:text-white">Clear filters</button></li>`;
  $('showAll').hidden = found.length <= PAGE || expanded;
  $('showAll').textContent = `Show all ${found.length} products`;
}

$('q2').addEventListener('input', e => setFilter({ q: e.target.value }));
$('cat').addEventListener('change', e => setFilter({ cat: e.target.value }));
$('showAll').addEventListener('click', () => {
  expanded = true;
  renderResults();
  $('results').children[PAGE]?.querySelector('button')?.focus({ preventScroll: true });
});
$('heroSearch').addEventListener('submit', e => {
  e.preventDefault();
  setFilter({ q: $('q1').value.trim(), cat: '' });
  $('products').scrollIntoView();
});

// Re-rendering replaces the pressed button, so put focus back on its successor.
function step(id, delta, scope) {
  const qty = Math.min(999, (order[id]?.qty || 0) + delta);
  if (qty <= 0) delete order[id];
  else order[id] = { qty, date: order[id]?.date ?? $('allDates').value };
  save(); renderResults(); renderOrder();
  const again = scope.querySelector(`[data-id="${id}"][data-step="${delta}"]`) || scope.querySelector(`[data-id="${id}"]`);
  again?.focus({ preventScroll: true });
}
$('results').addEventListener('click', e => {
  if (e.target.closest('[data-clear]')) { setFilter({ q: '', cat: '' }); $('q2').focus(); return; }
  const b = e.target.closest('[data-step]');
  if (b) step(b.dataset.id, +b.dataset.step, $('results'));
});

/* ---------- Request ---------- */
function renderOrder() {
  const ids = Object.keys(order);
  document.querySelectorAll('[data-count]').forEach(n => n.textContent = ids.length);
  $('empty').hidden = ids.length > 0;
  $('reqForm').hidden = ids.length === 0;
  $('lines').innerHTML = ids.map(id => {
    const i = item(id), l = order[id];
    return `<li class="border-b border-walnut/30 py-4">
      <div class="flex items-start justify-between gap-3">
        <p class="font-semibold leading-snug">${esc(i.name)}<span class="block text-sm font-normal">Item ${id}, ${i.pack}</span></p>
        <button type="button" data-remove="${id}" class="-mt-2 min-h-11 shrink-0 text-sm font-medium underline underline-offset-4" aria-label="Remove ${esc(i.name)}">Remove</button>
      </div>
      <div class="mt-2 grid grid-cols-[84px_1fr] gap-3">
        <div><label class="text-sm" for="n-${id}">Cases</label><input id="n-${id}" data-qty="${id}" type="number" inputmode="numeric" min="1" max="999" value="${l.qty}" class="field"></div>
        <div><label class="text-sm" for="d-${id}">Expiry from</label><input id="d-${id}" data-date="${id}" type="date" min="${isoDate(0)}" value="${esc(l.date)}" class="field" aria-describedby="e-${id}"></div>
      </div>
      <p id="e-${id}" class="mt-1 text-sm font-medium text-error"></p>
    </li>`;
  }).join('');
}

$('allDates').min = isoDate(0);
$('allDates').addEventListener('change', e => {
  if (!e.target.value) return;
  for (const id in order) order[id].date = e.target.value;
  save(); renderOrder();
});
$('lines').addEventListener('click', e => {
  const b = e.target.closest('[data-remove]');
  if (!b) return;
  delete order[b.dataset.remove];
  save(); renderResults(); renderOrder();
  ($('lines').querySelector('[data-remove]') || $('example')).focus({ preventScroll: true });
});
$('lines').addEventListener('change', e => {
  const { qty, date } = e.target.dataset;
  if (qty) {
    order[qty].qty = Math.max(1, Math.min(999, Math.floor(+e.target.value) || 1));
    e.target.value = order[qty].qty;
    renderResults();
  }
  if (date) { order[date].date = e.target.value; $('e-' + date).textContent = ''; }
  save();
});
$('example').addEventListener('click', () => {
  const d = isoDate(180);
  order = { 'S-107': { qty: 6, date: d }, 'S-125': { qty: 4, date: isoDate(120) }, 'S-116': { qty: 10, date: d } };
  $('company').value ||= 'Example Deli';
  $('email').value ||= 'buyer@example.com';
  $('city').value ||= 'Albany, NY';
  $('zip').value ||= '12207';
  for (const id in RULES) $(id + 'Err').textContent = '';
  save(); renderResults(); renderOrder();
  $('allDates').focus({ preventScroll: true });
});

const pickup = () => $('ship').value === 'pickup';
const shipping = () => $('ship').selectedOptions[0].text;
const destination = () => pickup() ? '' : `${$('city').value.trim()} ${$('zip').value.trim()}`;
const showDestination = () => { $('destination').hidden = pickup(); };
$('ship').addEventListener('change', showDestination);

const RULES = {
  company: v => v.trim() ? '' : 'Enter your company name so we know who to quote.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address like name@company.com.',
  city: v => pickup() || v.trim() ? '' : 'Enter the delivery city and state.',
  zip: v => pickup() || /^\d{5}(-\d{4})?$/.test(v.trim()) ? '' : 'Enter a 5-digit ZIP.'
};
function check(id) {
  const msg = RULES[id]($(id).value);
  $(id + 'Err').textContent = msg;
  $(id).setAttribute('aria-invalid', !!msg);
  return !msg;
}
for (const id in RULES) {
  $(id).addEventListener('blur', () => { if ($(id).value) check(id); });
  $(id).addEventListener('input', () => { $(id + 'Err').textContent = ''; $(id).removeAttribute('aria-invalid'); });
}

$('reqForm').addEventListener('submit', e => {
  e.preventDefault();
  const bad = [];
  for (const id in order) {
    const d = order[id].date;
    const msg = !d ? 'Choose an expiry date.' : d < isoDate(0) ? 'Choose a date from today onward.' : '';
    $('e-' + id).textContent = msg;
    if (msg) bad.push($('d-' + id));
  }
  for (const id in RULES) if (!check(id)) bad.push($(id));
  if (bad.length) { bad[0].focus(); return; }

  $('summary').innerHTML = [['Status', 'Waiting for JJ&K review'], ['Company', $('company').value], ['Email', $('email').value], ['Shipping', shipping()], ['Ship to', destination()], ['Notes', $('notes').value]]
    .filter(r => r[1].trim()).map(([k, v]) => `<dt class="font-semibold">${k}</dt><dd class="min-w-0">${esc(v)}</dd>`).join('');
  $('reviewRows').innerHTML = rows().map(r => `<tr class="border-b border-rule align-top"><td class="py-2.5 pr-3 whitespace-nowrap">${r[0]}</td><td class="py-2.5 pr-3">${esc(r[1])}</td><td class="py-2.5 pr-3 tabular-nums">${r[3]}</td><td class="py-2.5 pr-3 whitespace-nowrap">${r[4]}</td><td class="hidden py-2.5 whitespace-nowrap sm:table-cell">To be quoted</td></tr>`).join('');
  $('status').textContent = '';
  $('review').showModal();
});

const rows = () => Object.entries(order).map(([id, l]) => [id, item(id).name, item(id).pack, l.qty, l.date]);
const header = () => [['Company', $('company').value], ['Email', $('email').value], ['Shipping', shipping()], ['Ship to', destination()], ['Notes', $('notes').value]].filter(r => r[1].trim());

$('closeReview').addEventListener('click', () => $('review').close());
$('copy').addEventListener('click', async () => {
  const text = [...header().map(r => r.join(': ')), '', ...rows().map(r => `${r[0]}  ${r[1]} (${r[2]}), ${r[3]} cases, expiry from ${r[4]}`)].join('\n');
  try { await navigator.clipboard.writeText(text); $('status').textContent = 'Request copied.'; }
  catch { $('status').textContent = 'Your browser blocked copying. Download the CSV instead.'; }
});
$('csv').addEventListener('click', () => {
  // Leading = + - @ would run as a formula when opened in Excel
  const cell = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
  const data = [...header(), [], ['Item number', 'Product', 'Pack', 'Cases', 'Expiry from'], ...rows()];
  const url = URL.createObjectURL(new Blob(['\ufeff' + data.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'order-request.csv' });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $('status').textContent = 'CSV downloaded.';
});

/* ---------- Brands ---------- */
$('brandCat').innerHTML = Object.keys(BRANDS).map(k => `<option>${esc(k)}</option>`).join('');
const renderBrands = () => $('brandList').innerHTML = BRANDS[$('brandCat').value].map(b => `<li class="border-b border-walnut/30 py-3">${esc(b)}</li>`).join('');
$('brandCat').addEventListener('change', renderBrands);

/* ---------- Mobile menu ---------- */
const menuOpen = () => $('menu').classList.contains('open');
const toggleMenu = open => {
  $('menu').classList.toggle('open', open);
  $('menuBtn').setAttribute('aria-expanded', open);
  $('menuBtn').ariaLabel = $('menuBtn').title = open ? 'Close menu' : 'Open menu';
};
$('menuBtn').addEventListener('click', () => toggleMenu(!menuOpen()));
document.addEventListener('click', e => { if (menuOpen() && !e.target.closest('#menuBtn') && (e.target.closest('a') || !e.target.closest('#menu'))) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen()) { toggleMenu(false); $('menuBtn').focus(); } });

showDestination(); renderBrands(); renderResults(); renderOrder();
