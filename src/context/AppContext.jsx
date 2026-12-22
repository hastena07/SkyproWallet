import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/auth';
import { transactionsApi } from '../api/transactions';
import { storage } from '../api/storage';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(() => Boolean(storage.getToken()));
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuth) { setExpenses([]); return; }
    setLoading(true);
    transactionsApi.getAll()
      .then(setExpenses)
      .catch((e) => { console.error(e); })
      .finally(() => setLoading(false));
  }, [isAuth]);

  const login = useCallback(async (email, password) => {
    const { token } = await authApi.login(email, password);
    storage.setToken(token);
    setIsAuth(true);
  }, []);

  const register = useCallback(async (name, email, password) => {
    const { token } = await authApi.register(name, email, password);
    storage.setToken(token);
    setIsAuth(true);
  }, []);

  const logout = useCallback(() => {
    authApi.logout();
    setIsAuth(false);
    setExpenses([]);
  }, []);

  const addExpense = useCallback(async (payload) => {
    const created = await transactionsApi.create(payload);
    setExpenses((prev) => [created, ...prev]);
    return created;
  }, []);

  const deleteExpense = useCallback(async (id) => {
    await transactionsApi.remove(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{
      isAuth, setIsAuth, loading,
      expenses, setExpenses,
      login, register, logout,
      addExpense, deleteExpense,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);