import {
  formatPrice,
  renderCatalogCards,
  renderPagination,
  setCatalogViewState,
  initMobileMenu,
  renderProductModalContent,
  openProductModal,
  closeProductModal,
  initProductModal
} from '../src/js/ui.js';

describe('ui', () => {
  test('formatPrice formats numbers with ruble symbol', () => {
    expect(formatPrice(24900)).toContain('₽');
    expect(formatPrice(0)).toBe('0 ₽');
  });

  test('renderCatalogCards creates product cards in container', () => {
    const grid = document.createElement('div');
    renderCatalogCards(grid, [
      {
        id: 1,
        sku: 'YAM-F310-TBS',
        name: 'Yamaha F310',
        categoryLabel: 'Акустические гитары',
        inStock: true,
        price: 24900,
        rating: 4.8,
        image: './assets/images/yamaha-acoustic.jpg',
        description: 'Описание гитары'
      },
      {
        id: 2,
        sku: 'COR-E70-OP',
        name: 'Cort Earth',
        categoryLabel: 'Акустические гитары',
        inStock: false,
        price: 27400,
        rating: 4.6,
        image: './assets/images/yamaha-acoustic.jpg',
        description: 'Под заказ'
      }
    ]);

    expect(grid.querySelectorAll('.product-card')).toHaveLength(2);
    expect(grid.querySelector('.product-card__sku').textContent).toBe('Артикул: YAM-F310-TBS');
    expect(grid.querySelector('.product-card__status--out').textContent).toBe('Под заказ');
    expect(() => renderCatalogCards(null, [])).not.toThrow();
  });

  test('renderPagination renders navigation buttons and fires callback', () => {
    const nav = document.createElement('nav');
    const onPageChange = jest.fn();

    renderPagination(nav, { currentPage: 2, totalPages: 3 }, onPageChange);
    const buttons = nav.querySelectorAll('.pagination__btn');
    expect(buttons).toHaveLength(5);

    buttons[3].click();
    expect(onPageChange).toHaveBeenCalledWith(3);

    renderPagination(nav, { currentPage: 1, totalPages: 1 }, onPageChange);
    expect(nav.innerHTML).toBe('');
  });

  test('setCatalogViewState toggles hidden attributes for error/empty/ready', () => {
    const els = {
      loadingEl: document.createElement('div'),
      errorEl: document.createElement('div'),
      emptyEl: document.createElement('div'),
      gridEl: document.createElement('div'),
      paginationEl: document.createElement('div'),
      errorMessageEl: document.createElement('p')
    };

    setCatalogViewState(els, { status: 'error', message: 'Ошибка сети' });
    expect(els.errorEl.hidden).toBe(false);
    expect(els.gridEl.hidden).toBe(true);
    expect(els.errorMessageEl.textContent).toBe('Ошибка сети');

    setCatalogViewState(els, { status: 'ready' });
    expect(els.errorEl.hidden).toBe(true);
    expect(els.gridEl.hidden).toBe(false);
  });

  test('initMobileMenu toggles nav--open class and aria-expanded', () => {
    expect(initMobileMenu({})).toBeNull();

    const burgerBtn = document.createElement('button');
    const navEl = document.createElement('nav');
    initMobileMenu({ burgerBtn, navEl });

    burgerBtn.click();
    expect(navEl.classList.contains('nav--open')).toBe(true);
    expect(burgerBtn.getAttribute('aria-expanded')).toBe('true');

    burgerBtn.click();
    expect(navEl.classList.contains('nav--open')).toBe(false);
    expect(burgerBtn.getAttribute('aria-expanded')).toBe('false');
  });

  test('product modal renders specs, opens on card click, and closes on Escape or button', () => {
    const modalEl = document.createElement('div');
    modalEl.hidden = true;
    const closeBtn = document.createElement('button');
    const contentEl = document.createElement('div');

    initProductModal({ modalEl, closeBtn });

    const sampleItem = {
      id: 1,
      sku: 'YAM-F310-TBS',
      name: 'Yamaha F310',
      brand: 'Yamaha',
      categoryLabel: 'Акустические гитары',
      inStock: true,
      price: 24900,
      rating: 4.8,
      image: './assets/images/products/item-1-1.jpg',
      images: [
        './assets/images/products/item-1-1.jpg',
        './assets/images/products/item-1-2.jpg',
        './assets/images/products/item-1-3.jpg'
      ],
      description: 'Подробное описание гитары',
      specs: { Корпус: 'Ель / меранти', Лады: '20' }
    };

    const grid = document.createElement('div');
    renderCatalogCards(grid, [sampleItem], (item) => {
      openProductModal({ modalEl, contentEl }, item);
    });

    grid.querySelector('.product-card').click();
    expect(modalEl.hidden).toBe(false);
    expect(contentEl.querySelector('#modalTitle').textContent).toBe('Yamaha F310');
    expect(contentEl.querySelectorAll('.modal__spec-row')).toHaveLength(2);
    expect(contentEl.querySelectorAll('.modal__thumb')).toHaveLength(3);

    contentEl.querySelectorAll('.modal__thumb')[1].click();
    expect(contentEl.querySelector('.modal__image').getAttribute('src')).toBe('./assets/images/products/item-1-2.jpg');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(modalEl.hidden).toBe(true);

    openProductModal({ modalEl, contentEl }, sampleItem);
    closeBtn.click();
    expect(modalEl.hidden).toBe(true);

    expect(() => renderProductModalContent(null, sampleItem)).not.toThrow();
    expect(() => closeProductModal(null)).not.toThrow();
  });
});
