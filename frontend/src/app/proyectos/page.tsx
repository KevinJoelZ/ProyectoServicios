'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SuccessNotification } from '@/components/success-notification';
import Link from 'next/link';
import { proyectoApiService } from '@/lib/api-services';

interface Proyecto {
  id: string;
  nombre: string;
  descripcion: string;
  clienteId: string;
  tecnicoId: string;
  estado: string;
  avance: number;
  fechaInicio: string;
  fechaFin?: string;
}

export default function ProyectosPage() {
  const router = useRouter();
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProyecto, setEditingProyecto] = useState<Proyecto | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    clienteId: '',
    tecnicoId: '',
    estado: 'PENDING',
    avance: 0,
    fechaInicio: '',
    fechaFin: '',
  });
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Verificar autenticación
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (!token || !userStr) {
      router.push('/login');
      return;
    }

    try {
      const user = JSON.parse(userStr);
      if (user.rol !== 'ADMIN') {
        router.push('/');
        return;
      }
    } catch (e) {
      router.push('/login');
      return;
    }

    fetchProyectos();
  }, [router]);

  const fetchProyectos = async () => {
    try {
      const data = await proyectoApiService.getAll();
      setProyectos(data);
    } catch (error) {
      console.error('Error fetching proyectos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const proyectoData = {
        ...formData,
        avance: parseInt(formData.avance.toString()),
        clienteId: formData.clienteId || 'pending',
        tecnicoId: formData.tecnicoId || 'pending',
      };

      console.log('Submitting proyecto data:', proyectoData);

      if (editingProyecto) {
        await proyectoApiService.update(editingProyecto.id, proyectoData);
      } else {
        await proyectoApiService.create(proyectoData);
      }

      setShowNotification(true);
      setShowModal(false);
      setEditingProyecto(null);
      setFormData({
        nombre: '',
        descripcion: '',
        clienteId: '',
        tecnicoId: '',
        estado: 'PENDING',
        avance: 0,
        fechaInicio: '',
        fechaFin: '',
      });
      fetchProyectos();
    } catch (error) {
      console.error('Error saving proyecto:', error);
      alert('Error al guardar el proyecto. Por favor, intenta nuevamente.');
    }
  };

  const handleEdit = (proyecto: Proyecto) => {
    setEditingProyecto(proyecto);
    setFormData({
      nombre: proyecto.nombre,
      descripcion: proyecto.descripcion,
      clienteId: proyecto.clienteId,
      tecnicoId: proyecto.tecnicoId,
      estado: proyecto.estado,
      avance: proyecto.avance,
      fechaInicio: proyecto.fechaInicio,
      fechaFin: proyecto.fechaFin || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este proyecto?')) return;

    try {
      await proyectoApiService.delete(id);
      fetchProyectos();
    } catch (error) {
      console.error('Error deleting proyecto:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getEstadoLabel = (estado: string) => {
    switch (estado) {
      case 'COMPLETED':
        return 'Completado';
      case 'IN_PROGRESS':
        return 'En Progreso';
      case 'PENDING':
        return 'Pendiente';
      case 'CANCELLED':
        return 'Cancelado';
      default:
        return estado;
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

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
                Gestión de Proyectos
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Administra los proyectos de la plataforma
              </p>
            </div>
            <Button onClick={() => setShowModal(true)}>
              + Nuevo Proyecto
            </Button>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proyectos.map((proyecto) => (
              <div key={proyecto.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {proyecto.nombre}
                  </h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${getEstadoColor(proyecto.estado)}`}>
                    {getEstadoLabel(proyecto.estado)}
                  </span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                  {proyecto.descripcion}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Cliente ID:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {proyecto.clienteId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Técnico ID:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {proyecto.tecnicoId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Avance:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {proyecto.avance}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Fecha Inicio:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {new Date(proyecto.fechaInicio).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${proyecto.avance}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(proyecto)}
                    className="flex-1"
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(proyecto.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {proyectos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay proyectos registrados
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
              {editingProyecto ? 'Editar Proyecto' : 'Nuevo Proyecto'}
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
                  Cliente ID (opcional)
                </label>
                <input
                  name="clienteId"
                  type="text"
                  value={formData.clienteId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Técnico ID (opcional)
                </label>
                <input
                  name="tecnicoId"
                  type="text"
                  value={formData.tecnicoId}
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
                  <option value="PENDING">Pendiente</option>
                  <option value="IN_PROGRESS">En Progreso</option>
                  <option value="COMPLETED">Completado</option>
                  <option value="CANCELLED">Cancelado</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Avance (%)
                </label>
                <input
                  name="avance"
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={formData.avance}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Fecha Inicio
                </label>
                <input
                  name="fechaInicio"
                  type="date"
                  required
                  value={formData.fechaInicio}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Fecha Fin (opcional)
                </label>
                <input
                  name="fechaFin"
                  type="date"
                  value={formData.fechaFin}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div className="flex space-x-2">
                <Button type="submit" className="flex-1">
                  {editingProyecto ? 'Actualizar' : 'Crear'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowModal(false);
                    setEditingProyecto(null);
                    setFormData({
                      nombre: '',
                      descripcion: '',
                      clienteId: '',
                      tecnicoId: '',
                      estado: 'PENDING',
                      avance: 0,
                      fechaInicio: '',
                      fechaFin: '',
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
