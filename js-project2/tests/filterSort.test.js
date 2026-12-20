import {
  CATEGORY_LABELS,
  filterByCategory,
  searchItems,
  sortItems,
  applyFiltersAndSort
} from '../src/js/filterSort.js';

const sampleItems = [
  {
    id: 1,
    sku: 'YAM-F310-TBS',
    name: 'Yamaha F310',
    category: 'acoustic-guitars',
    categoryLabel: 'Акустические гитары',
    brand: 'Yamaha',
    price: 24900,
    description: 'Акустическая гитара дредноут'
  },
  {
    id: 2,
    sku: 'GIB-LP60-STD',
    name: 'Gibson Les Paul',
    category: 'electric-guitars',
    categoryLabel: 'Электрогитары',
    brand: 'Gibson',
    price: 265000,
    description: 'Классическая электрогитара'
  },
  {
    id: 3,
    sku: 'ROL-TD17-KVX2',
    name: 'Roland TD-17',
    category: 'drums',
    categoryLabel: 'Барабаны и ударные',
    brand: 'Roland',
    price: 189000,
    description: 'Электронная ударная установка'
  }
];

describe('filterSort', () => {
  test('CATEGORY_LABELS contains expected categories', () => {
    expect(CATEGORY_LABELS.all).toBe('Все категории');
    expect(CATEGORY_LABELS.pianos).toBe('Рояли и пианино');
  });

  test('filterByCategory returns all items for "all" and filters specific category', () => {
    expect(filterByCategory(sampleItems, 'all')).toHaveLength(3);
    expect(filterByCategory(sampleItems, 'drums')).toHaveLength(1);
    expect(filterByCategory(null, 'drums')).toEqual([]);
  });

  test('searchItems matches name, brand, sku, and description case-insensitively', () => {
    expect(searchItems(sampleItems, 'gibson')).toHaveLength(1);
    expect(searchItems(sampleItems, 'YAM-F310')).toHaveLength(1);
    expect(searchItems(sampleItems, 'ударная')).toHaveLength(1);
    expect(searchItems(sampleItems, '')).toHaveLength(3);
    expect(searchItems(null, 'test')).toEqual([]);
  });

  test('sortItems sorts by price and name without mutating original array', () => {
    const asc = sortItems(sampleItems, 'price-asc');
    expect(asc.map((i) => i.price)).toEqual([24900, 189000, 265000]);

    const desc = sortItems(sampleItems, 'price-desc');
    expect(desc.map((i) => i.price)).toEqual([265000, 189000, 24900]);

    const nameAsc = sortItems(sampleItems, 'name-asc');
    expect(nameAsc[0].name).toBe('Gibson Les Paul');

    const nameDesc = sortItems(sampleItems, 'name-desc');
    expect(nameDesc[0].name).toBe('Yamaha F310');

    expect(sortItems(sampleItems, 'default').map((i) => i.id)).toEqual([1, 2, 3]);
    expect(sortItems(null, 'price-asc')).toEqual([]);
  });

  test('applyFiltersAndSort combines category, query, and sortOrder', () => {
    const result = applyFiltersAndSort(sampleItems, {
      category: 'electric-guitars',
      query: 'les paul',
      sortOrder: 'price-asc'
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });
});
