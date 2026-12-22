import { mockRequest, ApiError } from './client';
import { storage } from './storage';

const fakeHash = (str) => btoa(unescape(encodeURIComponent(str)));

const generateToken = (email) => `mock.${btoa(email)}.${Date.now()}`;

export const authApi = {
  register: (name, email, password) =>
    mockRequest(() => {
      const users = storage.getUsers();
      if (users.some((u) => u.email === email)) {
        throw new ApiError(409, 'Пользователь с таким email уже существует');
      }
      const user = {
        id: Date.now(),
        name: name.trim(),
        email,
        passwordHash: fakeHash(password),
      };
      storage.setUsers([...users, user]);
      const token = generateToken(email);
      storage.setToken(token);
      return { token, user: { id: user.id, name: user.name, email: user.email } };
    }),

  login: (email, password) =>
    mockRequest(() => {
      const users = storage.getUsers();
      const user = users.find((u) => u.email === email);
      if (!user || user.passwordHash !== fakeHash(password)) {
        throw new ApiError(401, 'Неверный email или пароль');
      }
      const token = generateToken(email);
      storage.setToken(token);
      return { token, user: { id: user.id, name: user.name, email: user.email } };
    }),

  me: () =>
    mockRequest(() => {
      const token = storage.getToken();
      if (!token) throw new ApiError(401, 'Не авторизован');
      const users = storage.getUsers();
      const email = atob(token.split('.')[1]);
      const user = users.find((u) => u.email === email);
      if (!user) throw new ApiError(401, 'Пользователь не найден');
      return { id: user.id, name: user.name, email: user.email };
    }),

  logout: () => {
    storage.clearToken();
  },
};