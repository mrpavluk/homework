import { fetchItems, DEFAULT_DATA_URL } from '../src/js/dataService.js';

describe('dataService', () => {
  test('DEFAULT_DATA_URL points to local JSON', () => {
    expect(DEFAULT_DATA_URL).toBe('./data/items.json');
  });

  test('fetchItems loads and returns array on valid response', async () => {
    const mockData = [{ id: 1, name: 'Yamaha F310' }];
    const mockFetcher = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData
    });

    const result = await fetchItems({ fetcher: mockFetcher });
    expect(mockFetcher).toHaveBeenCalledWith(DEFAULT_DATA_URL);
    expect(result).toEqual(mockData);
  });

  test('fetchItems throws when simulateError is true', async () => {
    await expect(fetchItems({ simulateError: true })).rejects.toThrow(
      'Имитация ошибки сети'
    );
  });

  test('fetchItems throws when fetcher is missing', async () => {
    await expect(fetchItems({ fetcher: null })).rejects.toThrow(
      'Функция fetch недоступна'
    );
  });

  test('fetchItems throws on non-ok HTTP response', async () => {
    const mockFetcher = jest.fn().mockResolvedValue({
      ok: false,
      status: 404
    });

    await expect(fetchItems({ fetcher: mockFetcher })).rejects.toThrow(
      'Ошибка загрузки данных (HTTP 404)'
    );
  });

  test('fetchItems throws when payload is not an array', async () => {
    const mockFetcher = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ invalid: true })
    });

    await expect(fetchItems({ fetcher: mockFetcher })).rejects.toThrow(
      'Некорректный формат данных каталога'
    );
  });
});
