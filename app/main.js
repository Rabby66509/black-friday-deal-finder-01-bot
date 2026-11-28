// The deal finder itself: a list page with search, filters and sorting,
// and a page for each deal, on hash routes. The deals live in deals.js,
// so the site needs no network to show them; each deal links out to its
// store. window.__shotReady is false while a page renders and true once
// it is on screen, so a screenshot script knows when to capture.
//
//   #/            the list, with search and filters
//   #/deal/<id>   one deal
//
// Filters live in the URL too (#/?q=…&cat=…&store=…&min=…&sort=…), so a
// filtered view is a real page of the site, not a momentary state.

import { CATEGORIES, STORES, deals } from './deals.js';
import { dealPage, listPage, missingPage, percentOff } from './views.js';

const app = document.getElementById('app');
const searchInput = document.getElementById('search');
const categoryBar = document.getElementById('categories');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const sortSelect = document.getElementById('sort');
const controls = document.getElementById('controls');

const SORTS = {
  discount: (a, b) => percentOff(b) - percentOff(a) || a.price - b.price,
  priceAsc: (a, b) => a.price - b.price,
  priceDesc: (a, b) => b.price - a.price,
  score: (a, b) => b.score - a.score,
};

function readState() {
  const hash = location.hash.slice(1);
  const [path, query] = hash.split('?');
  const params = new URLSearchParams(query || '');
  return {
    path: path || '/',
 
    q: params.get('q') || '',
    cat: params.get('cat') || 'All',
    store: params.get('store') || 'All',
    min: Number(params.get('min') || '0'),
    sort: SORTS[params.get('sort')] ? params.get('sort') : 'discount',
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat !== 'All') params.set('cat', state.cat);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.min > 0) params.set('min', String(state.min));
  if (state.sort !== 'discount') params.set('sort', state.sort);
  const query = params.toString();
  history.replaceState(null, '', `#/${query ? `?${query}` : ''}`);
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  const list = deals.filter((d) => {
    if (state.cat !== 'All' && d.category !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (percentOff(d) < state.min) return false;
    if (q) {
      const hay = `${d.title} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return list.sort(SORTS[state.sort]);
}

function syncControls(state) {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  discountSelect.value = String(state.min);
  sortSelect.value = state.sort;
  for (const chip of categoryBar.querySelectorAll('[data-cat]')) {
    chip.classList.toggle('active', chip.dataset.cat === state.cat);
    chip.setAttribute('aria-pressed', chip.dataset.cat === state.cat ? 'true' : 'false');
  }
}

function render() {
  window.__shotReady = false;
  const state = readState();
  const dealMatch = state.path.match(/^\/deal\/([^/?]+)/);
  if (dealMatch) {
    controls.hidden = true;
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : 'Not found'} | Friday Finds`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    controls.hidden = false;
    syncControls(state);
    const list = applyFilters(state);
    document.title = 'Friday Finds — Real Black Friday deals, checked tonight';
    app.innerHTML = listPage(list, deals.length);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function buildControls() {
  const all = document.createElement('button');
  all.type = 'button';
  all.dataset.cat = 'All';
  all.textContent = 'All';
  categoryBar.append(all);
  for (const cat of CATEGORIES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.dataset.cat = cat;
    chip.textContent = cat;
    categoryBar.append(chip);
  }
  for (const store of STORES) {
    const option = document.createElement('option');
    option.value = store;
    option.textContent = store;
    storeSelect.append(option);
  }
}

buildControls();

searchInput.addEventListener('input', () => {
  const state = readState();
  state.q = searchInput.value;
  writeState(state);
  render();
});
categoryBar.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-cat]');
  if (!chip) return;
  const state = readState();
  state.cat = chip.dataset.cat;
  writeState(state);
  render();
});
storeSelect.addEventListener('change', () => {
  const state = readState();
  state.store = storeSelect.value;
  writeState(state);
  render();
});
discountSelect.addEventListener('change', () => {
  const state = readState();
  state.min = Number(discountSelect.value);
  writeState(state);
  render();
});
sortSelect.addEventListener('change', () => {
  const state = readState();
  state.sort = sortSelect.value;
  writeState(state);
  render();
});

window.addEventListener('hashchange', render);
render();
