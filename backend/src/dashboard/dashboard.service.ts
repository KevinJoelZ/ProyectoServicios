import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class DashboardService {
  constructor(private firebaseService: FirebaseService) {}

  async getStats() {
    const db = this.firebaseService.getDatabase();
    
    try {
      // Obtener todos los datos en paralelo
      const [clientesSnapshot, serviciosSnapshot, proyectosSnapshot, pagosSnapshot, tecnicosSnapshot, solicitudesSnapshot] = await Promise.all([
        db.ref('clientes').once('value'),
        db.ref('servicios').once('value'),
        db.ref('proyectos').once('value'),
        db.ref('pagos').once('value'),
        db.ref('tecnicos').once('value'),
        db.ref('solicitudes').once('value'),
      ]);

      // Procesar clientes
      const clientes = clientesSnapshot.exists() 
        ? Object.keys(clientesSnapshot.val()).map(key => ({ id: key, ...clientesSnapshot.val()[key] }))
        : [];

      // Procesar servicios
      const servicios = serviciosSnapshot.exists()
        ? Object.keys(serviciosSnapshot.val()).map(key => ({ id: key, ...serviciosSnapshot.val()[key] }))
        : [];

      // Procesar proyectos
      const proyectos = proyectosSnapshot.exists()
        ? Object.keys(proyectosSnapshot.val()).map(key => ({ id: key, ...proyectosSnapshot.val()[key] }))
        : [];

      // Procesar pagos
      const pagos = pagosSnapshot.exists()
        ? Object.keys(pagosSnapshot.val()).map(key => ({ id: key, ...pagosSnapshot.val()[key] }))
        : [];

      // Procesar técnicos
      const tecnicos = tecnicosSnapshot.exists()
        ? Object.keys(tecnicosSnapshot.val()).map(key => ({ id: key, ...tecnicosSnapshot.val()[key] }))
        : [];

      // Procesar solicitudes
      const solicitudes = solicitudesSnapshot.exists()
        ? Object.keys(solicitudesSnapshot.val()).map(key => ({ id: key, ...solicitudesSnapshot.val()[key] }))
        : [];

      // Calcular estadísticas
      const totalClientes = clientes.length;
      const totalServicios = servicios.length;
      const proyectosActivos = proyectos.filter(p => p.estado === 'ACTIVE' || p.estado === 'IN_PROGRESS').length;
      const tecnicosDisponibles = tecnicos.filter(t => t.estado === 'ACTIVE' || t.estado === 'DISPONIBLE').length;
      const solicitudesPendientes = solicitudes.filter(s => s.estado === 'PENDING' || s.estado === 'PENDIENTE').length;

      // Calcular ingresos totales (pagos completados)
      const ingresos = pagos
        .filter(p => p.estado === 'COMPLETED' || p.estado === 'COMPLETADO' || p.estado === 'PAID')
        .reduce((sum, pago) => sum + (parseFloat(pago.monto) || 0), 0);

      // Actividad reciente (últimos 10 items de cualquier colección)
      const actividadReciente = [
        ...clientes.map(c => ({ ...c, tipo: 'cliente' })),
        ...servicios.map(s => ({ ...s, tipo: 'servicio' })),
        ...proyectos.map(p => ({ ...p, tipo: 'proyecto' })),
        ...pagos.map(p => ({ ...p, tipo: 'pago' })),
        ...solicitudes.map(s => ({ ...s, tipo: 'solicitud' })),
      ]
      .sort((a, b) => new Date(b.createdAt || b.updatedAt).getTime() - new Date(a.createdAt || a.updatedAt).getTime())
      .slice(0, 10)
      .map(item => ({
        tipo: item.tipo,
        id: item.id,
        mensaje: this.getActivityMessage(item),
        fecha: item.createdAt || item.updatedAt,
      }));

      return {
        totalClientes,
        totalServicios,
        proyectosActivos,
        ingresos,
        tecnicosDisponibles,
        solicitudesPendientes,
        actividadReciente,
        clientes: clientes.length,
        servicios: servicios.length,
        proyectos: proyectos.length,
        pagos: pagos.length,
        tecnicos: tecnicos.length,
        solicitudes: solicitudes.length,
      };
    } catch (error) {
      console.error('Error al obtener estadísticas del dashboard:', error);
      throw new Error('Error al obtener estadísticas del dashboard');
    }
  }

  private getActivityMessage(item: any): string {
    switch (item.tipo) {
      case 'cliente':
        return `Nuevo cliente registrado: ${item.nombres} ${item.apellidos}`;
      case 'servicio':
        return `Servicio creado: ${item.nombre}`;
      case 'proyecto':
        return `Proyecto ${item.estado}: ${item.nombre || item.id}`;
      case 'pago':
        return `Pago ${item.estado}: $${item.monto}`;
      case 'solicitud':
        return `Solicitud ${item.estado}: ${item.asunto || item.id}`;
      default:
        return 'Actividad registrada';
    }
  }
}