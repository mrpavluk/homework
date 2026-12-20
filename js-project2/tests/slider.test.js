import {
  normalizeSlideIndex,
  nextSlideIndex,
  prevSlideIndex,
  initSlider
} from '../src/js/slider.js';

describe('slider', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('index helpers wrap around cyclically', () => {
    expect(normalizeSlideIndex(-1, 3)).toBe(2);
    expect(normalizeSlideIndex(3, 3)).toBe(0);
    expect(normalizeSlideIndex(0, 0)).toBe(0);
    expect(nextSlideIndex(2, 3)).toBe(0);
    expect(prevSlideIndex(0, 3)).toBe(2);
  });

  test('initSlider returns null when root or track is missing or empty', () => {
    expect(initSlider({})).toBeNull();
    const root = document.createElement('div');
    const track = document.createElement('div');
    expect(initSlider({ root, track })).toBeNull();
  });

  test('initSlider handles next, prev, dots, and autoplay', () => {
    document.body.innerHTML = `
      <section id="root">
        <div id="track">
          <div>Slide 1</div>
          <div>Slide 2</div>
          <div>Slide 3</div>
        </div>
        <button id="prev"></button>
        <button id="next"></button>
        <div id="dots"></div>
      </section>
    `;

    const controller = initSlider({
      root: document.getElementById('root'),
      track: document.getElementById('track'),
      prevBtn: document.getElementById('prev'),
      nextBtn: document.getElementById('next'),
      dotsContainer: document.getElementById('dots'),
      intervalMs: 1000
    });

    expect(controller.getCurrentIndex()).toBe(0);
    expect(document.querySelectorAll('.slider__dot')).toHaveLength(3);

    document.getElementById('next').click();
    expect(controller.getCurrentIndex()).toBe(1);

    document.getElementById('prev').click();
    expect(controller.getCurrentIndex()).toBe(0);

    jest.advanceTimersByTime(1000);
    expect(controller.getCurrentIndex()).toBe(1);

    document.querySelectorAll('.slider__dot')[2].click();
    expect(controller.getCurrentIndex()).toBe(2);

    controller.destroy();
  });
});
