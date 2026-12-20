/**
 * Форматирует цену в рублях.
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  const value = Number(price) || 0;
  return `${value.toLocaleString('ru-RU')} ₽`;
}

/**
 * Отрисовывает содержимое модального окна с подробным описанием и характеристиками товара.
 * @param {HTMLElement|null} container
 * @param {object} item
 */
export function renderProductModalContent(container, item) {
  if (!container || !item) {
    return;
  }

  container.innerHTML = '';

  const layout = document.createElement('div');
  layout.className = 'modal__layout';

  const gallery = document.createElement('div');
  gallery.className = 'modal__gallery';

  const media = document.createElement('div');
  media.className = 'modal__media';

  const galleryImages = Array.isArray(item.images) && item.images.length > 0
    ? item.images
    : [item.image];

  const img = document.createElement('img');
  img.className = 'modal__image';
  img.src = galleryImages[0];
  img.alt = item.name;
  media.appendChild(img);
  gallery.appendChild(media);

  if (galleryImages.length > 1) {
    const thumbs = document.createElement('div');
    thumbs.className = 'modal__thumbs';

    galleryImages.forEach((src, index) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = index === 0 ? 'modal__thumb modal__thumb--active' : 'modal__thumb';
      thumbBtn.setAttribute('aria-label', `${item.name} — ракурс ${index + 1}`);

      const thumbImg = document.createElement('img');
      thumbImg.className = 'modal__thumb-img';
      thumbImg.src = src;
      thumbImg.alt = `${item.name} ракурс ${index + 1}`;
      thumbBtn.appendChild(thumbImg);

      thumbBtn.addEventListener('click', () => {
        img.src = src;
        thumbs.querySelectorAll('.modal__thumb').forEach((btn) => {
          btn.classList.remove('modal__thumb--active');
        });
        thumbBtn.classList.add('modal__thumb--active');
      });

      thumbs.appendChild(thumbBtn);
    });

    gallery.appendChild(thumbs);
  }

  const info = document.createElement('div');
  info.className = 'modal__info';

  const meta = document.createElement('div');
  meta.className = 'product-card__meta';

  const category = document.createElement('span');
  category.className = 'product-card__category';
  category.textContent = item.categoryLabel;

  const status = document.createElement('span');
  status.className = item.inStock
    ? 'product-card__status'
    : 'product-card__status product-card__status--out';
  status.textContent = item.inStock ? 'В наличии' : 'Под заказ';
  meta.append(category, status);

  const title = document.createElement('h2');
  title.className = 'modal__title';
  title.id = 'modalTitle';
  title.textContent = item.name;

  const sku = document.createElement('div');
  sku.className = 'product-card__sku';
  sku.textContent = `Бренд: ${item.brand || '—'} · Артикул: ${item.sku || '—'}`;

  const desc = document.createElement('p');
  desc.className = 'modal__description';
  desc.textContent = item.description;

  info.append(meta, title, sku, desc);

  if (item.specs && typeof item.specs === 'object') {
    const specsList = document.createElement('dl');
    specsList.className = 'modal__specs';

    Object.entries(item.specs).forEach(([key, value]) => {
      const row = document.createElement('div');
      row.className = 'modal__spec-row';

      const dt = document.createElement('dt');
      dt.className = 'modal__spec-key';
      dt.textContent = key;

      const dd = document.createElement('dd');
      dd.className = 'modal__spec-val';
      dd.style.margin = '0';
      dd.textContent = String(value);

      row.append(dt, dd);
      specsList.appendChild(row);
    });

    info.appendChild(specsList);
  }

  const footer = document.createElement('div');
  footer.className = 'modal__footer';

  const price = document.createElement('span');
  price.className = 'modal__price';
  price.textContent = formatPrice(item.price);

  const rating = document.createElement('span');
  rating.className = 'product-card__rating';
  rating.textContent = `★ ${item.rating}`;

  footer.append(price, rating);
  info.appendChild(footer);

  layout.append(gallery, info);
  container.appendChild(layout);
}

/**
 * Открывает модальное окно товара.
 * @param {object} modalEls
 * @param {object} item
 */
export function openProductModal({ modalEl, contentEl } = {}, item) {
  if (!modalEl || !contentEl || !item) {
    return;
  }
  renderProductModalContent(contentEl, item);
  modalEl.hidden = false;
}

/**
 * Закрывает модальное окно товара.
 * @param {HTMLElement|null} modalEl
 */
export function closeProductModal(modalEl) {
  if (!modalEl) {
    return;
  }
  modalEl.hidden = true;
}

/**
 * Инициализирует обработчики закрытия модального окна.
 * @param {object} config
 */
export function initProductModal({ modalEl, closeBtn } = {}) {
  if (!modalEl) {
    return null;
  }

  const close = () => closeProductModal(modalEl);

  if (closeBtn) {
    closeBtn.addEventListener('click', close);
  }

  modalEl.addEventListener('click', (event) => {
    if (event.target && event.target.hasAttribute('data-modal-close')) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modalEl.hidden) {
      close();
    }
  });

  return { close };
}

/**
 * Отрисовывает карточки товаров в сетке каталога.
 * @param {HTMLElement|null} container
 * @param {Array<object>} items
 * @param {Function} [onSelect]
 */
export function renderCatalogCards(container, items, onSelect) {
  if (!container) {
    return;
  }

  container.innerHTML = '';

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Подробнее о ${item.name}`);

    if (typeof onSelect === 'function') {
      card.addEventListener('click', () => onSelect(item));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(item);
        }
      });
    }

    const media = document.createElement('div');
    media.className = 'product-card__media';

    const img = document.createElement('img');
    img.className = 'product-card__image';
    img.src = item.image;
    img.alt = item.name;
    img.loading = 'lazy';
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'product-card__body';

    const meta = document.createElement('div');
    meta.className = 'product-card__meta';

    const category = document.createElement('span');
    category.className = 'product-card__category';
    category.textContent = item.categoryLabel;

    const status = document.createElement('span');
    status.className = item.inStock
      ? 'product-card__status'
      : 'product-card__status product-card__status--out';
    status.textContent = item.inStock ? 'В наличии' : 'Под заказ';

    meta.append(category, status);

    const title = document.createElement('h2');
    title.className = 'product-card__title';
    title.textContent = item.name;

    const sku = document.createElement('div');
    sku.className = 'product-card__sku';
    sku.textContent = `Артикул: ${item.sku || '—'}`;

    const desc = document.createElement('p');
    desc.className = 'product-card__desc';
    desc.textContent = item.description;

    const footer = document.createElement('div');
    footer.className = 'product-card__footer';

    const price = document.createElement('span');
    price.className = 'product-card__price';
    price.textContent = formatPrice(item.price);

    const rating = document.createElement('span');
    rating.className = 'product-card__rating';
    rating.textContent = `★ ${item.rating}`;

    footer.append(price, rating);
    body.append(meta, title, sku, desc, footer);
    card.append(media, body);
    container.appendChild(card);
  });
}

/**
 * Отрисовывает панель клиентской пагинации.
 * @param {HTMLElement|null} container
 * @param {object} pageInfo
 * @param {Function} onPageChange
 */
export function renderPagination(container, { currentPage, totalPages }, onPageChange) {
  if (!container) {
    return;
  }

  container.innerHTML = '';

  if (totalPages <= 1) {
    return;
  }

  const createBtn = (label, targetPage, { disabled = false, active = false } = {}) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = active
      ? 'pagination__btn pagination__btn--active'
      : 'pagination__btn';
    btn.textContent = label;
    btn.disabled = disabled;
    if (active) {
      btn.setAttribute('aria-current', 'page');
    }
    btn.addEventListener('click', () => onPageChange(targetPage));
    return btn;
  };

  container.appendChild(createBtn('← Назад', currentPage - 1, { disabled: currentPage <= 1 }));

  for (let page = 1; page <= totalPages; page += 1) {
    container.appendChild(
      createBtn(String(page), page, { active: page === currentPage })
    );
  }

  container.appendChild(createBtn('Вперёд →', currentPage + 1, { disabled: currentPage >= totalPages }));
}

/**
 * Переключает видимость состояний каталога (loading / error / empty / ready).
 * @param {object} elements
 * @param {object} state
 */
export function setCatalogViewState(
  { loadingEl, errorEl, emptyEl, gridEl, paginationEl, errorMessageEl },
  { status, message = '' }
) {
  if (loadingEl) {
    loadingEl.hidden = status !== 'loading';
  }
  if (errorEl) {
    errorEl.hidden = status !== 'error';
  }
  if (emptyEl) {
    emptyEl.hidden = status !== 'empty';
  }
  if (gridEl) {
    gridEl.hidden = status !== 'ready';
  }
  if (paginationEl) {
    paginationEl.hidden = status !== 'ready';
  }
  if (errorMessageEl && message) {
    errorMessageEl.textContent = message;
  }
}

/**
 * Инициализирует мобильное бургер-меню.
 * @param {object} config
 */
export function initMobileMenu({ burgerBtn, navEl } = {}) {
  if (!burgerBtn || !navEl) {
    return null;
  }

  function toggleMenu() {
    const isOpen = navEl.classList.toggle('nav--open');
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
  }

  burgerBtn.addEventListener('click', toggleMenu);
  return { toggleMenu };
}
