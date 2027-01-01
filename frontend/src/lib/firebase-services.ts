import { database } from './firebase';
import { ref, set, get, push, update, remove, onValue } from 'firebase/database';

// Generic CRUD operations
export const firebaseService = {
  // Create
  create: async (path: string, data: any) => {
    try {
      console.log(`Creating data at ${path}:`, data);
      const newRef = push(ref(database, path));
      const now = new Date();
      const dataWithId = { 
        ...data, 
        createdAt: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}Z`,
        updatedAt: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}Z`
      };
      await set(newRef, dataWithId);
      console.log(`Successfully created data with ID: ${newRef.key}`);
      return newRef.key;
    } catch (error) {
      console.error(`Error creating data at ${path}:`, error);
      throw new Error(`Failed to create data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Read all
  getAll: async (path: string) => {
    try {
      console.log(`Fetching all data from ${path}`);
      const snapshot = await get(ref(database, path));
      if (snapshot.exists()) {
        const data = snapshot.val();
        const result = Object.keys(data).map(key => ({ id: key, ...data[key] }));
        console.log(`Successfully fetched ${result.length} items from ${path}`);
        return result;
      }
      console.log(`No data found at ${path}`);
      return [];
    } catch (error) {
      console.error(`Error fetching data from ${path}:`, error);
      throw new Error(`Failed to fetch data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Read one
  getById: async (path: string, id: string) => {
    try {
      console.log(`Fetching data from ${path}/${id}`);
      const snapshot = await get(ref(database, `${path}/${id}`));
      if (snapshot.exists()) {
        const result = { id, ...snapshot.val() };
        console.log(`Successfully fetched data from ${path}/${id}`);
        return result;
      }
      console.log(`No data found at ${path}/${id}`);
      return null;
    } catch (error) {
      console.error(`Error fetching data from ${path}/${id}:`, error);
      throw new Error(`Failed to fetch data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Update
  update: async (path: string, id: string, data: any) => {
    try {
      console.log(`Updating data at ${path}/${id}:`, data);
      const now = new Date();
      const dataWithTimestamp = {
        ...data,
        updatedAt: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}Z`
      };
      await update(ref(database, `${path}/${id}`), dataWithTimestamp);
      console.log(`Successfully updated data at ${path}/${id}`);
    } catch (error) {
      console.error(`Error updating data at ${path}/${id}:`, error);
      throw new Error(`Failed to update data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Delete
  delete: async (path: string, id: string) => {
    try {
      console.log(`Deleting data at ${path}/${id}`);
      await remove(ref(database, `${path}/${id}`));
      console.log(`Successfully deleted data at ${path}/${id}`);
    } catch (error) {
      console.error(`Error deleting data at ${path}/${id}:`, error);
      throw new Error(`Failed to delete data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Real-time listener
  subscribe: (path: string, callback: (data: any[]) => void) => {
    try {
      console.log(`Subscribing to ${path}`);
      const dataRef = ref(database, path);
      const unsubscribe = onValue(dataRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          callback(Object.keys(data).map(key => ({ id: key, ...data[key] })));
        } else {
          callback([]);
        }
      });
      return unsubscribe;
    } catch (error) {
      console.error(`Error subscribing to ${path}:`, error);
      throw new Error(`Failed to subscribe: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
};

// Specific services
export const userService = {
  create: (userData: any) => firebaseService.create('usuarios', userData),
  getAll: () => firebaseService.getAll('usuarios'),
  getById: (id: string) => firebaseService.getById('usuarios', id),
  update: (id: string, data: any) => firebaseService.update('usuarios', id, data),
  delete: (id: string) => firebaseService.delete('usuarios', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('usuarios', callback)
};

export const clienteService = {
  create: (clienteData: any) => firebaseService.create('clientes', clienteData),
  getAll: () => firebaseService.getAll('clientes'),
  getById: (id: string) => firebaseService.getById('clientes', id),
  update: (id: string, data: any) => firebaseService.update('clientes', id, data),
  delete: (id: string) => firebaseService.delete('clientes', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('clientes', callback)
};

export const servicioService = {
  create: (servicioData: any) => firebaseService.create('servicios', servicioData),
  getAll: () => firebaseService.getAll('servicios'),
  getById: (id: string) => firebaseService.getById('servicios', id),
  update: (id: string, data: any) => firebaseService.update('servicios', id, data),
  delete: (id: string) => firebaseService.delete('servicios', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('servicios', callback)
};

export const tecnicoService = {
  create: (tecnicoData: any) => firebaseService.create('tecnicos', tecnicoData),
  getAll: () => firebaseService.getAll('tecnicos'),
  getById: (id: string) => firebaseService.getById('tecnicos', id),
  update: (id: string, data: any) => firebaseService.update('tecnicos', id, data),
  delete: (id: string) => firebaseService.delete('tecnicos', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('tecnicos', callback)
};

export const proyectoService = {
  create: (proyectoData: any) => firebaseService.create('proyectos', proyectoData),
  getAll: () => firebaseService.getAll('proyectos'),
  getById: (id: string) => firebaseService.getById('proyectos', id),
  update: (id: string, data: any) => firebaseService.update('proyectos', id, data),
  delete: (id: string) => firebaseService.delete('proyectos', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('proyectos', callback)
};

export const solicitudService = {
  create: (solicitudData: any) => firebaseService.create('solicitudes', solicitudData),
  getAll: () => firebaseService.getAll('solicitudes'),
  getById: (id: string) => firebaseService.getById('solicitudes', id),
  update: (id: string, data: any) => firebaseService.update('solicitudes', id, data),
  delete: (id: string) => firebaseService.delete('solicitudes', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('solicitudes', callback)
};

export const contactoService = {
  create: (contactoData: any) => firebaseService.create('contactos', contactoData),
  getAll: () => firebaseService.getAll('contactos'),
  getById: (id: string) => firebaseService.getById('contactos', id),
  update: (id: string, data: any) => firebaseService.update('contactos', id, data),
  delete: (id: string) => firebaseService.delete('contactos', id),
  subscribe: (callback: (data: any[]) => void) => firebaseService.subscribe('contactos', callback)
};

export const dashboardService = {
  // Subscribe to all collections for real-time dashboard updates
  subscribeToAll: (callback: (stats: any) => void) => {
    const unsubscribers: (() => void)[] = [];
    
    const collections = ['clientes', 'servicios', 'proyectos', 'pagos', 'tecnicos', 'solicitudes'];
    const data: Record<string, any[]> = {};
    
    collections.forEach(collection => {
      const unsubscribe = firebaseService.subscribe(collection, (items) => {
        data[collection] = items;
        
        // Calculate stats when all collections have data
        const allLoaded = collections.every(col => data[col] !== undefined);
        if (allLoaded) {
          const stats = {
            totalClientes: data.clientes?.length || 0,
            totalServicios: data.servicios?.length || 0,
            proyectosActivos: data.proyectos?.filter((p: any) => 
              p.estado === 'ACTIVE' || p.estado === 'IN_PROGRESS'
            ).length || 0,
            ingresos: data.pagos?.filter((p: any) => 
              p.estado === 'COMPLETED' || p.estado === 'COMPLETADO' || p.estado === 'PAID'
            ).reduce((sum: number, p: any) => sum + (parseFloat(p.monto) || 0), 0) || 0,
            tecnicosDisponibles: data.tecnicos?.filter((t: any) => 
              t.estado === 'ACTIVE' || t.estado === 'DISPONIBLE'
            ).length || 0,
            solicitudesPendientes: data.solicitudes?.filter((s: any) => 
              s.estado === 'PENDING' || s.estado === 'PENDIENTE'
            ).length || 0,
            actividadReciente: [
              ...(data.clientes || []).map((c: any) => ({ ...c, tipo: 'cliente' })),
              ...(data.servicios || []).map((s: any) => ({ ...s, tipo: 'servicio' })),
              ...(data.proyectos || []).map((p: any) => ({ ...p, tipo: 'proyecto' })),
              ...(data.pagos || []).map((p: any) => ({ ...p, tipo: 'pago' })),
              ...(data.solicitudes || []).map((s: any) => ({ ...s, tipo: 'solicitud' })),
            ]
            .sort((a: any, b: any) => 
              new Date(b.createdAt || b.updatedAt).getTime() - new Date(a.createdAt || a.updatedAt).getTime()
            )
            .slice(0, 10)
            .map((item: any) => ({
              tipo: item.tipo,
              id: item.id,
              mensaje: getDashboardActivityMessage(item),
              fecha: item.createdAt || item.updatedAt,
            })),
            clientes: data.clientes?.length || 0,
            servicios: data.servicios?.length || 0,
            proyectos: data.proyectos?.length || 0,
            pagos: data.pagos?.length || 0,
            tecnicos: data.tecnicos?.length || 0,
            solicitudes: data.solicitudes?.length || 0,
          };
          
          callback(stats);
        }
      });
      
      unsubscribers.push(unsubscribe);
    });
    
    // Return a function to unsubscribe from all listeners
    return () => {
      unsubscribers.forEach(unsubscribe => unsubscribe());
    };
  },
};

function getDashboardActivityMessage(item: any): string {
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
