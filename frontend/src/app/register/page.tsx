'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { GoogleAuthButton } from '@/components/google-auth-button';
import Link from 'next/link';

export default function RegisterPage() {
  const handleGoogleSuccess = (data: any) => {
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('user', JSON.stringify(data));
    
    // Redirigir según rol
    setTimeout(() => {
      if (data.rol === 'ADMIN') {
        window.location.href = '/dashboard';
      } else {
        window.location.href = '/';
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Navbar />

      {/* Register Form */}
      <div className="flex-1 flex items-center justify-center px-4 pt-28 pb-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50">
              Registrarse
            </h2>
            <p className="mt-2 text-center text-zinc-600 dark:text-zinc-400">
              Crea tu cuenta con Google
            </p>
          </div>

          <GoogleAuthButton
            onSuccess={handleGoogleSuccess}
            onError={(error) => {
              alert(error);
            }}
          />

          <div className="text-center">
            <p className="text-zinc-600 dark:text-zinc-400">
              ¿Ya tienes cuenta?{' '}
              <Link href="/login" className="text-blue-600 dark:text-blue-400 hover:underline">
                Inicia sesión
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
