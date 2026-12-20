import {
  ITEMS_PER_PAGE,
  getTotalPages,
  clampPage,
  paginateItems
} from '../src/js/pagination.js';

describe('pagination', () => {
  const items25 = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }));

  test('ITEMS_PER_PAGE is strictly 10', () => {
    expect(ITEMS_PER_PAGE).toBe(10);
  });

  test('getTotalPages calculates page count accurately', () => {
    expect(getTotalPages(25, 10)).toBe(3);
    expect(getTotalPages(20, 10)).toBe(2);
    expect(getTotalPages(0, 10)).toBe(1);
  });

  test('clampPage bounds page to [1..totalPages]', () => {
    expect(clampPage(0, 3)).toBe(1);
    expect(clampPage(5, 3)).toBe(3);
    expect(clampPage(2, 3)).toBe(2);
    expect(clampPage('abc', 3)).toBe(1);
  });

  test('paginateItems slices 10 items max per page and handles last page', () => {
    const page1 = paginateItems(items25, 1);
    expect(page1.items).toHaveLength(10);
    expect(page1.currentPage).toBe(1);
    expect(page1.totalPages).toBe(3);
    expect(page1.startIndex).toBe(0);
    expect(page1.endIndex).toBe(10);

    const page3 = paginateItems(items25, 3);
    expect(page3.items).toHaveLength(5);
    expect(page3.items[0].id).toBe(21);
    expect(page3.endIndex).toBe(25);

    const capped = paginateItems(items25, 1, 50);
    expect(capped.items).toHaveLength(10);
  });
});
