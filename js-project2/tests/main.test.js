import { getInitialCategoryFromSearch, initCatalogPage, initApp } from '../src/js/main.js';

describe('main', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    delete document.body.dataset.page;
  });

  test('getInitialCategoryFromSearch parses category query parameter', () => {
    expect(getInitialCategoryFromSearch('?category=drums')).toBe('drums');
    expect(getInitialCategoryFromSearch('')).toBe('all');
  });

  test('initCatalogPage loads items, filters, and handles simulated errors', async () => {
    document.body.innerHTML = `
      <div id="breadcrumbs"></div>
      <div id="main"></div>
      <span id="catalogCount"></span>
      <input id="searchInput" />
      <select id="categorySelect">
        <option value="all">Все</option>
        <option value="drums">Барабаны</option>
      </select>
      <select id="sortSelect">
        <option value="default">По умолчанию</option>
        <option value="price-asc">Цена</option>
      </select>
      <button id="simulateErrorBtn"></button>
      <button id="retryBtn"></button>
      <button id="resetFiltersBtn"></button>
      <div id="loadingState"></div>
      <div id="errorState"><p id="errorMessage"></p></div>
      <div id="emptyState"></div>
      <div id="catalogGrid"></div>
      <div id="pagination"></div>
    `;

    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 1,
          name: 'Tama Imperialstar',
          category: 'drums',
          categoryLabel: 'Барабаны и ударные',
          brand: 'Tama',
          price: 89000,
          rating: 4.7,
          inStock: true,
          image: './assets/images/drums.svg',
          description: 'Ударная установка'
        }
      ]
    });

    await initCatalogPage();

    expect(document.querySelectorAll('.product-card')).toHaveLength(1);
    expect(document.getElementById('catalogCount').textContent).toContain('Найдено товаров: 1');

    const searchInput = document.getElementById('searchInput');
    searchInput.value = 'несуществующий';
    searchInput.dispatchEvent(new Event('input'));
    expect(document.getElementById('emptyState').hidden).toBe(false);

    document.getElementById('resetFiltersBtn').click();
    expect(document.getElementById('emptyState').hidden).toBe(true);

    document.getElementById('simulateErrorBtn').click();
    await Promise.resolve();
    expect(document.getElementById('errorState').hidden).toBe(false);
  });

  test('initApp initializes gallery page without errors', () => {
    document.body.dataset.page = 'gallery';
    document.body.innerHTML = `
      <button id="burgerBtn"></button>
      <nav id="mainNav"></nav>
      <div id="breadcrumbs"></div>
      <div id="galleryModes"><button data-fit="cover"></button></div>
      <div id="galleryGrid"><img class="gallery__image" /></div>
    `;

    expect(() => initApp()).not.toThrow();
    expect(document.getElementById('breadcrumbs').textContent).toContain('Галерея');
  });
});
