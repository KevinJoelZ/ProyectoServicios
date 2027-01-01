'use client';

import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface NavbarProps {
  user?: any;
}

export function Navbar({ user }: NavbarProps) {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    if (user) {
      setCurrentUser(user);
    } else {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    // Eliminar cookies
    document.cookie = 'token=; path=/; max-age=0';
    document.cookie = 'user=; path=/; max-age=0';
    
    setCurrentUser(null);
    window.location.href = '/';
  };

  const isAdmin = currentUser?.rol === 'ADMIN';
  const isClient = currentUser?.rol === 'CLIENT';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-lg font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap mr-2">
            Servicios Digitales Zapata
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-3">
            {/* Links para todos */}
            <Link href="/servicios" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Servicios
            </Link>
            <Link href="/precios" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Precios
            </Link>
            <Link href="/blog" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Blog
            </Link>
            <Link href="/help" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Ayuda
            </Link>
            <Link href="/contact" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Contacto
            </Link>
            <Link href="/legislacion-laboral" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Legislación
            </Link>

            {/* Links solo para administrador */}
            {isAdmin && (
              <>
                <Link href="/dashboard" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Dashboard
                </Link>
                <Link href="/clientes" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Clientes
                </Link>
                <Link href="/tecnicos" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Técnicos
                </Link>
                <Link href="/proyectos" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Proyectos
                </Link>
                <Link href="/pagos" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Pagos
                </Link>
                <Link href="/documentos" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Documentos
                </Link>
                <Link href="/incidencias" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Incidencias
                </Link>
              </>
            )}
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-1 ml-2">
            <ThemeToggle />
            {currentUser ? (
              <>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 hidden sm:block truncate max-w-[80px]">
                  {currentUser.nombres}
                </span>
                {isAdmin && (
                  <Link href="/dashboard">
                    <Button size="sm" className="text-xs bg-indigo-600 hover:bg-indigo-700 whitespace-nowrap px-2">
                      Dashboard
                    </Button>
                  </Link>
                )}
                <Button size="sm" variant="ghost" className="text-xs whitespace-nowrap px-2" onClick={handleLogout}>
                  Cerrar Sesión
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button size="sm" className="text-xs bg-indigo-600 hover:bg-indigo-700 whitespace-nowrap px-2">Iniciar Sesión</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-zinc-200 dark:border-zinc-800">
            <nav className="flex flex-col space-y-3">
              {/* Links para todos */}
              <Link href="/servicios" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Servicios
              </Link>
              <Link href="/precios" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Precios
              </Link>
              {isClient && (
                <Link href="/clientes" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Clientes
                </Link>
              )}
              <Link href="/blog" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Blog
              </Link>
              <Link href="/help" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Ayuda
              </Link>
              <Link href="/contact" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Contacto
              </Link>
              <Link href="/legislacion-laboral" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Legislación
              </Link>
              {!currentUser && (
                <Link href="/login" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Iniciar Sesión
                </Link>
              )}

              {/* Links solo para administrador */}
              {isAdmin && (
                <>
                  <Link href="/dashboard" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Dashboard
                  </Link>
                  <Link href="/clientes" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Clientes
                  </Link>
                  <Link href="/tecnicos" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Técnicos
                  </Link>
                  <Link href="/proyectos" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Proyectos
                  </Link>
                  <Link href="/pagos" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Pagos
                  </Link>
                  <Link href="/documentos" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Documentos
                  </Link>
                  <Link href="/incidencias" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Incidencias
                  </Link>
                </>
              )}

              {currentUser ? (
                <Button size="sm" variant="ghost" className="text-xs w-full" onClick={handleLogout}>
                  Cerrar Sesión
                </Button>
              ) : (
                <>
                  <Link href="/login" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Iniciar Sesión
                  </Link>
                  <Link href="/register" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Registrarse
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
