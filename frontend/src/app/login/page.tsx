'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { GoogleAuthButton } from '@/components/google-auth-button';
import { Particles } from '@/components/particles';
import Link from 'next/link';

export default function LoginPage() {
  const handleGoogleSuccess = (data: any) => {
    // Guardar en localStorage para uso en el cliente
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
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
    <div className="min-h-screen bg-white dark:bg-black flex flex-col relative">
      <Particles />
      <Navbar />

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center px-4 pt-28 relative z-10">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50">
              Iniciar Sesión
            </h2>
            <p className="mt-2 text-center text-zinc-600 dark:text-zinc-400">
              Accede a tu cuenta con Google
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
              ¿No tienes cuenta?{' '}
              <Link href="/register" className="text-blue-600 dark:text-blue-400 hover:underline">
                Regístrate
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
