export const VALID_FIT_MODES = ['cover', 'contain', 'fill'];

/**
 * Проверяет, является ли режим отображения допустимым.
 * @param {string} mode
 * @returns {boolean}
 */
export function isValidFitMode(mode) {
  return VALID_FIT_MODES.includes(mode);
}

/**
 * Применяет БЭМ-модификатор режима object-fit ко всем изображениям галереи 300×300.
 * @param {Array<HTMLElement>|NodeList} images
 * @param {string} mode
 * @returns {string}
 */
export function applyGalleryFitMode(images, mode = 'cover') {
  const safeMode = isValidFitMode(mode) ? mode : 'cover';

  Array.from(images || []).forEach((img) => {
    VALID_FIT_MODES.forEach((fit) => {
      img.classList.remove(`gallery__image--${fit}`);
    });
    img.classList.add(`gallery__image--${safeMode}`);
  });

  return safeMode;
}

/**
 * Инициализирует переключатель режимов отображения в галерее.
 * @param {object} config
 * @returns {object|null}
 */
export function initGallery({ gridEl, modesEl } = {}) {
  if (!gridEl || !modesEl) {
    return null;
  }

  const images = gridEl.querySelectorAll('.gallery__image');
  const buttons = Array.from(modesEl.querySelectorAll('[data-fit]'));

  function setMode(mode) {
    const applied = applyGalleryFitMode(images, mode);
    buttons.forEach((btn) => {
      const isActive = btn.dataset.fit === applied;
      btn.classList.toggle('button--primary', isActive);
      btn.classList.toggle('button--secondary', !isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    return applied;
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setMode(btn.dataset.fit);
    });
  });

  setMode('cover');

  return { setMode };
}
