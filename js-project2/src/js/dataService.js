import fallbackItems from '../data/items.json';

export const DEFAULT_DATA_URL = './data/items.json';

/**
 * Асинхронно загружает список инструментов из локального JSON-источника.
 * При открытии через file:// (где fetch блокируется CORS) использует локальный Promise-фолбэк.
 * @param {object} [options]
 * @param {string} [options.url]
 * @param {boolean} [options.simulateError]
 * @param {Function} [options.fetcher]
 * @returns {Promise<Array<object>>}
 */
export async function fetchItems({
  url = DEFAULT_DATA_URL,
  simulateError = false,
  fetcher = globalThis.fetch
} = {}) {
  if (simulateError) {
    throw new Error('Имитация ошибки сети: сервер каталога временно недоступен');
  }

  if (typeof fetcher !== 'function') {
    throw new Error('Функция fetch недоступна в текущем окружении');
  }

  let response;
  try {
    response = await fetcher(url);
  } catch (networkError) {
    const isFileProtocol =
      typeof globalThis.location !== 'undefined' &&
      globalThis.location.protocol === 'file:';

    if (isFileProtocol && Array.isArray(fallbackItems)) {
      return Promise.resolve(fallbackItems);
    }
    throw networkError;
  }

  if (!response || !response.ok) {
    const statusCode = response ? response.status : 'unknown';
    throw new Error(`Ошибка загрузки данных (HTTP ${statusCode})`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Некорректный формат данных каталога');
  }

  return data;
}
