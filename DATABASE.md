# Database Schema - TechServices

## Firebase Firestore Collections

### usuarios
Almacena información de usuarios del sistema.

```typescript
{
  id: string;
  nombres: string;
  apellidos: string;
  email: string;
  contrasena: string (hashed);
  telefono: string | null;
  rol: 'ADMIN' | 'CLIENT' | 'TECHNICIAN' | 'SUPERVISOR';
  estado: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  fechaCreacion: Date;
  updatedAt: Date;
}
```

### clientes
Información adicional de clientes.

```typescript
{
  id: string;
  usuarioId: string;
  direccion: string | null;
  ciudad: string | null;
  pais: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### tecnicos
Información adicional de técnicos.

```typescript
{
  id: string;
  usuarioId: string;
  especialidad: string | null;
  experiencia: string | null;
  disponible: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### servicios
Catálogo de servicios ofrecidos.

```typescript
{
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: string;
  categoria: string;
  imagen: string | null;
  estado: 'ACTIVE' | 'INACTIVE';
  createdAt: Date;
  updatedAt: Date;
}
```

### proyectos
Proyectos asignados a clientes y técnicos.

```typescript
{
  id: string;
  clienteId: string;
  tecnicoId: string;
  servicioId: string;
  estado: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'ON_HOLD';
  avance: number (0-100);
  cronograma: object;
  comentarios: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### pagos
Registro de pagos de proyectos.

```typescript
{
  id: string;
  proyectoId: string;
  monto: number;
  estado: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';
  fechaPago: Date;
  metodoPago: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### documentos
Archivos y documentos de proyectos.

```typescript
{
  id: string;
  nombre: string;
  url: string;
  tipo: string (MIME type);
  tamaño: number;
  proyectoId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
```

### solicitudes
Solicitudes de servicios de clientes.

```typescript
{
  id: string;
  clienteId: string;
  servicioId: string;
  estado: 'PENDING' | 'APPROVED' | 'REJECTED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  descripcion: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### notificaciones
Notificaciones del sistema.

```typescript
{
  id: string;
  usuarioId: string;
  titulo: string;
  mensaje: string;
  tipo: string;
  leida: boolean;
  createdAt: Date;
}
```

## Firebase Storage

### Buckets

- **documents**: Almacena documentos de proyectos
- **images**: Almacena imágenes de servicios y perfiles
- **invoices**: Almacena facturas generadas

## Índices

Los siguientes índices son recomendados para optimizar consultas:

### clientes
- usuarioId (single field)

### tecnicos
- usuarioId (single field)
- disponible (single field)

### proyectos
- clienteId (single field)
- tecnicoId (single field)
- estado (single field)

### pagos
- proyectoId (single field)
- estado (single field)

### documentos
- proyectoId (single field)

### solicitudes
- clienteId (single field)
- estado (single field)

### notificaciones
- usuarioId (single field)
- leida (single field)

## Reglas de Seguridad (Firestore Rules)

Las reglas de seguridad deben configurarse para:

1. **usuarios**: Solo lectura pública para email, escritura solo para el propio usuario o admin
2. **clientes**: Acceso restringido por usuarioId
3. **tecnicos**: Acceso restringido por usuarioId
4. **servicios**: Lectura pública, escritura solo admin
5. **proyectos**: Acceso según rol (cliente ve sus proyectos, técnico ve sus asignaciones)
6. **pagos**: Solo lectura/escritura admin
7. **documentos**: Acceso según proyecto asociado

## Relaciones

- usuarios → clientes (1:1)
- usuarios → tecnicos (1:1)
- clientes → proyectos (1:N)
- tecnicos → proyectos (1:N)
- servicios → proyectos (1:N)
- proyectos → pagos (1:N)
- proyectos → documentos (1:N)
- clientes → solicitudes (1:N)
- usuarios → notificaciones (1:N)
