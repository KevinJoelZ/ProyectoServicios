'use client';

import { useState } from 'react';
import { authService } from '@/lib/auth-service';
import { userService } from '@/lib/firebase-services';
import { Loader2 } from 'lucide-react';

interface GoogleAuthButtonProps {
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
  className?: string;
  role?: 'CLIENT' | 'ADMIN';
}

export function GoogleAuthButton({ onSuccess, onError, className = '', role = 'CLIENT' }: GoogleAuthButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const response = await authService.signInWithGoogle();
      
      // Validar que el rol seleccionado coincida con el email
      if (role === 'ADMIN' && response.email !== 'joelmoreno270599@gmail.com') {
        throw new Error('Solo el correo joelmoreno270599@gmail.com puede ser Administrador');
      }

      // El backend ya maneja la persistencia en Firebase, no hacerlo aquí
      // para evitar duplicación y inconsistencias
      
      onSuccess?.(response);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error al autenticar con Google';
      onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleGoogleSignIn}
      disabled={isLoading}
      className={`
        w-full flex items-center justify-center gap-3 px-4 py-3
        bg-white dark:bg-zinc-900
        border border-zinc-200 dark:border-zinc-800
        rounded-lg
        text-zinc-900 dark:text-zinc-100
        font-medium
        hover:bg-zinc-50 dark:hover:bg-zinc-800
        focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-all duration-200
        ${className}
      `}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      )}
      <span>{isLoading ? 'Autenticando...' : 'Continuar con Google'}</span>
    </button>
  );
}
