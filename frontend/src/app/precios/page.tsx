"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CodeBackground } from "@/components/code-background";
import { Particles } from "@/components/particles";
import { motion } from "framer-motion";

export default function PreciosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-900 relative overflow-hidden">
      <CodeBackground />
      <Particles />
      <Navbar />

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              Precios Especiales
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Precios de familia y amigos. Calidad profesional a costos accesibles para todos.
            </p>
            <div className="w-24 h-1 bg-green-500 mx-auto mt-4"></div>
          </motion.div>

          {/* Servicios de Pago Único */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8 text-center">Servicios Únicos</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: "🌐",
                  title: "Landing Page",
                  price: "$150",
                  period: "único",
                  features: ["Diseño profesional", "Responsive", "SEO básico", "Formulario de contacto", "Hosting 6 meses"],
                  badge: "Super precio"
                },
                {
                  icon: "💻",
                  title: "Sitio Web Corporativo",
                  price: "$200",
                  period: "único",
                  features: ["5-8 páginas", "Diseño personalizado", "SEO avanzado", "Blog integrado", "Analytics", "Hosting 6 meses"],
                  badge: "Oferta"
                },
                {
                  icon: "🛒",
                  title: "E-commerce",
                  price: "$200",
                  period: "único",
                  features: ["Catálogo productos", "Carrito compras", "Pasarela pago", "Gestión inventario", "SEO e-commerce", "Hosting 6 meses"],
                  badge: "Popular"
                },
                {
                  icon: "📱",
                  title: "App Móvil",
                  price: "$200",
                  period: "único",
                  features: ["Android + iOS", "Diseño nativo", "Backend incluido", "Notificaciones", "Soporte 3 meses"],
                  badge: "Especial"
                }
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white dark:bg-zinc-800 p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 relative overflow-hidden shadow-sm"
                >
                  <div className="absolute top-0 right-0 bg-green-500 text-white text-xs px-3 py-1 rounded-bl-lg font-semibold">
                    {plan.badge}
                  </div>
                  <div className="text-4xl mb-3">{plan.icon}</div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">{plan.title}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-green-600 dark:text-green-400">{plan.price}</span>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">/{plan.period}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Servicios Mensuales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8 text-center">Servicios Mensuales</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                {
                  icon: "🔧",
                  title: "Soporte Técnico",
                  price: "$29",
                  period: "mes",
                  features: ["Soporte remoto 24/7", "Mantenimiento preventivo", "Resolución incidentes", "Actualizaciones", "Backup semanal"],
                  badge: "Económico"
                },
                {
                  icon: "🛡️",
                  title: "Seguridad Informática",
                  price: "$19",
                  period: "mes",
                  features: ["Antivirus empresarial", "Firewall básico", "Monitoreo amenazas", "Auditoría básica", "Reportes mensuales"],
                  badge: "Básico"
                },
                {
                  icon: "💡",
                  title: "Consultoría IT",
                  price: "$49",
                  period: "mes",
                  features: ["Asesoría estratégica", "Planificación TI", "Optimización procesos", "Capacitación básica", "Soporte dedicado"],
                  badge: "Premium"
                }
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white dark:bg-zinc-800 p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 relative overflow-hidden shadow-sm"
                >
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs px-3 py-1 rounded-bl-lg font-semibold">
                    {plan.badge}
                  </div>
                  <div className="text-4xl mb-3">{plan.icon}</div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">{plan.title}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">{plan.price}</span>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">/{plan.period}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400 mt-1">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Servicios Adicionales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8 text-center">Servicios Adicionales</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: "🎨",
                  title: "Diseño Gráfico",
                  price: "$25",
                  period: "hora",
                  features: ["Logotipos", "Banners", "Redes sociales", "Material impreso", "Branding"]
                },
                {
                  icon: "📊",
                  title: "SEO Digital",
                  price: "$35",
                  period: "hora",
                  features: ["Auditoría SEO", "Optimización on-page", "Link building", "Reportes", "Estrategia"]
                },
                {
                  icon: "📧",
                  title: "Email Marketing",
                  price: "$15",
                  period: "hora",
                  features: ["Campañas", "Diseño emails", "Automatización", "Segmentación", "Análisis"]
                },
                {
                  icon: "🎥",
                  title: "Edición Video",
                  price: "$20",
                  period: "hora",
                  features: ["Cortes básicos", "Efectos", "Audio", "Subtítulos", "Exportación"]
                }
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white dark:bg-zinc-800 p-6 rounded-xl border border-zinc-200 dark:border-zinc-700 relative overflow-hidden shadow-sm"
                >
                  <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs px-3 py-1 rounded-bl-lg font-semibold">
                    Por hora
                  </div>
                  <div className="text-4xl mb-3">{plan.icon}</div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">{plan.title}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-purple-600 dark:text-purple-400">{plan.price}</span>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">/{plan.period}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-purple-600 dark:text-purple-400 mt-1">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Nota especial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 text-center"
          >
            <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-2">🎉 Precios Especiales para Clientes</h3>
            <p className="text-green-700 dark:text-green-200 text-sm mb-4">
              Estos precios son exclusivos para nuestros clientes registrados. Calidad profesional a costos accesibles como para familia y amigos.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs">
              * Todos los precios incluyen IVA. Precios sujetos a disponibilidad. Consulta por planes personalizados y descuentos por volumen.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
