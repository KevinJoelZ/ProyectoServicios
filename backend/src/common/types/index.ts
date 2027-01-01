export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT',
  TECHNICIAN = 'TECHNICIAN',
  SUPERVISOR = 'SUPERVISOR',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export enum ServiceStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum ProjectStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ON_HOLD = 'ON_HOLD',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

export enum ContractStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  TERMINATED = 'TERMINATED',
}

export enum NotificationType {
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
}

export interface Usuario {
  id: string;
  nombres: string;
  apellidos: string;
  email: string;
  contrasena: string;
  telefono?: string;
  rol: UserRole;
  estado: UserStatus;
  fechaCreacion: Date;
  updatedAt: Date;
}

export interface Cliente {
  id: string;
  usuarioId: string;
  direccion?: string;
  ciudad?: string;
  pais?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tecnico {
  id: string;
  usuarioId: string;
  especialidad?: string;
  experiencia?: number;
  disponible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: number;
  categoriaId: string;
  imagen?: string;
  estado: ServiceStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Solicitud {
  id: string;
  clienteId: string;
  servicioId: string;
  descripcion: string;
  estado: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Proyecto {
  id: string;
  solicitudId?: string;
  clienteId: string;
  tecnicoId?: string;
  nombre: string;
  descripcion: string;
  estado: ProjectStatus;
  cronograma?: string;
  avance: number;
  fechaInicio?: Date;
  fechaFin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Pago {
  id: string;
  clienteId: string;
  monto: number;
  metodo: string;
  referencia?: string;
  estado: PaymentStatus;
  fechaPago?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Factura {
  id: string;
  clienteId: string;
  numero: string;
  monto: number;
  estado: InvoiceStatus;
  fechaEmision: Date;
  fechaVencimiento?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Contrato {
  id: string;
  clienteId: string;
  numero: string;
  tipo: string;
  contenido: string;
  estado: ContractStatus;
  fechaInicio?: Date;
  fechaFin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Documento {
  id: string;
  proyectoId: string;
  nombre: string;
  tipo: string;
  url: string;
  tamaño: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notificacion {
  id: string;
  usuarioId: string;
  titulo: string;
  mensaje: string;
  tipo: NotificationType;
  leida: boolean;
  createdAt: Date;
}

export interface Log {
  id: string;
  accion: string;
  descripcion?: string;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface Auditoria {
  id: string;
  usuarioId: string;
  accion: string;
  entidad: string;
  entidadId?: string;
  valoresAnt?: string;
  valoresNuevos?: string;
  createdAt: Date;
}
