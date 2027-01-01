# Seguridad de la Plataforma - Servicios Digitales Zapata

## 📋 Resumen de Seguridad

Este documento describe todas las medidas de seguridad implementadas en la plataforma para proteger datos, usuarios y servicios.

---

## 🔐 Autenticación y Autorización

### Google OAuth 2.0
- **Implementación**: Firebase Authentication con Google Sign-In
- **Flujo seguro**: Token ID de Google validado en backend
- **Verificación**: Firebase Admin SDK verifica tokens válidos
- **Roles dinámicos**: Asignación automática de roles (ADMIN/CLIENT)
- **Administrador restringido**: Solo `joelmoreno270599@gmail.com` tiene rol ADMIN

### JWT (JSON Web Tokens)
- **Access Tokens**: Vencimiento de 15 minutos
- **Refresh Tokens**: Vencimiento de 7 días
- **Secrets separados**: Distintos secrets para access y refresh tokens
- **Payload encriptado**: Información sensible protegida
- **Validación automática**: Verificación de tokens en cada request protegido

### Bcrypt para Contraseñas
- **Hash seguro**: Algoritmo bcrypt con factor de costo 10
- **Sin almacenamiento plano**: Contraseñas nunca se guardan en texto
- **Comparación segura**: Verificación segura de contraseñas
- **Usuarios OAuth**: Usuarios de Google no requieren contraseña

---

## 🛡️ Protección de API

### JWT Auth Guard
- **Middleware NestJS**: Guard personalizado para verificar tokens
- **Headers Authorization**: Requiere header `Authorization: Bearer <token>`
- **Rechazo automático**: Respuesta 401 para tokens inválidos/expirados
- **Validación de payload**: Verifica userId, email y rol

### Roles Guard
- **Control de acceso**: Restricción por roles (ADMIN, CLIENT, TECHNICIAN, SUPERVISOR)
- **Decorador @Roles**: Anotación en endpoints para especificar roles permitidos
- **Verificación múltiple**: Soporta múltiples roles por endpoint
- **Acceso denegado**: 403 Forbidden para roles no autorizados

### Rate Limiting
- **Configuración**: 10 requests por minuto por IP
- **TTL**: 60 segundos para ventana de tiempo
- **ThrottlerModule**: Implementación via @nestjs/throttler
- **Protección DDoS**: Mitigación de ataques de fuerza bruta

---

## 🔒 Headers de Seguridad

### Helmet.js
- **Security Headers**: Headers HTTP de seguridad adicionales
- **XSS Protection**: Protección contra ataques XSS
- **Content Security Policy**: Política de contenido seguro
- **Frame Protection**: Prevención de clickjacking
- **HSTS**: HTTP Strict Transport Security

### CORS Configuration
- **Orígenes permitidos**: 
  - `http://localhost:3000`
  - `http://localhost:3001`
  - `http://127.0.0.1:3000`
- **Credentials**: Habilitado para cookies y auth headers
- **Métodos permitidos**: GET, POST, PUT, DELETE, OPTIONS
- **Headers permitidos**: Content-Type, Authorization

---

## ✅ Validación de Datos

### Validation Pipe (NestJS)
- **Whitelist**: Solo propiedades definidas en DTOs
- **ForbidNonWhitelisted**: Rechazo de propiedades extra
- **Transform**: Transformación automática de tipos
- **Class Validator**: Validación usando decoradores
- **Class Transformer**: Transformación de datos

### Zod Validation (Frontend)
- **Validación en cliente**: Verificación antes de enviar
- **Schemas tipados**: Validación de tipos TypeScript
- **Mensajes de error**: Feedback claro al usuario
- **React Hook Form**: Integración con formularios

---

## 🔥 Seguridad en Firebase

### Firebase Admin SDK
- **Service Account**: Autenticación via archivo JSON
- **Realtime Database Rules**: Reglas de seguridad en DB
- **Token Verification**: Verificación de tokens de Google
- **Custom Claims**: Claims personalizados para roles
- **Email Verification**: Verificación opcional de email

### Firebase Client SDK
- **Configuración segura**: Variables de entorno para API keys
- **Realtime Database**: Acceso directo para datos en tiempo real
- **Auth State**: Monitoreo de estado de autenticación
- **Error Handling**: Manejo robusto de errores

---

## 🚫 Protección contra Ataques Comunes

### XSS (Cross-Site Scripting)
- **Sanitización**: Limpieza de inputs de usuario
- **Escaping**: Escape automático en React
- **CSP**: Content Security Policy configurada
- **Trusted Types**: Uso de tipos confiables

### CSRF (Cross-Site Request Forgery)
- **SameSite Cookies**: Configuración de cookies
- **Token CSRF**: Implementación opcional de tokens
- **Origin Verification**: Verificación de origen

### SQL Injection
- **ORM Prisma**: Uso de ORM en lugar de SQL raw
- **Parameterized Queries**: Consultas parametrizadas
- **Input Validation**: Validación de entradas
- **Firebase Realtime DB**: No vulnerable a SQL injection

### XSS Storage
- **No eval()**: Evitar uso de eval()
- **innerHTML seguro**: Sanitización antes de insertar
- **DOMPurify**: Librería opcional de sanitización

---

## 📊 Auditoría y Logs

### Logging NestJS
- **Error Logging**: Registro automático de errores
- **Request Logging**: Log de requests entrantes
- **Firebase Console**: Logs en consola Firebase
- **Structured Logs**: Logs estructurados para análisis

### Monitoring
- **Firebase Analytics**: Análisis de uso y errores
- **Performance Monitoring**: Monitoreo de rendimiento
- **Crash Reporting**: Reporte de crashes en producción

---

## 🔐 Gestión de Secrets

### Variables de Entorno
- **.env files**: Archivos de entorno (no en git)
- **JWT Secrets**: Secrets separados para tokens
- **Firebase Config**: Configuración Firebase en entorno
- **API Keys**: Keys sensibles en variables de entorno

### Archivos Ignorados
- **.gitignore**: Archivos sensibles excluidos
- **Service Account**: Firebase service account no en repo
- **Environment files**: Archivos .env no versionados

---

## 🌐 Seguridad en Redes

### HTTPS
- **Production**: HTTPS obligatorio en producción
- **SSL/TLS**: Certificados SSL válidos
- **HSTS**: HTTP Strict Transport Security
- **Secure Cookies**: Cookies solo enviadas por HTTPS

### API Security
- **Versioning**: Versionado de API
- **Rate Limiting**: Límite de requests
- **Request Size**: Límite de tamaño de requests
- **Timeout**: Timeouts configurados

---

## 👤 Gestión de Usuarios

### Roles y Permisos
- **ADMIN**: Acceso total al sistema
- **CLIENT**: Acceso limitado a funcionalidades de cliente
- **TECHNICIAN**: Acceso a funcionalidades de técnico
- **SUPERVISOR**: Acceso de supervisión

### Estado de Usuarios
- **ACTIVE**: Usuario activo y con acceso
- **INACTIVE**: Usuario sin acceso temporal
- **SUSPENDED**: Usuario suspendido administrativamente

### Password Policy
- **Hash bcrypt**: Factor de costo 10
- **No almacenamiento plano**: Nunca en texto
- **Opcional para OAuth**: Usuarios Google sin contraseña

---

## 🚨 Manejo de Errores

### Error Handling
- **Global Exception Filter**: Filtro global de excepciones
- **Sanitized Messages**: Mensajes de error sanitizados
- **No stack traces**: Sin stack traces en producción
- **HTTP Status Codes**: Códigos de estado apropiados

### Logging de Errores
- **Console Logging**: Logs en consola para debugging
- **Error Tracking**: Seguimiento de errores
- **User Feedback**: Feedback al usuario sin exponer detalles

---

## 📱 Seguridad en Frontend

### React Security
- **XSS Protection**: Protección automática de React
- **Component Lifecycle**: Ciclo de vida seguro
- **Props Validation**: Validación de props
- **State Management**: Gestión segura de estado

### LocalStorage Security
- **Token Storage**: Tokens en localStorage
- **Sensitive Data**: Datos sensibles mínimos en cliente
- **XSS Prevention**: Precaución contra XSS en localStorage
- **Expiration**: Tokens con expiración

---

## 🔧 Configuración de Seguridad

### Environment Variables
```env
# JWT Secrets
JWT_SECRET=tu-secret-aqui
JWT_REFRESH_SECRET=tu-refresh-secret-aqui

# Firebase
FIREBASE_PROJECT_ID=proyecto-servicios-7d582
FIREBASE_DATABASE_URL=https://proyecto-servicios-7d582-default-rtdb.firebaseio.com

# API
PORT=4000
NODE_ENV=development
```

### Firebase Security Rules
- **Realtime Database Rules**: Reglas de seguridad en RTDB
- **Authentication Required**: Autenticación requerida para escritura
- **User-based Access**: Acceso basado en usuario
- **Data Validation**: Validación de datos en rules

---

## 📋 Checklist de Seguridad

- [x] Autenticación Google OAuth 2.0
- [x] JWT con access y refresh tokens
- [x] Bcrypt para contraseñas
- [x] Guards de autenticación y autorización
- [x] Rate limiting
- [x] Helmet.js para headers de seguridad
- [x] CORS configurado
- [x] Validación de datos con class-validator
- [x] Zod validation en frontend
- [x] Firebase Admin SDK seguro
- [x] Variables de entorno para secrets
- [x] Archivos sensibles en .gitignore
- [x] Manejo seguro de errores
- [x] Protección XSS
- [x] Prevención CSRF
- [x] No SQL injection (Firebase RTDB)
- [x] Roles y permisos implementados
- [x] Logging y auditoría
- [x] HTTPS recomendado para producción

---

## 🚀 Recomendaciones de Seguridad Adicionales

### Para Producción
1. **HTTPS obligatorio**: Certificado SSL válido
2. **Environment variables production**: Variables de entorno robustas
3. **Monitoring**: Implementar monitoreo de seguridad
4. **Backup**: Respaldos regulares de Firebase
5. **Audit logs**: Logs de auditoría detallados
6. **Security headers**: Headers de seguridad adicionales
7. **Content Security Policy**: CSP estricta
8. **Dependency updates**: Actualizaciones regulares de dependencias

### Para Desarrollo
1. **No commits de secrets**: Nunca commitear secrets
2. **Code review**: Revisión de código enfocada en seguridad
3. **Security testing**: Testing de seguridad regular
4. **Penetration testing**: Pruebas de penetración periódicas
5. **Security training**: Capacitación en seguridad para desarrolladores

---

## 📞 Contacto de Seguridad

Para reportar vulnerabilidades de seguridad, contactar:
- **Email**: kevinjoelzapata1999@gmail.com
- **Teléfono**: +593 99 859 1201
- **Ubicación**: Quito, Ecuador

---

## 📄 Licencia

Este proyecto es propiedad de Servicios Digitales Zapata. Todas las medidas de seguridad implementadas son para proteger los datos de usuarios y clientes.

---

**Última actualización**: Septiembre 2026
**Versión**: 1.0.0
**Estado**: Implementación completa