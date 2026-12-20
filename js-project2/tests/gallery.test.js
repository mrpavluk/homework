import {
  VALID_FIT_MODES,
  isValidFitMode,
  applyGalleryFitMode,
  initGallery
} from '../src/js/gallery.js';

describe('gallery', () => {
  test('VALID_FIT_MODES supports cover, contain, and fill', () => {
    expect(VALID_FIT_MODES).toEqual(['cover', 'contain', 'fill']);
    expect(isValidFitMode('cover')).toBe(true);
    expect(isValidFitMode('contain')).toBe(true);
    expect(isValidFitMode('fill')).toBe(true);
    expect(isValidFitMode('unknown')).toBe(false);
  });

  test('applyGalleryFitMode switches BEM modifier classes and falls back to cover', () => {
    document.body.innerHTML = `
      <img class="gallery__image gallery__image--cover" />
      <img class="gallery__image gallery__image--cover" />
    `;
    const images = document.querySelectorAll('.gallery__image');

    expect(applyGalleryFitMode(images, 'contain')).toBe('contain');
    expect(images[0].classList.contains('gallery__image--contain')).toBe(true);
    expect(images[0].classList.contains('gallery__image--cover')).toBe(false);

    expect(applyGalleryFitMode(images, 'invalid')).toBe('cover');
    expect(images[1].classList.contains('gallery__image--cover')).toBe(true);
  });

  test('initGallery binds mode buttons and updates active state', () => {
    expect(initGallery({})).toBeNull();

    document.body.innerHTML = `
      <div id="modes">
        <button class="button button--primary" data-fit="cover">Cover</button>
        <button class="button button--secondary" data-fit="contain">Contain</button>
        <button class="button button--secondary" data-fit="fill">Fill</button>
      </div>
      <div id="grid">
        <img class="gallery__image gallery__image--cover" />
      </div>
    `;

    const controller = initGallery({
      gridEl: document.getElementById('grid'),
      modesEl: document.getElementById('modes')
    });

    const fillBtn = document.querySelector('[data-fit="fill"]');
    fillBtn.click();

    expect(fillBtn.classList.contains('button--primary')).toBe(true);
    expect(document.querySelector('.gallery__image').classList.contains('gallery__image--fill')).toBe(true);

    controller.setMode('contain');
    expect(document.querySelector('.gallery__image').classList.contains('gallery__image--contain')).toBe(true);
  });
});
