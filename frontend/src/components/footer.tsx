"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [mounted, setMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const isAdmin = currentUser?.rol === 'ADMIN';
  const isClient = currentUser?.rol === 'CLIENT';

  return (
    <footer suppressHydrationWarning className="py-10 px-4 sm:px-6 lg:px-8 border-t border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-zinc-50 mb-4 text-base">
              Servicios Digitales Zapata
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Soluciones tecnológicas profesionales.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-4 text-sm">Plataforma</h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link href="/servicios" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Servicios</Link></li>
              <li><Link href="/precios" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Precios</Link></li>
              <li><Link href="/login" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Iniciar Sesión</Link></li>
              <li><Link href="/register" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Registrarse</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-4 text-sm">Información</h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link href="/servicios" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Servicios</Link></li>
              <li><Link href="/precios" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Precios</Link></li>
              {isClient && (
                <li><Link href="/clientes" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Clientes</Link></li>
              )}
              <li><Link href="/blog" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog</Link></li>
              <li><Link href="/help" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Ayuda</Link></li>
              <li><Link href="/legislacion-laboral" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Legislación</Link></li>
              {!currentUser && (
                <>
                  <li><Link href="/login" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Iniciar Sesión</Link></li>
                  <li><Link href="/register" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Registrarse</Link></li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-4 text-sm">Contacto</h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:kevinjoelzapata1999@gmail.com" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                  kevinjoelzapata1999@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+593998591201" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
                  0998591201
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Quito, Ecuador
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-600 dark:text-zinc-400">
          <p>&copy; {currentYear} Servicios Digitales Zapata. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
