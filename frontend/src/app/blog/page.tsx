'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import Link from 'next/link';

interface BlogPost {
  id: string;
  titulo: string;
  contenido: string;
  contenidoCompleto?: string;
  autor: string;
  categoria: string;
  fechaPublicacion: string;
  imagen?: string;
}

export default function BlogPage() {
  const [expandedPosts, setExpandedPosts] = useState<Set<string>>(new Set());
  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: '1',
      titulo: '5 Tendencias Tecnológicas para 2024',
      contenido: 'Descubre las tecnologías que revolucionarán el próximo año, desde IA generativa hasta computación cuántica. En este artículo exploramos las innovaciones que están transformando el panorama tecnológico y cómo pueden impactar en tu negocio o carrera profesional.',
      contenidoCompleto: 'La inteligencia artificial generativa sigue siendo la tendencia más destacada, con herramientas como ChatGPT y Midjourney cambiando la forma en que trabajamos. La computación cuántica avanza con IBM y Google liderando la carrera. El edge computing permite procesar datos más cerca de su origen, reduciendo latencia. La realidad extendida (XR) combina VR, AR y MR para experiencias inmersivas. Por último, la ciberseguridad con IA se vuelve esencial contra amenazas avanzadas.',
      autor: 'Carlos Zapata',
      categoria: 'Tecnología',
      fechaPublicacion: '2024-01-15',
      imagen: '🤖',
    },
    {
      id: '2',
      titulo: 'Guía Completa de Seguridad Informática',
      contenido: 'Aprende a proteger tus datos y sistemas con las mejores prácticas de seguridad informática moderna. Esta guía cubre desde conceptos básicos hasta técnicas avanzadas de protección.',
      contenidoCompleto: 'Implementa autenticación multifactor (MFA) en todas tus cuentas. Mantén software actualizado y aplica parches regularmente. Usa contraseñas fuertes y únicas con un gestor de contraseñas. Realiza copias de seguridad automáticas y pruebas de recuperación. Educa a tu equipo sobre phishing y ataques de ingeniería social. Implementa cifrado de datos en reposo y en tránsito. Monitorea y audita access logs regularmente.',
      autor: 'María González',
      categoria: 'Seguridad',
      fechaPublicacion: '2024-01-10',
      imagen: '🔒',
    },
    {
      id: '3',
      titulo: 'Optimización de Rendimiento Web',
      contenido: 'Técnicas avanzadas para mejorar la velocidad y rendimiento de tus aplicaciones web. Optimiza el tiempo de carga y la experiencia del usuario.',
      contenidoCompleto: 'Implementa lazy loading para imágenes y componentes. Minifica y comprime CSS, JavaScript y HTML. Utiliza CDN para distribuir contenido globalmente. Optimiza imágenes con formatos modernos como WebP. Implementa caching HTTP con headers apropiados. Reduce peticiones HTTP combinando archivos. Usa code splitting para cargar solo lo necesario. Optimiza el critical rendering path.',
      autor: 'Juan Pérez',
      categoria: 'Desarrollo',
      fechaPublicacion: '2024-01-05',
      imagen: '⚡',
    },
    {
      id: '4',
      titulo: 'Cloud Computing: El Futuro de la Infraestructura',
      contenido: 'Todo lo que necesitas saber sobre computación en la nube y cómo puede beneficiar tu negocio. Descubre los modelos de servicio y estrategias de migración.',
      contenidoCompleto: 'IaaS ofrece infraestructura virtualizada como AWS EC2. PaaS proporciona plataformas para desarrollo como Google App Engine. SaaS entrega software como servicio como Salesforce. El serverless computing elimina la gestión de servidores. Implementa arquitecturas híbridas combinando nube y on-premise. Usa contenedores Docker y Kubernetes para portabilidad. Considera multi-cloud para evitar vendor lock-in.',
      autor: 'Ana Martínez',
      categoria: 'Cloud',
      fechaPublicacion: '2024-01-01',
      imagen: '☁️',
    },
    {
      id: '5',
      titulo: 'Inteligencia Artificial en los Negocios',
      contenido: 'Cómo implementar soluciones de IA para optimizar procesos y tomar mejores decisiones. Casos de uso reales y estrategias de implementación.',
      contenidoCompleto: 'Automatiza atención al cliente con chatbots inteligentes. Implementa análisis predictivo para ventas y demanda. Usa machine learning para detección de fraudes. Optimiza cadena de suministro con algoritmos de IA. Personaliza experiencias de usuario con recommendation systems. Automatiza procesos repetitivos con RPA. Implementa computer vision para control de calidad.',
      autor: 'Carlos Zapata',
      categoria: 'IA',
      fechaPublicacion: '2023-12-28',
      imagen: '🧠',
    },
    {
      id: '6',
      titulo: 'Desarrollo de Apps Móviles: React Native vs Flutter',
      contenido: 'Comparación detallada de los dos frameworks más populares para desarrollo móvil. Analiza pros, contras y cuál elegir para tu proyecto.',
      contenidoCompleto: 'React Native usa JavaScript/TypeScript con React. Flutter usa Dart con su propio framework de widgets. React Native tiene mejor ecosistema y comunidad. Flutter ofrece mejor rendimiento y hot reload. React Native es más fácil para desarrolladores web. Flutter tiene mejor UI consistente entre plataformas. React Native es ideal para apps con lógica compleja. Flutter es mejor para UIs altamente personalizadas.',
      autor: 'María González',
      categoria: 'Desarrollo',
      fechaPublicacion: '2023-12-20',
      imagen: '📱',
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const categories = ['Todos', 'Tecnología', 'Seguridad', 'Desarrollo', 'Cloud', 'IA'];

  const filteredPosts = selectedCategory === 'Todos' 
    ? posts 
    : posts.filter(post => post.categoria === selectedCategory);

  const toggleExpand = (postId: string) => {
    setExpandedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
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
              Blog Tecnológico
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Artículos, tutoriales y noticias sobre tecnología y desarrollo
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center mb-8">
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

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="text-5xl mb-4">{post.imagen}</div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {post.categoria}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {new Date(post.fechaPublicacion).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3 line-clamp-2 text-center">
                    {post.titulo}
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-4 text-justify">
                    {expandedPosts.has(post.id) && post.contenidoCompleto 
                      ? post.contenidoCompleto 
                      : post.contenido}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-500 dark:text-zinc-400">
                      Por {post.autor}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => toggleExpand(post.id)}
                    >
                      {expandedPosts.has(post.id) ? 'Leer menos' : 'Leer más'}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay artículos en esta categoría
              </p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
