export const ITEMS_PER_PAGE = 10;

/**
 * Вычисляет общее количество страниц.
 * @param {number} totalItems
 * @param {number} [perPage]
 * @returns {number}
 */
export function getTotalPages(totalItems, perPage = ITEMS_PER_PAGE) {
  if (totalItems <= 0 || perPage <= 0) {
    return 1;
  }
  return Math.ceil(totalItems / perPage);
}

/**
 * Ограничивает номер страницы допустимым диапазоном [1..totalPages].
 * @param {number} page
 * @param {number} totalPages
 * @returns {number}
 */
export function clampPage(page, totalPages) {
  const numericPage = Number.isFinite(Number(page)) ? Math.trunc(Number(page)) : 1;
  if (numericPage < 1) {
    return 1;
  }
  if (numericPage > totalPages) {
    return totalPages;
  }
  return numericPage;
}

/**
 * Возвращает срез элементов для указанной страницы и метаданные пагинации.
 * @param {Array<object>} items
 * @param {number} [page]
 * @param {number} [perPage]
 * @returns {object}
 */
export function paginateItems(items, page = 1, perPage = ITEMS_PER_PAGE) {
  const list = Array.isArray(items) ? items : [];
  const safePerPage = perPage > 0 ? Math.min(perPage, ITEMS_PER_PAGE) : ITEMS_PER_PAGE;
  const totalItems = list.length;
  const totalPages = getTotalPages(totalItems, safePerPage);
  const currentPage = clampPage(page, totalPages);
  const startIndex = (currentPage - 1) * safePerPage;
  const endIndex = Math.min(startIndex + safePerPage, totalItems);

  return {
    items: list.slice(startIndex, endIndex),
    currentPage,
    totalPages,
    totalItems,
    startIndex,
    endIndex
  };
}
