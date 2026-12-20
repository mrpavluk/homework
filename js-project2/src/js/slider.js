/**
 * Нормализует индекс слайда с циклическим переходом.
 * @param {number} index
 * @param {number} total
 * @returns {number}
 */
export function normalizeSlideIndex(index, total) {
  if (total <= 0) {
    return 0;
  }
  return ((index % total) + total) % total;
}

/**
 * Возвращает индекс следующего слайда.
 * @param {number} current
 * @param {number} total
 * @returns {number}
 */
export function nextSlideIndex(current, total) {
  return normalizeSlideIndex(current + 1, total);
}

/**
 * Возвращает индекс предыдущего слайда.
 * @param {number} current
 * @param {number} total
 * @returns {number}
 */
export function prevSlideIndex(current, total) {
  return normalizeSlideIndex(current - 1, total);
}

/**
 * Инициализирует интерактивный слайдер с автопрокруткой и индикаторами.
 * @param {object} config
 * @returns {object|null}
 */
export function initSlider({
  root,
  track,
  prevBtn,
  nextBtn,
  dotsContainer,
  intervalMs = 4500
} = {}) {
  if (!root || !track) {
    return null;
  }

  const slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) {
    return null;
  }

  let currentIndex = 0;
  let timerId = null;

  const dots = [];
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider__dot';
      dot.setAttribute('aria-label', `Слайд ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
      dots.push(dot);
    }
  }

  function updateUI() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('slider__dot--active', idx === currentIndex);
      dot.setAttribute('aria-selected', String(idx === currentIndex));
    });
  }

  function goTo(index) {
    currentIndex = normalizeSlideIndex(index, total);
    updateUI();
  }

  function next() {
    goTo(nextSlideIndex(currentIndex, total));
  }

  function prev() {
    goTo(prevSlideIndex(currentIndex, total));
  }

  function stopAutoplay() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (intervalMs > 0 && total > 1) {
      timerId = setInterval(next, intervalMs);
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', prev);
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', next);
  }

  root.addEventListener('mouseenter', stopAutoplay);
  root.addEventListener('mouseleave', startAutoplay);
  root.addEventListener('focusin', stopAutoplay);
  root.addEventListener('focusout', startAutoplay);

  updateUI();
  startAutoplay();

  return {
    goTo,
    next,
    prev,
    startAutoplay,
    stopAutoplay,
    getCurrentIndex: () => currentIndex,
    destroy: stopAutoplay
  };
}
