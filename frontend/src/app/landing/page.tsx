"use client";

import { Button } from "@/components/ui/button";
import { GoogleAuthButton } from "@/components/google-auth-button";
import { Particles } from "@/components/particles";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [user, setUser] = useState<any>(null);
  const [showAdminInfo, setShowAdminInfo] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'CLIENT' | 'ADMIN' | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleGoogleSuccess = (data: any) => {
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    
    // Redirigir según rol
    setTimeout(() => {
      if (data.rol === 'ADMIN') {
        window.location.href = '/dashboard';
      } else {
        window.location.href = '/'; // Plataforma principal para clientes
      }
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 relative overflow-hidden">
      <Particles />

      {/* Contenido principal */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl w-full text-center"
        >
          {/* Logo y título */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              Servicios Digitales Zapata
            </h1>
            <div className="w-24 h-1 bg-indigo-500 mx-auto"></div>
          </motion.div>

          {/* Descripción */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-zinc-300 mb-12 max-w-2xl mx-auto"
          >
            Plataforma integral de servicios tecnológicos: gestión de proyectos, clientes, técnicos, 
            pagos, documentación y más. Todo en un solo lugar.
          </motion.p>

          {/* Características */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12"
          >
            {[
              { icon: "🎯", title: "Gestión de Proyectos", desc: "Control completo de tus proyectos tecnológicos" },
              { icon: "👥", title: "Clientes y Técnicos", desc: "Administración eficiente de recursos" },
              { icon: "💰", title: "Pagos y Facturas", desc: "Control financiero integrado" },
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-300">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Autenticación */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 max-w-md mx-auto"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Iniciar Sesión</h2>
            
            {!user ? (
              <>
                {!selectedRole ? (
                  <div className="space-y-3 mb-6">
                    <Button
                      onClick={() => setSelectedRole('CLIENT')}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold"
                    >
                      👤 Cliente
                    </Button>
                    
                    <Button
                      onClick={() => {
                        setSelectedRole('ADMIN');
                        setShowAdminInfo(true);
                      }}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg font-semibold"
                    >
                      🔐 Administrador
                    </Button>
                  </div>
                ) : (
                  <>
                    {showAdminInfo && selectedRole === 'ADMIN' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 mb-4"
                      >
                        <p className="text-yellow-300 text-sm font-semibold mb-2">
                          ⚠️ Acceso Restringido
                        </p>
                        <p className="text-yellow-200 text-xs">
                          Solo disponible para: <span className="font-bold">joelmoreno270599@gmail.com</span>
                        </p>
                      </motion.div>
                    )}

                    <div className="border-t border-white/20 pt-4">
                      <p className="text-sm text-zinc-400 text-center mb-3">
                        Continúa con Google como {selectedRole === 'CLIENT' ? 'Cliente' : 'Administrador'}
                      </p>
                      <GoogleAuthButton
                        role={selectedRole}
                        onSuccess={handleGoogleSuccess}
                        onError={(error) => alert(error)}
                      />
                      <Button
                        onClick={() => {
                          setSelectedRole(null);
                          setShowAdminInfo(false);
                        }}
                        variant="outline"
                        className="w-full mt-4 border-white/20 text-white hover:bg-white/10"
                      >
                        Cambiar selección
                      </Button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="text-center">
                <p className="text-lg text-white mb-4">
                  Bienvenido, {user.nombres} {user.apellidos}
                </p>
                <p className="text-sm text-zinc-400 mb-4">
                  Rol: {user.rol === 'ADMIN' ? 'Administrador' : 'Cliente'}
                </p>
                {user.rol === 'ADMIN' ? (
                  <Link href="/dashboard">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                      Ir al Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Link href="/">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                      Ir a la Plataforma
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </motion.div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-sm text-zinc-500 mt-8"
          >
            © {new Date().getFullYear()} Servicios Digitales Zapata. Todos los derechos reservados.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
