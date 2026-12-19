(() => {
  'use strict';

  const CATEGORIES = [
    'Все',
    'Экскаваторы-погрузчики',
    'Автокраны',
    'Гусеничные экскаваторы',
    'Мини-погрузчики',
    'Самосвалы',
    'Манипуляторы'
  ];

  const MACHINES = [
    {
      id: 'jcb-3cx',
      code: 'СП-101',
      name: 'JCB 3CX Super',
      brand: 'JCB',
      category: 'Экскаваторы-погрузчики',
      svgType: 'backhoe',
      price: 19500,
      capacityScore: 8.6,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Копание', value: '5.46 м' },
        { label: 'Ковш', value: '1.0 м³' },
        { label: 'Масса', value: '8.6 т' }
      ],
      fullSpecs: {
        'Эксплуатационная масса': '8 600 кг',
        'Максимальная глубина копания': '5.46 м',
        'Объём фронтального ковша': '1.0 м³',
        'Объём экскаваторного ковша': '0.32 м³',
        'Мощность двигателя': '68.6 кВт (92 л.с.)',
        'Габариты (Д × Ш × В)': '5.91 × 2.35 × 3.52 м',
        'Высота выгрузки': '2.74 м',
        'Дополнительное навесное': 'Гидромолот, паллетные вилы'
      }
    },
    {
      id: 'cat-428f2',
      code: 'СП-104',
      name: 'CAT 428F2',
      brand: 'CAT',
      category: 'Экскаваторы-погрузчики',
      svgType: 'backhoe',
      price: 20500,
      capacityScore: 8.4,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Копание', value: '5.74 м' },
        { label: 'Ковш', value: '1.03 м³' },
        { label: 'Масса', value: '8.4 т' }
      ],
      fullSpecs: {
        'Эксплуатационная масса': '8 425 кг',
        'Максимальная глубина копания': '5.74 м',
        'Объём фронтального ковша': '1.03 м³',
        'Высота погрузки': '2.79 м',
        'Мощность двигателя': '70 кВт (95 л.с.)',
        'Габариты (Д × Ш × В)': '5.72 × 2.32 × 3.77 м',
        'Скорость передвижения': '40 км/ч',
        'Дополнительное навесное': 'Челюстной ковш 6 в 1, ямобур'
      }
    },
    {
      id: 'liebherr-ltm1040',
      code: 'СП-201',
      name: 'Liebherr LTM 1040-2.1',
      brand: 'Liebherr',
      category: 'Автокраны',
      svgType: 'crane',
      price: 36000,
      capacityScore: 40.0,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Г/п макс.', value: '40 т' },
        { label: 'Стрела', value: '35 м' },
        { label: 'Масса', value: '24.0 т' }
      ],
      fullSpecs: {
        'Максимальная грузоподъёмность': '40 000 кг',
        'Длина телескопической стрелы': '10.5 – 35.0 м',
        'Решётчатый удлинитель (гусёк)': '9.5 м',
        'Колёсная формула': '4 × 4 × 4 (вездеход)',
        'Полная масса': '24 000 кг',
        'Габариты (Д × Ш × В)': '10.97 × 2.55 × 3.65 м',
        'Опорный контур': '6.30 × 6.00 м',
        'Пропуск в зоны Москвы': 'МКАД / ТТК (разрешение есть)'
      }
    },
    {
      id: 'ivanovets-25t',
      code: 'СП-206',
      name: 'Ивановец КС-45717К-1',
      brand: 'Ивановец КАМАЗ',
      category: 'Автокраны',
      svgType: 'crane',
      price: 24000,
      capacityScore: 25.0,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Г/п макс.', value: '25 т' },
        { label: 'Стрела', value: '30.7 м' },
        { label: 'Масса', value: '21.2 т' }
      ],
      fullSpecs: {
        'Максимальная грузоподъёмность': '25 000 кг',
        'Длина стрелы': '9.9 – 30.7 м',
        'Максимальная высота подъёма': '31.3 м',
        'Шасси': 'КАМАЗ-65115 (6 × 4)',
        'Полная масса': '21 200 кг',
        'Габариты (Д × Ш × В)': '12.0 × 2.50 × 3.70 м',
        'Опорный контур': '5.43 × 6.10 м',
        'Оснащение': 'Прибор безопасности ОНК-160С'
      }
    },
    {
      id: 'komatsu-pc220',
      code: 'СП-302',
      name: 'Komatsu PC220LC-8',
      brand: 'Komatsu',
      category: 'Гусеничные экскаваторы',
      svgType: 'crawler',
      price: 27000,
      capacityScore: 22.9,
      available: false,
      availabilityText: 'Подача тралом 4 ч',
      keySpecs: [
        { label: 'Ковш', value: '1.2 м³' },
        { label: 'Копание', value: '6.62 м' },
        { label: 'Масса', value: '22.9 т' }
      ],
      fullSpecs: {
        'Эксплуатационная масса': '22 900 кг',
        'Объём ковша': '1.20 м³',
        'Максимальная глубина копания': '6.62 м',
        'Максимальный радиус копания': '9.87 м',
        'Ширина башмака гусеницы': '600 мм',
        'Мощность двигателя': '125 кВт (168 л.с.)',
        'Габариты (Д × Ш × В)': '9.89 × 3.08 × 3.06 м',
        'Перебазировка': 'Низкорамный трал от базы'
      }
    },
    {
      id: 'hitachi-zx330',
      code: 'СП-308',
      name: 'Hitachi ZX330LC-5G',
      brand: 'Hitachi',
      category: 'Гусеничные экскаваторы',
      svgType: 'crawler',
      price: 34000,
      capacityScore: 32.4,
      available: false,
      availabilityText: 'Подача тралом 4 ч',
      keySpecs: [
        { label: 'Ковш', value: '1.6 м³' },
        { label: 'Копание', value: '7.38 м' },
        { label: 'Масса', value: '32.4 т' }
      ],
      fullSpecs: {
        'Эксплуатационная масса': '32 400 кг',
        'Объём скального ковша': '1.60 м³',
        'Максимальная глубина копания': '7.38 м',
        'Усилие отрыва на ковше': '246 кН',
        'Мощность двигателя': '184 кВт (250 л.с.)',
        'Габариты (Д × Ш × В)': '11.15 × 3.19 × 3.15 м',
        'Высота выгрузки': '7.28 м',
        'Назначение': 'Крупные котлованы и карьеры'
      }
    },
    {
      id: 'bobcat-s650',
      code: 'СП-401',
      name: 'Bobcat S650',
      brand: 'Bobcat',
      category: 'Мини-погрузчики',
      svgType: 'skidsteer',
      price: 14500,
      capacityScore: 1.28,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Г/п', value: '1.28 т' },
        { label: 'Ковш', value: '0.55 м³' },
        { label: 'Масса', value: '3.77 т' }
      ],
      fullSpecs: {
        'Номинальная грузоподъёмность': '1 282 кг',
        'Опрокидывающая нагрузка': '2 564 кг',
        'Высота выгрузки по пальцу': '3.15 м',
        'Эксплуатационная масса': '3 777 кг',
        'Мощность двигателя': '55.4 кВт (74.3 л.с.)',
        'Ширина с ковшом': '1.88 м',
        'Габариты (Д × Ш × В)': '3.47 × 1.88 × 2.06 м',
        'Навесное': 'Щётка, вилы, фреза, гидромолот'
      }
    },
    {
      id: 'jcb-260',
      code: 'СП-405',
      name: 'JCB 260 Hi-Viz',
      brand: 'JCB',
      category: 'Мини-погрузчики',
      svgType: 'skidsteer',
      price: 14000,
      capacityScore: 1.18,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Г/п', value: '1.18 т' },
        { label: 'Ковш', value: '0.50 м³' },
        { label: 'Масса', value: '3.60 т' }
      ],
      fullSpecs: {
        'Номинальная грузоподъёмность': '1 179 кг',
        'Высота разгрузки': '2.46 м',
        'Эксплуатационная масса': '3 600 кг',
        'Тип стрелы': 'Однобалочная PowerBoom',
        'Мощность двигателя': '55 кВт (74 л.с.)',
        'Габариты (Д × Ш × В)': '3.69 × 1.83 × 2.09 м',
        'Радиус разворота': '2.16 м',
        'Особенности': 'Боковой вход, работа в паркингах'
      }
    },
    {
      id: 'kamaz-6520',
      code: 'СП-501',
      name: 'КАМАЗ 6520 (6×4)',
      brand: 'КАМАЗ',
      category: 'Самосвалы',
      svgType: 'dump',
      price: 18000,
      capacityScore: 20.0,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Г/п', value: '20 т' },
        { label: 'Кузов', value: '16 м³' },
        { label: 'Масса', value: '12.9 т' }
      ],
      fullSpecs: {
        'Грузоподъёмность': '20 000 кг',
        'Объём самосвальной платформы': '16.0 м³',
        'Колёсная формула': '6 × 4',
        'Снаряжённая масса': '12 950 кг',
        'Мощность двигателя': '294 кВт (400 л.с.)',
        'Габариты (Д × Ш × В)': '7.80 × 2.50 × 3.05 м',
        'Направление разгрузки': 'Назад',
        'Подогрев кузова': 'Выхлопными газами'
      }
    },
    {
      id: 'shacman-x3000',
      code: 'СП-504',
      name: 'Shacman X3000 (6×4)',
      brand: 'Shacman',
      category: 'Самосвалы',
      svgType: 'dump',
      price: 21000,
      capacityScore: 25.0,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Г/п', value: '25 т' },
        { label: 'Кузов', value: '19.3 м³' },
        { label: 'Масса', value: '14.5 т' }
      ],
      fullSpecs: {
        'Грузоподъёмность': '25 000 кг',
        'Объём кузова': '19.3 м³',
        'Колёсная формула': '6 × 4',
        'Двигатель': 'Weichai WP12 (375 л.с.)',
        'Снаряжённая масса': '14 500 кг',
        'Габариты (Д × Ш × В)': '8.32 × 2.49 × 3.45 м',
        'Толщина стали кузова': 'Дно 8 мм / борт 6 мм',
        'Назначение': 'Вывоз грунта, доставка песка и щебня'
      }
    },
    {
      id: 'kamaz-kanglim',
      code: 'СП-601',
      name: 'КАМАЗ 65117 + КМУ Kanglim 1256',
      brand: 'КАМАЗ Kanglim',
      category: 'Манипуляторы',
      svgType: 'manipulator',
      price: 22500,
      capacityScore: 14.0,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Борт', value: '14 т' },
        { label: 'Стрела', value: '7 т / 18.7 м' },
        { label: 'Масса', value: '13.8 т' }
      ],
      fullSpecs: {
        'Грузоподъёмность борта': '14 000 кг',
        'Размеры бортовой платформы': '7.20 × 2.48 м',
        'Грузоподъёмность КМУ': '7 000 кг на вылете 2.4 м',
        'Максимальный вылет стрелы': '18.7 м (на вылете 18.7 м — 300 кг)',
        'Колёсная формула': '6 × 4',
        'Тросовая лебёдка': 'Есть, с люлькой по запросу',
        'Снаряжённая масса': '13 800 кг',
        'Пропуск': 'МКАД / ТТК / СК (дневной и ночной)'
      }
    },
    {
      id: 'hyundai-soosan',
      code: 'СП-603',
      name: 'Hyundai HD170 + Soosan SCS746L',
      brand: 'Hyundai Soosan',
      category: 'Манипуляторы',
      svgType: 'manipulator',
      price: 21500,
      capacityScore: 10.0,
      available: true,
      availabilityText: 'Готов к выезду',
      keySpecs: [
        { label: 'Борт', value: '10 т' },
        { label: 'Стрела', value: '7.3 т / 19.6 м' },
        { label: 'Масса', value: '11.2 т' }
      ],
      fullSpecs: {
        'Грузоподъёмность борта': '10 000 кг',
        'Размеры платформы': '6.50 × 2.45 м',
        'Грузоподъёмность КМУ': '7 300 кг на вылете 2.4 м',
        'Максимальный вылет стрелы': '19.6 м (6 секций)',
        'Колёсная формула': '4 × 2',
        'Снаряжённая масса': '11 200 кг',
        'Дополнительные опоры': 'Задние аутригеры в комплекте',
        'Назначение': 'Бытовки, паллеты, ЖБИ, монтаж'
      }
    }
  ];

  // Technical Blueprint SVG generator per machine type
  function renderMachineSvg(svgType) {
    const commonGrid = `
      <line x1="12" y1="96" x2="268" y2="96" stroke="#D1D5DB" stroke-width="1"/>
      <line x1="20" y1="16" x2="260" y2="16" stroke="#E5E7EB" stroke-width="1" stroke-dasharray="3 3"/>
    `;

    switch (svgType) {
      case 'crane':
        return `<svg class="machine-svg" viewBox="0 0 280 116" fill="none" aria-hidden="true">
          ${commonGrid}
          <rect x="46" y="70" width="128" height="14" rx="2" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <path d="M46 70V52H72L82 62V70" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="52" y="56" width="18" height="10" stroke="#6B7280" stroke-width="1.2"/>
          <circle cx="68" cy="88" r="9" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="114" cy="88" r="9" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="152" cy="88" r="9" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <rect x="104" y="48" width="44" height="22" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="90" y="52" width="14" height="16" stroke="#E85D1A" stroke-width="1.5" fill="rgba(232,93,26,0.12)"/>
          <path d="M126 52L236 16L240 24L138 62Z" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <line x1="150" y1="62" x2="188" y2="38" stroke="#E85D1A" stroke-width="2"/>
          <line x1="238" y1="20" x2="238" y2="62" stroke="#6B7280" stroke-width="1.2" stroke-dasharray="3 2"/>
          <rect x="233" y="62" width="10" height="12" rx="1.5" stroke="#E85D1A" stroke-width="1.6" fill="#FFFFFF"/>
          <path d="M238 74V79C238 82 242 82 242 79" stroke="#E85D1A" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="56" y1="84" x2="50" y2="96" stroke="#E85D1A" stroke-width="1.8"/>
          <line x1="168" y1="84" x2="174" y2="96" stroke="#E85D1A" stroke-width="1.8"/>
        </svg>`;

      case 'crawler':
        return `<svg class="machine-svg" viewBox="0 0 280 116" fill="none" aria-hidden="true">
          ${commonGrid}
          <rect x="58" y="80" width="96" height="15" rx="7.5" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="67" cy="87.5" r="4" stroke="#6B7280" stroke-width="1.2"/>
          <circle cx="145" cy="87.5" r="4" stroke="#6B7280" stroke-width="1.2"/>
          <line x1="76" y1="87.5" x2="136" y2="87.5" stroke="#6B7280" stroke-width="1.2" stroke-dasharray="4 4"/>
          <rect x="86" y="72" width="40" height="8" stroke="#17191C" stroke-width="1.5" fill="#FFFFFF"/>
          <path d="M62 72V44H116L128 56V72Z" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="102" y="49" width="16" height="14" stroke="#6B7280" stroke-width="1.2"/>
          <rect x="50" y="50" width="12" height="20" stroke="#E85D1A" stroke-width="1.5" fill="rgba(232,93,26,0.12)"/>
          <path d="M126 60L178 22L218 54L208 60L176 34L134 66Z" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <line x1="142" y1="54" x2="168" y2="34" stroke="#E85D1A" stroke-width="2"/>
          <path d="M214 58L228 74L214 82L204 70Z" stroke="#E85D1A" stroke-width="1.6" fill="rgba(232,93,26,0.12)"/>
        </svg>`;

      case 'backhoe':
        return `<svg class="machine-svg" viewBox="0 0 280 116" fill="none" aria-hidden="true">
          ${commonGrid}
          <rect x="82" y="64" width="90" height="16" rx="2" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <path d="M104 64V36H146L154 50V64" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="112" y="42" width="24" height="14" stroke="#6B7280" stroke-width="1.2"/>
          <circle cx="102" cy="83" r="12" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="158" cy="86" r="9" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <!-- Front loader arm & bucket -->
          <path d="M138 58L206 72L202 80L138 66Z" stroke="#17191C" stroke-width="1.5" fill="#FFFFFF"/>
          <path d="M206 68H228L232 90H204Z" stroke="#E85D1A" stroke-width="1.6" fill="rgba(232,93,26,0.12)"/>
          <!-- Rear excavator boom -->
          <path d="M84 68L58 32L34 58L42 64L60 44L78 72Z" stroke="#17191C" stroke-width="1.5" fill="#FFFFFF"/>
          <path d="M34 58L24 72L36 78L42 64Z" stroke="#E85D1A" stroke-width="1.6" fill="rgba(232,93,26,0.12)"/>
          <line x1="76" y1="54" x2="62" y2="38" stroke="#E85D1A" stroke-width="1.8"/>
        </svg>`;

      case 'skidsteer':
        return `<svg class="machine-svg" viewBox="0 0 280 116" fill="none" aria-hidden="true">
          ${commonGrid}
          <rect x="88" y="60" width="76" height="22" rx="3" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <path d="M98 60L104 34H142L152 60" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="110" y="40" width="26" height="16" stroke="#6B7280" stroke-width="1.2"/>
          <circle cx="106" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="146" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <path d="M114 48L182 72L178 80L114 56Z" stroke="#E85D1A" stroke-width="1.8" fill="#FFFFFF"/>
          <path d="M180 68L206 76L208 92H176Z" stroke="#E85D1A" stroke-width="1.6" fill="rgba(232,93,26,0.12)"/>
        </svg>`;

      case 'dump':
        return `<svg class="machine-svg" viewBox="0 0 280 116" fill="none" aria-hidden="true">
          ${commonGrid}
          <rect x="52" y="72" width="166" height="10" rx="2" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <!-- Cab -->
          <path d="M174 72V38H206L218 54V72Z" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="186" y="44" width="20" height="14" stroke="#6B7280" stroke-width="1.2"/>
          <!-- Dump Body -->
          <path d="M44 30H168V70H54L44 30Z" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <path d="M168 30H180L168 42Z" stroke="#E85D1A" stroke-width="1.5" fill="rgba(232,93,26,0.12)"/>
          <line x1="78" y1="36" x2="78" y2="64" stroke="#D1D5DB" stroke-width="1.4"/>
          <line x1="112" y1="36" x2="112" y2="64" stroke="#D1D5DB" stroke-width="1.4"/>
          <line x1="146" y1="36" x2="146" y2="64" stroke="#D1D5DB" stroke-width="1.4"/>
          <circle cx="76" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="104" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="192" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
        </svg>`;

      case 'manipulator':
      default:
        return `<svg class="machine-svg" viewBox="0 0 280 116" fill="none" aria-hidden="true">
          ${commonGrid}
          <rect x="44" y="72" width="184" height="10" rx="2" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <!-- Cargo Bed -->
          <rect x="44" y="54" width="114" height="18" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <line x1="82" y1="54" x2="82" y2="72" stroke="#D1D5DB" stroke-width="1.2"/>
          <line x1="120" y1="54" x2="120" y2="72" stroke="#D1D5DB" stroke-width="1.2"/>
          <!-- Cab -->
          <path d="M188 72V40H216L228 56V72Z" stroke="#17191C" stroke-width="1.6" fill="#FFFFFF"/>
          <rect x="198" y="46" width="18" height="13" stroke="#6B7280" stroke-width="1.2"/>
          <!-- Crane Arm -->
          <rect x="164" y="50" width="18" height="22" stroke="#E85D1A" stroke-width="1.6" fill="rgba(232,93,26,0.12)"/>
          <path d="M170 50L132 18L74 30L76 38L130 28L164 56Z" stroke="#17191C" stroke-width="1.5" fill="#FFFFFF"/>
          <line x1="75" y1="34" x2="75" y2="48" stroke="#6B7280" stroke-width="1.2" stroke-dasharray="2 2"/>
          <circle cx="75" cy="50" r="2.5" fill="#E85D1A"/>
          <circle cx="72" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="102" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
          <circle cx="204" cy="86" r="10" stroke="#17191C" stroke-width="1.8" fill="#F3F4F6"/>
        </svg>`;
    }
  }

  // Formatters
  const rubFmt = new Intl.NumberFormat('ru-RU');
  function formatRub(amount) {
    return `${rubFmt.format(Math.round(amount))} ₽`;
  }

  function pluralizeShifts(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} смена`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} смены`;
    return `${n} смен`;
  }

  // State
  const state = {
    activeCategory: 'Все',
    searchQuery: '',
    maxPrice: 42000,
    sortBy: 'default',
    calc: {
      machineId: MACHINES[0].id,
      qty: 1,
      shifts: 5,
      distanceKm: 0,
      operator: true,
      attachment: false,
      night: false,
      vat: true
    },
    modalMachineId: null
  };

  // DOM References
  const categoryTabsEl = document.getElementById('categoryTabs');
  const searchInputEl = document.getElementById('searchInput');
  const maxPriceRangeEl = document.getElementById('maxPriceRange');
  const maxPriceLabelEl = document.getElementById('maxPriceLabel');
  const sortSelectEl = document.getElementById('sortSelect');
  const resetFiltersBtnEl = document.getElementById('resetFiltersBtn');
  const emptyResetBtnEl = document.getElementById('emptyResetBtn');
  const catalogGridEl = document.getElementById('catalogGrid');
  const catalogEmptyEl = document.getElementById('catalogEmpty');
  const visibleCountEl = document.getElementById('visibleCount');

  const calcMachineSelectEl = document.getElementById('calcMachineSelect');
  const calcMachineMetaEl = document.getElementById('calcMachineMeta');
  const qtyMinusBtn = document.getElementById('qtyMinus');
  const qtyPlusBtn = document.getElementById('qtyPlus');
  const qtyValueEl = document.getElementById('qtyValue');
  const shiftsRangeEl = document.getElementById('shiftsRange');
  const shiftsValueEl = document.getElementById('shiftsValue');
  const distanceRangeEl = document.getElementById('distanceRange');
  const distanceValueEl = document.getElementById('distanceValue');
  const optOperatorEl = document.getElementById('optOperator');
  const optAttachmentEl = document.getElementById('optAttachment');
  const optNightEl = document.getElementById('optNight');
  const optVatEl = document.getElementById('optVat');

  const summaryCardEl = document.getElementById('summaryCard');
  const summaryMachineLabelEl = document.getElementById('summaryMachineLabel');
  const summaryShiftRateEl = document.getElementById('summaryShiftRate');
  const sumBaseLabelEl = document.getElementById('sumBaseLabel');
  const sumBaseValueEl = document.getElementById('sumBaseValue');
  const sumDiscountRowEl = document.getElementById('sumDiscountRow');
  const sumDiscountLabelEl = document.getElementById('sumDiscountLabel');
  const sumDiscountValueEl = document.getElementById('sumDiscountValue');
  const sumDeliveryLabelEl = document.getElementById('sumDeliveryLabel');
  const sumDeliveryValueEl = document.getElementById('sumDeliveryValue');
  const sumOperatorRowEl = document.getElementById('sumOperatorRow');
  const sumOperatorValueEl = document.getElementById('sumOperatorValue');
  const sumAttachmentRowEl = document.getElementById('sumAttachmentRow');
  const sumAttachmentValueEl = document.getElementById('sumAttachmentValue');
  const sumNightRowEl = document.getElementById('sumNightRow');
  const sumNightValueEl = document.getElementById('sumNightValue');
  const sumSubtotalValueEl = document.getElementById('sumSubtotalValue');
  const sumVatRowEl = document.getElementById('sumVatRow');
  const sumVatValueEl = document.getElementById('sumVatValue');
  const sumTotalValueEl = document.getElementById('sumTotalValue');
  const summaryPerShiftNoteEl = document.getElementById('summaryPerShiftNote');

  const specsModalEl = document.getElementById('specsModal');
  const orderModalEl = document.getElementById('orderModal');

  // Render Category Tabs
  function renderCategoryTabs() {
    const counts = { 'Все': MACHINES.length };
    MACHINES.forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });

    categoryTabsEl.innerHTML = CATEGORIES.map((cat) => {
      const selected = state.activeCategory === cat;
      return `
        <button type="button"
          class="cat-tab"
          role="tab"
          aria-selected="${selected ? 'true' : 'false'}"
          data-category="${cat}">
          <span>${cat}</span>
          <span class="cat-count">${counts[cat] || 0}</span>
        </button>
      `;
    }).join('');
  }

  // Filter & Sort Catalog
  function getFilteredMachines() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = MACHINES.filter((m) => {
      if (state.activeCategory !== 'Все' && m.category !== state.activeCategory) return false;
      if (m.price > state.maxPrice) return false;
      if (q) {
        const haystack = `${m.name} ${m.brand} ${m.category} ${m.code}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'capacity-desc') {
      list = [...list].sort((a, b) => b.capacityScore - a.capacityScore);
    }

    return list;
  }

  function hasActiveFilters() {
    return state.activeCategory !== 'Все' || state.searchQuery.trim() !== '' || state.maxPrice < 42000 || state.sortBy !== 'default';
  }

  function renderCatalog() {
    const list = getFilteredMachines();
    visibleCountEl.textContent = String(list.length);
    resetFiltersBtnEl.hidden = !hasActiveFilters();

    if (list.length === 0) {
      catalogGridEl.innerHTML = '';
      catalogEmptyEl.hidden = false;
      return;
    }

    catalogEmptyEl.hidden = true;
    catalogGridEl.innerHTML = list.map((m) => {
      const specsHtml = m.keySpecs.map((s) => `
        <div class="spec-cell">
          <dt>${s.label}</dt>
          <dd>${s.value}</dd>
        </div>
      `).join('');

      return `
        <article class="machine-card">
          <div class="machine-visual">
            <span class="machine-code">${m.code}</span>
            <span class="machine-avail">
              <span class="avail-dot ${m.available ? '' : 'wait'}"></span>
              ${m.availabilityText}
            </span>
            ${renderMachineSvg(m.svgType)}
          </div>
          <div class="machine-category">${m.category}</div>
          <h3 class="machine-title">${m.name}</h3>
          <dl class="machine-specs">${specsHtml}</dl>
          <div class="machine-price-row">
            <strong class="machine-price tabular">${formatRub(m.price)}</strong>
            <span class="machine-price-unit">за смену 8 ч</span>
          </div>
          <div class="machine-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-specs-id="${m.id}">Характеристики</button>
            <button type="button" class="btn btn-accent btn-sm" data-calc-id="${m.id}">В калькулятор</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function resetAllFilters() {
    state.activeCategory = 'Все';
    state.searchQuery = '';
    state.maxPrice = 42000;
    state.sortBy = 'default';

    searchInputEl.value = '';
    maxPriceRangeEl.value = '42000';
    maxPriceLabelEl.textContent = `до ${formatRub(42000)}`;
    sortSelectEl.value = 'default';

    renderCategoryTabs();
    renderCatalog();
  }

  // Calculator Engine
  function populateMachineSelect() {
    calcMachineSelectEl.innerHTML = MACHINES.map((m) => (
      `<option value="${m.id}">${m.name} — ${formatRub(m.price)} / смена</option>`
    )).join('');
    calcMachineSelectEl.value = state.calc.machineId;
  }

  function calculateEstimate() {
    const machine = MACHINES.find((m) => m.id === state.calc.machineId) || MACHINES[0];
    const { qty, shifts, distanceKm, operator, attachment, night, vat } = state.calc;

    const baseRental = machine.price * qty * shifts;

    let discountRate = 0;
    if (shifts >= 15) discountRate = 0.10;
    else if (shifts >= 5) discountRate = 0.05;

    const discountAmount = Math.round(baseRental * discountRate);
    const rentalAfterDiscount = baseRental - discountAmount;

    // Delivery: 180 RUB/km * 2 (round trip) per unit outside city ring
    const deliveryRatePerKm = 180;
    const deliveryCost = distanceKm > 0 ? distanceKm * 2 * deliveryRatePerKm * qty : 0;

    const operatorCost = operator ? 3200 * qty * shifts : 0;
    const attachmentCost = attachment ? 4500 * qty * shifts : 0;
    const nightSurcharge = night ? Math.round(rentalAfterDiscount * 0.15) : 0;

    const subtotal = rentalAfterDiscount + deliveryCost + operatorCost + attachmentCost + nightSurcharge;
    const vatAmount = vat ? Math.round(subtotal * 0.20) : 0;
    const total = subtotal + vatAmount;
    const effectivePerShift = Math.round(total / (qty * shifts));

    return {
      machine,
      qty,
      shifts,
      distanceKm,
      discountRate,
      baseRental,
      discountAmount,
      deliveryCost,
      operatorCost,
      attachmentCost,
      nightSurcharge,
      subtotal,
      vatAmount,
      total,
      effectivePerShift,
      operator,
      attachment,
      night,
      vat
    };
  }

  function renderCalculator() {
    const est = calculateEstimate();
    const { machine, qty, shifts, distanceKm } = est;

    calcMachineSelectEl.value = machine.id;
    calcMachineMetaEl.innerHTML = machine.keySpecs
      .map((s) => `<span>${s.label}: <strong class="tabular">${s.value}</strong></span>`)
      .join(' · ');

    qtyValueEl.textContent = `${qty} ед.`;
    qtyMinusBtn.disabled = qty <= 1;
    qtyPlusBtn.disabled = qty >= 5;

    shiftsValueEl.textContent = pluralizeShifts(shifts);
    distanceValueEl.textContent = distanceKm === 0 ? '0 км (в городе)' : `${distanceKm} км за МКАД/КАД`;

    summaryMachineLabelEl.textContent = `${machine.name} · ${qty} ед. · ${pluralizeShifts(shifts)}`;
    summaryShiftRateEl.textContent = `${formatRub(machine.price)} / см.`;

    sumBaseLabelEl.textContent = `Базовая аренда (${qty} × ${shifts} см.)`;
    sumBaseValueEl.textContent = formatRub(est.baseRental);

    if (est.discountRate > 0) {
      sumDiscountRowEl.hidden = false;
      sumDiscountLabelEl.textContent = `Скидка за срок (−${Math.round(est.discountRate * 100)}%)`;
      sumDiscountValueEl.textContent = `−${formatRub(est.discountAmount)}`;
    } else {
      sumDiscountRowEl.hidden = true;
    }

    sumDeliveryLabelEl.textContent = distanceKm > 0
      ? `Доставка (${distanceKm} км × 2 × 180 ₽ × ${qty})`
      : 'Доставка в черте города';
    sumDeliveryValueEl.textContent = est.deliveryCost > 0 ? formatRub(est.deliveryCost) : '0 ₽ (вкл.)';

    sumOperatorRowEl.hidden = !est.operator;
    sumOperatorValueEl.textContent = formatRub(est.operatorCost);

    sumAttachmentRowEl.hidden = !est.attachment;
    sumAttachmentValueEl.textContent = formatRub(est.attachmentCost);

    sumNightRowEl.hidden = !est.night;
    sumNightValueEl.textContent = formatRub(est.nightSurcharge);

    sumSubtotalValueEl.textContent = formatRub(est.subtotal);

    if (est.vat) {
      sumVatRowEl.querySelector('dt').textContent = 'НДС 20%';
      sumVatValueEl.textContent = formatRub(est.vatAmount);
    } else {
      sumVatRowEl.querySelector('dt').textContent = 'Налоговый режим (без НДС)';
      sumVatValueEl.textContent = '0 ₽';
    }

    sumTotalValueEl.textContent = formatRub(est.total);
    summaryPerShiftNoteEl.textContent = `≈ ${formatRub(est.effectivePerShift)} за 1 машино-смену`;
  }

  function selectMachineForCalc(machineId) {
    state.calc.machineId = machineId;
    renderCalculator();

    const calcSection = document.getElementById('calculator');
    calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    summaryCardEl.classList.remove('highlight-pulse');
    void summaryCardEl.offsetWidth;
    summaryCardEl.classList.add('highlight-pulse');
    setTimeout(() => summaryCardEl.classList.remove('highlight-pulse'), 1400);
  }

  // Export CSV (UTF-8 BOM + semicolon separator for Excel)
  function downloadEstimateCsv() {
    const est = calculateEstimate();
    const rows = [
      ['Статья сметы', 'Параметры', 'Сумма, руб.'],
      ['Техника', `${est.machine.name} (${est.machine.category})`, est.machine.price],
      ['Количество единиц', `${est.qty} ед.`, ''],
      ['Длительность аренды', pluralizeShifts(est.shifts), ''],
      ['Базовая аренда', `${est.qty} × ${est.shifts} × ${est.machine.price}`, est.baseRental],
      ['Скидка за срок', est.discountRate > 0 ? `-${Math.round(est.discountRate * 100)}%` : 'Нет', -est.discountAmount],
      ['Доставка на объект', est.distanceKm > 0 ? `${est.distanceKm} км туда-обратно` : 'В пределах города', est.deliveryCost],
      ['Оператор-машинист', est.operator ? 'Включён' : 'Нет', est.operatorCost],
      ['Гидромолот / доп. навесное', est.attachment ? 'Включено' : 'Нет', est.attachmentCost],
      ['Ночные смены (+15%)', est.night ? 'Да' : 'Нет', est.nightSurcharge],
      ['Подытог без НДС', '', est.subtotal],
      ['НДС 20%', est.vat ? 'Включён' : 'Без НДС', est.vatAmount],
      ['ИТОГО ПО СМЕТЕ', '', est.total]
    ];

    const csvString = '\uFEFF' + rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
      .join('\r\n');

    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `smeta-${est.machine.id}-${est.shifts}sm.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Modals
  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if (specsModalEl.hidden && orderModalEl.hidden) {
      document.body.style.overflow = '';
    }
  }

  function openSpecsModal(machineId) {
    const machine = MACHINES.find((m) => m.id === machineId);
    if (!machine) return;
    state.modalMachineId = machine.id;

    document.getElementById('specsModalCategory').textContent = `${machine.category} · ${machine.code}`;
    document.getElementById('specsModalTitle').textContent = machine.name;
    document.getElementById('specsModalSvg').innerHTML = renderMachineSvg(machine.svgType);
    document.getElementById('specsModalPrice').textContent = formatRub(machine.price);

    const statusEl = document.getElementById('specsModalStatus');
    statusEl.textContent = machine.availabilityText;
    statusEl.style.color = machine.available ? 'var(--success)' : 'var(--warning)';

    const tbody = document.querySelector('#specsModalTable tbody');
    tbody.innerHTML = Object.entries(machine.fullSpecs)
      .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
      .join('');

    openModal(specsModalEl);
  }

  function openOrderModal() {
    const est = calculateEstimate();
    const opts = [];
    if (est.operator) opts.push('машинист');
    if (est.attachment) opts.push('доп. навесное');
    if (est.night) opts.push('ночные смены');
    opts.push(est.vat ? 'с НДС 20%' : 'без НДС');

    document.getElementById('orderSummaryPreview').innerHTML = `
      <strong>${est.machine.name}</strong> — ${est.qty} ед. на ${pluralizeShifts(est.shifts)}<br>
      Доставка: ${est.distanceKm === 0 ? 'в черте города' : `${est.distanceKm} км за МКАД/КАД`}<br>
      Опции: ${opts.join(', ')}<br>
      <strong>Предварительный итог: ${formatRub(est.total)}</strong>
    `;

    const statusEl = document.getElementById('orderFormStatus');
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    openModal(orderModalEl);
  }

  // Event Listeners
  categoryTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderCatalog();
  });

  searchInputEl.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  maxPriceRangeEl.addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    maxPriceLabelEl.textContent = `до ${formatRub(state.maxPrice)}`;
    renderCatalog();
  });

  sortSelectEl.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  resetFiltersBtnEl.addEventListener('click', resetAllFilters);
  emptyResetBtnEl.addEventListener('click', resetAllFilters);

  catalogGridEl.addEventListener('click', (e) => {
    const specsBtn = e.target.closest('[data-specs-id]');
    if (specsBtn) {
      openSpecsModal(specsBtn.dataset.specsId);
      return;
    }

    const calcBtn = e.target.closest('[data-calc-id]');
    if (calcBtn) {
      selectMachineForCalc(calcBtn.dataset.calcId);
    }
  });

  // Calculator bindings
  calcMachineSelectEl.addEventListener('change', (e) => {
    state.calc.machineId = e.target.value;
    renderCalculator();
  });

  qtyMinusBtn.addEventListener('click', () => {
    if (state.calc.qty > 1) {
      state.calc.qty -= 1;
      renderCalculator();
    }
  });

  qtyPlusBtn.addEventListener('click', () => {
    if (state.calc.qty < 5) {
      state.calc.qty += 1;
      renderCalculator();
    }
  });

  shiftsRangeEl.addEventListener('input', (e) => {
    state.calc.shifts = Number(e.target.value);
    renderCalculator();
  });

  distanceRangeEl.addEventListener('input', (e) => {
    state.calc.distanceKm = Number(e.target.value);
    renderCalculator();
  });

  optOperatorEl.addEventListener('change', (e) => {
    state.calc.operator = e.target.checked;
    renderCalculator();
  });

  optAttachmentEl.addEventListener('change', (e) => {
    state.calc.attachment = e.target.checked;
    renderCalculator();
  });

  optNightEl.addEventListener('change', (e) => {
    state.calc.night = e.target.checked;
    renderCalculator();
  });

  optVatEl.addEventListener('change', (e) => {
    state.calc.vat = e.target.checked;
    renderCalculator();
  });

  document.getElementById('downloadCsvBtn').addEventListener('click', downloadEstimateCsv);
  document.getElementById('openOrderModalBtn').addEventListener('click', openOrderModal);
  document.getElementById('headerOrderBtn').addEventListener('click', openOrderModal);

  document.getElementById('specsToCalcBtn').addEventListener('click', () => {
    const id = state.modalMachineId;
    closeModal(specsModalEl);
    if (id) selectMachineForCalc(id);
  });

  // Modal Close handlers
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  [specsModalEl, orderModalEl].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!specsModalEl.hidden) closeModal(specsModalEl);
      if (!orderModalEl.hidden) closeModal(orderModalEl);
    }
  });

  // Form submissions (prototype feedback)
  document.getElementById('orderModalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('orderName').value.trim();
    const phone = document.getElementById('orderPhone').value.trim();
    const statusEl = document.getElementById('orderFormStatus');

    if (!name || phone.replace(/\D/g, '').length < 7) {
      statusEl.textContent = 'Укажите имя и корректный номер телефона для связи.';
      statusEl.className = 'form-status err';
      return;
    }

    const orderNum = Math.floor(400 + Math.random() * 500);
    statusEl.textContent = `Заявка № СП-2026-${orderNum} зафиксирована в прототипе. В боевой версии расчёт уйдёт диспетчеру в Telegram и на почту.`;
    statusEl.className = 'form-status ok';
  });

  document.getElementById('quickContactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('quickName').value.trim();
    const phone = document.getElementById('quickPhone').value.trim();
    const statusEl = document.getElementById('quickFormStatus');

    if (!name || phone.replace(/\D/g, '').length < 7) {
      statusEl.textContent = 'Заполните имя и номер телефона.';
      statusEl.className = 'form-status err';
      return;
    }

    statusEl.textContent = 'Запрос принят (демо-режим). Диспетчер свяжется в течение 10 минут.';
    statusEl.className = 'form-status ok';
    e.target.reset();
  });

  // Mobile Menu Toggle
  const menuToggleBtn = document.getElementById('menuToggle');
  const mobileNavEl = document.getElementById('mobileNav');

  menuToggleBtn.addEventListener('click', () => {
    const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
    menuToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileNavEl.hidden = isExpanded;
  });

  mobileNavEl.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      menuToggleBtn.setAttribute('aria-expanded', 'false');
      mobileNavEl.hidden = true;
    }
  });

  // Init
  renderCategoryTabs();
  renderCatalog();
  populateMachineSelect();
  renderCalculator();
})();
