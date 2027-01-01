import axios from 'axios';

import { API_URL } from './api';

export const authUtils = {
  // Verificar si el token está expirado
  isTokenExpired: (token: string): boolean => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp < currentTime;
    } catch (e) {
      return true;
    }
  },

  // Refrescar el token
  refreshToken: async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
    try {
      const response = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
      return response.data;
    } catch (error) {
      console.error('Error al refrescar token:', error);
      throw new Error('No se pudo refrescar el token');
    }
  },

  // Obtener un token válido (refresca si es necesario)
  getValidToken: async (): Promise<string | null> => {
    const accessToken = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');

    if (!accessToken || !refreshToken) {
      return null;
    }

    // Si el token aún es válido, retornarlo
    if (!authUtils.isTokenExpired(accessToken)) {
      return accessToken;
    }

    // Si está expirado, intentar refrescar
    try {
      const newTokens = await authUtils.refreshToken(refreshToken);
      
      // Guardar los nuevos tokens
      localStorage.setItem('token', newTokens.accessToken);
      localStorage.setItem('refreshToken', newTokens.refreshToken);
      
      // Actualizar cookies también
      document.cookie = `token=${newTokens.accessToken}; path=/; max-age=3600; SameSite=Lax`;
      
      return newTokens.accessToken;
    } catch (error) {
      // Si falla el refresh, limpiar tokens
      authUtils.clearTokens();
      return null;
    }
  },

  // Limpiar tokens
  clearTokens: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    document.cookie = 'token=; path=/; max-age=0';
    document.cookie = 'user=; path=/; max-age=0';
  },

  // Configurar interceptor de axios para incluir token y manejar refresh
  setupAxiosInterceptor: () => {
    axios.interceptors.request.use(async (config) => {
      const token = await authUtils.getValidToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // Si el error es 401 y no hemos intentado refrescar
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await authUtils.getValidToken();
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return axios(originalRequest);
            }
          } catch (refreshError) {
            authUtils.clearTokens();
            window.location.href = '/login';
          }
        }

        return Promise.reject(error);
      }
    );
  },
};
