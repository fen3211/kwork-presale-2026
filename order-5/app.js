const BRANDS = [
  {
    id: 'evo',
    name: 'Evo-Plastik',
    shortTag: 'ПП 8 мм',
    material: 'Листовой экструзионный полипропилен 8 мм',
    technology: 'Экструзионная сварка прутком',
    wallMm: 8,
    ribsDesc: 'Сварные вертикальные рёбра',
    ribStyle: 'welded',
    warranty: '25 лет (паспорт завода)',
    ugvNote: 'До среднего УГВ при засыпке ЦПС',
    summary: 'Точная геометрия из листового полипропилена 8 мм. Легко конфигурируется под проём, подходит для большинства сухих и умеренно влажных гаражей.',
    colors: {
      swatchName: 'Графитовый полипропилен',
      outerMain: '#272D36',
      outerSide: '#1E232B',
      innerWall: '#353D48',
      innerBack: '#2D343E',
      floor: '#232931',
      rim: '#434C59',
      rib: '#15191F',
      stroke: '#11151B'
    },
    models: [
      { id: 'evo-3000', sku: 'EVO-3000-PP8', length: 3000, width: 1000, depth: 1500, weight: 158, basePrice: 54900, installPrice: 36000, garageClass: 'short', garageLabel: 'до 4 м' },
      { id: 'evo-3500', sku: 'EVO-3500-PP8', length: 3500, width: 1000, depth: 1600, weight: 185, basePrice: 62000, installPrice: 39000, garageClass: 'medium', garageLabel: '4–5 м' },
      { id: 'evo-4000', sku: 'EVO-4000-PP8', length: 4000, width: 1100, depth: 1650, weight: 218, basePrice: 71500, installPrice: 43000, garageClass: 'medium', garageLabel: '4–5 м' },
      { id: 'evo-4500', sku: 'EVO-4500-PP8', length: 4500, width: 1150, depth: 1750, weight: 256, basePrice: 83000, installPrice: 48000, garageClass: 'long', garageLabel: 'от 5 м' },
      { id: 'evo-5000', sku: 'EVO-5000-PP8', length: 5000, width: 1200, depth: 1800, weight: 294, basePrice: 94500, installPrice: 53000, garageClass: 'long', garageLabel: 'от 5 м' }
    ]
  },
  {
    id: 'tingard',
    name: 'Тингард',
    shortTag: 'ПЭ 12 мм',
    material: 'Бесшовный ротоформовочный полиэтилен 12 мм',
    technology: 'Цельнолитое ротоформование без швов',
    wallMm: 12,
    ribsDesc: 'Монолитный профиль корпуса',
    ribStyle: 'roto',
    warranty: '50 лет на герметичность',
    ugvNote: 'Высокий УГВ и пучинистые грунты',
    summary: 'Цельнолитая бесшовная чаша со стенкой 12 мм из пищевого полиэтилена. Полностью исключает течь по швам при высоком уровне грунтовых вод.',
    colors: {
      swatchName: 'Бирюзово-голубой полиэтилен',
      outerMain: '#3E8FA9',
      outerSide: '#32788F',
      innerWall: '#60AFC9',
      innerBack: '#4F9BB5',
      floor: '#4389A1',
      rim: '#7AC4DC',
      rib: '#286478',
      stroke: '#1C4D5E'
    },
    models: [
      { id: 'tin-2800', sku: 'TNG-2800-PE12', length: 2800, width: 950, depth: 1500, weight: 192, basePrice: 74000, installPrice: 38000, garageClass: 'short', garageLabel: 'до 4 м' },
      { id: 'tin-3600', sku: 'TNG-3600-PE12', length: 3600, width: 1000, depth: 1600, weight: 238, basePrice: 89500, installPrice: 42000, garageClass: 'medium', garageLabel: '4–5 м' },
      { id: 'tin-4200', sku: 'TNG-4200-PE12', length: 4200, width: 1100, depth: 1700, weight: 286, basePrice: 106000, installPrice: 47000, garageClass: 'medium', garageLabel: '4–5 м' }
    ]
  },
  {
    id: 'bars',
    name: 'Барс-Пласт',
    shortTag: 'ПП 10 мм',
    material: 'Усиленный полипропилен с внешним оребрением 10 мм',
    technology: 'Усиленный каркас с шагом рёбер 400 мм',
    wallMm: 10,
    ribsDesc: 'Массивный силовой бандаж',
    ribStyle: 'heavy',
    warranty: '30 лет по ТУ завода',
    ugvNote: 'Сложные глины, глубокая посадка',
    summary: 'Утолщённая стенка 10 мм и частые наружные силовые рёбра для тяжёлых суглинков. Повышенная жёсткость бортов под заезд кроссоверов и микроавтобусов.',
    colors: {
      swatchName: 'Технический тёмно-синий ПП',
      outerMain: '#1E3A6D',
      outerSide: '#172E58',
      innerWall: '#2C5091',
      innerBack: '#24447D',
      floor: '#1B3563',
      rim: '#3A64AD',
      rib: '#102142',
      stroke: '#0C1833'
    },
    models: [
      { id: 'bars-3200', sku: 'BRS-3200-PP10', length: 3200, width: 1050, depth: 1550, weight: 184, basePrice: 63500, installPrice: 38000, garageClass: 'short', garageLabel: 'до 4 м' },
      { id: 'bars-3800', sku: 'BRS-3800-PP10', length: 3800, width: 1050, depth: 1650, weight: 216, basePrice: 74900, installPrice: 41000, garageClass: 'medium', garageLabel: '4–5 м' },
      { id: 'bars-4400', sku: 'BRS-4400-PP10', length: 4400, width: 1100, depth: 1700, weight: 254, basePrice: 86500, installPrice: 46000, garageClass: 'long', garageLabel: 'от 5 м' },
      { id: 'bars-4800', sku: 'BRS-4800-PP10', length: 4800, width: 1200, depth: 1800, weight: 302, basePrice: 99000, installPrice: 51000, garageClass: 'long', garageLabel: 'от 5 м' }
    ]
  }
];

const OPTIONS = [
  { id: 'ladder', label: 'Встроенная лестница', shortLabel: 'Лестница', price: 6400, weight: 14 },
  { id: 'lighting', label: 'LED-подсветка IP65', shortLabel: 'LED IP65', price: 5200, weight: 3 },
  { id: 'shelves', label: 'Ниши и полки для инструмента', shortLabel: 'Полки', price: 4800, weight: 6 },
  { id: 'deck', label: 'Металлический настил', shortLabel: 'Настил', price: 11900, weight: 38 }
];

const state = {
  brandId: 'evo',
  modelId: 'evo-3500',
  viewMode: 'iso',
  deliveryMode: 'pit',
  selectedOptions: new Set(['ladder']),
  tableBrandFilter: 'all',
  tableLengthFilter: 'all'
};

const els = {
  brandSelector: document.getElementById('brandSelector'),
  brandSummary: document.getElementById('brandSummary'),
  modelsCountNote: document.getElementById('modelsCountNote'),
  sizeSelector: document.getElementById('sizeSelector'),
  optionsSelector: document.getElementById('optionsSelector'),
  deliveryButtons: document.querySelectorAll('[data-delivery]'),
  deliveryHint: document.getElementById('deliveryHint'),
  viewTabs: document.querySelectorAll('[data-view]'),
  blueprintLayer: document.getElementById('blueprintLayer'),
  bpSku: document.getElementById('bpSku'),
  bpMaterial: document.getElementById('bpMaterial'),
  bpSwatch: document.getElementById('bpSwatch'),
  bpColorName: document.getElementById('bpColorName'),
  bpActiveOptionsBadge: document.getElementById('bpActiveOptionsBadge'),
  statDims: document.getElementById('statDims'),
  statVolume: document.getElementById('statVolume'),
  statWeight: document.getElementById('statWeight'),
  statWall: document.getElementById('statWall'),
  priceCaption: document.getElementById('priceCaption'),
  totalPrice: document.getElementById('totalPrice'),
  priceBreakdown: document.getElementById('priceBreakdown'),
  brandsOverviewGrid: document.getElementById('brandsOverviewGrid'),
  tableBrandFilter: document.getElementById('tableBrandFilter'),
  tableLengthFilter: document.getElementById('tableLengthFilter'),
  catalogTableBody: document.getElementById('catalogTableBody'),
  tableCountBadge: document.getElementById('tableCountBadge'),
  tableEmptyState: document.getElementById('tableEmptyState'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  footerSelectedSummary: document.getElementById('footerSelectedSummary'),
  footerOrderForm: document.getElementById('footerOrderForm'),
  footerFormFeedback: document.getElementById('footerFormFeedback'),
  openOrderModalBtn: document.getElementById('openOrderModal'),
  orderModal: document.getElementById('orderModal'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  modalTitle: document.getElementById('modalTitle'),
  modalSubtitle: document.getElementById('modalSubtitle'),
  modalSpecBrandModel: document.getElementById('modalSpecBrandModel'),
  modalSpecOptions: document.getElementById('modalSpecOptions'),
  modalSpecDelivery: document.getElementById('modalSpecDelivery'),
  modalSpecPrice: document.getElementById('modalSpecPrice'),
  modalOrderForm: document.getElementById('modalOrderForm'),
  modalFormFeedback: document.getElementById('modalFormFeedback'),
  faqAccordion: document.getElementById('faqAccordion'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileDrawer: document.getElementById('mobileDrawer')
};

function formatPrice(val) {
  return `${val.toLocaleString('ru-RU')} ₽`;
}

function getCurrentBrand() {
  return BRANDS.find((b) => b.id === state.brandId) || BRANDS[0];
}

function getCurrentModel() {
  const brand = getCurrentBrand();
  return brand.models.find((m) => m.id === state.modelId) || brand.models[0];
}

function computeConfiguration() {
  const brand = getCurrentBrand();
  const model = getCurrentModel();
  let optionsPrice = 0;
  let optionsWeight = 0;
  const activeOptionLabels = [];
  const skuSuffix = [];

  OPTIONS.forEach((opt) => {
    if (state.selectedOptions.has(opt.id)) {
      optionsPrice += opt.price;
      optionsWeight += opt.weight;
      activeOptionLabels.push(opt.shortLabel);
      skuSuffix.push(opt.id[0].toUpperCase());
    }
  });

  const installCost = state.deliveryMode === 'turnkey' ? model.installPrice : 0;
  const totalPrice = model.basePrice + optionsPrice + installCost;
  const totalWeight = model.weight + optionsWeight;
  const volumeM3 = (model.length * model.width * model.depth) / 1e9;
  const fullSku = skuSuffix.length > 0 ? `${model.sku}-${skuSuffix.join('')}` : model.sku;

  return {
    brand,
    model,
    optionsPrice,
    installCost,
    totalPrice,
    totalWeight,
    volumeM3,
    activeOptionLabels,
    fullSku
  };
}

function renderBrandSelector() {
  els.brandSelector.innerHTML = '';
  BRANDS.forEach((brand) => {
    const isActive = brand.id === state.brandId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `brand-tab${isActive ? ' is-active' : ''}`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(isActive));
    btn.innerHTML = `
      <span class="brand-tab-head">
        <span class="brand-dot" style="background:${brand.colors.outerMain}"></span>
        <span class="brand-tab-name">${brand.name}</span>
      </span>
      <span class="brand-tab-wall">${brand.shortTag} · ${brand.models.length} разм.</span>
    `;
    btn.addEventListener('click', () => {
      if (state.brandId === brand.id) return;
      state.brandId = brand.id;
      const midIndex = Math.min(1, brand.models.length - 1);
      state.modelId = brand.models[midIndex].id;
      updateAll();
    });
    els.brandSelector.appendChild(btn);
  });
}

function renderSizeSelector() {
  const brand = getCurrentBrand();
  els.brandSummary.textContent = brand.summary;
  els.modelsCountNote.textContent = `${brand.models.length} типоразмера`;
  els.sizeSelector.innerHTML = '';

  brand.models.forEach((model) => {
    const isActive = model.id === state.modelId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `size-chip${isActive ? ' is-active' : ''}`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(isActive));
    btn.innerHTML = `
      <span class="size-chip-dim">${model.length}×${model.width}×${model.depth}</span>
      <span class="size-chip-price">${formatPrice(model.basePrice)}</span>
    `;
    btn.addEventListener('click', () => {
      state.modelId = model.id;
      updateAll();
    });
    els.sizeSelector.appendChild(btn);
  });
}

let optionsRendered = false;

function renderOptionsSelector() {
  if (!optionsRendered) {
    els.optionsSelector.innerHTML = '';
    OPTIONS.forEach((opt) => {
      const isChecked = state.selectedOptions.has(opt.id);
      const label = document.createElement('label');
      label.className = `option-card${isChecked ? ' is-checked' : ''}`;
      label.dataset.optionId = opt.id;
      label.innerHTML = `
        <input type="checkbox" value="${opt.id}" ${isChecked ? 'checked' : ''}>
        <span class="option-body">
          <span class="option-name">${opt.label}</span>
          <span class="option-price">+${formatPrice(opt.price)}</span>
        </span>
      `;
      const input = label.querySelector('input');
      input.addEventListener('change', () => {
        if (input.checked) {
          state.selectedOptions.add(opt.id);
        } else {
          state.selectedOptions.delete(opt.id);
        }
        updateAll();
      });
      els.optionsSelector.appendChild(label);
    });
    optionsRendered = true;
    return;
  }

  els.optionsSelector.querySelectorAll('.option-card').forEach((label) => {
    const id = label.dataset.optionId;
    const isChecked = state.selectedOptions.has(id);
    label.classList.toggle('is-checked', isChecked);
    const input = label.querySelector('input');
    if (input && input.checked !== isChecked) {
      input.checked = isChecked;
    }
  });
}

function renderSummaryAndTelemetry() {
  const cfg = computeConfiguration();

  els.bpSku.textContent = cfg.fullSku;
  els.bpMaterial.textContent = cfg.brand.material;
  els.bpSwatch.style.backgroundColor = cfg.brand.colors.outerMain;
  els.bpColorName.textContent = cfg.brand.colors.swatchName;
  els.bpActiveOptionsBadge.textContent =
    cfg.activeOptionLabels.length > 0
      ? `Опции: ${cfg.activeOptionLabels.join(', ')}`
      : 'Базовая чаша без опций';

  els.statDims.textContent = `${cfg.model.length}×${cfg.model.width}×${cfg.model.depth} мм`;
  els.statVolume.textContent = `${cfg.volumeM3.toFixed(2).replace('.', ',')} м³`;
  els.statWeight.textContent = `${cfg.totalWeight} кг`;
  els.statWall.textContent = `${cfg.brand.wallMm} мм · ${cfg.brand.ribsDesc.split(' ')[0].toLowerCase()}`;

  const parts = [`База ${cfg.model.basePrice.toLocaleString('ru-RU')}`];
  if (cfg.optionsPrice > 0) {
    parts.push(`опции ${cfg.optionsPrice.toLocaleString('ru-RU')}`);
  }
  if (cfg.installCost > 0) {
    parts.push(`монтаж ${cfg.installCost.toLocaleString('ru-RU')}`);
  }

  els.priceCaption.textContent =
    state.deliveryMode === 'turnkey'
      ? 'Ориентир под ключ (яма, опции и монтаж)'
      : 'Итого за изделие и выбранные опции';
  els.totalPrice.textContent = formatPrice(cfg.totalPrice);
  els.priceBreakdown.textContent = parts.join(' + ');

  els.deliveryHint.textContent =
    state.deliveryMode === 'turnkey'
      ? 'Включены котлован, армированная плита 150 мм, якорение и послойная засыпка ЦПС М150.'
      : 'Отгрузка со склада с паспортом изделия и схемой засыпки для самостоятельного монтажа.';

  els.deliveryButtons.forEach((btn) => {
    const active = btn.dataset.delivery === state.deliveryMode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });

  const optText = cfg.activeOptionLabels.length ? ` (${cfg.activeOptionLabels.join(', ')})` : '';
  els.footerSelectedSummary.textContent = `${cfg.brand.name} ${cfg.model.length}×${cfg.model.width}×${cfg.model.depth} мм${optText} · ${formatPrice(cfg.totalPrice)}`;
}

/* SVG Blueprint Renderer */
function pt(x, y) {
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}

function addVec(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function scaleVec(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function lerpPt(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function polyPoints(arr) {
  return arr.map((p) => pt(p.x, p.y)).join(' ');
}

function renderBlueprintSVG() {
  const cfg = computeConfiguration();
  if (state.viewMode === 'iso') {
    els.blueprintLayer.innerHTML = buildIsometricSVG(cfg);
  } else {
    els.blueprintLayer.innerHTML = buildSectionSVG(cfg);
  }
}

function buildIsometricSVG(cfg) {
  const { model, brand } = cfg;
  const c = brand.colors;

  // Map real dimensions (mm) to drawing space
  const pxL = 205 + ((model.length - 2800) / (5000 - 2800)) * 135; // 205..340
  const pxW = 115 + ((model.width - 950) / (1200 - 950)) * 45;     // 115..160
  const pxD = 98 + ((model.depth - 1500) / (1800 - 1500)) * 34;    // 98..132

  // Isometric basis vectors
  const uL = { x: 0.88, y: 0.33 };
  const uW = { x: 0.86, y: -0.37 };
  const vL = scaleVec(uL, pxL);
  const vW = scaleVec(uW, pxW);
  const vD = { x: 0, y: pxD };

  // Center top face
  const topCenter = { x: 344, y: 146 };
  const A = {
    x: topCenter.x - vL.x / 2 - vW.x / 2,
    y: topCenter.y - vL.y / 2 - vW.y / 2
  };
  const B = addVec(A, vL);
  const C = addVec(B, vW);
  const D = addVec(A, vW);

  const Ab = addVec(A, vD);
  const Bb = addVec(B, vD);
  const Cb = addVec(C, vD);
  const Db = addVec(D, vD);

  // Flange outer border around top
  const flangeOut = 13;
  const fL = scaleVec(uL, flangeOut);
  const fW = scaleVec(uW, flangeOut);
  const Ao = { x: A.x - fL.x - fW.x, y: A.y - fL.y - fW.y };
  const Bo = { x: B.x + fL.x - fW.x, y: B.y + fL.y - fW.y };
  const Co = { x: C.x + fL.x + fW.x, y: C.y + fL.y + fW.y };
  const Do = { x: D.x - fL.x + fW.x, y: D.y - fL.y + fW.y };

  // Wall thickness visual offset for rim
  const rimThick = 6 + (brand.wallMm - 8) * 0.6;
  const wL = scaleVec(uL, rimThick);
  const wW = scaleVec(uW, rimThick);
  const Ar = { x: A.x - wL.x - wW.x, y: A.y - wL.y - wW.y };
  const Br = { x: B.x + wL.x - wW.x, y: B.y + wL.y - wW.y };
  const Cr = { x: C.x + wL.x + wW.x, y: C.y + wL.y + wW.y };
  const Dr = { x: D.x - wL.x + wW.x, y: D.y - wL.y + wW.y };

  const out = [];

  // 1. Ground shadow under pit
  out.push(`<polygon points="${polyPoints([Ab, Bb, Cb, Db])}" fill="#161B22" fill-opacity="0.08" transform="translate(0, 8)" />`);

  // 2. Interior floor & back walls
  out.push(`<polygon points="${polyPoints([Ab, Db, Cb, Bb])}" fill="${c.floor}" stroke="${c.stroke}" stroke-width="1" />`);
  out.push(`<polygon points="${polyPoints([A, D, Db, Ab])}" fill="${c.innerBack}" stroke="${c.stroke}" stroke-width="1" />`);
  out.push(`<polygon points="${polyPoints([D, C, Cb, Db])}" fill="${c.innerWall}" stroke="${c.stroke}" stroke-width="1" />`);

  // Subtle floor anti-slip ribbing
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const p1 = lerpPt(Ab, Bb, t);
    const p2 = lerpPt(Db, Cb, t);
    out.push(`<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1" />`);
  }

  // 3. Optional interior shelves on back long wall (D-C)
  if (state.selectedOptions.has('shelves')) {
    const sStart = 0.28;
    const sEnd = 0.72;
    [0.34, 0.56].forEach((depthFrac) => {
      const pTopL = lerpPt(lerpPt(D, C, sStart), lerpPt(Db, Cb, sStart), depthFrac);
      const pTopR = lerpPt(lerpPt(D, C, sEnd), lerpPt(Db, Cb, sEnd), depthFrac);
      const pBotR = lerpPt(lerpPt(D, C, sEnd), lerpPt(Db, Cb, sEnd), depthFrac + 0.14);
      const pBotL = lerpPt(lerpPt(D, C, sStart), lerpPt(Db, Cb, sStart), depthFrac + 0.14);
      // Niche recess + shelf lip sticking slightly inward (-uW direction)
      const lip = scaleVec(uW, -11);
      out.push(`<polygon points="${polyPoints([pTopL, pTopR, pBotR, pBotL])}" fill="#161B22" fill-opacity="0.28" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1" />`);
      out.push(`<polygon points="${polyPoints([pTopL, pTopR, addVec(pTopR, lip), addVec(pTopL, lip)])}" fill="${c.rim}" stroke="${c.stroke}" stroke-width="0.9" />`);
    });
  }

  // 4. Optional LED IP65 lighting strip under top edge of D-C & A-D
  if (state.selectedOptions.has('lighting')) {
    const l1 = lerpPt(lerpPt(D, C, 0.16), lerpPt(Db, Cb, 0.16), 0.14);
    const l2 = lerpPt(lerpPt(D, C, 0.84), lerpPt(Db, Cb, 0.84), 0.14);
    const b1 = lerpPt(lerpPt(D, C, 0.16), lerpPt(Db, Cb, 0.16), 0.2);
    const b2 = lerpPt(lerpPt(D, C, 0.84), lerpPt(Db, Cb, 0.84), 0.2);
    // Soft light cone down the wall
    const cone1 = lerpPt(lerpPt(D, C, 0.14), lerpPt(Db, Cb, 0.14), 0.72);
    const cone2 = lerpPt(lerpPt(D, C, 0.86), lerpPt(Db, Cb, 0.86), 0.72);
    out.push(`<polygon points="${polyPoints([b1, b2, cone2, cone1])}" fill="#FEF08A" fill-opacity="0.18" />`);
    out.push(`<polygon points="${polyPoints([l1, l2, b2, b1])}" fill="#FACC15" stroke="#161B22" stroke-width="0.8" />`);
  }

  // 5. Optional ladder on far end wall (A-D)
  if (state.selectedOptions.has('ladder')) {
    const railOffset = scaleVec(uL, 12);
    const leftTop = lerpPt(A, D, 0.26);
    const rightTop = lerpPt(A, D, 0.74);
    const leftBot = lerpPt(Ab, Db, 0.26);
    const rightBot = lerpPt(Ab, Db, 0.74);

    const ltOut = addVec(leftTop, railOffset);
    const rtOut = addVec(rightTop, railOffset);
    const lbOut = addVec(leftBot, railOffset);
    const rbOut = addVec(rightBot, railOffset);

    // Side rails
    out.push(`<line x1="${ltOut.x.toFixed(1)}" y1="${ltOut.y.toFixed(1)}" x2="${lbOut.x.toFixed(1)}" y2="${lbOut.y.toFixed(1)}" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round" />`);
    out.push(`<line x1="${rtOut.x.toFixed(1)}" y1="${rtOut.y.toFixed(1)}" x2="${rbOut.x.toFixed(1)}" y2="${rbOut.y.toFixed(1)}" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round" />`);

    // 5 steps
    for (let s = 1; s <= 5; s++) {
      const f = s / 6;
      const pL = lerpPt(ltOut, lbOut, f);
      const pR = lerpPt(rtOut, rbOut, f);
      out.push(`<line x1="${pL.x.toFixed(1)}" y1="${pL.y.toFixed(1)}" x2="${pR.x.toFixed(1)}" y2="${pR.y.toFixed(1)}" stroke="#F8FAFC" stroke-width="3.2" stroke-linecap="round" />`);
      out.push(`<line x1="${pL.x.toFixed(1)}" y1="${pL.y.toFixed(1)}" x2="${pR.x.toFixed(1)}" y2="${pR.y.toFixed(1)}" stroke="#475569" stroke-width="0.8" />`);
    }
  }

  // 6. Exterior visible walls (front-left A-B and front-right B-C)
  const ArB = addVec(Ar, vD);
  const BrB = addVec(Br, vD);
  const CrB = addVec(Cr, vD);

  out.push(`<polygon points="${polyPoints([Ar, Br, BrB, ArB])}" fill="${c.outerMain}" stroke="${c.stroke}" stroke-width="1.1" />`);
  out.push(`<polygon points="${polyPoints([Br, Cr, CrB, BrB])}" fill="${c.outerSide}" stroke="${c.stroke}" stroke-width="1.1" />`);

  // Anchor bottom skirt (грунтозацеп от всплытия)
  const skirtOut = 10;
  const skL = scaleVec(uL, skirtOut);
  const skW = scaleVec(uW, skirtOut);
  const AbSk = { x: ArB.x - skL.x - skW.x, y: ArB.y - skL.y - skW.y };
  const BbSk = { x: BrB.x + skL.x - skW.x, y: BrB.y + skL.y - skW.y };
  const CbSk = { x: CrB.x + skL.x + skW.x, y: CrB.y + skL.y + skW.y };

  out.push(`<polygon points="${polyPoints([ArB, BrB, BbSk, AbSk])}" fill="${c.rib}" stroke="${c.stroke}" stroke-width="1" />`);
  out.push(`<polygon points="${polyPoints([BrB, CrB, CbSk, BbSk])}" fill="${c.rib}" stroke="${c.stroke}" stroke-width="1" />`);

  // 7. Ribs on exterior walls depending on manufacturer
  const ribCount = brand.ribStyle === 'heavy' ? 7 : brand.ribStyle === 'roto' ? 3 : 5;
  const ribProj = scaleVec(uW, brand.ribStyle === 'heavy' ? -7 : -4.5);

  if (brand.ribStyle === 'roto') {
    // Horizontal circumferential stiffener rings for Tinkard roto-molded PE
    [0.28, 0.54, 0.78].forEach((f) => {
      const p1 = lerpPt(Ar, ArB, f);
      const p2 = lerpPt(Br, BrB, f);
      const p3 = lerpPt(Cr, CrB, f);
      out.push(`<polyline points="${polyPoints([p1, p2, p3])}" fill="none" stroke="${c.rim}" stroke-width="3.2" stroke-opacity="0.7" />`);
      out.push(`<polyline points="${polyPoints([p1, p2, p3])}" fill="none" stroke="${c.stroke}" stroke-width="1" stroke-opacity="0.65" />`);
    });
  } else {
    // Vertical welded/heavy ribs along length wall (Ar-Br)
    for (let r = 1; r <= ribCount; r++) {
      const t = r / (ribCount + 1);
      const topP = lerpPt(Ar, Br, t);
      const botP = lerpPt(ArB, BrB, t);
      const topOut = addVec(topP, ribProj);
      const botOut = addVec(botP, ribProj);
      out.push(`<polygon points="${polyPoints([topP, topOut, botOut, botP])}" fill="${c.rib}" stroke="${c.stroke}" stroke-width="0.9" />`);
    }
    // Horizontal belt rib
    const beltY = 0.5;
    const b1 = lerpPt(Ar, ArB, beltY);
    const b2 = lerpPt(Br, BrB, beltY);
    const b3 = lerpPt(Cr, CrB, beltY);
    out.push(`<polyline points="${polyPoints([b1, b2, b3])}" fill="none" stroke="${c.rib}" stroke-width="${brand.ribStyle === 'heavy' ? 5 : 3.5}" />`);
  }

  // 8. Top mounting flange with inner cutout (evenodd rule)
  const outerPath = `M ${pt(Ao.x, Ao.y)} L ${pt(Bo.x, Bo.y)} L ${pt(Co.x, Co.y)} L ${pt(Do.x, Do.y)} Z`;
  const innerPath = `M ${pt(A.x, A.y)} L ${pt(D.x, D.y)} L ${pt(C.x, C.y)} L ${pt(B.x, B.y)} Z`;
  out.push(`<path d="${outerPath} ${innerPath}" fill="${c.rim}" fill-rule="evenodd" stroke="${c.stroke}" stroke-width="1.1" />`);

  // Flange lip thickness along front edges
  const flangeLip = { x: 0, y: 4 };
  out.push(`<polygon points="${polyPoints([Ao, Bo, addVec(Bo, flangeLip), addVec(Ao, flangeLip)])}" fill="${c.outerMain}" stroke="${c.stroke}" stroke-width="0.9" />`);
  out.push(`<polygon points="${polyPoints([Bo, Co, addVec(Co, flangeLip), addVec(Bo, flangeLip)])}" fill="${c.outerSide}" stroke="${c.stroke}" stroke-width="0.9" />`);

  // 9. Optional metallic deck / cover over front 38% of opening
  if (state.selectedOptions.has('deck')) {
    const dStart = lerpPt(A, B, 0.6);
    const dEnd = lerpPt(D, C, 0.6);
    const deckPoly = [dStart, B, C, dEnd];
    out.push(`<polygon points="${polyPoints(deckPoly)}" fill="#94A3B8" fill-opacity="0.88" stroke="#1E293B" stroke-width="1.2" />`);
    // Ribbed grating lines on deck
    for (let g = 1; g <= 5; g++) {
      const f = g / 6;
      const g1 = lerpPt(dStart, dEnd, f);
      const g2 = lerpPt(B, C, f);
      out.push(`<line x1="${g1.x.toFixed(1)}" y1="${g1.y.toFixed(1)}" x2="${g2.x.toFixed(1)}" y2="${g2.y.toFixed(1)}" stroke="#334155" stroke-width="1" stroke-dasharray="4 3" />`);
    }
  }

  // 10. Engineering Dimension Lines
  // Length L along front-left bottom (AbSk -> BbSk)
  const dimOffL = scaleVec(uW, -28);
  const L1 = addVec(AbSk, dimOffL);
  const L2 = addVec(BbSk, dimOffL);
  const Lmid = lerpPt(L1, L2, 0.5);
  out.push(`<line x1="${AbSk.x.toFixed(1)}" y1="${AbSk.y.toFixed(1)}" x2="${(L1.x - 6).toFixed(1)}" y2="${(L1.y + 3).toFixed(1)}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${BbSk.x.toFixed(1)}" y1="${BbSk.y.toFixed(1)}" x2="${(L2.x - 6).toFixed(1)}" y2="${(L2.y + 3).toFixed(1)}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${L1.x.toFixed(1)}" y1="${L1.y.toFixed(1)}" x2="${L2.x.toFixed(1)}" y2="${L2.y.toFixed(1)}" stroke="#161B22" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)" />`);
  out.push(`<rect x="${(Lmid.x - 44).toFixed(1)}" y="${(Lmid.y - 10).toFixed(1)}" width="88" height="20" rx="4" fill="#FFFFFF" stroke="#D3D9E2" stroke-width="1" />`);
  out.push(`<text x="${Lmid.x.toFixed(1)}" y="${(Lmid.y + 4).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#161B22">L ${model.length} мм</text>`);

  // Width W above top-back (Ao -> Do)
  const dimOffW = scaleVec(uL, -24);
  const W1 = addVec(Ao, dimOffW);
  const W2 = addVec(Do, dimOffW);
  const Wmid = lerpPt(W1, W2, 0.5);
  out.push(`<line x1="${Ao.x.toFixed(1)}" y1="${Ao.y.toFixed(1)}" x2="${(W1.x - 4).toFixed(1)}" y2="${(W1.y - 2).toFixed(1)}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${Do.x.toFixed(1)}" y1="${Do.y.toFixed(1)}" x2="${(W2.x - 4).toFixed(1)}" y2="${(W2.y - 2).toFixed(1)}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${W1.x.toFixed(1)}" y1="${W1.y.toFixed(1)}" x2="${W2.x.toFixed(1)}" y2="${W2.y.toFixed(1)}" stroke="#161B22" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)" />`);
  out.push(`<rect x="${(Wmid.x - 44).toFixed(1)}" y="${(Wmid.y - 10).toFixed(1)}" width="88" height="20" rx="4" fill="#FFFFFF" stroke="#D3D9E2" stroke-width="1" />`);
  out.push(`<text x="${Wmid.x.toFixed(1)}" y="${(Wmid.y + 4).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#161B22">W ${model.width} мм</text>`);

  // Depth D on right side (Co -> Cb)
  const dimOffD = { x: 28, y: 0 };
  const D1 = addVec(Co, dimOffD);
  const D2 = addVec(CbSk, dimOffD);
  const Dmid = lerpPt(D1, D2, 0.5);
  out.push(`<line x1="${Co.x.toFixed(1)}" y1="${Co.y.toFixed(1)}" x2="${(D1.x + 6).toFixed(1)}" y2="${D1.y.toFixed(1)}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${CbSk.x.toFixed(1)}" y1="${CbSk.y.toFixed(1)}" x2="${(D2.x + 6).toFixed(1)}" y2="${D2.y.toFixed(1)}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${D1.x.toFixed(1)}" y1="${D1.y.toFixed(1)}" x2="${D2.x.toFixed(1)}" y2="${D2.y.toFixed(1)}" stroke="#161B22" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)" />`);
  out.push(`<rect x="${(Dmid.x - 36).toFixed(1)}" y="${(Dmid.y - 10).toFixed(1)}" width="82" height="20" rx="4" fill="#FFFFFF" stroke="#D3D9E2" stroke-width="1" />`);
  out.push(`<text x="${(Dmid.x + 5).toFixed(1)}" y="${(Dmid.y + 4).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#161B22">H ${model.depth} мм</text>`);

  return out.join('\n');
}

function buildSectionSVG(cfg) {
  const { model, brand } = cfg;
  const c = brand.colors;

  // Longitudinal section A-A (left) + Cross section B-B (right)
  const scaleL = 190 + ((model.length - 2800) / (5000 - 2800)) * 120; // 190..310
  const scaleW = 76 + ((model.width - 950) / (1200 - 950)) * 34;     // 76..110
  const scaleD = 138 + ((model.depth - 1500) / (1800 - 1500)) * 46;  // 138..184
  const wallPx = 5 + (brand.wallMm - 8) * 0.6;

  const topY = 108;
  const leftX = 56;
  const rightX = 454;

  const out = [];

  // Floor level line across both projections
  out.push(`<line x1="28" y1="${topY}" x2="652" y2="${topY}" stroke="#1D4ED8" stroke-width="1" stroke-dasharray="6 4" />`);
  out.push(`<text x="34" y="${topY - 8}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#1D4ED8">Уровень чистого пола гаража 0.000</text>`);

  // --- View 1: Longitudinal Section A-A ---
  out.push(`<text x="${leftX}" y="48" font-family="Golos Text, sans-serif" font-size="13" font-weight="600" fill="#161B22">Продольный разрез A–A</text>`);

  // Concrete slab underneath
  out.push(`<rect x="${leftX - 18}" y="${topY + scaleD + wallPx}" width="${scaleL + wallPx * 2 + 36}" height="22" fill="#DCE2EA" stroke="#94A3B8" stroke-width="1" />`);
  out.push(`<text x="${leftX + scaleL / 2 + wallPx}" y="${topY + scaleD + wallPx + 15}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#4E5866">Плита основания 150 мм</text>`);

  // Outer shell path (A-A)
  const x0 = leftX;
  const x1 = leftX + scaleL + wallPx * 2;
  const y0 = topY;
  const y1 = topY + scaleD + wallPx;

  out.push(`<path d="M ${x0 - 12} ${y0} H ${x1 + 12} V ${y0 + 7} H ${x1} V ${y1} H ${x0} V ${y0 + 7} H ${x0 - 12} Z" fill="${c.outerMain}" stroke="${c.stroke}" stroke-width="1.1" />`);
  out.push(`<rect x="${x0 + wallPx}" y="${y0}" width="${scaleL}" height="${scaleD}" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="1" />`);

  // Exterior side ribs
  const ribSteps = brand.ribStyle === 'heavy' ? 6 : 4;
  for (let i = 1; i <= ribSteps; i++) {
    const rx = x0 + wallPx + (scaleL * i) / (ribSteps + 1);
    out.push(`<rect x="${rx - 2}" y="${y0 + 18}" width="4" height="${scaleD - 26}" fill="${c.outerSide}" fill-opacity="0.22" />`);
  }

  // Options inside A-A
  if (state.selectedOptions.has('ladder')) {
    const lx = x0 + wallPx + 14;
    out.push(`<line x1="${lx}" y1="${y0 + 8}" x2="${lx}" y2="${y0 + scaleD - 4}" stroke="#475569" stroke-width="3" />`);
    for (let s = 1; s <= 5; s++) {
      const sy = y0 + (scaleD * s) / 6;
      out.push(`<line x1="${x0 + wallPx + 2}" y1="${sy}" x2="${lx + 8}" y2="${sy}" stroke="#161B22" stroke-width="2.5" />`);
    }
  }

  if (state.selectedOptions.has('shelves')) {
    const sx = x0 + wallPx + scaleL * 0.36;
    const sw = scaleL * 0.34;
    out.push(`<rect x="${sx}" y="${y0 + scaleD * 0.32}" width="${sw}" height="18" fill="${c.rim}" fill-opacity="0.28" stroke="${c.outerMain}" stroke-width="1" />`);
    out.push(`<rect x="${sx}" y="${y0 + scaleD * 0.56}" width="${sw}" height="18" fill="${c.rim}" fill-opacity="0.28" stroke="${c.outerMain}" stroke-width="1" />`);
  }

  if (state.selectedOptions.has('lighting')) {
    out.push(`<rect x="${x0 + wallPx + 36}" y="${y0 + 12}" width="${scaleL - 72}" height="6" rx="2" fill="#FACC15" stroke="#161B22" stroke-width="0.8" />`);
  }

  if (state.selectedOptions.has('deck')) {
    const dw = scaleL * 0.38;
    out.push(`<rect x="${x1 - wallPx - dw}" y="${y0 - 4}" width="${dw}" height="7" fill="#94A3B8" stroke="#1E293B" stroke-width="1" />`);
  }

  // Length dimension below A-A
  const dimY = y1 + 44;
  out.push(`<line x1="${x0 + wallPx}" y1="${y1}" x2="${x0 + wallPx}" y2="${dimY + 6}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${x1 - wallPx}" y1="${y1}" x2="${x1 - wallPx}" y2="${dimY + 6}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${x0 + wallPx}" y1="${dimY}" x2="${x1 - wallPx}" y2="${dimY}" stroke="#161B22" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)" />`);
  out.push(`<rect x="${x0 + wallPx + scaleL / 2 - 44}" y="${dimY - 10}" width="88" height="20" rx="4" fill="#FFFFFF" stroke="#D3D9E2" stroke-width="1" />`);
  out.push(`<text x="${x0 + wallPx + scaleL / 2}" y="${dimY + 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#161B22">L ${model.length} мм</text>`);

  // --- View 2: Cross Section B-B ---
  out.push(`<text x="${rightX}" y="48" font-family="Golos Text, sans-serif" font-size="13" font-weight="600" fill="#161B22">Поперечный разрез B–B</text>`);

  const bx0 = rightX;
  const bx1 = rightX + scaleW + wallPx * 2;
  out.push(`<rect x="${bx0 - 16}" y="${y1}" width="${scaleW + wallPx * 2 + 32}" height="22" fill="#DCE2EA" stroke="#94A3B8" stroke-width="1" />`);
  out.push(`<path d="M ${bx0 - 12} ${y0} H ${bx1 + 12} V ${y0 + 7} H ${bx1} V ${y1} H ${bx0} V ${y0 + 7} H ${bx0 - 12} Z" fill="${c.outerSide}" stroke="${c.stroke}" stroke-width="1.1" />`);
  out.push(`<rect x="${bx0 + wallPx}" y="${y0}" width="${scaleW}" height="${scaleD}" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="1" />`);

  // Exterior ribs sticking out on B-B
  [0.25, 0.5, 0.75].forEach((f) => {
    const ry = y0 + scaleD * f;
    out.push(`<rect x="${bx0 - 6}" y="${ry - 4}" width="6" height="8" fill="${c.rib}" />`);
    out.push(`<rect x="${bx1}" y="${ry - 4}" width="6" height="8" fill="${c.rib}" />`);
  });

  if (state.selectedOptions.has('shelves')) {
    out.push(`<rect x="${bx1 - wallPx - 14}" y="${y0 + scaleD * 0.34}" width="14" height="5" fill="${c.rim}" stroke="${c.stroke}" stroke-width="0.8" />`);
    out.push(`<rect x="${bx1 - wallPx - 14}" y="${y0 + scaleD * 0.58}" width="14" height="5" fill="${c.rim}" stroke="${c.stroke}" stroke-width="0.8" />`);
  }

  if (state.selectedOptions.has('deck')) {
    out.push(`<rect x="${bx0 + wallPx}" y="${y0 - 4}" width="${scaleW}" height="7" fill="#94A3B8" stroke="#1E293B" stroke-width="1" />`);
  }

  // Width W dimension below B-B
  out.push(`<line x1="${bx0 + wallPx}" y1="${y1}" x2="${bx0 + wallPx}" y2="${dimY + 6}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${bx1 - wallPx}" y1="${y1}" x2="${bx1 - wallPx}" y2="${dimY + 6}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${bx0 + wallPx}" y1="${dimY}" x2="${bx1 - wallPx}" y2="${dimY}" stroke="#161B22" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)" />`);
  out.push(`<rect x="${bx0 + wallPx + scaleW / 2 - 42}" y="${dimY - 10}" width="84" height="20" rx="4" fill="#FFFFFF" stroke="#D3D9E2" stroke-width="1" />`);
  out.push(`<text x="${bx0 + wallPx + scaleW / 2}" y="${dimY + 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#161B22">W ${model.width} мм</text>`);

  // Depth H dimension to the right of B-B
  const dimX = bx1 + 26;
  out.push(`<line x1="${bx1}" y1="${y0}" x2="${dimX + 6}" y2="${y0}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${bx1}" y1="${y1 - wallPx}" x2="${dimX + 6}" y2="${y1 - wallPx}" stroke="#6E7887" stroke-width="0.9" />`);
  out.push(`<line x1="${dimX}" y1="${y0}" x2="${dimX}" y2="${y1 - wallPx}" stroke="#161B22" stroke-width="1.2" marker-start="url(#dimArrowStart)" marker-end="url(#dimArrowEnd)" />`);
  out.push(`<rect x="${dimX - 30}" y="${y0 + scaleD / 2 - 10}" width="76" height="20" rx="4" fill="#FFFFFF" stroke="#D3D9E2" stroke-width="1" />`);
  out.push(`<text x="${dimX + 8}" y="${y0 + scaleD / 2 + 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#161B22">H ${model.depth} мм</text>`);

  // Wall callout
  out.push(`<text x="${rightX}" y="${topY - 22}" font-family="JetBrains Mono, monospace" font-size="11" fill="#4E5866">Стенка: ${brand.wallMm} мм (${brand.shortTag})</text>`);

  return out.join('\n');
}

function renderBrandsOverview() {
  els.brandsOverviewGrid.innerHTML = '';
  BRANDS.forEach((brand) => {
    const minPrice = Math.min(...brand.models.map((m) => m.basePrice));
    const minLen = Math.min(...brand.models.map((m) => m.length));
    const maxLen = Math.max(...brand.models.map((m) => m.length));
    const card = document.createElement('article');
    card.className = `brand-card${brand.id === state.brandId ? ' is-selected' : ''}`;
    card.innerHTML = `
      <div class="brand-card-top">
        <div>
          <h3 class="brand-card-title">${brand.name}</h3>
          <span class="brand-card-tech">${brand.technology}</span>
        </div>
        <span class="brand-swatch-pill">
          <span class="brand-dot" style="background:${brand.colors.outerMain}"></span>
          ${brand.shortTag}
        </span>
      </div>
      <p class="brand-card-desc">${brand.summary}</p>
      <ul class="brand-spec-list">
        <li><span>Диапазон длин</span><strong>${minLen}–${maxLen} мм (${brand.models.length} шт.)</strong></li>
        <li><span>Рекомендация</span><strong>${brand.ugvNote}</strong></li>
        <li><span>Гарантия завода</span><strong>${brand.warranty}</strong></li>
        <li><span>Цена от</span><strong>${formatPrice(minPrice)}</strong></li>
      </ul>
      <button type="button" class="btn btn-secondary btn-sm btn-block" data-select-brand="${brand.id}">Открыть линейку в конфигураторе</button>
    `;
    card.querySelector('[data-select-brand]').addEventListener('click', () => {
      state.brandId = brand.id;
      state.modelId = brand.models[0].id;
      updateAll();
      document.getElementById('configurator').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    els.brandsOverviewGrid.appendChild(card);
  });
}

function renderCatalogTable() {
  const allRows = [];
  BRANDS.forEach((brand) => {
    brand.models.forEach((model) => {
      allRows.push({ brand, model });
    });
  });

  const filtered = allRows.filter(({ brand, model }) => {
    const matchBrand = state.tableBrandFilter === 'all' || brand.id === state.tableBrandFilter;
    const matchLen = state.tableLengthFilter === 'all' || model.garageClass === state.tableLengthFilter;
    return matchBrand && matchLen;
  });

  els.tableCountBadge.textContent = `Показано ${filtered.length} из ${allRows.length} моделей`;
  els.catalogTableBody.innerHTML = '';

  if (filtered.length === 0) {
    els.tableEmptyState.hidden = false;
    return;
  }

  els.tableEmptyState.hidden = true;

  filtered.forEach(({ brand, model }) => {
    const isCurrent = brand.id === state.brandId && model.id === state.modelId;
    const tr = document.createElement('tr');
    if (isCurrent) tr.className = 'is-current-row';

    tr.innerHTML = `
      <td>
        <div class="table-brand-cell">
          <span class="brand-dot" style="background:${brand.colors.outerMain}"></span>
          <div>
            <span class="table-model-name">${brand.name}</span>
            <span class="table-model-sub">${model.sku}</span>
          </div>
        </div>
      </td>
      <td class="mono-cell">${model.length} × ${model.width} × ${model.depth}</td>
      <td class="mono-cell">${brand.wallMm} мм</td>
      <td>${model.garageLabel}</td>
      <td class="mono-cell">${model.weight} кг</td>
      <td class="mono-cell">${formatPrice(model.basePrice)}</td>
      <td class="mono-cell">${formatPrice(model.basePrice + model.installPrice)}</td>
      <td>
        <button type="button" class="btn ${isCurrent ? 'btn-primary' : 'btn-secondary'} btn-sm" data-pick-model="${model.id}" data-pick-brand="${brand.id}">
          ${isCurrent ? 'Выбрано' : 'Выбрать в конфигураторе'}
        </button>
      </td>
    `;

    tr.querySelector('[data-pick-model]').addEventListener('click', () => {
      state.brandId = brand.id;
      state.modelId = model.id;
      updateAll();
      document.getElementById('configurator').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.catalogTableBody.appendChild(tr);
  });
}

function openModal(mode = 'order') {
  const cfg = computeConfiguration();

  if (mode === 'consultation') {
    els.modalTitle.textContent = 'Вызов инженера на замер';
    els.modalSubtitle.textContent = 'Специалист проверит проём в гараже, уровень грунтовых вод и подберёт производителя';
  } else {
    els.modalTitle.textContent = 'Расчёт с доставкой';
    els.modalSubtitle.textContent = 'Уточним наличие на заводе и стоимость рейса до участка';
  }

  els.modalSpecBrandModel.textContent = `${cfg.brand.name} · ${cfg.model.length}×${cfg.model.width}×${cfg.model.depth} мм`;
  els.modalSpecOptions.textContent =
    cfg.activeOptionLabels.length > 0 ? cfg.activeOptionLabels.join(', ') : 'Базовая комплектация';
  els.modalSpecDelivery.textContent =
    state.deliveryMode === 'turnkey' ? 'Яма + монтаж под ключ' : 'Только яма';
  els.modalSpecPrice.textContent = formatPrice(cfg.totalPrice);

  els.modalFormFeedback.textContent = '';
  els.modalFormFeedback.className = 'form-feedback';
  els.orderModal.hidden = false;
  els.orderModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalName').focus();
}

function closeModal() {
  els.orderModal.hidden = true;
  els.orderModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function handleFormSubmit(form, feedbackEl) {
  const nameInput = form.querySelector('input[name="name"]');
  const phoneInput = form.querySelector('input[name="phone"]');
  const nameVal = nameInput.value.trim();
  const phoneVal = phoneInput.value.trim();

  if (!nameVal || phoneVal.replace(/\D/g, '').length < 10) {
    feedbackEl.textContent = 'Укажите имя и корректный номер телефона (минимум 10 цифр).';
    feedbackEl.className = 'form-feedback is-error';
    return;
  }

  const cfg = computeConfiguration();
  feedbackEl.textContent = `Заявка принята (демо): ${cfg.brand.name} ${cfg.model.sku}, ориентир ${formatPrice(cfg.totalPrice)}. Инженер свяжется с вами в течение 20 минут.`;
  feedbackEl.className = 'form-feedback is-success';
  form.reset();
}

function bindEvents() {
  // View mode switcher (Isometry / Section)
  els.viewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.viewMode = tab.dataset.view;
      els.viewTabs.forEach((t) => {
        const active = t.dataset.view === state.viewMode;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderBlueprintSVG();
    });
  });

  // Delivery switcher
  els.deliveryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.deliveryMode = btn.dataset.delivery;
      renderSummaryAndTelemetry();
    });
  });

  // Table filters
  els.tableBrandFilter.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-brand-filter]');
    if (!btn) return;
    state.tableBrandFilter = btn.dataset.brandFilter;
    els.tableBrandFilter.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p === btn);
    });
    renderCatalogTable();
  });

  els.tableLengthFilter.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-length-filter]');
    if (!btn) return;
    state.tableLengthFilter = btn.dataset.lengthFilter;
    els.tableLengthFilter.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p === btn);
    });
    renderCatalogTable();
  });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.tableBrandFilter = 'all';
    state.tableLengthFilter = 'all';
    els.tableBrandFilter.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.brandFilter === 'all');
    });
    els.tableLengthFilter.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.lengthFilter === 'all');
    });
    renderCatalogTable();
  });

  // Modals
  els.openOrderModalBtn.addEventListener('click', () => openModal('order'));
  document.querySelectorAll('[data-open-modal="consultation"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!els.mobileDrawer.hidden) {
        els.mobileDrawer.hidden = true;
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
      openModal('consultation');
    });
  });

  els.closeModalBtn.addEventListener('click', closeModal);
  els.orderModal.addEventListener('click', (e) => {
    if (e.target === els.orderModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.orderModal.hidden) closeModal();
  });

  // Forms
  els.footerOrderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleFormSubmit(els.footerOrderForm, els.footerFormFeedback);
  });

  els.modalOrderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleFormSubmit(els.modalOrderForm, els.modalFormFeedback);
  });

  // FAQ Accordion
  els.faqAccordion.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    const panel = item.querySelector('.faq-panel');
    const isOpen = item.classList.contains('is-open');

    item.classList.toggle('is-open', !isOpen);
    trigger.setAttribute('aria-expanded', String(!isOpen));
    panel.hidden = isOpen;
  });

  // Mobile Menu
  els.mobileMenuBtn.addEventListener('click', () => {
    const nextHidden = !els.mobileDrawer.hidden;
    els.mobileDrawer.hidden = nextHidden;
    els.mobileMenuBtn.setAttribute('aria-expanded', String(!nextHidden));
  });

  els.mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      els.mobileDrawer.hidden = true;
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function updateAll() {
  renderBrandSelector();
  renderSizeSelector();
  renderOptionsSelector();
  renderSummaryAndTelemetry();
  renderBlueprintSVG();
  renderBrandsOverview();
  renderCatalogTable();
}

bindEvents();
updateAll();
