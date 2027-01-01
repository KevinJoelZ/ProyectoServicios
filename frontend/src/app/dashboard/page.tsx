'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useEffect, useState } from "react";
import { dashboardService as apiDashboardService, DashboardStats } from "@/lib/dashboard-service";
import { dashboardService as firebaseDashboardService } from "@/lib/firebase-services";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    // Verificar autenticación al cargar
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (!token || !userStr) {
      window.location.href = '/login';
      return;
    }

    try {
      const user = JSON.parse(userStr);
      if (user.rol !== 'ADMIN') {
        window.location.href = '/';
        return;
      }
      setIsAuthenticated(true);
      setUserRole(user.rol);
    } catch (e) {
      window.location.href = '/login';
      return;
    }

    let mounted = true;
    
    // Configurar suscripción en tiempo real a Firebase
    const unsubscribe = firebaseDashboardService.subscribeToAll((firebaseStats) => {
      if (mounted) {
        setStats(firebaseStats as DashboardStats);
        setLoading(false);
        setError(null);
      }
    });

    // También intentar cargar desde la API del backend como respaldo
    const fetchStatsFromAPI = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const data = await apiDashboardService.getStats(token);
          if (mounted && !stats) { // Solo usar API si no hay datos de Firebase
            setStats(data);
            setLoading(false);
          }
        }
      } catch (err) {
        console.log('API no disponible, usando Firebase directo');
      }
    };

    fetchStatsFromAPI();
    
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-EC', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-EC', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getActivityColor = (tipo: string) => {
    switch (tipo) {
      case 'cliente':
        return 'bg-green-600';
      case 'servicio':
        return 'bg-blue-600';
      case 'proyecto':
        return 'bg-purple-600';
      case 'pago':
        return 'bg-yellow-600';
      case 'solicitud':
        return 'bg-red-600';
      default:
        return 'bg-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 flex flex-col">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-zinc-600 dark:text-zinc-400">Cargando estadísticas...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 flex flex-col">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-red-600 dark:text-red-400">{error}</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 flex flex-col">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Total Clientes
              </CardTitle>
              <div className="text-2xl">👥</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {stats?.totalClientes || 0}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Total registrado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Total Servicios
              </CardTitle>
              <div className="text-2xl">🔧</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {stats?.totalServicios || 0}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Total disponible
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Proyectos Activos
              </CardTitle>
              <div className="text-2xl">📊</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {stats?.proyectosActivos || 0}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                En progreso
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Ingresos
              </CardTitle>
              <div className="text-2xl">💰</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {formatCurrency(stats?.ingresos || 0)}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Total recaudado
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Técnicos Disponibles
              </CardTitle>
              <div className="text-2xl">👨‍💻</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {stats?.tecnicosDisponibles || 0}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Listos para trabajar
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Solicitudes Pendientes
              </CardTitle>
              <div className="text-2xl">�</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {stats?.solicitudesPendientes || 0}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Por atender
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Total Pagos
              </CardTitle>
              <div className="text-2xl">💳</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {stats?.pagos || 0}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                Registrados
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Ingresos Mensuales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-zinc-400 dark:text-zinc-600">
                <p>Gráfico de ingresos (pendiente de implementación)</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribución de Servicios</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-zinc-400 dark:text-zinc-600">
                <p>Gráfico de distribución (pendiente de implementación)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="space-y-4 min-w-[600px]">
              {stats?.actividadReciente && stats.actividadReciente.length > 0 ? (
                stats.actividadReciente.map((actividad, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${getActivityColor(actividad.tipo)}`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-zinc-900 dark:text-zinc-50">
                        {actividad.mensaje}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        {formatDate(actividad.fecha)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    No hay actividad reciente
                  </p>
                </div>
              )}
            </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
