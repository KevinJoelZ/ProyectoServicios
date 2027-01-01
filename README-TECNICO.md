# README TÉCNICO - Plataforma de Servicios Tecnológicos

## 🚀 Tecnologías Utilizadas

### Frontend - Tecnologías Principales

| Tecnología | Versión | Propósito en el Proyecto |
|------------|---------|--------------------------|
| **Next.js** | 16.2.10 | Framework React para renderizado SSR/SSG y routing moderno |
| **React** | 19.2.4 | Biblioteca base para construcción de interfaces de usuario interactivas |
| **TypeScript** | 5 | Tipado estático para mayor seguridad y mantenibilidad del código |
| **Tailwind CSS** | 4 | Framework de utilidades CSS para estilos rápidos y responsive |
| **Shadcn UI** | - | Conjunto de componentes UI reutilizables, accesibles y modernos |
| **Framer Motion** | 12.42.2 | Biblioteca para animaciones fluidas y transiciones elegantes |
| **React Hook Form** | 7.81.0 | Gestión eficiente de formularios con validación integrada |
| **Zod** | 4.4.3 | Validación de esquemas de datos con TypeScript |
| **Axios** | 1.18.1 | Cliente HTTP para realizar peticiones a la API REST |
| **Lucide React** | 1.24.0 | Biblioteca de iconos modernos y personalizables |
| **Next Themes** | 0.4.6 | Gestión de temas claro/oscuro en la aplicación |
| **Firebase** | 12.17.1 | Integración cliente con Firebase para autenticación y base de datos |

### Backend - Tecnologías Principales

| Tecnología | Versión | Propósito en el Proyecto |
|------------|---------|--------------------------|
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

| Tecnología | Propósito en el Proyecto |
|------------|--------------------------|
| **Firebase Realtime Database** | Base de datos NoSQL en tiempo real para sincronización de datos |
| **Firebase Storage** | Almacenamiento de archivos y documentos en la nube |
| **Firebase Authentication** | Sistema de autenticación y gestión de usuarios |
| **PostgreSQL** | Sistema de base de datos relacional (alternativa con Prisma) |

---

## 📁 Organización de Carpetas del Proyecto

### Estructura General

```
Proyecto Integrador Práctico/
├── backend/                          # API RESTful con NestJS
│   ├── src/
│   │   ├── auth/                    # Módulo de autenticación
│   │   │   ├── auth.controller.ts   # Endpoints de autenticación
│   │   │   ├── auth.service.ts      # Lógica de negocio de auth
│   │   │   ├── auth.module.ts       # Configuración del módulo
│   │   │   ├── decorators/          # Decoradores personalizados
│   │   │   ├── guards/              # Guards de protección de rutas
│   │   │   └── strategies/          # Estrategias Passport (JWT, Local)
│   │   ├── clientes/                # Gestión de clientes
│   │   │   ├── clientes.controller.ts
│   │   │   ├── clientes.service.ts
│   │   │   └── clientes.module.ts
│   │   ├── tecnicos/                # Gestión de técnicos
│   │   │   ├── tecnicos.controller.ts
│   │   │   ├── tecnicos.service.ts
│   │   │   └── tecnicos.module.ts
│   │   ├── servicios/               # Gestión de servicios
│   │   │   ├── servicios.controller.ts
│   │   │   ├── servicios.service.ts
│   │   │   └── servicios.module.ts
│   │   ├── proyectos/               # Gestión de proyectos
│   │   │   ├── proyectos.controller.ts
│   │   │   ├── proyectos.service.ts
│   │   │   └── proyectos.module.ts
│   │   ├── pagos/                   # Gestión de pagos
│   │   │   ├── pagos.controller.ts
│   │   │   ├── pagos.service.ts
│   │   │   └── pagos.module.ts
│   │   ├── documentos/              # Gestión documental
│   │   │   ├── documentos.controller.ts
│   │   │   ├── documentos.service.ts
│   │   │   └── documentos.module.ts
│   │   ├── incidencias/             # Gestión de incidencias
│   │   │   ├── incidencias.controller.ts
│   │   │   ├── incidencias.service.ts
│   │   │   └── incidencias.module.ts
│   │   ├── dashboard/               # Dashboard y estadísticas
│   │   │   ├── dashboard.controller.ts
│   │   │   ├── dashboard.service.ts
│   │   │   └── dashboard.module.ts
│   │   ├── public/                  # Endpoints públicos
│   │   │   ├── public.controller.ts
│   │   │   └── public.module.ts
│   │   ├── firebase/                # Configuración Firebase
│   │   │   ├── firebase.module.ts
│   │   │   └── firebase.service.ts
│   │   ├── common/                  # Componentes compartidos
│   │   │   ├── types.ts             # Definiciones de tipos
│   │   │   └── utils/               # Utilidades compartidas
│   │   ├── app.controller.ts        # Controlador principal
│   │   ├── app.module.ts            # Módulo principal
│   │   ├── app.service.ts           # Servicio principal
│   │   └── main.ts                  # Punto de entrada
│   ├── prisma/                      # Configuración Prisma ORM
│   ├── .env                         # Variables de entorno
│   ├── package.json                 # Dependencias backend
│   └── nest-cli.json                # Configuración NestJS CLI
│
├── frontend/                         # Aplicación web con Next.js
│   ├── src/
│   │   ├── app/                     # Páginas (App Router)
│   │   │   ├── page.tsx             # Landing Page principal
│   │   │   ├── layout.tsx           # Layout principal
│   │   │   ├── globals.css         # Estilos globales
│   │   │   ├── login/              # Página de inicio de sesión
│   │   │   ├── register/           # Página de registro
│   │   │   ├── dashboard/          # Panel administrativo
│   │   │   ├── servicios/           # Gestión de servicios
│   │   │   ├── clientes/           # Gestión de clientes
│   │   │   ├── tecnicos/           # Gestión de técnicos
│   │   │   ├── proyectos/          # Gestión de proyectos
│   │   │   ├── pagos/              # Gestión de pagos
│   │   │   ├── documentos/         # Gestión documental
│   │   │   ├── incidencias/        # Gestión de incidencias
│   │   │   ├── contact/            # Formulario de contacto
│   │   │   ├── blog/               # Blog tecnológico
│   │   │   ├── help/               # Centro de ayuda
│   │   │   ├── legislacion-laboral/ # Legislación laboral ecuatoriana
│   │   │   └── solicitar-servicio/  # Formulario de solicitud
│   │   ├── components/             # Componentes React
│   │   │   ├── ui/                 # Componentes Shadcn UI
│   │   │   ├── navbar.tsx          # Barra de navegación
│   │   │   ├── footer.tsx          # Pie de página
│   │   │   ├── particles.tsx       # Animación de partículas
│   │   │   ├── theme-toggle.tsx    # Toggle tema claro/oscuro
│   │   │   ├── google-auth-button.tsx # Botón autenticación Google
│   │   │   └── success-notification.tsx # Notificaciones
│   │   └── lib/                    # Utilidades
│   │       ├── firebase.ts         # Configuración Firebase cliente
│   │       └── utils.ts           # Funciones utilitarias
│   ├── public/                     # Archivos estáticos
│   ├── .env.local                  # Variables de entorno frontend
│   ├── package.json                # Dependencias frontend
│   ├── next.config.ts              # Configuración Next.js
│   └── tailwind.config.ts          # Configuración Tailwind CSS
│
├── AGENTS.md                        # Reglas para agentes de IA
├── API.md                           # Documentación de la API
├── DATABASE.md                      # Documentación de base de datos
├── README.md                        # Documentación principal
├── TECNOLOGIAS.md                   # Tecnologías utilizadas
├── ESTRUCTURA-PROYECTO.md          # Estructura detallada
├── RESUMEN-PROYECTO.md             # Resumen técnico
├── MANUAL_USUARIO.md                # Manual de usuario
├── DEPLOY-FIREBASE.md              # Guía de despliegue
├── iniciar-backend.bat             # Script inicio backend
├── iniciar-frontend.bat            # Script inicio frontend
└── iniciar-todo.bat                # Script inicio completo
```

### Estadísticas de Organización

| Componente | Carpetas | Archivos Principales | Módulos/Páginas |
|------------|----------|---------------------|------------------|
| **Raíz** | 2 | 13 | - |
| **Backend** | 5 | 24 | 9 módulos |
| **Frontend** | 3 | 27 | 13 páginas |
| **TOTAL** | 10 | 64 | 22 |

---

## 🌐 Aplicación de Redes Avanzadas en el Proyecto

### 1. Protocolo HTTP/HTTPS

**Implementación en el Proyecto:**
- **Backend API:** API RESTful que opera sobre HTTP/2 para comunicación eficiente
- **Frontend:** Comunicación segura mediante HTTPS con el backend
- **Firebase:** Todas las conexiones con servicios de Firebase utilizan HTTPS
- **Propósito:** Garantiza comunicación segura y encriptada entre cliente y servidor

**Código Referenciado:**
```typescript
// backend/src/main.ts - Configuración CORS y seguridad
app.enableCors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
```

### 2. Modelo TCP/IP

**Implementación en el Proyecto:**
- **Capa de Aplicación:** Protocolo HTTP para comunicación web entre frontend y backend
- **Capa de Transporte:** TCP para conexiones confiables y orientadas a conexión
- **Capa de Red:** IP para routing de paquetes a través de la red
- **Propósito:** Estructura jerárquica que permite comunicación end-to-end confiable

**Beneficio:** Garantiza que los datos se transmitan de manera confiable y en el orden correcto entre el cliente y el servidor.

### 3. DNS (Domain Name System)//implementacion para el siguiente semestre

//*Implementación  del Proyecto:
- **Resolución de Dominios:** El proyecto se despliega en `proyecto-servicios-7d582.firebaseapp.com`
- **Firebase Hosting:** Utiliza DNS global para distribución del frontend
- **API Endpoints:** Resolución de endpoints del backend para comunicación
- **Propósito:** Traducción de nombres de dominio legibles a direcciones IP para acceso humano//

**Flujo de Resolución:**
```
Usuario → URL → DNS → IP → Servidor → Respuesta*/
```

### 4. Firewall y Seguridad Perimetral

**Implementación en el Proyecto:**
- **CORS (Cross-Origin Resource Sharing):** Configuración de políticas de origen cruzado
- **Helmet:** Headers de seguridad HTTP implementados en el backend
- **Rate Limiting:** Protección contra ataques DDoS con ThrottlerModule
- **Validación de Entrada:** Sanitización de datos con ValidationPipe
- **Propósito:** Protección contra accesos no autorizados y ataques maliciosos

**Medidas de Seguridad Implementadas:**
- Protección contra XSS (Cross-Site Scripting)
- Protección contra CSRF (Cross-Site Request Forgery)
- Protección contra SQL Injection
- Sanitización de datos de entrada

### 5. Balanceador de Carga

**Implementación en el Proyecto:**
- **Firebase Hosting:** Distribución global de contenido a través de CDN
- **CDN (Content Delivery Network):** Entrega de archivos estáticos optimizada geográficamente
- **Autoscaling:** Escalado automático según demanda en Firebase
- **Propósito:** Distribución de tráfico para mejor rendimiento y disponibilidad

**Beneficio:** Los usuarios acceden al contenido desde el servidor más cercano, reduciendo latencia y mejorando la experiencia de usuario.

### 6. Proxy y Reverse Proxy

**Implementación en el Proyecto:**
- **Next.js SSR:** Server-side rendering actúa como proxy para optimizar entregas
- **Firebase:** Actúa como reverse proxy para seguridad y caching
- **API Gateway:** NestJS como gateway para todas las peticiones
- **Propósito:** Intermediario para seguridad, caché y optimización de contenido

**Arquitectura de Proxy:**
```
Cliente → Firebase Proxy → Next.js → Backend API → Firebase Database
```

### 7. NAT (Network Address Translation)

**Implementación en el Proyecto:**
- **Firebase:** Traducción de direcciones para acceso externo desde la nube
- **Despliegue:** Gestión automática de direcciones IP en infraestructura cloud
- **Propósito:** Permite múltiples dispositivos compartir una dirección IP pública

**Beneficio:** Facilita el acceso global al proyecto sin necesidad de configuración de redes complejas.

### 8. WebSocket y Tiempo Real

**Implementación en el Proyecto:**
- **Firebase Realtime Database:** Conexiones WebSocket para sincronización en tiempo real
- **Actualizaciones Instantáneas:** Los cambios en la base de datos se reflejan inmediatamente en el frontend
- **Sincronización Multi-dispositivo:** Usuarios conectados desde diferentes dispositivos ven cambios en tiempo real
- **Propósito:** Comunicación bidireccional para actualizaciones en tiempo real

**Casos de Uso:**
- Actualización de dashboard en tiempo real
- Notificaciones instantáneas
- Sincronización de estado de proyectos
- Chat en tiempo real (futuro)

### 9. VPN y Conexiones Seguras

**Implementación en el Proyecto:**
- **HTTPS/TLS:** Encriptación de todas las comunicaciones mediante certificados SSL
- **JWT Tokens:** Tokens seguros para autenticación y autorización
- **Firebase Auth:** Sistema de autenticación seguro con múltiples proveedores
- **Propósito:** Conexiones seguras y encriptadas para protección de datos sensibles

**Flujo de Autenticación Segura:**
```
Usuario → HTTPS → JWT Token → Validación → Acceso Seguro
```

### 10. Monitoreo y Logging

**Implementación en el Proyecto:**
- **Logs de Aplicación:** Registro de eventos y errores en el backend
- **Auditoría:** Registro de acciones de usuarios para trazabilidad
- **Firebase Analytics:** Monitoreo de uso y rendimiento de la aplicación
- **Console Logging:** Logging estructurado para debugging
- **Propósito:** Visibilidad del estado del sistema y comportamiento de usuarios

**Tipos de Logs Implementados:**
- Logs de autenticación
- Logs de errores
- Logs de auditoría
- Logs de rendimiento

### 11. Alta Disponibilidad

**Implementación en el Proyecto:**
- **Firebase:** Infraestructura redundante global con múltiples data centers
- **CDN:** Distribución de contenido en múltiples ubicaciones geográficas
- **Autoscaling:** Escalado automático según demanda de tráfico
- **Graceful Shutdown:** Manejo elegante de cierres con enableShutdownHooks()
- **Propósito:** Sistema disponible 24/7 con redundancia y tolerancia a fallos

**Métricas de Disponibilidad:**
- 99.9% uptime garantizado por Firebase
- Redundancia automática
- Failover transparente

### 12. Respaldos y Recuperación

**Implementación en el Proyecto:**
- **Firebase:** Respaldos automáticos de base de datos con point-in-time recovery
- **Versionamiento:** Control de cambios con Git para código fuente
- **Firebase Storage:** Respaldos automáticos de archivos almacenados
- **Propósito:** Protección contra pérdida de datos y capacidad de recuperación

**Estrategia de Respaldos:**
- Respaldos automáticos diarios
- Retención de 30 días
- Recuperación con un clic
- Versionado de documentos

---

## 🎯 Resumen de Conceptos de Redes Avanzadas Aplicados

### Seguridad de Red
1. **Encriptación HTTPS:** Protección de datos sensibles en tránsito
2. **Firewall y CORS:** Protección contra accesos no autorizados
3. **Autenticación Robusta:** Control de acceso seguro con JWT
4. **Rate Limiting:** Protección contra ataques de fuerza bruta

### Rendimiento y Escalabilidad
1. **CDN y Balanceador de Carga:** Distribución eficiente del tráfico
2. **Conexiones Optimizadas:** Reducción de latencia geográfica
3. **Caché Estratégico:** Mejora de tiempos de respuesta
4. **Autoscaling:** Escalado automático según demanda

### Disponibilidad y Confiabilidad
1. **Infraestructura Redundante:** Sistema siempre disponible
2. **Monitoreo Continuo:** Detección proactiva de problemas
3. **Recuperación de Desastres:** Plan de contingencia automático
4. **Graceful Shutdown:** Manejo elegante de cierres

### Conectividad Global
1. **Distribución Global:** Acceso desde cualquier ubicación
2. **Optimización de Rutas:** Mejor rendimiento geográfico
3. **Soporte Multi-dispositivo:** Acceso desde diversas plataformas
4. **Resolución DNS:** Acceso humano mediante nombres de dominio

### Gestión de Tráfico
1. **Rate Limiting:** Protección contra abuso
2. **Balanceo de Carga:** Distribución eficiente de solicitudes
3. **Optimización de Ancho de Banda:** Uso eficiente de recursos
4. **WebSocket:** Comunicación en tiempo real optimizada

---

## 📊 Impacto de las Redes Avanzadas en el Proyecto

### 1. Seguridad de Datos
- **Cumplimiento:** Estándares de seguridad industriales
- **Protección:** Información del cliente segura
- **Confianza:** Usuarios confían en la plataforma

### 2. Experiencia de Usuario
- **Velocidad:** Tiempos de carga optimizados
- **Disponibilidad:** Sistema siempre accesible
- **Confiabilidad:** Operaciones sin interrupciones

### 3. Escalabilidad
- **Crecimiento:** Capacidad de manejar más usuarios
- **Flexibilidad:** Adaptación a demanda variable
- **Eficiencia:** Uso optimizado de recursos

### 4. Cumplimiento Normativo
- **Seguridad de Datos:** Regulaciones de protección de datos
- **Auditoría:** Registro de actividades para cumplimiento
- **Respaldo:** Protección contra pérdida de datos

---

## 🎓 Conclusión

La plataforma de servicios tecnológicos integra de manera efectiva conceptos avanzados de redes para garantizar:

- **Seguridad robusta** mediante HTTPS, JWT, firewalls y validaciones
- **Rendimiento óptimo** mediante CDN, balanceo de carga y caching
- **Alta disponibilidad** mediante infraestructura redundante y autoscaling
- **Conectividad global** mediante distribución geográfica y DNS
- **Monitoreo continuo** mediante logs, auditoría y analytics

Esta aplicación práctica de redes avanzadas demuestra cómo los conceptos teóricos de redes se implementan en sistemas reales para crear plataformas web modernas, seguras y escalables.

---

**Desarrollador:** Kevin Zapata  
**Proyecto:** Plataforma de Servicios Tecnológicos  
**Año:** 2026  
**Institución:** ITECSUR - 5to Semestre  
**Materia:** Proyecto Integrador Práctico - Tecnologías Web, Redes Avanzadas y Legislación Laboral