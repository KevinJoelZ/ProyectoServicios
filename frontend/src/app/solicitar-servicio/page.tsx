"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SuccessNotification } from "@/components/success-notification";
import { motion } from "framer-motion";
import Link from "next/link";
import { solicitudApiService } from "@/lib/api-services";

export default function SolicitarServicioPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    servicio: "",
    descripcion: "",
    presupuesto: "",
    fecha: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await solicitudApiService.create({
        nombre: formData.nombre,
        email: formData.email,
        telefono: formData.telefono,
        servicio: formData.servicio,
        descripcion: formData.descripcion,
        presupuesto: formData.presupuesto,
        fecha: formData.fecha,
        estado: 'PENDIENTE'
      });
      
      setShowNotification(true);
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        servicio: "",
        descripcion: "",
        presupuesto: "",
        fecha: "",
      });
    } catch (error) {
      console.error('Error al enviar solicitud:', error);
      alert('Error al enviar la solicitud. Por favor intenta nuevamente.');
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-900">
        <Navbar />
        <SuccessNotification show={showNotification} />
        <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-md w-full text-center"
          >
            <div className="text-6xl mb-6">✅</div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              ¡Solicitud Enviada!
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8">
              Hemos recibido tu solicitud de servicio. Nos pondremos en contacto contigo en breve.
            </p>
            <Link href="/servicios">
              <Button className="w-full">
                Volver a Servicios
              </Button>
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-900">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              Solicitar Servicio
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400">
              Cuéntanos sobre tu proyecto y te contactaremos pronto
            </p>
            <div className="w-24 h-1 bg-indigo-500 mx-auto mt-4"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Teléfono *
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    required
                    value={formData.telefono}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="+593 999 999 999"
                  />
                </div>

                <div>
                  <label htmlFor="servicio" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Servicio de Interés *
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    required
                    value={formData.servicio}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="Desarrollo Web">Desarrollo Web</option>
                    <option value="Consultoría IT">Consultoría IT</option>
                    <option value="Soporte Técnico">Soporte Técnico</option>
                    <option value="Seguridad Informática">Seguridad Informática</option>
                    <option value="Publicidad">Publicidad</option>
                    <option value="Proyectos Académicos">Proyectos Académicos</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="presupuesto" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Presupuesto Estimado
                  </label>
                  <input
                    id="presupuesto"
                    name="presupuesto"
                    type="text"
                    value={formData.presupuesto}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="$100 - $500"
                  />
                </div>

                <div>
                  <label htmlFor="fecha" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Fecha Deseada
                  </label>
                  <input
                    id="fecha"
                    name="fecha"
                    type="date"
                    value={formData.fecha}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="descripcion" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Descripción del Proyecto *
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  required
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  placeholder="Describe detalladamente el servicio que necesitas..."
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg font-semibold"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
                </Button>
                <Link href="/servicios" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full py-6 text-lg font-semibold"
                  >
                    Cancelar
                  </Button>
                </Link>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}