# TechServices - Plataforma de Servicios Tecnológicos

Plataforma web moderna para la promoción y administración de servicios tecnológicos, desarrollada con Next.js 15, NestJS, Firebase y siguiendo principios de Clean Architecture.

## 🚀 Características

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: NestJS, TypeScript, Firebase Admin SDK
- **Base de Datos**: Firebase Firestore
- **Autenticación**: JWT con Refresh Tokens, bcrypt
- **Almacenamiento**: Firebase Storage
- **Documentación API**: Swagger
- **Seguridad**: Helmet, CORS, Rate Limiting, Validaciones

## 📋 Requisitos Previos

- Node.js 18+
- npm o yarn
- Cuenta de Firebase

## 🔧 Instalación

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configurar las variables de entorno en .env
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 🗄️ Variables de Entorno

### Backend (.env)

```env
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_PRIVATE_KEY=tu_private_key
FIREBASE_CLIENT_EMAIL=tu_client_email
FIREBASE_DATABASE_URL=tu_database_url
JWT_SECRET=tu_jwt_secret
JWT_REFRESH_SECRET=tu_refresh_secret
JWT_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
FRONTEND_URL=http://localhost:3001
PORT=3000
```

## 📁 Estructura del Proyecto

```
.
├── backend/
│   ├── src/
│   │   ├── auth/           # Módulo de autenticación
│   │   ├── servicios/      # CRUD de servicios
│   │   ├── clientes/       # CRUD de clientes
│   │   ├── tecnicos/       # CRUD de técnicos
│   │   ├── proyectos/      # CRUD de proyectos
│   │   ├── pagos/          # Gestión de pagos
│   │   ├── documentos/     # Gestión de documentos
│   │   ├── firebase/       # Configuración Firebase
│   │   └── common/         # Tipos y utilidades compartidos
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── app/            # Páginas Next.js
│   │   ├── components/     # Componentes UI
│   │   └── lib/            # Utilidades
│   └── .env.local
└── README.md
```

## 🔐 Seguridad

- Autenticación JWT con refresh tokens
- Hash de contraseñas con bcrypt
- Rate limiting para prevenir ataques
- Headers de seguridad con Helmet
- Validación de datos con class-validator
- Control de acceso basado en roles (RBAC)

## 🌐 API Documentation

La documentación de la API está disponible en `http://localhost:3000/api` (Swagger).

## 👥 Roles de Usuario

- **ADMIN**: Acceso completo al sistema
- **SUPERVISOR**: Supervisión de técnicos y proyectos
- **TECHNICIAN**: Gestión de proyectos asignados
- **CLIENT**: Solicitud de servicios y visualización de proyectos

## 📄 Licencia

Este proyecto fue desarrollado como parte del Proyecto Integrador Práctico del 5to Semestre.

## 👨‍💻 Autor

**Kevin Zapata** - Tecnólogo Superior en Desarrollo de Software

## 📞 Contacto

- Teléfono: 0998591201
- Email: kevin@techservices.com
