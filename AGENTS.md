# AGENTS.md

# Proyecto

## Nombre

Desarrollo de una Plataforma Web para la Promoción y Administración de Servicios Tecnológicos mediante la Aplicación de Tecnologías Web, Fundamentos de Redes Avanzadas y Principios de Legislación Laboral.

---

# Objetivo General

Desarrollar una plataforma web moderna, segura y responsive que permita promocionar, administrar y gestionar servicios tecnológicos, incorporando buenas prácticas de desarrollo web, seguridad informática, redes avanzadas y cumplimiento de la legislación laboral ecuatoriana.

---

# Objetivos del Sistema

La plataforma debe permitir:

- Publicar servicios tecnológicos.
- Administrar clientes.
- Administrar técnicos.
- Administrar proyectos.
- Administrar solicitudes.
- Gestionar contratos.
- Gestionar pagos.
- Gestionar usuarios.
- Panel administrativo.
- Dashboard con estadísticas.
- Gestión documental.
- Sistema de autenticación.
- Control de roles y permisos.
- Gestión de incidencias.
- Centro de ayuda.
- Blog tecnológico.
- Sistema de contacto.
- Notificaciones.
- Reportes.
- Auditoría.

---

# Tecnologías Obligatorias

Frontend

- React 19
- Next.js 15
- TypeScript
- Tailwind CSS
- Shadcn UI
- Framer Motion
- React Hook Form
- Zod
- Axios

Backend

- Node.js
- NestJS
- TypeScript

Base de Datos

- PostgreSQL

ORM

- Prisma ORM

Autenticación

- JWT
- Refresh Tokens
- bcrypt

Almacenamiento

- Cloudinary

Emails

- Nodemailer

Documentación API

- Swagger

Versionamiento

- Git
- GitHub

---

# Diseño

El diseño debe ser:

- moderno
- minimalista
- elegante
- responsive
- profesional
- accesible
- rápido
- limpio

Inspiración:

- Vercel
- Stripe
- Linear
- Notion
- GitHub
- Apple

Nunca utilizar diseños antiguos.

---

# Arquitectura

Utilizar arquitectura modular.

Separar:

- Frontend
- Backend
- API
- Base de datos

Cada módulo debe ser independiente.

Aplicar principios SOLID.

Aplicar Clean Architecture.

Aplicar Clean Code.

---

# Base de Datos

Crear entidades para:

Usuarios

- id
- nombres
- apellidos
- email
- contraseña
- teléfono
- rol
- estado
- fecha_creación

Clientes

Técnicos

Servicios

Categorías

Solicitudes

Proyectos

Pagos

Facturas

Contratos

Documentos

Notificaciones

Logs

Auditoría

---

# Roles

Administrador

Puede gestionar todo.

Cliente

Puede:

- solicitar servicios
- visualizar proyectos
- descargar documentos
- realizar pagos

Técnico

Puede:

- aceptar trabajos
- actualizar proyectos
- subir evidencias
- gestionar incidencias

Supervisor

Puede supervisar técnicos.

---

# Funcionalidades

## Landing Page

Debe contener:

Hero moderno

Servicios

Beneficios

Proceso de trabajo

Casos de éxito

Testimonios

Preguntas frecuentes

Contacto

Footer

---

## Dashboard

Dashboard moderno.

Mostrar:

Total clientes

Total servicios

Ingresos

Solicitudes pendientes

Proyectos activos

Técnicos disponibles

Gráficos

Actividad reciente

---

## Gestión de Servicios

CRUD completo.

Cada servicio tendrá:

nombre

descripción

precio

duración

categoría

imagen

estado

---

## Gestión de Clientes

CRUD completo.

---

## Gestión de Técnicos

CRUD completo.

---

## Gestión de Proyectos

Cada proyecto tendrá:

estado

cliente

técnico

cronograma

avance

comentarios

archivos

---

## Gestión de Pagos

Registrar:

facturas

pagos

pendientes

historial

---

## Reportes

Generar reportes PDF.

Exportar Excel.

---

# Seguridad

Implementar:

JWT

Refresh Token

Hash bcrypt

Validaciones

Rate Limit

Helmet

CORS

Sanitización

Protección XSS

Protección CSRF

Protección SQL Injection

Logs

Auditoría

---

# Redes Avanzadas

El proyecto debe incluir documentación sobre:

Modelo TCP/IP

Modelo OSI

Direccionamiento IP

DNS

DHCP

HTTP

HTTPS

VPN

Firewall

Balanceador de carga

Proxy

Reverse Proxy

NAT

Subredes

Topologías

Seguridad perimetral

Segmentación VLAN

Monitoreo

Alta disponibilidad

Respaldos

---

# Legislación Laboral

Debe incluir un módulo informativo sobre:

Constitución del Ecuador

Código del Trabajo

IESS

Ministerio del Trabajo

Contratos laborales

Jornada laboral

Horas suplementarias

Horas extraordinarias

Vacaciones

Décimos

Utilidades

Afiliación

Derechos del trabajador

Obligaciones del empleador

Seguridad y salud ocupacional

---

# UI/UX

Modo oscuro.

Modo claro.

Animaciones suaves.

Componentes reutilizables.

Accesibilidad AA.

Carga rápida.

Responsive.

---

# SEO

Implementar:

Metadata

Open Graph

Sitemap

Robots

Canonical

Structured Data

---

# Rendimiento

Optimizar:

Lazy Loading

Image Optimization

Code Splitting

Caching

SSR

ISR

---

# Calidad del Código

Siempre escribir:

TypeScript estricto.

Funciones pequeñas.

Componentes reutilizables.

Comentarios solo cuando sean necesarios.

Código limpio.

Evitar duplicación.

---

# Convenciones

Componentes:

PascalCase

Variables:

camelCase

Constantes:

UPPER_CASE

Archivos:

kebab-case

---

# Testing

Crear:

Unit Tests

Integration Tests

E2E Tests

---

# Git

Commits tipo Conventional Commits.

Ejemplo:

feat:

fix:

refactor:

docs:

style:

test:

chore:

---

# Documentación

Generar automáticamente:

README.md

API.md

DATABASE.md

DEPLOY.md

INSTALL.md

CHANGELOG.md

---

# Despliegue

Frontend

Vercel

Backend

Render

Base de datos

Supabase PostgreSQL

Almacenamiento

Cloudinary

---

# Objetivo Final

Construir una plataforma profesional lista para producción, siguiendo estándares modernos de desarrollo web, seguridad informática, arquitectura escalable, experiencia de usuario de alta calidad y cumplimiento de principios de legislación laboral aplicables al contexto ecuatoriano.

Toda nueva funcionalidad deberá mantener coherencia visual, código limpio, modularidad, documentación y buenas prácticas de ingeniería de software.
