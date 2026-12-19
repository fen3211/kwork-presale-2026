(() => {
  'use strict';

  const spreads = Array.from(document.querySelectorAll('.spread'));
  const totalSpreads = spreads.length;
  let currentIndex = 0;

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnOpenEdition = document.getElementById('btn-open-edition');
  const pageCounter = document.getElementById('page-counter');
  const progressFill = document.getElementById('progress-bar-fill');
  const progressDots = Array.from(document.querySelectorAll('.progress-dot'));

  const btnToc = document.getElementById('btn-toc');
  const btnCloseToc = document.getElementById('btn-close-toc');
  const tocDrawer = document.getElementById('toc-drawer');
  const tocBackdrop = document.getElementById('toc-backdrop');
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));

  const btnOverview = document.getElementById('btn-overview');
  const btnOverviewEnd = document.getElementById('btn-overview-end');
  const btnCloseOverview = document.getElementById('btn-close-overview');
  const overviewModal = document.getElementById('overview-modal');
  const overviewCards = Array.from(document.querySelectorAll('.overview-card'));

  const gotoButtons = Array.from(document.querySelectorAll('[data-goto]'));
  const bookFrame = document.getElementById('book-frame');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const VALUE_DESCRIPTIONS = {
    silence: {
      title: 'Тишина без витринного шума',
      text: 'Отсутствие рекламных баннеров, очередей и навязанной спешки. Гость принимает решение в спокойной обстановке закрытого кабинета.'
    },
    precision: {
      title: 'Инструментальная точность',
      text: 'Аналитические весы первого класса с точностью до 0,01 г и рентгенофлуоресцентный сканер без механического вмешательства в металл.'
    },
    clarity: {
      title: 'Прозрачность каждого расчёта',
      text: 'Расчёт строится от актуальной биржевой котировки и фактической массы. Итоговая сумма видна на втором экране до оформления документов.'
    },
    privacy: {
      title: 'Абсолютная конфиденциальность',
      text: 'Приём строго по записи через акустический шлюз: маршруты посетителей никогда не пересекаются внутри здания.'
    }
  };

  const TYPE_DETAILS = {
    display: 'Display · Cormorant Garamond, начертание 500, кегль 52 px, интерлиньяж 1.04, трекинг -0.02em. Применяется на обложках и в ключевых титулах.',
    h1: 'H1 · Cormorant Garamond, начертание 500, кегль 32–38 px, интерлиньяж 1.15. Заголовки главных разделов и разворотов.',
    h2: 'H2 · Cormorant Garamond, начертание 600, кегль 22 px, интерлиньяж 1.25. Подзаголовки карточек, бланков и спецификаций.',
    body: 'Body · Manrope, начертание 400, кегль 15 px, интерлиньяж 1.55. Основной наборный текст, регламенты и пояснения.',
    caption: 'Caption · Manrope, начертание 500, кегль 12 px, интерлиньяж 1.40, с табличными цифрами для номеров актов и колонтитулов.'
  };

  const ZONE_DETAILS = {
    welcome: {
      title: '01 · Зона приветствия и акустический шлюз',
      meta: '12 м² · Приватный вход',
      text: 'Тамбур с двойным матовым остеклением отсекает уличный шум и исключает пересечение гостей по записи.'
    },
    appraisal: {
      title: '02 · Приватная комната оценки',
      meta: '22 м² · Стол экспертизы',
      text: 'Стол из массива и шпона ореха с поверенными весами на сланцевом основании и дублирующим монитором расчёта.'
    },
    vault: {
      title: '03 · Сейфовая линия и расчётный узел',
      meta: '10 м² · Усиленный контур',
      text: 'Отдельный бронированный шлюз для передачи слитков, оформления закрывающих документов и безналичного или кассового расчёта.'
    },
    light: {
      title: '04 · Сценарное освещение 3000K',
      meta: 'CRI 98+ · Без бликов',
      text: 'Тёплый направленный свет с высоким индексом цветопередачи точно передаёт оттенок сплава без резких теней на столе.'
    }
  };

  function formatTwo(num) {
    return String(num).padStart(2, '0');
  }

  function updateChromeState() {
    const humanIndex = currentIndex + 1;
    pageCounter.textContent = `${formatTwo(humanIndex)} / ${formatTwo(totalSpreads)}`;
    progressFill.style.width = `${(humanIndex / totalSpreads) * 100}%`;

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === totalSpreads - 1;

    progressDots.forEach((dot, idx) => {
      const active = idx === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    tocLinks.forEach((link, idx) => {
      link.classList.toggle('is-active', idx === currentIndex);
    });

    overviewCards.forEach((card, idx) => {
      card.classList.toggle('is-current', idx === currentIndex);
    });
  }

  function goToSpread(targetIndex, explicitDirection) {
    const clamped = Math.max(0, Math.min(totalSpreads - 1, targetIndex));
    if (clamped === currentIndex && !spreads[clamped].hidden) {
      return;
    }

    const direction = explicitDirection || (clamped > currentIndex ? 'next' : 'prev');
    const prevSpread = spreads[currentIndex];
    const nextSpread = spreads[clamped];

    prevSpread.classList.remove('spread--active', 'is-entering-next', 'is-entering-prev');
    prevSpread.hidden = true;

    nextSpread.hidden = false;
    nextSpread.classList.remove('is-entering-next', 'is-entering-prev');
    if (!prefersReducedMotion.matches) {
      void nextSpread.offsetWidth;
      nextSpread.classList.add(direction === 'next' ? 'is-entering-next' : 'is-entering-prev');
    }
    nextSpread.classList.add('spread--active');

    // Сброс скролла внутри полос и окна на мобильных при перелистывании
    nextSpread.querySelectorAll('.page').forEach((page) => {
      page.scrollTop = 0;
    });
    if (window.innerWidth <= 1023) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    }

    currentIndex = clamped;
    updateChromeState();

    if (window.location.hash !== `#spread-${currentIndex + 1}`) {
      history.replaceState(null, '', `#spread-${currentIndex + 1}`);
    }
  }

  /* Управление Drawer оглавления */
  function openToc() {
    closeOverview(false);
    tocBackdrop.hidden = false;
    tocDrawer.classList.add('is-open');
    tocDrawer.setAttribute('aria-hidden', 'false');
    btnToc.setAttribute('aria-expanded', 'true');
    btnCloseToc.focus();
  }

  function closeToc(restoreFocus = true) {
    if (!tocDrawer.classList.contains('is-open')) return;
    tocDrawer.classList.remove('is-open');
    tocDrawer.setAttribute('aria-hidden', 'true');
    tocBackdrop.hidden = true;
    btnToc.setAttribute('aria-expanded', 'false');
    if (restoreFocus) btnToc.focus();
  }

  /* Управление обзором разворотов */
  function openOverview() {
    closeToc(false);
    overviewModal.hidden = false;
    btnOverview.setAttribute('aria-expanded', 'true');
    btnCloseOverview.focus();
  }

  function closeOverview(restoreFocus = true) {
    if (overviewModal.hidden) return;
    overviewModal.hidden = true;
    btnOverview.setAttribute('aria-expanded', 'false');
    if (restoreFocus) btnOverview.focus();
  }

  btnToc.addEventListener('click', () => {
    if (tocDrawer.classList.contains('is-open')) {
      closeToc();
    } else {
      openToc();
    }
  });
  btnCloseToc.addEventListener('click', () => closeToc());
  tocBackdrop.addEventListener('click', () => closeToc());

  btnOverview.addEventListener('click', () => {
    if (overviewModal.hidden) {
      openOverview();
    } else {
      closeOverview();
    }
  });
  if (btnOverviewEnd) {
    btnOverviewEnd.addEventListener('click', openOverview);
  }
  btnCloseOverview.addEventListener('click', () => closeOverview());

  overviewCards.forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.overviewGoto);
      closeOverview(false);
      goToSpread(idx);
    });
  });

  btnPrev.addEventListener('click', () => goToSpread(currentIndex - 1, 'prev'));
  btnNext.addEventListener('click', () => goToSpread(currentIndex + 1, 'next'));
  if (btnOpenEdition) {
    btnOpenEdition.addEventListener('click', () => goToSpread(1, 'next'));
  }

  gotoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.goto);
      closeToc(false);
      goToSpread(idx);
    });
  });

  /* Навигация клавиатурой */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!overviewModal.hidden) {
        closeOverview();
        return;
      }
      if (tocDrawer.classList.contains('is-open')) {
        closeToc();
        return;
      }
    }

    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    if (!overviewModal.hidden || tocDrawer.classList.contains('is-open')) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSpread(currentIndex + 1, 'next');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSpread(currentIndex - 1, 'prev');
    }
  });

  /* Свайп на мобильных экранах */
  let touchStartX = 0;
  let touchStartY = 0;

  bookFrame.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  bookFrame.addEventListener('touchend', (event) => {
    if (event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        goToSpread(currentIndex + 1, 'next');
      } else {
        goToSpread(currentIndex - 1, 'prev');
      }
    }
  }, { passive: true });

  /* Разворот 02: Интерактивная схема ценностей */
  const valueTabs = Array.from(document.querySelectorAll('[data-value-tab]'));
  const valueNodes = Array.from(document.querySelectorAll('[data-value-id]'));
  const valueDetail = document.getElementById('value-detail');

  function selectValue(id) {
    const data = VALUE_DESCRIPTIONS[id];
    if (!data || !valueDetail) return;

    valueTabs.forEach((tab) => {
      const active = tab.dataset.valueTab === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    valueNodes.forEach((node) => {
      node.classList.toggle('is-active', node.dataset.valueId === id);
    });

    valueDetail.innerHTML = `
      <h3 class="value-detail__title">${data.title}</h3>
      <p class="value-detail__text">${data.text}</p>
    `;
  }

  valueTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectValue(tab.dataset.valueTab));
  });
  valueNodes.forEach((node) => {
    node.addEventListener('click', () => selectValue(node.dataset.valueId));
  });

  /* Разворот 03: Копирование HEX свотчей */
  const swatches = Array.from(document.querySelectorAll('[data-copy-hex]'));
  const copyToast = document.getElementById('copy-toast');
  let copyTimer = null;

  async function copyHex(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.left = '-9999px';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', async () => {
      const hex = swatch.dataset.copyHex;
      try {
        await copyHex(hex);
      } catch {
        // Игнорируем отказ буфера в изолированных режимах, но показываем код пользователю
      }

      swatches.forEach((item) => {
        item.classList.remove('is-copied');
        const status = item.querySelector('.swatch-card__status');
        if (status) status.textContent = 'Копировать';
      });

      swatch.classList.add('is-copied');
      const activeStatus = swatch.querySelector('.swatch-card__status');
      if (activeStatus) activeStatus.textContent = 'Скопировано';

      if (copyToast) {
        copyToast.textContent = `Код ${hex} скопирован в буфер обмена.`;
      }

      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        swatch.classList.remove('is-copied');
        if (activeStatus) activeStatus.textContent = 'Копировать';
      }, 1800);
    });
  });

  /* Разворот 04: Инспектор шкалы кеглей и сетка табличных цифр */
  const typeRows = Array.from(document.querySelectorAll('[data-type-sample]'));
  const typeInspector = document.getElementById('type-inspector');
  const btnToggleTabular = document.getElementById('btn-toggle-tabular');
  const ledgerSheet = document.getElementById('ledger-sheet');

  typeRows.forEach((row) => {
    row.addEventListener('click', () => {
      const key = row.dataset.typeSample;
      typeRows.forEach((item) => item.classList.toggle('is-active', item === row));
      if (typeInspector && TYPE_DETAILS[key]) {
        typeInspector.textContent = TYPE_DETAILS[key];
      }
    });
  });

  if (btnToggleTabular && ledgerSheet) {
    btnToggleTabular.addEventListener('click', () => {
      const pressed = btnToggleTabular.getAttribute('aria-pressed') === 'true';
      const nextState = !pressed;
      btnToggleTabular.setAttribute('aria-pressed', String(nextState));
      btnToggleTabular.textContent = nextState ? 'Скрыть сетку цифр' : 'Подсветить сетку цифр';
      ledgerSheet.classList.toggle('is-grid-highlighted', nextState);
    });
  }

  /* Разворот 05: Интерактивный план переговорной */
  const planZones = Array.from(document.querySelectorAll('[data-zone]'));
  const zoneButtons = Array.from(document.querySelectorAll('[data-zone-btn]'));
  const zoneInfo = document.getElementById('zone-info');

  function selectZone(zoneKey) {
    const info = ZONE_DETAILS[zoneKey];
    if (!info || !zoneInfo) return;

    planZones.forEach((zone) => {
      zone.classList.toggle('is-active', zone.dataset.zone === zoneKey);
    });

    zoneButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.zoneBtn === zoneKey);
    });

    zoneInfo.innerHTML = `
      <div class="glass-panel__head">
        <span class="glass-panel__title">${info.title}</span>
        <span class="glass-panel__meta">${info.meta}</span>
      </div>
      <p class="body-copy body-copy--small">${info.text}</p>
    `;
  }

  planZones.forEach((zone) => {
    zone.addEventListener('click', () => selectZone(zone.dataset.zone));
    zone.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectZone(zone.dataset.zone);
      }
    });
  });

  zoneButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectZone(btn.dataset.zoneBtn));
  });

  /* Инициализация по URL hash */
  const hashMatch = window.location.hash.match(/^#spread-(\d+)$/);
  if (hashMatch) {
    const requested = Number(hashMatch[1]) - 1;
    if (requested >= 0 && requested < totalSpreads) {
      goToSpread(requested, 'next');
    } else {
      updateChromeState();
    }
  } else {
    updateChromeState();
  }
})();
