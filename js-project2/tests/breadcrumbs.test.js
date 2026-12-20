import { getBreadcrumbs, renderBreadcrumbs } from '../src/js/breadcrumbs.js';

describe('breadcrumbs', () => {
  test('getBreadcrumbs returns trail for catalog, category, gallery, and contacts', () => {
    expect(getBreadcrumbs('catalog', 'all')).toEqual([
      { label: 'Главная', href: './index.html' },
      { label: 'Каталог', href: null }
    ]);

    expect(getBreadcrumbs('catalog', 'pianos')).toEqual([
      { label: 'Главная', href: './index.html' },
      { label: 'Каталог', href: './index.html' },
      { label: 'Рояли и пианино', href: null }
    ]);

    expect(getBreadcrumbs('gallery')).toEqual([
      { label: 'Главная', href: './index.html' },
      { label: 'Галерея', href: null }
    ]);

    expect(getBreadcrumbs('contacts')).toEqual([
      { label: 'Главная', href: './index.html' },
      { label: 'Контакты', href: null }
    ]);
  });

  test('renderBreadcrumbs renders links and current item into container', () => {
    const nav = document.createElement('nav');
    renderBreadcrumbs(nav, getBreadcrumbs('gallery'));

    expect(nav.querySelectorAll('.breadcrumbs__item')).toHaveLength(2);
    expect(nav.querySelector('.breadcrumbs__link').getAttribute('href')).toBe('./index.html');
    expect(nav.querySelector('.breadcrumbs__current').textContent).toBe('Галерея');

    expect(() => renderBreadcrumbs(null, [])).not.toThrow();
  });
});
