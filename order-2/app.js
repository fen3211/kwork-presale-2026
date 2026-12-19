(() => {
  'use strict';

  const PRODUCTS = {
    diagnostic: {
      title: 'Стратегическая диагностика',
      meta: 'Формат 01 · 3 недели · Аудит и дорожная карта',
      price: 'от 450 000 ₽',
      selectValue: 'Стратегическая диагностика (3 недели)',
      lead: 'Быстрый независимый разбор экономики, структуры управления и реальных ограничений роста без остановки текущей работы компании.',
      fitFor: [
        'Оборот растёт, но чистая прибыль и свободный денежный поток отстают',
        'Собственник перегружен операционными согласованиями и «ручным тушением»',
        'Перед наймом нового CEO или запуском крупного инвестпроекта нужна точная картина'
      ],
      schedule: [
        {
          period: 'Неделя 1',
          title: 'Финансовый срез и глубинные интервью',
          desc: 'Анализ P&L, маржинальности по направлениям и 8–10 индивидуальных бесед с ключевыми руководителями.'
        },
        {
          period: 'Неделя 2',
          title: 'Разбор контуров ответственности и процессов',
          desc: 'Картирование сквозных процессов (закупки, производство/сервис, коммерция), поиск дублирования и серых зон.'
        },
        {
          period: 'Неделя 3',
          title: 'Сборка дорожной карты и защита',
          desc: 'Приоритизация рычагов роста на 6–12 месяцев, расчёт экономического эффекта и презентация собственнику.'
        }
      ],
      artifacts: [
        'Отчёт о реальных узких местах и потерях маржинальности',
        'Целевая схема оргструктуры и распределения зон ответственности',
        'Пошаговая дорожная карта изменений на 2–4 квартала'
      ]
    },
    transformation: {
      title: 'Трансформация операционной модели',
      meta: 'Формат 02 · 3–4 месяца · Работа в контуре компании',
      price: 'от 380 000 ₽ / мес',
      selectValue: 'Трансформация операционной модели (3–4 месяца)',
      lead: 'Совместное внедрение целевой системы управления: от перераспределения полномочий до закрепления новых KPI и еженедельных ритмов.',
      fitFor: [
        'Компания переросла «ручное» управление и теряет темп на уровне среднего менеджмента',
        'Стратегические планы не доходят до исполнения на уровне отделов и филиалов',
        'Требуется системный выход собственника из ежедневной операционки за 1–2 квартала'
      ],
      schedule: [
        {
          period: 'Месяц 1',
          title: 'Целевая оргструктура и разделение ролей',
          desc: 'Фиксация полномочий C-level, пересборка функциональных блоков, утверждение матрицы ответственности.'
        },
        {
          period: 'Месяц 2',
          title: 'Система KPI и бюджетный контур',
          desc: 'Связка финансовых и опережающих показателей, пересмотр мотивации ключевых руководителей под маржу и оборотный капитал.'
        },
        {
          period: 'Месяц 3',
          title: 'Внедрение управленческих ритмов',
          desc: 'Настройка еженедельных операционных комитетов, ежемесячных разборов план-факта и управленческого дашборда.'
        },
        {
          period: 'Месяц 4',
          title: 'Калибровка и передача руля',
          desc: 'Проверка устойчивости процессов на реальном цикле отчётности, передача регламентов внутреннему операционному лидеру.'
        }
      ],
      artifacts: [
        'Действующая оргмодель с регламентами ключевых комитетов',
        'Внедрённая система KPI и мотивации топ-менеджмента',
        'Единый управленческий дашборд для собственника и CEO'
      ]
    },
    advisory: {
      title: 'Совет директоров / Advisory',
      meta: 'Формат 03 · Поквартально · Персональный контур',
      price: 'от 250 000 ₽ / мес',
      selectValue: 'Совет директоров / Advisory (поквартально)',
      lead: 'Долгосрочное партнёрство для собственника и генерального директора: независимый взгляд на стратегические решения, кадры и удержание курса.',
      fitFor: [
        'Собственник вышел из операционки и нуждается в сильном независимом контуре контроля',
        'Компания готовится к масштабированию, смене CEO или сделке M&A',
        'Нужен регулярный профессиональный спарринг без конфликта интересов внутри команды'
      ],
      schedule: [
        {
          period: 'Еженедельно',
          title: 'Спарринг-сессии с собственником / CEO',
          desc: 'Разбор критических развилок, кадровых решений, переговоров с ключевыми партнёрами и инвесторами.'
        },
        {
          period: 'Ежемесячно',
          title: 'Оценка план-факта и опережающих метрик',
          desc: 'Независимый аудит исполнения квартальных целей и раннее выявление отклонений по марже и ликвидности.'
        },
        {
          period: 'Ежеквартально',
          title: 'Модерация совета директоров',
          desc: 'Подготовка повестки, стратегическая сессия с топ-командой и калибровка приоритетов следующего квартала.'
        }
      ],
      artifacts: [
        'Регулярные протоколы решений совета директоров',
        'Независимая оценка топ-менеджмента и кандидатов на ключевые посты',
        'Квартальные ревью стратегии и устойчивости бизнес-модели'
      ]
    }
  };

  const ROUTE_TITLES = {
    home: 'Андрей Соколов · Управленческий консалтинг — Демо-концепт Этапа 1',
    services: 'Услуги и продукты · Андрей Соколов — Демо-концепт Этапа 1'
  };

  const pages = Array.from(document.querySelectorAll('.page-view'));
  const routeLinks = Array.from(document.querySelectorAll('[data-route]'));
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  // Drawer elements
  const drawer = document.getElementById('product-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerFormatLabel = document.getElementById('drawer-format-label');
  const drawerBody = document.getElementById('drawer-body');
  const drawerPrice = document.getElementById('drawer-price');
  const drawerCloseBtn = document.getElementById('drawer-close');
  const drawerCtaBtn = document.getElementById('drawer-cta-btn');

  // Modal elements
  const modal = document.getElementById('meeting-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalProductSelect = document.getElementById('mf-product');

  let activeProductKey = null;
  let lastFocusedEl = null;

  function resolveRouteFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    return raw === 'services' ? 'services' : 'home';
  }

  function setMobileMenu(open) {
    if (!mobileMenuToggle || !mobileNav) return;
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }

  function renderRoute(route, options = { updateHash: false, scrollTop: true }) {
    const targetRoute = route === 'services' ? 'services' : 'home';

    pages.forEach((page) => {
      const match = page.dataset.page === targetRoute;
      page.hidden = !match;
      page.classList.toggle('is-active', match);
    });

    routeLinks.forEach((link) => {
      const isNav = link.classList.contains('nav-link') || link.classList.contains('mobile-nav-link');
      if (!isNav) return;
      const isActive = link.dataset.route === targetRoute;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    document.title = ROUTE_TITLES[targetRoute];
    setMobileMenu(false);

    if (options.updateHash && window.location.hash !== `#${targetRoute}`) {
      window.location.hash = `#${targetRoute}`;
    }

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function syncBodyLock() {
    const anyOpen = !drawer.hidden || !modal.hidden;
    document.body.classList.toggle('is-locked', anyOpen);
  }

  function openDrawer(productKey) {
    const product = PRODUCTS[productKey];
    if (!product) return;

    lastFocusedEl = document.activeElement;
    activeProductKey = productKey;

    drawerTitle.textContent = product.title;
    drawerFormatLabel.textContent = product.meta;
    drawerPrice.textContent = product.price;

    const scheduleHtml = product.schedule
      .map(
        (item) => `
        <div class="drawer-week">
          <span class="drawer-week-label">${item.period}</span>
          <span class="drawer-week-title">${item.title}</span>
          <p class="drawer-week-desc">${item.desc}</p>
        </div>`
      )
      .join('');

    const fitHtml = product.fitFor.map((text) => `<li>${text}</li>`).join('');
    const artifactsHtml = product.artifacts.map((text) => `<li>${text}</li>`).join('');

    drawerBody.innerHTML = `
      <p class="drawer-lead">${product.lead}</p>

      <div>
        <h3 class="drawer-section-title">Кому подходит программа</h3>
        <ul class="drawer-bullets">${fitHtml}</ul>
      </div>

      <div>
        <h3 class="drawer-section-title">Этапы и календарь работы</h3>
        <div class="drawer-timeline">${scheduleHtml}</div>
      </div>

      <div>
        <h3 class="drawer-section-title">Ожидаемые артефакты</h3>
        <ul class="drawer-bullets">${artifactsHtml}</ul>
      </div>
    `;

    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    syncBodyLock();
    drawerCloseBtn.focus();
  }

  function closeDrawer(restoreFocus = true) {
    if (drawer.hidden) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    syncBodyLock();
    if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function openModal(preselectedProductValue) {
    lastFocusedEl = document.activeElement;
    if (preselectedProductValue && modalProductSelect) {
      modalProductSelect.value = preselectedProductValue;
    }
    const statusBox = document.getElementById('modal-form-status');
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.textContent = '';
    }
    modalBackdrop.hidden = false;
    modal.hidden = false;
    syncBodyLock();
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalBackdrop.hidden = true;
    syncBodyLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  // SPA navigation listeners
  routeLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = link.dataset.route;
      closeDrawer(false);
      closeModal();
      renderRoute(target, { updateHash: true, scrollTop: true });
    });
  });

  window.addEventListener('hashchange', () => {
    renderRoute(resolveRouteFromHash(), { updateHash: false, scrollTop: true });
  });

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });
  }

  // Case industry filtering
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const caseCards = Array.from(document.querySelectorAll('.case-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      caseCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.industry === filter;
        card.hidden = !matches;
      });
    });
  });

  // FAQ accordion
  const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // Drawer triggers
  document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDrawer(btn.dataset.openDrawer);
    });
  });

  drawerCloseBtn.addEventListener('click', () => closeDrawer(true));
  drawerBackdrop.addEventListener('click', () => closeDrawer(true));

  drawerCtaBtn.addEventListener('click', () => {
    const product = PRODUCTS[activeProductKey];
    const value = product ? product.selectValue : null;
    closeDrawer(false);
    openModal(value);
  });

  // Modal triggers
  document.querySelectorAll('[data-open-modal="meeting"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMobileMenu(false);
      openModal();
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!modal.hidden) {
        closeModal();
      } else if (!drawer.hidden) {
        closeDrawer(true);
      }
    }
  });

  // Form validation helpers
  function setFieldError(inputEl, errorEl, message) {
    if (!errorEl) return;
    errorEl.textContent = message;
    if (inputEl) {
      inputEl.classList.toggle('is-invalid', Boolean(message));
    }
  }

  const sessionForm = document.getElementById('session-form');
  if (sessionForm) {
    const sfName = document.getElementById('sf-name');
    const sfCompany = document.getElementById('sf-company');
    const sfContact = document.getElementById('sf-contact');
    const sfConsent = document.getElementById('sf-consent');
    const sfStatus = document.getElementById('session-form-status');

    sessionForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;

      const nameVal = sfName.value.trim();
      const companyVal = sfCompany.value.trim();
      const contactVal = sfContact.value.trim();

      if (nameVal.length < 2) {
        setFieldError(sfName, document.getElementById('sf-name-err'), 'Укажите ваше имя и роль');
        valid = false;
      } else {
        setFieldError(sfName, document.getElementById('sf-name-err'), '');
      }

      if (companyVal.length < 2) {
        setFieldError(sfCompany, document.getElementById('sf-company-err'), 'Укажите компанию или ориентир масштаба');
        valid = false;
      } else {
        setFieldError(sfCompany, document.getElementById('sf-company-err'), '');
      }

      if (contactVal.length < 4) {
        setFieldError(sfContact, document.getElementById('sf-contact-err'), 'Оставьте Telegram, телефон или email');
        valid = false;
      } else {
        setFieldError(sfContact, document.getElementById('sf-contact-err'), '');
      }

      if (!sfConsent.checked) {
        setFieldError(null, document.getElementById('sf-consent-err'), 'Подтвердите согласие на рассмотрение заявки');
        valid = false;
      } else {
        setFieldError(null, document.getElementById('sf-consent-err'), '');
      }

      if (!valid) return;

      sfStatus.hidden = false;
      sfStatus.textContent = `Демо-отправка выполнена (${nameVal}, контакт: ${contactVal}). В рабочей версии сайта заявка уходит в CRM, на почту и в Telegram-бот эксперта.`;
      sessionForm.reset();
    });
  }

  const modalForm = document.getElementById('modal-form');
  if (modalForm) {
    const mfName = document.getElementById('mf-name');
    const mfContact = document.getElementById('mf-contact');
    const mfStatus = document.getElementById('modal-form-status');

    modalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;

      const nameVal = mfName.value.trim();
      const contactVal = mfContact.value.trim();
      const selectedFormat = modalProductSelect.value;

      if (nameVal.length < 2) {
        setFieldError(mfName, document.getElementById('mf-name-err'), 'Укажите имя и должность');
        valid = false;
      } else {
        setFieldError(mfName, document.getElementById('mf-name-err'), '');
      }

      if (contactVal.length < 4) {
        setFieldError(mfContact, document.getElementById('mf-contact-err'), 'Оставьте контакт для ответа');
        valid = false;
      } else {
        setFieldError(mfContact, document.getElementById('mf-contact-err'), '');
      }

      if (!valid) return;

      mfStatus.hidden = false;
      mfStatus.textContent = `Демо-отправка: запрос по формату «${selectedFormat}» зафиксирован. В боевом релизе данные передаются в CRM и календарь встреч.`;
      modalForm.reset();
    });
  }

  // Initial route sync
  renderRoute(resolveRouteFromHash(), { updateHash: false, scrollTop: false });
})();
