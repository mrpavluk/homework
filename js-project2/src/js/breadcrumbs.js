import { CATEGORY_LABELS } from './filterSort.js';

/**
 * Формирует массив хлебных крошек для текущей страницы и категории.
 * @param {string} page
 * @param {string} [category]
 * @returns {Array<{label: string, href: string|null}>}
 */
export function getBreadcrumbs(page, category = 'all') {
  const items = [{ label: 'Главная', href: './index.html' }];

  if (page === 'gallery') {
    items.push({ label: 'Галерея', href: null });
    return items;
  }

  if (page === 'contacts') {
    items.push({ label: 'Контакты', href: null });
    return items;
  }

  if (category && category !== 'all' && CATEGORY_LABELS[category]) {
    items.push({ label: 'Каталог', href: './index.html' });
    items.push({ label: CATEGORY_LABELS[category], href: null });
  } else {
    items.push({ label: 'Каталог', href: null });
  }

  return items;
}

/**
 * Отрисовывает хлебные крошки внутри указанного контейнера.
 * @param {HTMLElement|null} container
 * @param {Array<{label: string, href: string|null}>} items
 */
export function renderBreadcrumbs(container, items) {
  if (!container) {
    return;
  }

  container.innerHTML = '';
  const list = document.createElement('ol');
  list.className = 'breadcrumbs__list';

  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'breadcrumbs__item';

    if (item.href) {
      const link = document.createElement('a');
      link.className = 'breadcrumbs__link';
      link.href = item.href;
      link.textContent = item.label;
      li.appendChild(link);
    } else {
      const span = document.createElement('span');
      span.className = 'breadcrumbs__current';
      span.setAttribute('aria-current', 'page');
      span.textContent = item.label;
      li.appendChild(span);
    }

    list.appendChild(li);
  });

  container.appendChild(list);
}
