import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

const initialExpenses = [
  { id: 1, description: 'Пятерочка', category: 'Еда', date: '03.07.2024', amount: 3500 },
  { id: 2, description: 'Шаболов Тайс', category: 'Транспорт', date: '03.07.2024', amount: 700 },
  { id: 3, description: 'Аптека', category: 'Здоровье', date: '03.07.2024', amount: 1200 },
  { id: 4, description: 'Додо Пицца', category: 'Еда', date: '03.07.2024', amount: 1200 },
  { id: 5, description: 'Кинотеатр', category: 'Развлечения', date: '03.07.2024', amount: 800 },
  { id: 6, description: 'Магнит', category: 'Еда', date: '02.07.2024', amount: 1200 },
  { id: 7, description: 'Пятерочка', category: 'Еда', date: '02.07.2024', amount: 3500 },
  { id: 8, description: 'Лукойл', category: 'Транспорт', date: '02.07.2024', amount: 2500 },
  { id: 9, description: 'Дом.ру', category: 'Жилье', date: '01.07.2024', amount: 800 },
];

export const AppProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [expenses, setExpenses] = useState(initialExpenses);

  return (
    <AppContext.Provider value={{ isAuth, setIsAuth, expenses, setExpenses }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);