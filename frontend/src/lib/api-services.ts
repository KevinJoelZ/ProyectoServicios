import { API_URL } from './api';

export const proyectoApiService = {
  create: async (proyectoData: any) => {
    const response = await fetch(`${API_URL}/public/proyectos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(proyectoData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al crear proyecto');
    }
    
    return response.json();
  },
  
  getAll: async () => {
    const response = await fetch(`${API_URL}/public/proyectos`);
    if (!response.ok) {
      throw new Error('Error al obtener proyectos');
    }
    return response.json();
  },
  
  getById: async (id: string) => {
    const response = await fetch(`${API_URL}/public/proyectos/${id}`);
    if (!response.ok) {
      throw new Error('Error al obtener proyecto');
    }
    return response.json();
  },
  
  update: async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/public/proyectos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al actualizar proyecto');
    }
    
    return response.json();
  },
  
  delete: async (id: string) => {
    const response = await fetch(`${API_URL}/public/proyectos/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Error al eliminar proyecto');
    }
    
    return response.json();
  }
};

export const clienteApiService = {
  create: async (clienteData: any) => {
    const response = await fetch(`${API_URL}/public/clientes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clienteData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al crear cliente');
    }
    
    return response.json();
  },
  
  getAll: async () => {
    const response = await fetch(`${API_URL}/public/clientes`);
    if (!response.ok) {
      throw new Error('Error al obtener clientes');
    }
    return response.json();
  },
  
  getById: async (id: string) => {
    const response = await fetch(`${API_URL}/public/clientes/${id}`);
    if (!response.ok) {
      throw new Error('Error al obtener cliente');
    }
    return response.json();
  },
  
  update: async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/public/clientes/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al actualizar cliente');
    }
    
    return response.json();
  },
  
  delete: async (id: string) => {
    const response = await fetch(`${API_URL}/public/clientes/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Error al eliminar cliente');
    }
    
    return response.json();
  }
};

export const servicioApiService = {
  create: async (servicioData: any) => {
    const response = await fetch(`${API_URL}/servicios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(servicioData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al crear servicio');
    }
    
    return response.json();
  },
  
  getAll: async () => {
    const response = await fetch(`${API_URL}/servicios`);
    if (!response.ok) {
      throw new Error('Error al obtener servicios');
    }
    return response.json();
  },
  
  getById: async (id: string) => {
    const response = await fetch(`${API_URL}/servicios/${id}`);
    if (!response.ok) {
      throw new Error('Error al obtener servicio');
    }
    return response.json();
  },
  
  update: async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/servicios/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al actualizar servicio');
    }
    
    return response.json();
  },
  
  delete: async (id: string) => {
    const response = await fetch(`${API_URL}/servicios/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Error al eliminar servicio');
    }
    
    return response.json();
  }
};

export const contactoApiService = {
  create: async (contactoData: any) => {
    const response = await fetch(`${API_URL}/public/contactos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactoData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al enviar mensaje');
    }
    
    return response.json();
  }
};

export const solicitudApiService = {
  create: async (solicitudData: any) => {
    const response = await fetch(`${API_URL}/public/solicitudes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(solicitudData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al enviar solicitud');
    }
    
    return response.json();
  }
};
