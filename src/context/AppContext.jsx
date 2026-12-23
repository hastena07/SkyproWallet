import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/auth';
import { transactionsApi } from '../api/transactions';
import { tokenStorage } from '../api/client';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(() => Boolean(tokenStorage.get()));
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Загрузка расходов при входе
  useEffect(() => {
    if (!isAuth) { setExpenses([]); return; }
    setLoading(true);
    setError('');
    transactionsApi.getAll()
      .then(setExpenses)
      .catch((e) => {
        if (e.status === 401) {
          tokenStorage.clear();
          setIsAuth(false);
        }
        setError(e.message);
      })
      .finally(() => setLoading(false));
  }, [isAuth]);

  const login = useCallback(async (login, password) => {
    const { token } = await authApi.login({ login, password });
    if (!token) throw new Error('Сервер не вернул токен');
    setIsAuth(true);
  }, []);

  const register = useCallback(async (login, name, password) => {
    const { token } = await authApi.register({ login, name, password });
    if (!token) throw new Error('Сервер не вернул токен');
    setIsAuth(true);
  }, []);

  const logout = useCallback(() => {
    authApi.logout();
    setIsAuth(false);
    setExpenses([]);
  }, []);


  const addExpense = useCallback(async (payload) => {
    const updatedList = await transactionsApi.create(payload);
    setExpenses(updatedList);
  }, []);

  const deleteExpense = useCallback(async (id) => {
    const updatedList = await transactionsApi.remove(id);
    setExpenses(updatedList);
  }, []);

  return (
    <AppContext.Provider value={{
      isAuth, setIsAuth, loading, error,
      expenses, setExpenses,
      login, register, logout,
      addExpense, deleteExpense,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);