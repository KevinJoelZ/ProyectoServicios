import axios from 'axios';
import { API_URL } from './api';

export interface DashboardStats {
  totalClientes: number;
  totalServicios: number;
  proyectosActivos: number;
  ingresos: number;
  tecnicosDisponibles: number;
  solicitudesPendientes: number;
  actividadReciente: Array<{
    tipo: string;
    id: string;
    mensaje: string;
    fecha: string;
  }>;
  clientes: number;
  servicios: number;
  proyectos: number;
  pagos: number;
  tecnicos: number;
  solicitudes: number;
}

export const dashboardService = {
  getStats: async (token: string): Promise<DashboardStats> => {
    try {
      const response = await axios.get(`${API_URL}/dashboard/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error al obtener estadísticas del dashboard:', error);
      throw new Error('Error al obtener estadísticas del dashboard');
    }
  },
};