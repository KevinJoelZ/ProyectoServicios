import { auth, googleProvider } from './firebase';
import { signInWithPopup, UserCredential } from 'firebase/auth';
import axios from 'axios';
import { authUtils } from './auth-utils';

import { API_URL } from './api';

export interface GoogleAuthResponse {
  id: string;
  email: string;
  nombres: string;
  apellidos: string;
  rol: string;
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  signInWithGoogle: async (): Promise<GoogleAuthResponse> => {
    try {
      console.log('=== INICIANDO AUTENTICACIÓN GOOGLE ===');
      console.log('API_URL desde env:', process.env.NEXT_PUBLIC_API_URL);
      console.log('API_URL usada:', API_URL);
      
      const result: UserCredential = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      console.log('✓ Usuario autenticado con Google:', user.email);
      
      // Obtener el token ID de Google
      const idToken = await user.getIdToken();
      
      console.log('✓ Token ID de Google obtenido');
      console.log('URL del endpoint:', `${API_URL}/auth/google`);
      
      // Enviar el token al backend para validación y creación de usuario
      console.log('Enviando solicitud al backend...');
      const response = await axios.post(`${API_URL}/auth/google`, {
        idToken,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      }, {
        timeout: 10000, // 10 segundos timeout
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      console.log('✓ Respuesta del backend recibida:', response.data);
      
      // Configurar interceptor de axios (solo una vez)
      authUtils.setupAxiosInterceptor();
      
      return response.data;
    } catch (error) {
      console.error('=== ERROR EN AUTENTICACIÓN GOOGLE ===');
      console.error('Error completo:', error);
      
      if (axios.isAxiosError(error)) {
        console.error('Error de Axios - Código:', error.code);
        console.error('Error de Axios - Mensaje:', error.message);
        console.error('Error de Axios - Response:', error.response?.data);
        console.error('Error de Axios - Status:', error.response?.status);
        console.error('Error de Axios - Status Text:', error.response?.statusText);
        console.error('Error de Axios - Config:', error.config);
        
        if (error.code === 'ECONNREFUSED') {
          throw new Error('No se puede conectar al backend. Verifica que esté corriendo en el puerto 4000.');
        }
        if (error.code === 'ETIMEDOUT') {
          throw new Error('Tiempo de espera agotado. El backend no respondió.');
        }
        
        throw new Error(error.response?.data?.message || error.message || 'Error al conectar con el servidor');
      }
      
      console.error('Error no es de Axios:', error);
      throw new Error(error instanceof Error ? error.message : 'Error al autenticar con Google');
    }
  },

  signOut: async (): Promise<void> => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      throw new Error('Error al cerrar sesión');
    }
  },
};
