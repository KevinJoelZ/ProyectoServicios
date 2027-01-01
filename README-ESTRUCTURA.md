# README - Estructura del Proyecto y Tecnologías

## 📋 Resumen del Proyecto

**Nombre:** Plataforma Web para la Promoción y Administración de Servicios Tecnológicos

**Descripción:** Sistema web moderno para gestionar servicios tecnológicos, clientes, técnicos, proyectos y pagos, integrando fundamentos de redes avanzadas y legislación laboral ecuatoriana.

---

## 🗂️ Estructura General del Proyecto

```
Proyecto Integrador Práctico/
├── backend/                    # API RESTful con NestJS
├── frontend/                   # Aplicación web con Next.js
├── AGENTS.md                   # Reglas y configuración para agentes de IA
├── API.md                      # Documentación de la API
├── DATABASE.md                 # Documentación de la base de datos
├── DEPLOY-FIREBASE.md          # Guía de despliegue en Firebase
├── firebase-rules.json         # Reglas de seguridad de Firebase
├── ESTRUCTURA-PROYECTO.md      # Estructura detallada del proyecto
├── FIREBASE_SECURITY.md        # Seguridad de Firebase
├── INSTRUCCIONES-FIREBASE-RULES.md  # Instrucciones para configurar Firebase
├── MANUAL_USUARIO.md           # Manual de usuario
├── README-TECNICO.md           # Documentación técnica
├── README.md                   # Documentación principal
├── README-ESTRUCTURA.md        # Este archivo
├── RESUMEN-PROYECTO.md         # Resumen detallado del proyecto
├── TECNOLOGIAS.md              # Tecnologías utilizadas
├── iniciar-backend.bat         # Script para iniciar el backend
├── iniciar-frontend.bat        # Script para iniciar el frontend
└── iniciar-todo.bat            # Script para iniciar todo el proyecto
```

---

## 🚀 Tecnologías Utilizadas

### Frontend (Aplicación Web)

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Next.js** | 16.2.10 | Framework React para renderizado SSR/SSG y routing moderno |
| **React** | 19.2.4 | Biblioteca base para construcción de interfaces de usuario |
| **TypeScript** | 5 | Tipado estático para mayor seguridad en el código |
| **Tailwind CSS** | 4 | Framework de utilidades CSS para estilos rápidos y responsive |
| **Shadcn UI** | - | Conjunto de componentes UI reutilizables y modernos |
| **Framer Motion** | 12.42.2 | Biblioteca para animaciones fluidas y transiciones |
| **React Hook Form** | 7.81.0 | Gestión eficiente de formularios con validación |
| **Zod** | 4.4.3 | Validación de esquemas de datos con TypeScript |
| **Axios** | 1.18.1 | Cliente HTTP para realizar peticiones a la API |
| **Lucide React** | 1.24.0 | Biblioteca de iconos modernos y personalizables |
| **Next Themes** | 0.4.6 | Gestión de temas claro/oscuro en la aplicación |
| **Firebase** | 12.17.1 | Integración cliente con Firebase para autenticación y base de datos |

### Backend (API RESTful)

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **NestJS** | 11.0.1 | Framework Node.js para construir APIs escalables y modulares |
| **TypeScript** | 5.7.3 | Tipado estático para mayor robustez del backend |
| **Prisma ORM** | 7.8.0 | ORM para interactuar con la base de datos PostgreSQL |
| **JWT/Passport** | - | Sistema de autenticación con tokens JSON Web |
| **bcrypt** | 6.0.0 | Hash seguro de contraseñas para protección de datos |
| **Swagger** | - | Documentación automática de la API REST |
| **Helmet** | 8.3.0 | Middleware de seguridad para proteger cabeceras HTTP |
| **Firebase Admin** | 12.7.0 | Integración servidor con Firebase (Realtime Database, Storage) |
| **Throttler** | 6.5.0 | Rate limiting para protección contra ataques |
| **Class Validator** | 0.15.1 | Validación de datos en el backend |

### Base de Datos y Servicios

| Tecnología | Propósito |
|------------|-----------|
| **Firebase Realtime Database** | Base de datos NoSQL en tiempo real para sincronización de datos |
| **Firebase Storage** | Almacenamiento de archivos y documentos en la nube |
| **Firebase Authentication** | Sistema de autenticación y gestión de usuarios |
| **PostgreSQL** | Sistema de base de datos relacional (alternativa con Prisma) |

---

## 📁 Estructura Detallada del Backend

### Organización de Carpetas

```
backend/
├── dist/                       # Código compilado para producción
│   └── src/                    # Código fuente compilado
├── node_modules/               # Dependencias de Node.js
├── prisma/                     # Configuración de Prisma ORM
├── src/                        # Código fuente principal
│   ├── auth/                   # Módulo de autenticación
│   │   ├── auth.controller.ts  # Endpoints de autenticación
│   │   ├── auth.service.ts     # Lógica de negocio de auth
│   │   ├── auth.module.ts      # Configuración del módulo
│   │   ├── decorators/         # Decoradores personalizados
│   │   ├── guards/             # Guards de protección de rutas
│   │   └── strategies/         # Estrategias Passport (JWT, Local)
│   ├── clientes/               # Módulo de gestión de clientes
│   │   ├── clientes.controller.ts
│   │   ├── clientes.service.ts
│   │   └── clientes.module.ts
│   ├── tecnicos/               # Módulo de gestión de técnicos
│   │   ├── tecnicos.controller.ts
│   │   ├── tecnicos.service.ts
│   │   └── tecnicos.module.ts
│   ├── servicios/              # Módulo de gestión de servicios
│   │   ├── servicios.controller.ts
│   │   ├── servicios.service.ts
│   │   └── servicios.module.ts
│   ├── proyectos/              # Módulo de gestión de proyectos
│   │   ├── proyectos.controller.ts
│   │   ├── proyectos.service.ts
│   │   └── proyectos.module.ts
│   ├── pagos/                  # Módulo de gestión de pagos
│   │   ├── pagos.controller.ts
│   │   ├── pagos.service.ts
│   │   └── pagos.module.ts
│   ├── documentos/             # Módulo de gestión documental
│   │   ├── documentos.controller.ts
│   │   ├── documentos.service.ts
│   │   └── documentos.module.ts
│   ├── incidencias/            # Módulo de gestión de incidencias
│   │   ├── incidencias.controller.ts
│   │   ├── incidencias.service.ts
│   │   └── incidencias.module.ts
│   ├── dashboard/              # Dashboard y estadísticas
│   │   ├── dashboard.controller.ts
│   │   ├── dashboard.service.ts
│   │   └── dashboard.module.ts
│   ├── public/                 # Endpoints públicos
│   │   ├── public.controller.ts
│   │   └── public.module.ts
│   ├── firebase/               # Configuración Firebase
│   │   ├── firebase.module.ts
│   │   └── firebase.service.ts
│   ├── common/                 # Componentes compartidos
│   │   ├── types.ts            # Definiciones de tipos
│   │   └── utils/              # Utilidades compartidas
│   ├── app.controller.ts       # Controlador principal
│   ├── app.module.ts           # Módulo principal de la aplicación
│   ├── app.service.ts          # Servicio principal
│   └── main.ts                 # Punto de entrada de la aplicación
├── test/                       # Pruebas unitarias y de integración
├── .env                        # Variables de entorno
├── .env.example                # Ejemplo de variables de entorno
├── .gitignore                  # Archivos ignorados por Git
├── .prettierrc                 # Configuración de Prettier
├── eslint.config.mjs           # Configuración de ESLint
├── firebase-service-account.json  # Credenciales de Firebase
├── nest-cli.json               # Configuración de CLI de NestJS
├── package.json                # Dependencias y scripts del proyecto
├── package-lock.json           # Lock file de dependencias
├── prisma.config.ts            # Configuración de Prisma
├── README.md                   # Documentación del backend
├── tsconfig.build.json         # Configuración de TypeScript para build
└── tsconfig.json               # Configuración de TypeScript
```

### Descripción de Módulos del Backend

#### 1. **Módulo de Autenticación (`auth/`)**
- **Propósito:** Gestión de usuarios, login, registro y control de acceso
- **Funcionalidades:**
  - Registro de usuarios con diferentes roles
  - Login con JWT y Refresh Tokens
  - Validación de tokens
  - Protección de rutas por roles

#### 2. **Módulo de Clientes (`clientes/`)**
- **Propósito:** Gestión completa de clientes del sistema
- **Funcionalidades:**
  - CRUD completo de clientes
  - Consulta de clientes por diferentes criterios
  - Gestión de estado de clientes

#### 3. **Módulo de Técnicos (`tecnicos/`)**
- **Propósito:** Gestión del personal técnico
- **Funcionalidades:**
  - Gestión de técnicos
  - Consulta de técnicos disponibles
  - Asignación de proyectos a técnicos

#### 4. **Módulo de Servicios (`servicios/`)**
- **Propósito:** Catálogo de servicios tecnológicos ofrecidos
- **Funcionalidades:**
  - Gestión del catálogo de servicios
  - Control de estados de servicios
  - Consulta de servicios por categoría

#### 5. **Módulo de Proyectos (`proyectos/`)**
- **Propósito:** Gestión de proyectos y asignaciones
- **Funcionalidades:**
  - Creación y gestión de proyectos
  - Asignación a clientes y técnicos
  - Seguimiento de avance de proyectos
  - Gestión de cronogramas

#### 6. **Módulo de Pagos (`pagos/`)**
- **Propósito:** Gestión financiera y facturación
- **Funcionalidades:**
  - Registro de pagos
  - Gestión de facturas
  - Control de estados de pago
  - Historial de transacciones

#### 7. **Módulo de Documentos (`documentos/`)**
- **Propósito:** Gestión documental y almacenamiento de archivos
- **Funcionalidades:**
  - Subida de archivos
  - Almacenamiento en Firebase Storage
  - Gestión de documentos por proyecto
  - Control de versiones

#### 8. **Módulo Firebase (`firebase/`)**
- **Propósito:** Configuración y conexión con Firebase
- **Funcionalidades:**
  - Conexión con Firebase Realtime Database
  - Gestión de autenticación de Firebase
  - Configuración de Storage

#### 9. **Módulo Common (`common/`)**
- **Propósito:** Componentes compartidos y utilidades
- **Contenido:**
  - Definiciones de tipos TypeScript
  - Decoradores compartidos
  - Guards compartidos
  - Interceptors compartidos

---

## 📁 Estructura Detallada del Frontend

### Organización de Carpetas

```
frontend/
├── .next/                      # Código compilado de Next.js
├── node_modules/               # Dependencias de Node.js
├── out/                        # Exportación estática para producción
├── public/                     # Archivos estáticos públicos
├── src/                        # Código fuente principal
│   ├── app/                    # Páginas de la aplicación (App Router)
│   │   ├── page.tsx            # Página principal (Landing Page)
│   │   ├── layout.tsx          # Layout principal de la aplicación
│   │   ├── globals.css         # Estilos globales
│   │   ├── favicon.ico         # Icono de la aplicación
│   │   ├── login/              # Página de inicio de sesión
│   │   │   └── page.tsx
│   │   ├── register/           # Página de registro
│   │   │   └── page.tsx
│   │   ├── dashboard/          # Panel principal de control
│   │   │   └── page.tsx
│   │   ├── servicios/          # Gestión de servicios
│   │   │   └── page.tsx
│   │   ├── clientes/           # Gestión de clientes
│   │   │   └── page.tsx
│   │   ├── tecnicos/           # Gestión de técnicos
│   │   │   └── page.tsx
│   │   ├── proyectos/          # Gestión de proyectos
│   │   │   └── page.tsx
│   │   ├── pagos/              # Gestión de pagos
│   │   │   └── page.tsx
│   │   ├── documentos/         # Gestión documental
│   │   │   └── page.tsx
│   │   ├── incidencias/        # Gestión de incidencias
│   │   │   └── page.tsx
│   │   ├── contact/            # Formulario de contacto
│   │   │   └── page.tsx
│   │   ├── blog/               # Blog tecnológico
│   │   │   └── page.tsx
│   │   ├── help/               # Centro de ayuda
│   │   │   └── page.tsx
│   │   ├── legislacion-laboral/ # Legislación laboral ecuatoriana
│   │   │   └── page.tsx
│   │   └── solicitar-servicio/  # Formulario de solicitud
│   │       └── page.tsx
│   ├── components/             # Componentes React reutilizables
│   │   ├── ui/                 # Componentes de Shadcn UI
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── table.tsx
│   │   │   └── ...             # Más componentes UI
│   │   ├── navbar.tsx          # Barra de navegación
│   │   ├── footer.tsx          # Pie de página
│   │   ├── particles.tsx       # Animación de partículas
│   │   ├── theme-toggle.tsx    # Toggle tema claro/oscuro
│   │   ├── google-auth-button.tsx # Botón autenticación Google
│   │   └── success-notification.tsx # Notificaciones
│   └── lib/                    # Utilidades y configuraciones
│       ├── firebase.ts         # Configuración de Firebase
│       ├── firebase-services.ts # Servicios de Firebase
│       └── utils.ts           # Funciones utilitarias
├── .gitignore                  # Archivos ignorados por Git
├── AGENTS.md                   # Reglas para agentes de IA
├── CLAUDE.md                   # Configuración para Claude
├── components.json             # Configuración de Shadcn UI
├── eslint.config.mjs           # Configuración de ESLint
├── next-env.d.ts               # Tipos de Next.js
├── next.config.ts              # Configuración de Next.js
├── package.json                # Dependencias y scripts
├── package-lock.json           # Lock file de dependencias
├── postcss.config.mjs          # Configuración de PostCSS
├── README.md                   # Documentación del frontend
└── tsconfig.json               # Configuración de TypeScript
```

### Descripción de Páginas del Frontend

#### 1. **Landing Page (`page.tsx`)**
- **Propósito:** Página principal de promoción de servicios
- **Contenido:**
  - Hero section moderna
  - Catálogo de servicios
  - Beneficios y ventajas
  - Proceso de trabajo
  - Casos de éxito
  - Testimonios de clientes
  - Preguntas frecuentes
  - Formulario de contacto
  - Footer con información de contacto

#### 2. **Dashboard (`dashboard/`)**
- **Propósito:** Panel principal de control para usuarios autenticados
- **Funcionalidades:**
  - Estadísticas en tiempo real
  - Gráficos de ingresos y proyectos
  - Actividad reciente
  - Accesos rápidos a módulos
  - Notificaciones y alertas

#### 3. **Gestión de Clientes (`clientes/`)**
- **Propósito:** CRUD completo de clientes
- **Funcionalidades:**
  - Lista de clientes con tabla
  - Crear nuevo cliente
  - Editar cliente existente
  - Eliminar cliente
  - Búsqueda y filtrado
  - Estado del cliente (activo/inactivo)

#### 4. **Gestión de Técnicos (`tecnicos/`)**
- **Propósito:** Administración del personal técnico
- **Funcionalidades:**
  - Directorio de técnicos
  - Gestión de disponibilidad
  - Asignación de especialidades
  - Control de horarios

#### 5. **Gestión de Servicios (`servicios/`)**
- **Propósito:** Catálogo de servicios tecnológicos
- **Funcionalidades:**
  - Lista de servicios
  - Creación de servicios
  - Gestión de precios
  - Control de categorías
  - Estados de servicios

#### 6. **Gestión de Proyectos (`proyectos/`)**
- **Propósito:** Seguimiento de proyectos asignados
- **Funcionalidades:**
  - Lista de proyectos
  - Detalles de proyectos
  - Seguimiento de avance
  - Asignación de técnicos
  - Gestión de cronogramas

#### 7. **Gestión de Pagos (`pagos/`)**
- **Propósito:** Control financiero y facturación
- **Funcionalidades:**
  - Historial de pagos
  - Facturas pendientes
  - Registro de nuevos pagos
  - Estados de transacciones

#### 8. **Gestión Documental (`documentos/`)**
- **Propósito:** Almacenamiento y gestión de archivos
- **Funcionalidades:**
  - Subida de documentos
  - Organización por proyecto
  - Vista previa de archivos
  - Descarga de documentos

#### 9. **Autenticación (`login/`, `register/`)**
- **Propósito:** Gestión de acceso al sistema
- **Funcionalidades:**
  - Formulario de login
  - Registro de nuevos usuarios
  - Recuperación de contraseña
  - Validación de credenciales

#### 10. **Legislación Laboral (`legislacion-laboral/`)**
- **Propósito:** Módulo informativo sobre leyes laborales ecuatorianas
- **Contenido:**
  - Constitución del Ecuador
  - Código del Trabajo
  - Derechos y obligaciones laborales
  - Información del IESS
  - Contratos laborales

#### 11. **Blog Tecnológico (`blog/`)**
- **Propósito:** Publicación de contenido técnico
- **Funcionalidades:**
  - Artículos técnicos
  - Tutoriales
  - Novedades tecnológicas
  - Categorías y etiquetas

#### 12. **Centro de Ayuda (`help/`)**
- **Propósito:** Soporte y documentación para usuarios
- **Funcionalidades:**
  - Preguntas frecuentes
  - Guías de uso
  - Tutoriales en video
  - Sistema de tickets

#### 13. **Gestión de Incidencias (`incidencias/`)**
- **Propósito:** Reporte y seguimiento de problemas
- **Funcionalidades:**
  - Reporte de incidencias
  - Seguimiento de estado
  - Asignación a técnicos
  - Resolución de problemas

---

## 🌐 Arquitectura del Proyecto

### Patrón de Arquitectura

El proyecto sigue una **arquitectura modular y separada**:

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (Navegador)                   │
│                   Frontend - Next.js                      │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS
                       ▼
┌─────────────────────────────────────────────────────────┐
│                 FIREBASE HOSTING                          │
│              (CDN + Reverse Proxy)                        │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│                  FIREBASE SERVICES                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Auth        │  │  Realtime DB │  │  Storage     │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│              BACKEND API - NestJS                        │
│              (API RESTful + JWT Auth)                    │
└─────────────────────────────────────────────────────────┘
```

### Principios Aplicados

1. **Clean Architecture:** Separación clara de capas y responsabilidades
2. **SOLID Principles:** Código mantenible y escalable
3. **Separation of Concerns:** Cada módulo independiente y autónomo
4. **Modularidad:** Frontend y backend completamente separados
5. **API-First:** Diseño centrado en la API RESTful

---

## 📊 Estadísticas del Proyecto

### Resumen de Archivos y Carpetas

| Componente | Carpetas | Archivos Principales | Módulos/Páginas |
|------------|----------|---------------------|------------------|
| **Raíz** | 2 | 13 | - |
| **Backend** | 5 | 24 | 9 módulos |
| **Frontend** | 3 | 27 | 13 páginas |
| **TOTAL** | 10 | 64 | 22 |

### Distribución por Categoría

- **Configuración:** 22 archivos (34%)
- **Código Fuente:** 28 archivos (44%)
- **Documentación:** 8 archivos (13%)
- **Scripts:** 3 archivos (5%)
- **Recursos:** 3 archivos (4%)

---

## 🔧 Scripts de Inicio

### Iniciar el Proyecto Completo
```bash
# Desde la raíz del proyecto
iniciar-todo.bat
```

### Iniciar Solo el Backend
```bash
# Desde la carpeta backend
cd backend
npm run start:dev
```

### Iniciar Solo el Frontend
```bash
# Desde la carpeta frontend
cd frontend
npm run dev
```

---

## 🎯 Conclusión

Este proyecto implementa una arquitectura moderna y escalable utilizando las mejores prácticas de desarrollo web:

- **Frontend:** Next.js 15 + React 19 + TypeScript + Tailwind CSS + Shadcn UI
- **Backend:** NestJS + TypeScript + Prisma ORM + Firebase
- **Base de Datos:** Firebase Realtime Database + PostgreSQL
- **Seguridad:** JWT + bcrypt + Helmet + CORS + Rate Limiting
- **Despliegue:** Firebase Hosting + Firebase Services

La estructura modular permite escalabilidad, mantenibilidad y separación de responsabilidades, siguiendo principios de Clean Architecture y SOLID.

---

**Desarrollador:** Kevin Zapata  
**Proyecto:** Plataforma de Servicios Tecnológicos  
**Año:** 2026  
**Institución:** ITECSUR - 5to Semestre  
**Materia:** Proyecto Integrador Práctico - Tecnologías Web, Redes Avanzadas y Legislación Laboral