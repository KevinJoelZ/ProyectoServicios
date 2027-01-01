'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SuccessNotification } from '@/components/success-notification';
import Link from 'next/link';
import { API_URL } from '@/lib/api';

interface Incidencia {
  id: string;
  titulo: string;
  descripcion: string;
  proyectoId: string;
  prioridad: string;
  estado: string;
  fechaCreacion: string;
  tecnicoId?: string;
}

export default function IncidenciasPage() {
  const router = useRouter();
  const [incidencias, setIncidencias] = useState<Incidencia[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingIncidencia, setEditingIncidencia] = useState<Incidencia | null>(null);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    proyectoId: '',
    prioridad: 'MEDIUM',
    tecnicoId: '',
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

    fetchIncidencias();
  }, [router]);

  const fetchIncidencias = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/incidencias`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setIncidencias(data);
      }
    } catch (error) {
      console.error('Error fetching incidencias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingIncidencia 
        ? `${API_URL}/incidencias/${editingIncidencia.id}`
        : `${API_URL}/incidencias`;
      
      const method = editingIncidencia ? 'PUT' : 'POST';
      console.log('Request:', method, url);
      console.log('FormData:', formData);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          estado: editingIncidencia ? editingIncidencia.estado : 'OPEN',
        }),
      });

      console.log('Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Success:', data);
        setShowNotification(true);
        setShowModal(false);
        setEditingIncidencia(null);
        setFormData({
          titulo: '',
          descripcion: '',
          proyectoId: '',
          prioridad: 'MEDIUM',
          tecnicoId: '',
        });
        fetchIncidencias();
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        console.error('Error response:', errorData);
        alert(`Error al crear incidencia: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      console.error('Error saving incidencia:', error);
      alert('Error de conexión al servidor');
    }
  };

  const handleEdit = (incidencia: Incidencia) => {
    setEditingIncidencia(incidencia);
    setFormData({
      titulo: incidencia.titulo,
      descripcion: incidencia.descripcion,
      proyectoId: incidencia.proyectoId,
      prioridad: incidencia.prioridad,
      tecnicoId: incidencia.tecnicoId || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta incidencia?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/incidencias/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchIncidencias();
      }
    } catch (error) {
      console.error('Error deleting incidencia:', error);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/incidencias/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ estado: newStatus }),
      });

      if (response.ok) {
        fetchIncidencias();
      }
    } catch (error) {
      console.error('Error updating incidencia status:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case 'HIGH':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'LOW':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getPrioridadLabel = (prioridad: string) => {
    switch (prioridad) {
      case 'HIGH':
        return 'Alta';
      case 'MEDIUM':
        return 'Media';
      case 'LOW':
        return 'Baja';
      default:
        return prioridad;
    }
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'OPEN':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'IN_PROGRESS':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'RESOLVED':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'CLOSED':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getEstadoLabel = (estado: string) => {
    switch (estado) {
      case 'OPEN':
        return 'Abierta';
      case 'IN_PROGRESS':
        return 'En Progreso';
      case 'RESOLVED':
        return 'Resuelta';
      case 'CLOSED':
        return 'Cerrada';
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
                Gestión de Incidencias
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Administra y resuelve incidencias de los proyectos
              </p>
            </div>
            <Button onClick={() => setShowModal(true)}>
              + Nueva Incidencia
            </Button>
          </div>

          {/* Incidents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {incidencias.map((incidencia) => (
              <div key={incidencia.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {incidencia.titulo}
                  </h3>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${getPrioridadColor(incidencia.prioridad)}`}>
                      {getPrioridadLabel(incidencia.prioridad)}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getEstadoColor(incidencia.estado)}`}>
                      {getEstadoLabel(incidencia.estado)}
                    </span>
                  </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                  {incidencia.descripcion}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Proyecto ID:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {incidencia.proyectoId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Fecha:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {new Date(incidencia.fechaCreacion).toLocaleDateString()}
                    </span>
                  </div>
                  {incidencia.tecnicoId && (
                    <div className="flex justify-between">
                      <span className="text-zinc-500 dark:text-zinc-500">Técnico ID:</span>
                      <span className="font-medium text-zinc-900 dark:text-zinc-50">
                        {incidencia.tecnicoId}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(incidencia)}
                    className="flex-1"
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(incidencia.id)}
                  >
                    Eliminar
                  </Button>
                </div>
                {incidencia.estado !== 'CLOSED' && (
                  <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
                    <select
                      value={incidencia.estado}
                      onChange={(e) => handleUpdateStatus(incidencia.id, e.target.value)}
                      className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 text-sm"
                    >
                      <option value="OPEN">Abierta</option>
                      <option value="IN_PROGRESS">En Progreso</option>
                      <option value="RESOLVED">Resuelta</option>
                      <option value="CLOSED">Cerrada</option>
                    </select>
                  </div>
                )}
              </div>
            ))}
          </div>

          {incidencias.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay incidencias registradas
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
              {editingIncidencia ? 'Editar Incidencia' : 'Nueva Incidencia'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Título
                </label>
                <input
                  name="titulo"
                  type="text"
                  required
                  value={formData.titulo}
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
                  Proyecto ID
                </label>
                <input
                  name="proyectoId"
                  type="text"
                  required
                  value={formData.proyectoId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Prioridad
                </label>
                <select
                  name="prioridad"
                  value={formData.prioridad}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                >
                  <option value="LOW">Baja</option>
                  <option value="MEDIUM">Media</option>
                  <option value="HIGH">Alta</option>
                </select>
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
              <div className="flex space-x-2">
                <Button type="submit" className="flex-1">
                  {editingIncidencia ? 'Actualizar' : 'Crear'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowModal(false);
                    setEditingIncidencia(null);
                    setFormData({
                      titulo: '',
                      descripcion: '',
                      proyectoId: '',
                      prioridad: 'MEDIUM',
                      tecnicoId: '',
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
