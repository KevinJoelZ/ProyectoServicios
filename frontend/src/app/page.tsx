"use client";

import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Si no hay usuario, redirigir a landing page
      window.location.href = '/landing';
    }
  }, []);

  if (!mounted || !user) {
    return null; // Muestra nada mientras redirige
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} />

      {/* Hero Section - Plataforma para Clientes */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-6"
          >
            Bienvenido a la Plataforma
            <span className="text-indigo-600"> {user.nombres}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto"
          >
            Explora nuestros servicios, blog, centro de ayuda y más. Todo lo que necesitas en un solo lugar.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center gap-4"
          >
            <Link href="/servicios">
              <Button size="lg" className="text-lg px-8 bg-indigo-600 hover:bg-indigo-700">
                Ver Servicios
              </Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Leer Blog
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section 
        id="servicios" 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50 mb-12"
          >
            Nuestros Servicios
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Desarrollo Web",
                description: "Sitios web modernos y aplicaciones web escalables con las últimas tecnologías.",
                icon: "🌐"
              },
              {
                title: "Consultoría IT",
                description: "Asesoramiento experto para optimizar tu infraestructura tecnológica.",
                icon: "💡"
              },
              {
                title: "Soporte Técnico",
                description: "Mantenimiento y soporte 24/7 para garantizar la continuidad de tus operaciones.",
                icon: "🔧"
              },
              {
                title: "Seguridad Informática",
                description: "Protección integral de tus datos y sistemas contra amenazas cibernéticas.",
                icon: "🔒"
              },
              {
                title: "Publicidad",
                description: "Estrategias de marketing digital para aumentar tu visibilidad y alcance.",
                icon: "📢"
              },
              {
                title: "Consulta y Creación de Proyectos Académicos",
                description: "Asesoría especializada y desarrollo de proyectos académicos de alta calidad.",
                icon: "📚"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700"
              >
                <motion.div 
                  className="text-4xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2 text-center">
                  {service.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-justify">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50 mb-12">
            ¿Por Qué Elegirnos?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Profesionalismo y calidad en nuestros servicios",
              "Soluciones personalizadas adaptadas a tus necesidades",
              "Soporte técnico disponible 24/7",
              "Tecnologías de vanguardia y mejores prácticas",
              "Precios competitivos y planes flexibles",
              "Garantía de satisfacción en todos nuestros servicios"
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 text-justify">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="proceso" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50 mb-12">
            Nuestro Proceso
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Consulta", description: "Analizamos tus necesidades y objetivos" },
              { step: "2", title: "Planificación", description: "Diseñamos una estrategia personalizada" },
              { step: "3", title: "Implementación", description: "Ejecutamos el proyecto con precisión" },
              { step: "4", title: "Soporte", description: "Brindamos mantenimiento continuo" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50 mb-12">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                role: "CEO, TechStartup",
                text: "Excelente servicio profesional. Transformaron completamente nuestra infraestructura tecnológica."
              },
              {
                name: "Carlos Rodríguez",
                role: "Director de IT",
                text: "El soporte técnico es excepcional. Siempre están disponibles cuando los necesitamos."
              },
              {
                name: "Ana Martínez",
                role: "Gerente de Operaciones",
                text: "Soluciones innovadoras que nos han ayudado a optimizar nuestros procesos significativamente."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700">
                <p className="text-zinc-700 dark:text-zinc-300 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            ¿Listo para Comenzar?
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
            Contáctanos hoy y descubre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg px-8">
              Solicitar Consulta Gratuita
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
