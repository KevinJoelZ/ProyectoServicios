'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SuccessNotification } from '@/components/success-notification';
import Link from 'next/link';
import { API_URL } from '@/lib/api';

interface Documento {
  id: string;
  nombre: string;
  tipo: string;
  proyectoId: string;
  url: string;
  fechaSubida: string;
}

export default function DocumentosPage() {
  const router = useRouter();
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [viewModal, setViewModal] = useState(false);
  const [viewingDocumento, setViewingDocumento] = useState<Documento | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    tipo: '',
    proyectoId: '',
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

    fetchDocumentos();
  }, [router]);

  const fetchDocumentos = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/documentos`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDocumentos(data);
      }
    } catch (error) {
      console.error('Error fetching documentos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setFormData({
        ...formData,
        nombre: file.name,
        tipo: file.type || 'application/octet-stream',
      });
    }
  };

  const handleView = (documento: Documento) => {
    setViewingDocumento(documento);
    setViewModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert('Por favor selecciona un archivo');
      return;
    }

    setUploading(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', selectedFile);
      formDataUpload.append('nombre', formData.nombre);
      formDataUpload.append('tipo', formData.tipo);
      formDataUpload.append('proyectoId', formData.proyectoId);

      console.log('Uploading document:', formData);

      const response = await fetch(`${API_URL}/documentos/upload`, {
        method: 'POST',
        body: formDataUpload,
      });

      console.log('Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Success:', data);
        setShowNotification(true);
        setShowModal(false);
        setSelectedFile(null);
        setFormData({
          nombre: '',
          tipo: '',
          proyectoId: '',
        });
        fetchDocumentos();
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        console.error('Error response:', errorData);
        alert(`Error al subir documento: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      console.error('Error uploading documento:', error);
      alert('Error de conexión al servidor');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este documento?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/documentos/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchDocumentos();
      }
    } catch (error) {
      console.error('Error deleting documento:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo.toLowerCase()) {
      case 'pdf':
        return '📄';
      case 'image':
      case 'jpg':
      case 'png':
      case 'jpeg':
        return '🖼️';
      case 'doc':
      case 'docx':
        return '📝';
      case 'xls':
      case 'xlsx':
        return '📊';
      default:
        return '📁';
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
                Gestión de Documentos
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Administra los documentos de los proyectos
              </p>
            </div>
            <Button onClick={() => setShowModal(true)}>
              + Subir Documento
            </Button>
          </div>

          {/* Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documentos.map((documento) => (
              <div key={documento.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                <div className="flex items-start mb-4">
                  <div className="text-4xl mr-4">{getTipoIcon(documento.tipo)}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {documento.nombre}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {documento.tipo}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Proyecto ID:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {documento.proyectoId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-500">Fecha:</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {new Date(documento.fechaSubida).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleView(documento)}
                    className="flex-1"
                  >
                    Ver
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(documento.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {documentos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay documentos registrados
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
              Subir Documento
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Archivo
                </label>
                <input
                  type="file"
                  required
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-black text-zinc-900 dark:text-zinc-50"
                />
              </div>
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
              <div className="flex space-x-2">
                <Button type="submit" className="flex-1" disabled={uploading}>
                  {uploading ? 'Subiendo...' : 'Subir'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowModal(false);
                    setSelectedFile(null);
                    setFormData({
                      nombre: '',
                      tipo: '',
                      proyectoId: '',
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

      {/* View Modal */}
      {viewModal && viewingDocumento && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto mx-4 sm:mx-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                {viewingDocumento.nombre}
              </h2>
              <Button
                variant="outline"
                onClick={() => setViewModal(false)}
              >
                Cerrar
              </Button>
            </div>
            <div className="flex justify-center">
              {viewingDocumento.tipo.startsWith('image/') ? (
                <img
                  src={viewingDocumento.url}
                  alt={viewingDocumento.nombre}
                  className="max-w-full max-h-[70vh] object-contain"
                />
              ) : viewingDocumento.tipo === 'application/pdf' ? (
                <iframe
                  src={viewingDocumento.url}
                  className="w-full h-[70vh]"
                  title={viewingDocumento.nombre}
                />
              ) : viewingDocumento.tipo.startsWith('video/') ? (
                <video
                  src={viewingDocumento.url}
                  controls
                  className="max-w-full max-h-[70vh]"
                />
              ) : viewingDocumento.tipo.startsWith('audio/') ? (
                <audio
                  src={viewingDocumento.url}
                  controls
                  className="w-full"
                />
              ) : viewingDocumento.tipo.includes('wordprocessingml') ||
                 viewingDocumento.tipo.includes('msword') ||
                 viewingDocumento.tipo.includes('officedocument') ||
                 viewingDocumento.tipo.includes('spreadsheet') ||
                 viewingDocumento.tipo.includes('presentation') ? (
                <div className="text-center py-12">
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                    Este archivo requiere un visor externo
                  </p>
                  <Button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = viewingDocumento.url;
                      link.download = viewingDocumento.nombre;
                      link.click();
                    }}
                  >
                    Descargar
                  </Button>
                </div>
              ) : viewingDocumento.tipo.startsWith('text/') || 
                 viewingDocumento.tipo.includes('javascript') ||
                 viewingDocumento.tipo.includes('json') ||
                 viewingDocumento.tipo.includes('xml') ||
                 viewingDocumento.tipo.includes('html') ||
                 viewingDocumento.tipo.includes('css') ? (
                <div className="w-full max-h-[70vh] overflow-auto">
                  <pre className="text-sm text-zinc-900 dark:text-zinc-50 whitespace-pre-wrap bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                    {(() => {
                      try {
                        return decodeURIComponent(escape(atob(viewingDocumento.url.split(',')[1])));
                      } catch {
                        return atob(viewingDocumento.url.split(',')[1]);
                      }
                    })()}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                    Este tipo de archivo no se puede previsualizar
                  </p>
                  <Button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = viewingDocumento.url;
                      link.download = viewingDocumento.nombre;
                      link.click();
                    }}
                  >
                    Descargar
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
