export const CATEGORY_LABELS = {
  all: 'Все категории',
  'acoustic-guitars': 'Акустические гитары',
  'electric-guitars': 'Электрогитары',
  'bass-guitars': 'Бас-гитары',
  drums: 'Барабаны и ударные',
  pianos: 'Рояли и пианино',
  synthesizers: 'Синтезаторы',
  'midi-keyboards': 'MIDI-клавиатуры',
  amps: 'Комбики и усилители',
  mixers: 'Микшеры и оборудование'
};

/**
 * Фильтрует массив товаров по категории.
 * @param {Array<object>} items
 * @param {string} category
 * @returns {Array<object>}
 */
export function filterByCategory(items, category = 'all') {
  if (!Array.isArray(items)) {
    return [];
  }
  if (!category || category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

/**
 * Выполняет поиск по названию, бренду, категории и описанию.
 * @param {Array<object>} items
 * @param {string} query
 * @returns {Array<object>}
 */
export function searchItems(items, query = '') {
  if (!Array.isArray(items)) {
    return [];
  }
  const normalized = String(query).trim().toLowerCase();
  if (!normalized) {
    return [...items];
  }

  return items.filter((item) => {
    const fields = [item.name, item.brand, item.sku, item.categoryLabel, item.description];
    return fields.some((field) => String(field || '').toLowerCase().includes(normalized));
  });
}

/**
 * Сортирует массив товаров без мутации исходного массива.
 * @param {Array<object>} items
 * @param {string} sortOrder
 * @returns {Array<object>}
 */
export function sortItems(items, sortOrder = 'default') {
  if (!Array.isArray(items)) {
    return [];
  }

  const copy = [...items];

  switch (sortOrder) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    case 'name-desc':
      return copy.sort((a, b) => b.name.localeCompare(a.name, 'ru'));
    default:
      return copy;
  }
}

/**
 * Последовательно применяет фильтрацию, поиск и сортировку.
 * @param {Array<object>} items
 * @param {object} [options]
 * @returns {Array<object>}
 */
export function applyFiltersAndSort(items, { category = 'all', query = '', sortOrder = 'default' } = {}) {
  const byCategory = filterByCategory(items, category);
  const bySearch = searchItems(byCategory, query);
  return sortItems(bySearch, sortOrder);
}
