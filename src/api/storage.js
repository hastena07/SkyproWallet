const USERS_KEY = 'skypro_mock_users';
const TOKEN_KEY = 'skypro_token';
const TX_KEY = 'skypro_mock_transactions';

export const storage = {
  getUsers: () => {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
    catch { return []; }
  },
  setUsers: (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users)),

  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (t) => localStorage.setItem(TOKEN_KEY, t),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),

  getTransactions: () => {
    try { return JSON.parse(localStorage.getItem(TX_KEY)) || []; }
    catch { return []; }
  },
  setTransactions: (list) => localStorage.setItem(TX_KEY, JSON.stringify(list)),
};