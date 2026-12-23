import { apiClient } from './client';
import { toApiCategory, fromApiCategory } from './categories';
import { toApiDate, parseApiDate, toISO } from './dates';

const normalize = (tx) => ({
  id: tx._id,
  description: tx.description,
  category: fromApiCategory(tx.category),
  date: toISO(parseApiDate(tx.date)),
  amount: tx.sum,
});

const normalizeList = (data) => {
  const list = Array.isArray(data) ? data : data?.transactions || [];
  return list.map(normalize);
};

export const transactionsApi = {
   getAll: async () => {
    const data = await apiClient('/transactions');
    return normalizeList(data);
  },

   create: async ({ description, category, date, amount }) => {
    const data = await apiClient('/transactions', {
      method: 'POST',
      body: JSON.stringify({
        description,
        sum: Number(amount),
        category: toApiCategory(category),
        date: toApiDate(date),
      }),
    });
    return normalizeList(data);
  },

   remove: async (id) => {
    const data = await apiClient(`/transactions/${id}`, { method: 'DELETE' });
    return normalizeList(data);
  },
  
  update: async (id, { description, category, date, amount }) => {
    const data = await apiClient(`/transactions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        description,
        sum: Number(amount),
        category: toApiCategory(category),
        date: toApiDate(date),
      }),
    });
    return normalizeList(data);
  },

    getByPeriod: async (startISO, endISO) => {
    const data = await apiClient('/transactions/period', {
      method: 'POST',
      body: JSON.stringify({
        start: toApiDate(startISO),
        end: toApiDate(endISO),
      }),
    });
    return normalizeList(data);
  },
};