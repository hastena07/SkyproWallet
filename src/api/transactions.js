import { mockRequest, ApiError } from './client';
import { storage } from './storage';

const seedIfEmpty = () => {
  const existing = storage.getTransactions();
  if (existing.length > 0) return existing;

  const seed = [
    { id: 1, description: 'Пятерочка',    category: 'Еда',         date: '2024-07-03', amount: 3500 },
    { id: 2, description: 'Шаболов Тайс', category: 'Транспорт',   date: '2024-07-03', amount: 700 },
    { id: 3, description: 'Додо Пицца',   category: 'Еда',         date: '2024-07-03', amount: 1200 },
    { id: 4, description: 'Кинотеатр',    category: 'Развлечения', date: '2024-07-03', amount: 800 },
    { id: 5, description: 'Магнит',       category: 'Еда',         date: '2024-07-02', amount: 1200 },
    { id: 6, description: 'Пятерочка',    category: 'Еда',         date: '2024-07-02', amount: 3500 },
    { id: 7, description: 'Лукойл',       category: 'Транспорт',   date: '2024-07-02', amount: 2500 },
    { id: 8, description: 'Дом.ру',       category: 'Жилье',       date: '2024-07-01', amount: 800 },
  ];
  storage.setTransactions(seed);
  return seed;
};

export const transactionsApi = {
  getAll: ({ from, to } = {}) =>
    mockRequest(() => {
      if (!storage.getToken()) throw new ApiError(401, 'Не авторизован');
      let list = seedIfEmpty();
      if (from) list = list.filter((t) => t.date >= from);
      if (to)   list = list.filter((t) => t.date <= to);
      return [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
    }),

  create: (payload) =>
    mockRequest(() => {
      if (!storage.getToken()) throw new ApiError(401, 'Не авторизован');
      const { description, category, date, amount } = payload;

      if (!description?.trim()) throw new ApiError(400, 'Введите описание');
      if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        throw new ApiError(400, 'Введите сумму');
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
        throw new ApiError(400, 'Некорректная дата');
      }

      const list = seedIfEmpty();
      const created = {
        id: Date.now(),
        description: description.trim(),
        category,
        date,
        amount: Number(amount),
      };
      storage.setTransactions([created, ...list]);
      return created;
    }),

  remove: (id) =>
    mockRequest(() => {
      if (!storage.getToken()) throw new ApiError(401, 'Не авторизован');
      const list = seedIfEmpty();
      const next = list.filter((t) => t.id !== id);
      if (next.length === list.length) throw new ApiError(404, 'Транзакция не найдена');
      storage.setTransactions(next);
      return { ok: true };
    }),
};