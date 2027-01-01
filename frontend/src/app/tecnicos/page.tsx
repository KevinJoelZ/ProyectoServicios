'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SuccessNotification } from '@/components/success-notification';
import Link from 'next/link';
import { tecnicoService } from '@/lib/firebase-services';

interface Tecnico {
  id: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  especialidad: string;
  estado: string;
}

export default function TecnicosPage() {
  const router = useRouter();
  const [tecnicos, setTecnicos] = useState<Tecnico[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTecnico, setEditingTecnico] = useState<Tecnico | null>(null);
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    email: '',
    telefono: '',
    especialidad: '',
    estado: 'ACTIVE',
  });
  const [submitting, setSubmitting] = useState(false);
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

    fetchTecnicos();
  }, [router]);

  const fetchTecnicos = async () => {
    try {
      const data = await tecnicoService.getAll();
      setTecnicos(data);
    } catch (error) {
      console.error('Error fetching tecnicos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTecnico) {
        await tecnicoService.update(editingTecnico.id, formData);
      } else {
        await tecnicoService.create(formData);
      }

      setShowNotification(true);
      setShowModal(false);
      setEditingTecnico(null);
      setFormData({
        nombres: '',
        apellidos: '',
        email: '',
        telefono: '',
        especialidad: '',
        estado: 'ACTIVE',
      });
      fetchTecnicos();
    } catch (error) {
      console.error('Error saving tecnico:', error);
      alert('Error al guardar el técnico. Por favor, intenta nuevamente.');
    }
  };

  const handleEdit = (tecnico: Tecnico) => {
    setEditingTecnico(tecnico);
    setFormData({
      nombres: tecnico.nombres,
      apellidos: tecnico.apellidos,
      email: tecnico.email,
      telefono: tecnico.telefono,
      especialidad: tecnico.especialidad,
      estado: tecnico.estado,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este técnico?')) return;

    try {
      await tecnicoService.delete(id);
      fetchTecnicos();
    } catch (error) {
      console.error('Error deleting tecnico:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
                Gestión de Técnicos
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Administra los técnicos de la plataforma
              </p>
            </div>
            <Button onClick={() => setShowModal(true)}>
              + Nuevo Técnico
            </Button>
          </div>

          {/* Technicians Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tecnicos.map((tecnico) => (
              <div key={tecnico.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {tecnico.nombres} {tecnico.apellidos}
                  </h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    tecnico.estado === 'ACTIVE' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {tecnico.estado === 'ACTIVE' ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Email:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {tecnico.email}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Teléfono:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {tecnico.telefono}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Especialidad:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {tecnico.especialidad}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(tecnico)}
                    className="flex-1"
                  >
                    Editar
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(tecnico.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {tecnicos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay técnicos registrados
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
              {editingTecnico ? 'Editar Técnico' : 'Nuevo Técnico'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    Nombres
                  </label>
                  <input
                    name="nombres"
                    type="text"
                    required
                    value={formData.nombres}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                    Apellidos
                  </label>
                  <input
                    name="apellidos"
                    type="text"
                    required
                    value={formData.apellidos}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Teléfono
                </label>
                <input
                  name="telefono"
                  type="tel"
                  required
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Especialidad
                </label>
                <input
                  name="especialidad"
                  type="text"
                  required
                  value={formData.especialidad}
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
                  {editingTecnico ? 'Actualizar' : 'Crear'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowModal(false);
                    setEditingTecnico(null);
                    setFormData({
                      nombres: '',
                      apellidos: '',
                      email: '',
                      telefono: '',
                      especialidad: '',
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
