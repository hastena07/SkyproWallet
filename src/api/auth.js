import { apiClient, tokenStorage } from './client';

export const authApi = {
  
  register: async ({ login, name, password }) => {
    const data = await apiClient('/user', {
      method: 'POST',
      body: JSON.stringify({ login, name, password }),
    });
    const token = data.user?.token;
    if (token) tokenStorage.set(token);
    return { token, user: data.user };
  },

  
  login: async ({ login, password }) => {
    const data = await apiClient('/user/login', {
      method: 'POST',
      body: JSON.stringify({ login, password }),
    });
    const token = data.user?.token;
    if (token) tokenStorage.set(token);
    return { token, user: data.user };
  },


  
  getUsers: () => apiClient('/user'),

  logout: () => {
    tokenStorage.clear();
  },
};