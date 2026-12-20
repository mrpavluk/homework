import { fetchItems } from './dataService.js';
import { applyFiltersAndSort } from './filterSort.js';
import { paginateItems, ITEMS_PER_PAGE } from './pagination.js';
import { initSlider } from './slider.js';
import { initGallery } from './gallery.js';
import { getBreadcrumbs, renderBreadcrumbs } from './breadcrumbs.js';
import {
  renderCatalogCards,
  renderPagination,
  setCatalogViewState,
  initMobileMenu,
  openProductModal,
  initProductModal
} from './ui.js';

/**
 * Читает начальную категорию из URL-параметра ?category=...
 * @param {string} search
 * @returns {string}
 */
export function getInitialCategoryFromSearch(search = '') {
  const params = new URLSearchParams(search);
  return params.get('category') || 'all';
}

/**
 * Инициализирует страницу каталога с асинхронной загрузкой, поиском, фильтрацией, сортировкой и пагинацией.
 */
export async function initCatalogPage() {
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');
  const sortSelect = document.getElementById('sortSelect');
  const catalogCount = document.getElementById('catalogCount');
  const simulateErrorBtn = document.getElementById('simulateErrorBtn');
  const retryBtn = document.getElementById('retryBtn');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const breadcrumbsEl = document.getElementById('breadcrumbs');
  const contentEl = document.getElementById('main');
  const modalEl = document.getElementById('productModal');
  const modalContentEl = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  initProductModal({ modalEl, closeBtn: modalCloseBtn });

  const viewEls = {
    loadingEl: document.getElementById('loadingState'),
    errorEl: document.getElementById('errorState'),
    emptyEl: document.getElementById('emptyState'),
    gridEl: document.getElementById('catalogGrid'),
    paginationEl: document.getElementById('pagination'),
    errorMessageEl: document.getElementById('errorMessage')
  };

  let allItems = [];
  const state = {
    category: getInitialCategoryFromSearch(window.location.search),
    query: '',
    sortOrder: 'default',
    page: 1
  };

  if (categorySelect) {
    categorySelect.value = state.category;
  }

  function updateView() {
    renderBreadcrumbs(breadcrumbsEl, getBreadcrumbs('catalog', state.category));

    const filtered = applyFiltersAndSort(allItems, state);
    if (filtered.length === 0) {
      if (catalogCount) {
        catalogCount.textContent = 'Найдено товаров: 0';
      }
      setCatalogViewState(viewEls, { status: 'empty' });
      return;
    }

    const pageData = paginateItems(filtered, state.page, ITEMS_PER_PAGE);
    state.page = pageData.currentPage;

    if (catalogCount) {
      catalogCount.textContent = `Найдено товаров: ${pageData.totalItems} (страница ${pageData.currentPage} из ${pageData.totalPages})`;
    }

    setCatalogViewState(viewEls, { status: 'ready' });
    renderCatalogCards(viewEls.gridEl, pageData.items, (selectedItem) => {
      openProductModal({ modalEl, contentEl: modalContentEl }, selectedItem);
    });
    renderPagination(viewEls.paginationEl, pageData, (newPage) => {
      state.page = newPage;
      updateView();
      if (contentEl) {
        contentEl.scrollTop = 0;
      }
    });
  }

  async function loadCatalog(simulateError = false) {
    setCatalogViewState(viewEls, { status: 'loading' });
    try {
      allItems = await fetchItems({ simulateError });
      updateView();
    } catch (error) {
      if (catalogCount) {
        catalogCount.textContent = 'Ошибка загрузки каталога';
      }
      setCatalogViewState(viewEls, {
        status: 'error',
        message: error.message
      });
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.query = event.target.value;
      state.page = 1;
      updateView();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', (event) => {
      state.category = event.target.value;
      state.page = 1;
      updateView();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (event) => {
      state.sortOrder = event.target.value;
      state.page = 1;
      updateView();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.category = 'all';
      state.query = '';
      state.sortOrder = 'default';
      state.page = 1;
      if (searchInput) {
        searchInput.value = '';
      }
      if (categorySelect) {
        categorySelect.value = 'all';
      }
      if (sortSelect) {
        sortSelect.value = 'default';
      }
      updateView();
    });
  }

  if (simulateErrorBtn) {
    simulateErrorBtn.addEventListener('click', () => loadCatalog(true));
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', () => loadCatalog(false));
  }

  await loadCatalog(false);
}

/**
 * Точка входа приложения.
 */
export function initApp() {
  const page = document.body.dataset.page || 'catalog';

  initMobileMenu({
    burgerBtn: document.getElementById('burgerBtn'),
    navEl: document.getElementById('mainNav')
  });

  initSlider({
    root: document.getElementById('heroSlider'),
    track: document.getElementById('sliderTrack'),
    prevBtn: document.getElementById('sliderPrev'),
    nextBtn: document.getElementById('sliderNext'),
    dotsContainer: document.getElementById('sliderDots')
  });

  renderBreadcrumbs(
    document.getElementById('breadcrumbs'),
    getBreadcrumbs(page, getInitialCategoryFromSearch(window.location.search))
  );

  if (page === 'catalog') {
    initCatalogPage();
  } else if (page === 'gallery') {
    initGallery({
      gridEl: document.getElementById('galleryGrid'),
      modesEl: document.getElementById('galleryModes')
    });
  }
}

if (typeof document !== 'undefined' && document.readyState !== 'loading') {
  initApp();
} else if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initApp);
}
