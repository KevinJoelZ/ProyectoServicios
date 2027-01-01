# API Documentation - TechServices

## Base URL

```
http://localhost:3000
```

## Authentication

La mayoría de los endpoints requieren autenticación JWT. Incluye el token en el header:

```
Authorization: Bearer <token>
```

## Endpoints

### Autenticación

#### POST /auth/register
Registra un nuevo usuario.

**Body:**
```json
{
  "nombres": "string",
  "apellidos": "string",
  "email": "string",
  "contrasena": "string",
  "telefono": "string (opcional)",
  "rol": "CLIENT | TECHNICIAN | ADMIN (opcional)"
}
```

#### POST /auth/login
Inicia sesión.

**Body:**
```json
{
  "email": "string",
  "contrasena": "string"
}
```

#### POST /auth/refresh
Refresca el access token.

**Body:**
```json
{
  "refreshToken": "string"
}
```

### Servicios

#### GET /servicios
Obtiene todos los servicios (Admin/Supervisor).

#### POST /servicios
Crea un nuevo servicio (Admin).

**Body:**
```json
{
  "nombre": "string",
  "descripcion": "string",
  "precio": "number",
  "duracion": "string",
  "categoria": "string",
  "imagen": "string",
  "estado": "ACTIVE | INACTIVE"
}
```

#### GET /servicios/:id
Obtiene un servicio por ID.

#### PUT /servicios/:id
Actualiza un servicio (Admin).

#### DELETE /servicios/:id
Elimina un servicio (Admin).

### Clientes

#### GET /clientes
Obtiene todos los clientes (Admin/Supervisor).

#### POST /clientes
Crea un nuevo cliente (Admin).

**Body:**
```json
{
  "usuarioId": "string",
  "direccion": "string",
  "ciudad": "string",
  "pais": "string"
}
```

#### GET /clientes/:id
Obtiene un cliente por ID.

#### PUT /clientes/:id
Actualiza un cliente (Admin).

#### DELETE /clientes/:id
Elimina un cliente (Admin).

### Técnicos

#### GET /tecnicos
Obtiene todos los técnicos (Admin/Supervisor).

#### GET /tecnicos/available
Obtiene técnicos disponibles.

#### POST /tecnicos
Crea un nuevo técnico (Admin).

**Body:**
```json
{
  "usuarioId": "string",
  "especialidad": "string",
  "experiencia": "string",
  "disponible": "boolean"
}
```

#### GET /tecnicos/:id
Obtiene un técnico por ID.

#### PUT /tecnicos/:id
Actualiza un técnico (Admin).

#### DELETE /tecnicos/:id
Elimina un técnico (Admin).

### Proyectos

#### GET /proyectos
Obtiene todos los proyectos (Admin/Supervisor).

#### POST /proyectos
Crea un nuevo proyecto (Admin).

**Body:**
```json
{
  "clienteId": "string",
  "tecnicoId": "string",
  "servicioId": "string",
  "estado": "PENDING | IN_PROGRESS | COMPLETED | CANCELLED | ON_HOLD",
  "avance": "number",
  "cronograma": "object",
  "comentarios": "string"
}
```

#### GET /proyectos/:id
Obtiene un proyecto por ID.

#### GET /proyectos/cliente/:clienteId
Obtiene proyectos por cliente.

#### GET /proyectos/tecnico/:tecnicoId
Obtiene proyectos por técnico.

#### PUT /proyectos/:id
Actualiza un proyecto (Admin).

#### PUT /proyectos/:id/progress
Actualiza el progreso de un proyecto.

**Body:**
```json
{
  "avance": "number"
}
```

#### DELETE /proyectos/:id
Elimina un proyecto (Admin).

### Pagos

#### GET /pagos
Obtiene todos los pagos (Admin/Supervisor).

#### POST /pagos
Crea un nuevo pago (Admin).

**Body:**
```json
{
  "proyectoId": "string",
  "monto": "number",
  "estado": "PENDING | COMPLETED | CANCELLED | REFUNDED",
  "fechaPago": "date",
  "metodoPago": "string"
}
```

#### GET /pagos/:id
Obtiene un pago por ID.

#### GET /pagos/proyecto/:proyectoId
Obtiene pagos por proyecto.

#### PUT /pagos/:id
Actualiza un pago (Admin).

#### PUT /pagos/:id/paid
Marca un pago como completado (Admin).

#### DELETE /pagos/:id
Elimina un pago (Admin).

### Documentos

#### GET /documentos
Obtiene todos los documentos (Admin/Supervisor).

#### POST /documentos/upload
Sube un nuevo documento (Admin/Technician).

**Body:** FormData con archivo 'file' y metadata.

#### GET /documentos/:id
Obtiene un documento por ID.

#### GET /documentos/proyecto/:proyectoId
Obtiene documentos por proyecto.

#### DELETE /documentos/:id
Elimina un documento (Admin).

## Códigos de Estado

- `200 OK`: Solicitud exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Solicitud inválida
- `401 Unauthorized`: No autenticado
- `403 Forbidden`: Sin permisos
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

## Rate Limiting

- Límite: 10 solicitudes por minuto por IP
- Exceder el límite resultará en código 429

## Documentación Interactiva

Visita `http://localhost:3000/api` para la documentación interactiva de Swagger.
