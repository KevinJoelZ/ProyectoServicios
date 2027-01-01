'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import Link from 'next/link';

interface FAQ {
  id: string;
  pregunta: string;
  respuesta: string;
  categoria: string;
}

interface HelpArticle {
  id: string;
  titulo: string;
  contenido: string;
  contenidoCompleto?: string;
  categoria: string;
}

export default function HelpPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [expandedArticles, setExpandedArticles] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Todos', 'Cuenta', 'Servicios', 'Pagos', 'Proyectos', 'Técnicos'];

  const faqs: FAQ[] = [
    {
      id: '1',
      pregunta: '¿Cómo creo una cuenta?',
      respuesta: 'Para crear una cuenta, haz clic en el botón "Registrarse" en la página principal, completa el formulario con tus datos personales y selecciona el rol que deseas (Cliente o Técnico).',
      categoria: 'Cuenta',
    },
    {
      id: '2',
      pregunta: '¿Cómo restablezco mi contraseña?',
      respuesta: 'En la página de inicio de sesión, haz clic en "¿Olvidaste tu contraseña?" y sigue las instrucciones enviadas a tu correo electrónico para restablecerla.',
      categoria: 'Cuenta',
    },
    {
      id: '3',
      pregunta: '¿Cómo solicito un servicio?',
      respuesta: 'Una vez registrado, navega a la sección de Servicios, selecciona el servicio que necesitas y completa el formulario de solicitud. Un técnico asignado se pondrá en contacto contigo.',
      categoria: 'Servicios',
    },
    {
      id: '4',
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta: 'Aceptamos transferencias bancarias, efectivo, tarjetas de crédito/débito y cheques. Puedes seleccionar tu método preferido al realizar el pago.',
      categoria: 'Pagos',
    },
    {
      id: '5',
      pregunta: '¿Cómo puedo ver el estado de mi proyecto?',
      respuesta: 'En el Dashboard, puedes ver todos tus proyectos activos. Haz clic en un proyecto para ver detalles como el progreso, comentarios del técnico y documentos relacionados.',
      categoria: 'Proyectos',
    },
    {
      id: '6',
      pregunta: '¿Puedo cambiar mi técnico asignado?',
      respuesta: 'Sí, puedes solicitar un cambio de técnico contactando a soporte. Evaluaremos tu solicitud y asignaremos un nuevo técnico si es necesario.',
      categoria: 'Técnicos',
    },
    {
      id: '7',
      pregunta: '¿Cómo contacto a soporte técnico?',
      respuesta: 'Puedes contactarnos a través del formulario de contacto, por email a contacto@serviciosdigitaleszapata.com, o por teléfono al +593 99 123 4567.',
      categoria: 'Servicios',
    },
    {
      id: '8',
      pregunta: '¿Qué garantías ofrecen los servicios?',
      respuesta: 'Todos nuestros servicios incluyen garantía de satisfacción. Si no estás conforme con el resultado, trabajaremos contigo hasta resolver el problema.',
      categoria: 'Servicios',
    },
  ];

  const articles: HelpArticle[] = [
    {
      id: '1',
      titulo: 'Guía de Inicio Rápido',
      contenido: 'Aprende a configurar tu cuenta, navegar por la plataforma y realizar tus primeras solicitudes de servicios en minutos.',
      contenidoCompleto: '1. Regístrate en la plataforma seleccionando tu rol (Cliente o Técnico). 2. Completa tu perfil con información personal y de contacto. 3. Navega por el menú principal para acceder a diferentes secciones. 4. Explora los servicios disponibles y solicita los que necesites. 5. Configura tus preferencias de notificación y privacidad. 6. Familiarízate con el dashboard y sus funcionalidades principales.',
      categoria: 'Cuenta',
    },
    {
      id: '2',
      titulo: 'Gestión de Proyectos',
      contenido: 'Descubre cómo monitorear el progreso de tus proyectos, comunicarte con técnicos y subir documentos.',
      contenidoCompleto: '1. Accede a la sección Proyectos desde el dashboard. 2. Visualiza el estado actual de cada proyecto con indicadores de progreso. 3. Comunícate directamente con técnicos asignados mediante mensajes. 4. Sube documentos relevantes como requerimientos o evidencias. 5. Revisa comentarios y actualizaciones del técnico. 6. Acepta o solicita cambios en los deliverables. 7. Descarga facturas y recibos relacionados con el proyecto.',
      categoria: 'Proyectos',
    },
    {
      id: '3',
      titulo: 'Proceso de Pagos',
      contenido: 'Entiende cómo funcionan los pagos, cómo generar facturas y los métodos de pago disponibles.',
      contenidoCompleto: '1. Revisa los costos estimados antes de solicitar un servicio. 2. Selecciona tu método de pago preferido al momento de pagar. 3. Métodos disponibles: transferencia bancaria, efectivo, tarjetas, cheques. 4. Las facturas se generan automáticamente al completar el pago. 5. Puedes descargar todas tus facturas desde la sección Pagos. 6. Recibe notificaciones cuando un pago es procesado. 7. Para devoluciones, contacta a soporte dentro de 30 días.',
      categoria: 'Pagos',
    },
    {
      id: '4',
      titulo: 'Seguridad de Datos',
      contenido: 'Conoce las medidas de seguridad que implementamos para proteger tu información personal y de proyectos.',
      contenidoCompleto: '1. Toda la información se transmite mediante encriptación SSL. 2. Implementamos autenticación de dos factores (2FA) opcional. 3. Tus contraseñas se almacenan con hash bcrypt seguro. 4. Realizamos auditorías de seguridad regulares. 5. Cumplimos con normativas de protección de datos. 6. No compartimos tu información con terceros sin consentimiento. 7. Puedes solicitar eliminación de tus datos en cualquier momento.',
      categoria: 'Cuenta',
    },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'Todos' || faq.categoria === selectedCategory;
    const matchesSearch = faq.pregunta.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.respuesta.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredArticles = selectedCategory === 'Todos' 
    ? articles 
    : articles.filter(article => article.categoria === selectedCategory);

  const toggleArticleExpand = (articleId: string) => {
    setExpandedArticles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 pt-32 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              Centro de Ayuda
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Encuentra respuestas a tus preguntas y guías para usar la plataforma
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto mb-8">
            <input
              type="text"
              placeholder="Buscar en el centro de ayuda..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-black text-zinc-900 dark:text-zinc-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Help Articles */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
              Guías y Tutoriales
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <div key={article.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-2xl">
                      📖
                    </div>
                    <div className="flex-1">
                      <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                        {article.categoria}
                      </span>
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mt-1 mb-2 text-center">
                        {article.titulo}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 text-justify">
                        {expandedArticles.has(article.id) && article.contenidoCompleto 
                          ? article.contenidoCompleto 
                          : article.contenido}
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => toggleArticleExpand(article.id)}
                      >
                        {expandedArticles.has(article.id) ? 'Leer menos' : 'Leer artículo'}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
              Preguntas Frecuentes
            </h2>
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div key={faq.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <span className="font-medium text-zinc-900 dark:text-zinc-50">
                      {faq.pregunta}
                    </span>
                    <span className={`text-zinc-500 dark:text-zinc-400 transition-transform ${
                      expandedFAQ === faq.id ? 'rotate-180' : ''
                    }`}>
                      ▼
                    </span>
                  </button>
                  {expandedFAQ === faq.id && (
                    <div className="px-6 pb-4 pt-0">
                      <p className="text-zinc-600 dark:text-zinc-400 text-justify">
                        {faq.respuesta}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-zinc-500 dark:text-zinc-400">
                  No se encontraron resultados para tu búsqueda
                </p>
              </div>
            )}
          </div>

          {/* Contact Support */}
          <div className="mt-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              ¿No encontraste lo que buscabas?
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Nuestro equipo de soporte está disponible para ayudarte
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/contact">
                <Button>
                  Contactar Soporte
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="outline">
                  Visitar Blog
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
