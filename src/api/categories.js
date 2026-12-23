
export const CATEGORY_TO_API = {
  'Еда':         'food',
  'Транспорт':   'transport',
  'Жилье':       'housing',
  'Развлечения': 'joy',
  'Образование': 'education',
  'Другое':      'others',
};

export const CATEGORY_FROM_API = Object.fromEntries(
  Object.entries(CATEGORY_TO_API).map(([ru, en]) => [en, ru])
);

export const CATEGORY_ORDER_RU = [
  'Еда', 'Транспорт', 'Жилье', 'Развлечения', 'Образование', 'Другое',
];

export const CATEGORY_ICONS = {
  'Еда':         '/icons/food.png',
  'Транспорт':   '/icons/transport.png',
  'Жилье':       '/icons/housing.png',
  'Развлечения': '/icons/entertainment.png',
  'Образование': '/icons/education.png',
  'Другое':      '/icons/other.png',
};

export const toApiCategory = (ru) => CATEGORY_TO_API[ru] || 'others';

export const fromApiCategory = (en) => CATEGORY_FROM_API[en] || 'Другое';