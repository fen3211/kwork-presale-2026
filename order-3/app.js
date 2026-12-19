'use strict';

const STONES = {
  suvlik: {
    id: 'suvlik',
    name: 'Сувлик',
    tone: 'Светло-серый',
    origin: 'Урал, РФ',
    density: 2670,
    absorption: '0.24%',
    frost: 'F300',
    applications: 'Мощение площадей, ступени, бордюры, фасады',
    heroDims: '600 × 300 × 30 мм',
    cssClass: 'stone-suvlik'
  },
  anshun: {
    id: 'anshun',
    name: 'Ань Шунь',
    tone: 'Тёплый бежево-кремовый',
    origin: 'КНР, Шаньдун',
    density: 2640,
    absorption: '0.28%',
    frost: 'F200',
    applications: 'Облицовка цоколей, накладные ступени, террасы',
    heroDims: '600 × 600 × 20 мм',
    cssClass: 'stone-anshun'
  },
  silver: {
    id: 'silver',
    name: 'Сильвер',
    tone: 'Серебристо-серый',
    origin: 'Урал / СНГ',
    density: 2690,
    absorption: '0.21%',
    frost: 'F300',
    applications: 'Вентилируемые фасады, городское мощение, брусчатка',
    heroDims: '600 × 300 × 20 мм',
    cssClass: 'stone-silver'
  },
  gabbro: {
    id: 'gabbro',
    name: 'Габбро',
    tone: 'Глубокий чёрный',
    origin: 'Карелия, РФ',
    density: 3070,
    absorption: '0.10%',
    frost: 'F300',
    applications: 'Парадные группы, мемориальная архитектура, брусчатка',
    heroDims: '600 × 600 × 30 мм',
    cssClass: 'stone-gabbro'
  },
  labradorite: {
    id: 'labradorite',
    name: 'Лабрадорит',
    tone: 'Тёмно-серый с синеватой иризацией',
    origin: 'Житомирский щит',
    density: 2760,
    absorption: '0.18%',
    frost: 'F300',
    applications: 'Интерьерные слэбы, парадные ступени, облицовка',
    heroDims: '1500 × 350 × 40 мм',
    cssClass: 'stone-labradorite'
  }
};

const CATEGORIES = {
  plate: 'Гранитная плита',
  steps: 'Гранитные ступени',
  pavers: 'Гранитная брусчатка',
  curb: 'Гранитный бордюр'
};

const FINISHES = {
  thermo: { id: 'thermo', label: 'Термообработанная', short: 'Термо', cssClass: 'finish-thermo' },
  polished: { id: 'polished', label: 'Полированная', short: 'Полированная', cssClass: 'finish-polished' },
  sawn: { id: 'sawn', label: 'Пиленая', short: 'Пиленая', cssClass: 'finish-sawn' },
  split: { id: 'split', label: 'Колотая', short: 'Колотая', cssClass: 'finish-split' }
};

const PRODUCTS = [
  {
    id: 'plate-suvlik-600x300',
    title: 'Плита мощения Сувлик 600×300×30',
    category: 'plate',
    stone: 'suvlik',
    defaultFinish: 'thermo',
    availableFinishes: ['thermo', 'polished', 'sawn'],
    lengthMm: 600,
    widthMm: 300,
    thicknessMm: 30,
    unit: 'м²',
    stock: 480,
    price: 3450,
    badge: 'Складская акция',
    isPromo: true
  },
  {
    id: 'plate-anshun-600x600',
    title: 'Плита облицовочная Ань Шунь 600×600×20',
    category: 'plate',
    stone: 'anshun',
    defaultFinish: 'polished',
    availableFinishes: ['polished', 'thermo'],
    lengthMm: 600,
    widthMm: 600,
    thicknessMm: 20,
    unit: 'м²',
    stock: 310,
    price: 4200,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'plate-silver-600x300',
    title: 'Плита фасадная Сильвер 600×300×20',
    category: 'plate',
    stone: 'silver',
    defaultFinish: 'polished',
    availableFinishes: ['polished', 'thermo', 'sawn'],
    lengthMm: 600,
    widthMm: 300,
    thicknessMm: 20,
    unit: 'м²',
    stock: 265,
    price: 3890,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'plate-gabbro-600x600',
    title: 'Плита архитектурная Габбро 600×600×30',
    category: 'plate',
    stone: 'gabbro',
    defaultFinish: 'polished',
    availableFinishes: ['polished', 'thermo'],
    lengthMm: 600,
    widthMm: 600,
    thicknessMm: 30,
    unit: 'м²',
    stock: 190,
    price: 5400,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'plate-labradorite-600x300',
    title: 'Плита интерьерная Лабрадорит 600×300×20',
    category: 'plate',
    stone: 'labradorite',
    defaultFinish: 'polished',
    availableFinishes: ['polished', 'thermo'],
    lengthMm: 600,
    widthMm: 300,
    thicknessMm: 20,
    unit: 'м²',
    stock: 145,
    price: 5950,
    badge: 'Складская акция',
    isPromo: true
  },
  {
    id: 'steps-suvlik-1200x350',
    title: 'Ступень цельная Сувлик 1200×350×150',
    category: 'steps',
    stone: 'suvlik',
    defaultFinish: 'thermo',
    availableFinishes: ['thermo', 'polished', 'sawn'],
    lengthMm: 1200,
    widthMm: 350,
    thicknessMm: 150,
    unit: 'пог.м',
    stock: 86,
    price: 7800,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'steps-anshun-1000x330',
    title: 'Ступень накладная Ань Шунь 1000×330×30',
    category: 'steps',
    stone: 'anshun',
    defaultFinish: 'thermo',
    availableFinishes: ['thermo', 'polished'],
    lengthMm: 1000,
    widthMm: 330,
    thicknessMm: 30,
    unit: 'пог.м',
    stock: 140,
    price: 3950,
    badge: 'Складская акция',
    isPromo: true
  },
  {
    id: 'steps-gabbro-1200x350',
    title: 'Ступень с полосой противоскольжения Габбро 1200×350×30',
    category: 'steps',
    stone: 'gabbro',
    defaultFinish: 'polished',
    availableFinishes: ['polished', 'thermo'],
    lengthMm: 1200,
    widthMm: 350,
    thicknessMm: 30,
    unit: 'пог.м',
    stock: 64,
    price: 5600,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'steps-labradorite-1500x350',
    title: 'Ступень парадная Лабрадорит 1500×350×40',
    category: 'steps',
    stone: 'labradorite',
    defaultFinish: 'thermo',
    availableFinishes: ['thermo', 'polished'],
    lengthMm: 1500,
    widthMm: 350,
    thicknessMm: 40,
    unit: 'пог.м',
    stock: 42,
    price: 6900,
    badge: 'Под заказ 10 дн.',
    isPromo: false
  },
  {
    id: 'pavers-silver-200x100',
    title: 'Брусчатка полнопиленая Сильвер 200×100×60',
    category: 'pavers',
    stone: 'silver',
    defaultFinish: 'thermo',
    availableFinishes: ['thermo', 'sawn'],
    lengthMm: 200,
    widthMm: 100,
    thicknessMm: 60,
    unit: 'м²',
    stock: 620,
    price: 3650,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'pavers-gabbro-100x100',
    title: 'Брусчатка колотая Габбро 100×100×50',
    category: 'pavers',
    stone: 'gabbro',
    defaultFinish: 'split',
    availableFinishes: ['split', 'sawn'],
    lengthMm: 100,
    widthMm: 100,
    thicknessMm: 50,
    unit: 'м²',
    stock: 750,
    price: 2980,
    badge: 'Складская акция',
    isPromo: true
  },
  {
    id: 'pavers-suvlik-100x100',
    title: 'Брусчатка пилено-колотая Сувлик 100×100×80',
    category: 'pavers',
    stone: 'suvlik',
    defaultFinish: 'split',
    availableFinishes: ['split', 'thermo'],
    lengthMm: 100,
    widthMm: 100,
    thicknessMm: 80,
    unit: 'м²',
    stock: 540,
    price: 3250,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'curb-gp1-suvlik',
    title: 'Бордюр дорожный ГП-1 Сувлик 1000×300×150',
    category: 'curb',
    stone: 'suvlik',
    defaultFinish: 'sawn',
    availableFinishes: ['sawn', 'thermo'],
    lengthMm: 1000,
    widthMm: 150,
    thicknessMm: 300,
    unit: 'пог.м',
    stock: 380,
    price: 3400,
    badge: 'В наличии',
    isPromo: false
  },
  {
    id: 'curb-gp5-gabbro',
    title: 'Бордюр садовый ГП-5 Габбро 1000×200×80',
    category: 'curb',
    stone: 'gabbro',
    defaultFinish: 'sawn',
    availableFinishes: ['sawn', 'polished', 'thermo'],
    lengthMm: 1000,
    widthMm: 80,
    thicknessMm: 200,
    unit: 'пог.м',
    stock: 290,
    price: 2750,
    badge: 'В наличии',
    isPromo: false
  }
];

const state = {
  category: 'all',
  stone: 'all',
  finish: 'all',
  search: '',
  heroStone: 'suvlik',
  activeProduct: null,
  modalFinish: 'thermo',
  calcQty: 50,
  calcMargin: 5,
  estimateItems: []
};

const dom = {
  heroSpecimen: document.getElementById('heroSpecimen'),
  heroSpecimenName: document.getElementById('heroSpecimenName'),
  heroSpecimenOrigin: document.getElementById('heroSpecimenOrigin'),
  heroSpecimenDims: document.getElementById('heroSpecimenDims'),
  heroFilterStoneBtn: document.getElementById('heroFilterStoneBtn'),
  heroCalcBtn: document.getElementById('heroCalcBtn'),
  heroChips: document.querySelectorAll('[data-hero-stone]'),

  categoryTabs: document.getElementById('categoryTabs'),
  stoneFilters: document.getElementById('stoneFilters'),
  finishFilters: document.getElementById('finishFilters'),
  catalogSearch: document.getElementById('catalogSearch'),
  catalogCounter: document.getElementById('catalogCounter'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  catalogGrid: document.getElementById('catalogGrid'),
  catalogEmpty: document.getElementById('catalogEmpty'),
  stonesTableBody: document.getElementById('stonesTableBody'),

  productModal: document.getElementById('productModal'),
  closeProductModal: document.getElementById('closeProductModal'),
  modalStoneSurface: document.getElementById('modalStoneSurface'),
  modalFinishBadge: document.getElementById('modalFinishBadge'),
  modalFinishButtons: document.getElementById('modalFinishButtons'),
  modalCategory: document.getElementById('modalCategory'),
  modalStatus: document.getElementById('modalStatus'),
  modalTitle: document.getElementById('modalTitle'),
  modalPrice: document.getElementById('modalPrice'),
  modalStock: document.getElementById('modalStock'),
  modalSpecs: document.getElementById('modalSpecs'),

  calcUnitLabel: document.getElementById('calcUnitLabel'),
  calcQtyLabel: document.getElementById('calcQtyLabel'),
  calcQtyInput: document.getElementById('calcQtyInput'),
  calcPresets: document.querySelectorAll('.preset-btn'),
  marginButtons: document.querySelectorAll('.margin-btn'),
  calcTotalVolume: document.getElementById('calcTotalVolume'),
  calcPiecesCount: document.getElementById('calcPiecesCount'),
  calcTotalPrice: document.getElementById('calcTotalPrice'),
  calcStockAlert: document.getElementById('calcStockAlert'),
  addToEstimateBtn: document.getElementById('addToEstimateBtn'),

  openEstimateBtn: document.getElementById('openEstimateBtn'),
  footerEstimateBtn: document.getElementById('footerEstimateBtn'),
  estimateCount: document.getElementById('estimateCount'),
  estimateDrawer: document.getElementById('estimateDrawer'),
  closeEstimateDrawer: document.getElementById('closeEstimateDrawer'),
  estimateList: document.getElementById('estimateList'),
  estimateEmpty: document.getElementById('estimateEmpty'),
  estimateTotalBar: document.getElementById('estimateTotalBar'),
  estimateGrandTotal: document.getElementById('estimateGrandTotal'),
  estimateForm: document.getElementById('estimateForm'),
  clientName: document.getElementById('clientName'),
  clientPhone: document.getElementById('clientPhone'),
  clientComment: document.getElementById('clientComment'),
  errorName: document.getElementById('errorName'),
  errorPhone: document.getElementById('errorPhone'),
  estimateSuccess: document.getElementById('estimateSuccess'),
  successSummary: document.getElementById('successSummary'),
  resetSuccessBtn: document.getElementById('resetSuccessBtn'),

  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileNavDrawer: document.getElementById('mobileNavDrawer'),
  toast: document.getElementById('toast')
};

const formatCurrency = (value) =>
  `${new Intl.NumberFormat('ru-RU').format(Math.round(value))} ₽`;

const formatNumber = (value, maxDecimals = 1) =>
  new Intl.NumberFormat('ru-RU', { maximumFractionDigits: maxDecimals }).format(value);

const formatDimensions = (product) =>
  `${product.lengthMm}×${product.widthMm}×${product.thicknessMm} мм`;

let toastTimer = null;
function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 3200);
}

/* ======================================================
   Hero Interactive Stone Preview
   ====================================================== */
function updateHeroSpecimen(stoneKey) {
  const stone = STONES[stoneKey];
  if (!stone) return;

  state.heroStone = stoneKey;
  dom.heroSpecimen.className = `stone-surface ${stone.cssClass} finish-thermo`;
  dom.heroSpecimen.setAttribute('aria-label', `Визуальный образец фактуры гранита ${stone.name}`);
  dom.heroSpecimenName.textContent = stone.name;
  dom.heroSpecimenOrigin.textContent = `${stone.tone} · ${stone.origin} · ${formatNumber(stone.density, 0)} кг/м³`;
  dom.heroSpecimenDims.textContent = stone.heroDims;

  dom.heroChips.forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.heroStone === stoneKey);
  });
}

/* ======================================================
   Catalog Filtering & Rendering
   ====================================================== */
function getFilteredProducts() {
  const query = state.search.trim().toLowerCase().replace(/x|х|\*/g, '×');

  return PRODUCTS.filter((item) => {
    if (state.category !== 'all' && item.category !== state.category) return false;
    if (state.stone !== 'all' && item.stone !== state.stone) return false;
    if (state.finish !== 'all' && !item.availableFinishes.includes(state.finish)) return false;

    if (query) {
      const stoneName = STONES[item.stone].name.toLowerCase();
      const catName = CATEGORIES[item.category].toLowerCase();
      const dims = formatDimensions(item).toLowerCase();
      const haystack = `${item.title.toLowerCase()} ${stoneName} ${catName} ${dims}`;
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

function hasActiveFilters() {
  return (
    state.category !== 'all' ||
    state.stone !== 'all' ||
    state.finish !== 'all' ||
    state.search.trim().length > 0
  );
}

function syncFilterButtons() {
  dom.categoryTabs.querySelectorAll('.cat-tab').forEach((btn) => {
    const active = btn.dataset.category === state.category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  dom.stoneFilters.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.stone === state.stone);
  });

  dom.finishFilters.querySelectorAll('.finish-chip').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.finish === state.finish);
  });
}

function renderCatalog() {
  const items = getFilteredProducts();
  dom.catalogCounter.textContent = `Найдено позиций: ${items.length}`;
  dom.resetFiltersBtn.hidden = !hasActiveFilters();

  if (items.length === 0) {
    dom.catalogGrid.innerHTML = '';
    dom.catalogEmpty.hidden = false;
    return;
  }

  dom.catalogEmpty.hidden = true;
  const activeFinishOverride = state.finish !== 'all' ? state.finish : null;

  dom.catalogGrid.innerHTML = items
    .map((item) => {
      const stone = STONES[item.stone];
      const finishKey = activeFinishOverride || item.defaultFinish;
      const finish = FINISHES[finishKey];
      const dims = formatDimensions(item);

      return `
        <article class="product-card" data-product-id="${item.id}">
          <div class="card-visual" data-open-id="${item.id}" role="button" tabindex="0" aria-label="Открыть ${item.title}">
            <span class="card-badge ${item.isPromo ? 'is-promo' : ''}">${item.badge}</span>
            <div class="stone-surface ${stone.cssClass} ${finish.cssClass}">
              <div class="stone-grain"></div>
              <div class="stone-sheen"></div>
              <div class="specimen-overlay-meta">
                <span class="specimen-tag">Образец фактуры</span>
                <span class="specimen-spec-badge">${finish.short}</span>
              </div>
            </div>
          </div>
          <div class="card-body">
            <div>
              <div class="card-meta">${CATEGORIES[item.category]} · ${stone.name}</div>
              <h3 class="card-title" data-open-id="${item.id}">${item.title}</h3>
            </div>
            <dl class="card-specs">
              <div class="card-spec-item">
                <dt>Формат</dt>
                <dd>${dims}</dd>
              </div>
              <div class="card-spec-item">
                <dt>Обработка</dt>
                <dd>${finish.label}</dd>
              </div>
              <div class="card-spec-item">
                <dt>Месторождение</dt>
                <dd>${stone.origin}</dd>
              </div>
              <div class="card-spec-item">
                <dt>Остаток на складе</dt>
                <dd>${formatNumber(item.stock, 0)} ${item.unit}</dd>
              </div>
            </dl>
            <div class="card-footer">
              <div class="card-price-block">
                <span class="card-price">${formatCurrency(item.price)}</span>
                <span class="card-price-unit">за 1 ${item.unit}</span>
              </div>
              <button type="button" class="card-action-btn" data-open-id="${item.id}">
                Подробнее и расчёт
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function resetFilters() {
  state.category = 'all';
  state.stone = 'all';
  state.finish = 'all';
  state.search = '';
  dom.catalogSearch.value = '';
  syncFilterButtons();
  renderCatalog();
}

/* ======================================================
   Stones Comparison Table
   ====================================================== */
function renderStonesTable() {
  dom.stonesTableBody.innerHTML = Object.values(STONES)
    .map(
      (stone) => `
      <tr>
        <td>
          <div class="stone-cell-brand">
            <span class="stone-cell-swatch ${stone.cssClass}"></span>
            <span class="stone-cell-name">${stone.name}</span>
          </div>
        </td>
        <td data-label="Оттенок">${stone.tone}</td>
        <td data-label="Месторождение">${stone.origin}</td>
        <td data-label="Плотность">${formatNumber(stone.density, 0)} кг/м³</td>
        <td data-label="Водопоглощение">${stone.absorption}</td>
        <td data-label="Основное применение">${stone.applications}</td>
        <td>
          <button type="button" class="btn-table-filter" data-filter-stone="${stone.id}">
            Смотреть в каталоге
          </button>
        </td>
      </tr>
    `
    )
    .join('');
}

/* ======================================================
   Product Detail Modal & Calculator
   ====================================================== */
let lastFocusedElement = null;

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  lastFocusedElement = document.activeElement;
  state.activeProduct = product;

  const preferredFinish =
    state.finish !== 'all' && product.availableFinishes.includes(state.finish)
      ? state.finish
      : product.defaultFinish;
  state.modalFinish = preferredFinish;

  state.calcQty = product.unit === 'пог.м' ? 30 : 50;
  dom.calcQtyInput.value = String(state.calcQty);

  const stone = STONES[product.stone];
  dom.modalCategory.textContent = `${CATEGORIES[product.category]} · ${stone.name}`;
  dom.modalStatus.textContent = product.badge;
  dom.modalStatus.className = `modal-status ${product.isPromo ? 'is-promo' : ''}`;
  dom.modalTitle.textContent = product.title;
  dom.modalPrice.textContent = `${formatCurrency(product.price)} / ${product.unit}`;
  dom.modalStock.textContent = `На складе: ${formatNumber(product.stock, 0)} ${product.unit}`;

  dom.calcUnitLabel.textContent = `Единица расчёта: ${product.unit}`;
  dom.calcQtyLabel.textContent =
    product.unit === 'пог.м' ? 'Необходимая длина, пог.м' : 'Необходимая площадь, м²';

  renderModalVisual();
  renderModalSpecs();
  updateCalculator();

  dom.productModal.hidden = false;
  document.body.style.overflow = 'hidden';
  dom.closeProductModal.focus();
}

function renderModalVisual() {
  const product = state.activeProduct;
  const stone = STONES[product.stone];
  const finish = FINISHES[state.modalFinish];

  dom.modalStoneSurface.className = `stone-surface ${stone.cssClass} ${finish.cssClass}`;
  dom.modalFinishBadge.textContent = finish.label;

  dom.modalFinishButtons.innerHTML = product.availableFinishes
    .map((finishKey) => {
      const f = FINISHES[finishKey];
      const active = finishKey === state.modalFinish;
      return `
        <button type="button" class="switcher-btn ${active ? 'is-active' : ''}" data-modal-finish="${finishKey}">
          ${f.label}
        </button>
      `;
    })
    .join('');
}

function renderModalSpecs() {
  const product = state.activeProduct;
  const stone = STONES[product.stone];
  const finish = FINISHES[state.modalFinish];

  const rows = [
    ['Формат изделия', formatDimensions(product)],
    ['Толщина', `${product.thicknessMm} мм`],
    ['Порода камня', `${stone.name} (${stone.tone.toLowerCase()})`],
    ['Месторождение', stone.origin],
    ['Плотность', `${formatNumber(stone.density, 0)} кг/м³`],
    ['Водопоглощение / Мороз.', `${stone.absorption} · ${stone.frost}`],
    ['Выбранная обработка', finish.label],
    ['Остаток на складе', `${formatNumber(product.stock, 0)} ${product.unit}`]
  ];

  dom.modalSpecs.innerHTML = rows
    .map(
      ([label, value]) => `
      <div class="spec-row">
        <dt>${label}</dt>
        <dd>${value}</dd>
      </div>
    `
    )
    .join('');
}

function calculateBreakdown(product, rawQty, marginPct) {
  const qty = Math.max(1, Number(rawQty) || 1);
  const totalWithMargin = qty * (1 + marginPct / 100);

  let pieces = 0;
  if (product.unit === 'м²') {
    const pieceArea = (product.lengthMm / 1000) * (product.widthMm / 1000);
    pieces = Math.ceil(totalWithMargin / pieceArea);
  } else {
    const pieceLength = product.lengthMm / 1000;
    pieces = Math.ceil(totalWithMargin / pieceLength);
  }

  const totalCost = totalWithMargin * product.price;
  return {
    qty,
    totalWithMargin,
    pieces,
    totalCost
  };
}

function updateCalculator() {
  const product = state.activeProduct;
  if (!product) return;

  const { totalWithMargin, pieces, totalCost } = calculateBreakdown(
    product,
    state.calcQty,
    state.calcMargin
  );

  dom.calcTotalVolume.textContent = `${formatNumber(totalWithMargin, 1)} ${product.unit}`;
  dom.calcPiecesCount.textContent = `${formatNumber(pieces, 0)} шт`;
  dom.calcTotalPrice.textContent = formatCurrency(totalCost);

  if (totalWithMargin > product.stock) {
    const deficit = totalWithMargin - product.stock;
    dom.calcStockAlert.textContent =
      `В наличии ${formatNumber(product.stock, 0)} ${product.unit}. Недостающие ${formatNumber(deficit, 1)} ${product.unit} дорежем из слэбов под заказ за 7–10 рабочих дней.`;
    dom.calcStockAlert.hidden = false;
  } else {
    dom.calcStockAlert.hidden = true;
  }
}

function closeProductModal() {
  dom.productModal.hidden = true;
  document.body.style.overflow = '';
  state.activeProduct = null;
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* ======================================================
   Estimate Basket Drawer
   ====================================================== */
function renderEstimateDrawer() {
  const count = state.estimateItems.length;
  dom.estimateCount.textContent = String(count);
  dom.estimateCount.classList.toggle('has-items', count > 0);

  if (count === 0) {
    dom.estimateList.innerHTML = '';
    dom.estimateEmpty.hidden = false;
    dom.estimateTotalBar.hidden = true;
    return;
  }

  dom.estimateEmpty.hidden = true;
  dom.estimateTotalBar.hidden = false;

  let grandTotal = 0;

  dom.estimateList.innerHTML = state.estimateItems
    .map((entry, idx) => {
      grandTotal += entry.totalCost;
      const stone = STONES[entry.product.stone];
      const finish = FINISHES[entry.finish];
      return `
        <div class="estimate-item">
          <div class="estimate-item-swatch ${stone.cssClass} ${finish.cssClass}"></div>
          <div>
            <div class="estimate-item-title">${entry.product.title}</div>
            <div class="estimate-item-meta">
              ${finish.label} · ${formatNumber(entry.totalWithMargin, 1)} ${entry.product.unit} (запас +${entry.margin}%) · ${formatNumber(entry.pieces, 0)} шт
            </div>
            <div class="estimate-item-cost">${formatCurrency(entry.totalCost)}</div>
          </div>
          <button type="button" class="estimate-remove-btn" data-remove-index="${idx}" aria-label="Удалить позицию">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      `;
    })
    .join('');

  dom.estimateGrandTotal.textContent = formatCurrency(grandTotal);
}

function addCurrentProductToEstimate() {
  const product = state.activeProduct;
  if (!product) return;

  const calc = calculateBreakdown(product, state.calcQty, state.calcMargin);
  const existing = state.estimateItems.find(
    (item) => item.product.id === product.id && item.finish === state.modalFinish
  );

  if (existing) {
    existing.qty = calc.qty;
    existing.margin = state.calcMargin;
    existing.totalWithMargin = calc.totalWithMargin;
    existing.pieces = calc.pieces;
    existing.totalCost = calc.totalCost;
  } else {
    state.estimateItems.push({
      product,
      finish: state.modalFinish,
      qty: calc.qty,
      margin: state.calcMargin,
      totalWithMargin: calc.totalWithMargin,
      pieces: calc.pieces,
      totalCost: calc.totalCost
    });
  }

  dom.estimateSuccess.hidden = true;
  dom.estimateForm.hidden = false;
  renderEstimateDrawer();
  closeProductModal();
  showToast(`Позиция добавлена в расчёт (${formatNumber(calc.totalWithMargin, 1)} ${product.unit})`);
}

function openEstimateDrawer() {
  lastFocusedElement = document.activeElement;
  renderEstimateDrawer();
  dom.estimateDrawer.hidden = false;
  document.body.style.overflow = 'hidden';
  dom.closeEstimateDrawer.focus();
}

function closeEstimateDrawer() {
  dom.estimateDrawer.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* ======================================================
   Event Binding
   ====================================================== */
function bindEvents() {
  // Hero stone switcher
  dom.heroChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      updateHeroSpecimen(chip.dataset.heroStone);
    });
  });

  dom.heroFilterStoneBtn.addEventListener('click', () => {
    state.stone = state.heroStone;
    state.category = 'all';
    syncFilterButtons();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  dom.heroCalcBtn.addEventListener('click', openEstimateDrawer);

  // Category tabs
  dom.categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.category = btn.dataset.category;
    syncFilterButtons();
    renderCatalog();
  });

  // Stone swatches
  dom.stoneFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch-btn');
    if (!btn) return;
    state.stone = btn.dataset.stone;
    syncFilterButtons();
    renderCatalog();
  });

  // Finish chips
  dom.finishFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.finish-chip');
    if (!btn) return;
    state.finish = btn.dataset.finish;
    syncFilterButtons();
    renderCatalog();
  });

  // Search input
  dom.catalogSearch.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  dom.resetFiltersBtn.addEventListener('click', resetFilters);
  dom.emptyResetBtn.addEventListener('click', resetFilters);

  // Product grid delegation
  dom.catalogGrid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-id]');
    if (!trigger) return;
    openProductModal(trigger.dataset.openId);
  });

  dom.catalogGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = e.target.closest('[data-open-id]');
      if (!trigger) return;
      e.preventDefault();
      openProductModal(trigger.dataset.openId);
    }
  });

  // Stones table filter delegation
  dom.stonesTableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter-stone]');
    if (!btn) return;
    state.stone = btn.dataset.filterStone;
    state.category = 'all';
    syncFilterButtons();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  // Product modal interactions
  dom.modalFinishButtons.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal-finish]');
    if (!btn) return;
    state.modalFinish = btn.dataset.modalFinish;
    renderModalVisual();
    renderModalSpecs();
  });

  dom.calcQtyInput.addEventListener('input', (e) => {
    state.calcQty = Math.max(1, Number(e.target.value) || 1);
    updateCalculator();
  });

  dom.calcPresets.forEach((btn) => {
    btn.addEventListener('click', () => {
      const qty = Number(btn.dataset.qty);
      state.calcQty = qty;
      dom.calcQtyInput.value = String(qty);
      updateCalculator();
    });
  });

  dom.marginButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.calcMargin = Number(btn.dataset.margin);
      dom.marginButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      updateCalculator();
    });
  });

  dom.addToEstimateBtn.addEventListener('click', addCurrentProductToEstimate);
  dom.closeProductModal.addEventListener('click', closeProductModal);
  dom.productModal.addEventListener('click', (e) => {
    if (e.target === dom.productModal) closeProductModal();
  });

  // Estimate drawer interactions
  dom.openEstimateBtn.addEventListener('click', openEstimateDrawer);
  dom.footerEstimateBtn.addEventListener('click', openEstimateDrawer);
  dom.closeEstimateDrawer.addEventListener('click', closeEstimateDrawer);
  dom.estimateDrawer.addEventListener('click', (e) => {
    if (e.target === dom.estimateDrawer) closeEstimateDrawer();
  });

  dom.estimateList.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-index]');
    if (!removeBtn) return;
    const index = Number(removeBtn.dataset.removeIndex);
    state.estimateItems.splice(index, 1);
    renderEstimateDrawer();
  });

  dom.estimateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = dom.clientName.value.trim();
    const phoneVal = dom.clientPhone.value.trim();

    dom.errorName.hidden = Boolean(nameVal);
    dom.clientName.classList.toggle('is-invalid', !nameVal);

    dom.errorPhone.hidden = Boolean(phoneVal);
    dom.clientPhone.classList.toggle('is-invalid', !phoneVal);

    if (!nameVal || !phoneVal) return;

    const count = state.estimateItems.length;
    const total = state.estimateItems.reduce((sum, item) => sum + item.totalCost, 0);
    const itemsNote =
      count > 0
        ? `В смету включено позиций: ${count} на ориентировочную сумму ${formatCurrency(total)}.`
        : 'Сформирована индивидуальная заявка на подбор камня.';

    dom.successSummary.textContent = `${nameVal}, заявка зафиксирована для контакта ${phoneVal}. ${itemsNote} Подготовим расчёт и направим фотографии складских партий.`;

    dom.estimateForm.hidden = true;
    dom.estimateSuccess.hidden = false;
  });

  dom.resetSuccessBtn.addEventListener('click', () => {
    state.estimateItems = [];
    dom.estimateForm.reset();
    dom.estimateSuccess.hidden = true;
    dom.estimateForm.hidden = false;
    renderEstimateDrawer();
  });

  // Mobile menu toggle
  dom.mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = dom.mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    dom.mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
    dom.mobileNavDrawer.hidden = isExpanded;
  });

  dom.mobileNavDrawer.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      dom.mobileNavDrawer.hidden = true;
    }
  });

  // Global Escape handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!dom.productModal.hidden) closeProductModal();
      if (!dom.estimateDrawer.hidden) closeEstimateDrawer();
    }
  });
}

/* ======================================================
   Init
   ====================================================== */
updateHeroSpecimen('suvlik');
renderStonesTable();
renderCatalog();
renderEstimateDrawer();
bindEvents();
