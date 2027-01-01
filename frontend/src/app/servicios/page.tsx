'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SuccessNotification } from '@/components/success-notification';
import Link from 'next/link';
import { servicioService } from '@/lib/firebase-services';

interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: string;
  categoria: string;
  estado: string;
}

export default function ServiciosPage() {
  const [user, setUser] = useState<any>(null);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingServicio, setEditingServicio] = useState<Servicio | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    duracion: '',
    categoria: '',
    estado: 'ACTIVE',
  });
  const [showNotification, setShowNotification] = useState(false);

  const mainServices = [
    {
      title: "Desarrollo Web",
      description: "Sitios web modernos y aplicaciones web escalables con las últimas tecnologías.",
      icon: "🌐",
      details: [
        "Desarrollo de sitios web responsivos y adaptables",
        "Aplicaciones web modernas con React, Next.js y TypeScript",
        "Integración de bases de datos y APIs",
        "Optimización para motores de búsqueda (SEO)",
        "Mantenimiento y actualizaciones continuas"
      ],
      price: "Personalizado"
    },
    {
      title: "Consultoría IT",
      description: "Asesoramiento experto para optimizar tu infraestructura tecnológica.",
      icon: "💡",
      details: [
        "Análisis de infraestructura tecnológica actual",
        "Recomendaciones de optimización",
        "Implementación de mejores prácticas",
        "Evaluación de seguridad y riesgos",
        "Planificación de crecimiento tecnológico"
      ],
      price: "Por consulta"
    },
    {
      title: "Soporte Técnico",
      description: "Mantenimiento y soporte 24/7 para garantizar la continuidad de tus operaciones.",
      icon: "🔧",
      details: [
        "Soporte técnico disponible 24/7",
        "Mantenimiento preventivo y correctivo",
        "Resolución de problemas hardware y software",
        "Monitorización de sistemas",
        "Respaldos y recuperación de datos"
      ],
      price: "Mensual"
    },
    {
      title: "Seguridad Informática",
      description: "Protección integral de tus datos y sistemas contra amenazas cibernéticas.",
      icon: "🔒",
      details: [
        "Análisis de vulnerabilidades",
        "Implementación de firewalls y sistemas de seguridad",
        "Protección contra malware y ransomware",
        "Auditorías de seguridad",
        "Capacitación en seguridad informática"
      ],
      price: "Proyecto"
    },
    {
      title: "Publicidad",
      description: "Estrategias de marketing digital para aumentar tu visibilidad y alcance.",
      icon: "📢",
      details: [
        "Campañas de marketing digital",
        "Gestión de redes sociales",
        "Publicidad en Google Ads y Facebook Ads",
        "Creación de contenido publicitario",
        "Análisis de métricas y resultados"
      ],
      price: "Por campaña"
    },
    {
      title: "Consulta y Creación de Proyectos Académicos",
      description: "Asesoría especializada y desarrollo de proyectos académicos de alta calidad.",
      icon: "📚",
      details: [
        "Asesoría en proyectos de investigación",
        "Desarrollo de tesis y trabajos académicos",
        "Revisión y corrección de documentos",
        "Orientación metodológica",
        "Apoyo en presentación de proyectos"
      ],
      price: "Por proyecto"
    }
  ];

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    if (storedUser && JSON.parse(storedUser).rol === 'ADMIN') {
      fetchServicios();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchServicios = async () => {
    try {
      const data = await servicioService.getAll();
      setServicios(data);
    } catch (error) {
      console.error('Error fetching servicios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const servicioData = {
        ...formData,
        precio: parseFloat(formData.precio),
      };

      if (editingServicio) {
        await servicioService.update(editingServicio.id, servicioData);
      } else {
        await servicioService.create(servicioData);
      }

      setShowNotification(true);
      setShowModal(false);
      setEditingServicio(null);
      setFormData({
        nombre: '',
        descripcion: '',
        precio: '',
        duracion: '',
        categoria: '',
        estado: 'ACTIVE',
      });
      fetchServicios();
    } catch (error) {
      console.error('Error saving servicio:', error);
      alert('Error al guardar el servicio. Por favor, intenta nuevamente.');
    }
  };

  const handleEdit = (servicio: Servicio) => {
    setEditingServicio(servicio);
    setFormData({
      nombre: servicio.nombre,
      descripcion: servicio.descripcion,
      precio: servicio.precio.toString(),
      duracion: servicio.duracion,
      categoria: servicio.categoria,
      estado: servicio.estado,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este servicio?')) return;

    try {
      await servicioService.delete(id);
      fetchServicios();
    } catch (error) {
      console.error('Error deleting servicio:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  // Catálogo informativo para usuarios no administradores
  if (!user || user.rol !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex flex-col">
        <Navbar />

        {/* Main Content */}
        <div className="flex-1 px-4 sm:px-6 lg:px-8 pt-28 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                Nuestros Servicios
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Servicios tecnológicos profesionales disponibles para contratar
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mainServices.map((service, index) => (
                <div key={index} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                    {service.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                      Incluye:
                    </h4>
                    <ul className="space-y-1">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-zinc-600 dark:text-zinc-400 flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-zinc-500 dark:text-zinc-500">Precio:</span>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {service.price}
                    </span>
                  </div>

                  <Link href="/solicitar-servicio">
                    <Button className="w-full">
                      Solicitar Servicio
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  // Dashboard de gestión para administradores
  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Navbar />
      <SuccessNotification show={showNotification} />

      {/* Main Content */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 pt-28 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                Gestión de Servicios
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Administra los servicios tecnológicos ofrecidos
              </p>
            </div>
            <Button onClick={() => setShowModal(true)}>
              + Nuevo Servicio
            </Button>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((servicio) => (
              <div key={servicio.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {servicio.nombre}
                  </h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    servicio.estado === 'ACTIVE' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {servicio.estado === 'ACTIVE' ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                  {servicio.descripcion}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Precio:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      ${servicio.precio}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Duración:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {servicio.duracion}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Categoría:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {servicio.categoria}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(servicio)}
                    className="flex-1"
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(servicio.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {servicios.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay servicios registrados
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto mx-4 sm:mx-auto">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              {editingServicio ? 'Editar Servicio' : 'Nuevo Servicio'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Nombre
                </label>
                <input
                  name="nombre"
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Descripción
                </label>
                <textarea
                  name="descripcion"
                  required
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Precio
                </label>
                <input
                  name="precio"
                  type="number"
                  required
                  step="0.01"
                  value={formData.precio}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Duración
                </label>
                <input
                  name="duracion"
                  type="text"
                  required
                  value={formData.duracion}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Categoría
                </label>
                <input
                  name="categoria"
                  type="text"
                  required
                  value={formData.categoria}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Estado
                </label>
                <select
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                >
                  <option value="ACTIVE">Activo</option>
                  <option value="INACTIVE">Inactivo</option>
                </select>
              </div>
              <div className="flex space-x-2">
                <Button type="submit" className="flex-1">
                  {editingServicio ? 'Actualizar' : 'Crear'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowModal(false);
                    setEditingServicio(null);
                    setFormData({
                      nombre: '',
                      descripcion: '',
                      precio: '',
                      duracion: '',
                      categoria: '',
                      estado: 'ACTIVE',
                    });
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
