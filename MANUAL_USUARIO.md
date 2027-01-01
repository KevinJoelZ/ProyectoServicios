# Manual de Usuario - Servicios Digitales Zapata

## Tabla de Contenidos

1. [Introducción](#introducción)
2. [Landing Page](#landing-page)
3. [Experiencia de Cliente](#experiencia-de-cliente)
4. [Panel de Administrador](#panel-de-administrador)
5. [Guía de Roles y Permisos](#guía-de-roles-y-permisos)
6. [Soporte y Contacto](#soporte-y-contacto)

---

## Introducción

**Servicios Digitales Zapata** es una plataforma integral para la gestión de servicios tecnológicos que permite a clientes solicitar servicios profesionales y a administradores gestionar proyectos, clientes, técnicos, pagos y documentación en un entorno unificado.

### Características Principales

- 🎯 Gestión completa de proyectos tecnológicos
- 👥 Administración de clientes y técnicos
- 💰 Control de pagos y facturación
- 📚 Centro de documentación
- 🔐 Sistema de autenticación seguro con Google OAuth
- 📊 Dashboard con estadísticas en tiempo real y datos reales
- ✨ Partículas animadas mejoradas en la landing page
- 📝 Formularios especializados para solicitud de servicios
- 🔔 Sistema de notificaciones automáticas

### Novedades y Mejoras Recientes

**Versión Actual - Actualizaciones Implementadas:**

1. **Partículas Animadas Mejoradas**
   - Fondo con átomos y partículas tecnológicas
   - Efectos de movimiento más fluidos y realistas
   - Interactividad con el cursor del usuario
   - Mejor rendimiento y optimización

2. **Sistema de Autenticación Simplificado**
   - Detección automática de rol según email
   - Creación automática de perfil en primer acceso
   - Integración mejorada con Google OAuth
   - Eliminación de botones separados por rol

3. **Formulario de Solicitud de Servicios**
   - Formulario especializado redirigido desde cada servicio
   - Pre-selección automática del servicio de interés
   - Guardado inmediato en base de datos
   - Confirmación visual en pantalla

4. **Dashboard de Administrador Funcional**
   - Datos reales de la base de datos
   - Métricas en tiempo actualizadas
   - Estadísticas completas de clientes, servicios, proyectos
   - Gráficos interactivos con datos históricos
   - Panel de solicitudes pendientes
   - Control de técnicos disponibles

### Tecnologías

- **Frontend:** React 19, Next.js 15, TypeScript, Tailwind CSS
- **Backend:** Node.js, NestJS, TypeScript
- **Base de Datos:** PostgreSQL con Prisma ORM
- **Autenticación:** JWT, Google OAuth
- **Almacenamiento:** Cloudinary

---

## Landing Page

### Acceso a la Plataforma

La landing page es el punto de entrada principal de la plataforma. Para acceder:

1. Navegue a la URL principal de la plataforma
2. Visualice el diseño moderno con partículas animadas
3. Seleccione su tipo de usuario en la sección de autenticación

### Autenticación

#### Proceso de Inicio de Sesión

1. Haga clic en el botón **"Continuar con Google"**
2. Autorice el acceso con su cuenta de Google
3. El sistema detectará automáticamente su rol según el email registrado:
   - **Cliente:** Será redirigido a la plataforma principal de cliente
   - **Administrador:** Será redirigido al Dashboard administrativo (email autorizado: joelmoreno270599@gmail.com)
4. **Primer Acceso:** Si es su primera vez, el sistema creará automáticamente su perfil con los datos de Google

### Características de la Landing

- **Diseño Responsive:** Se adapta a dispositivos móviles, tablets y escritorio
- **Animaciones Suaves:** Efectos visuales modernos con Framer Motion
- **Partículas Animadas Mejoradas:** Fondo con átomos y partículas tecnológicas con efectos mejorados y movimiento fluido
- **Modo Oscuro/Claro:** Alternancia de temas para mejor visualización
- **Interactividad:** Las partículas responden al movimiento del cursor del usuario

---

## Experiencia de Cliente

### Navegación Principal

Como cliente, tiene acceso a las siguientes secciones:

#### 📋 Servicios Disponibles

La plataforma ofrece 6 categorías principales de servicios:

1. **Desarrollo Web**
   - Sitios web responsivos y adaptables
   - Aplicaciones web modernas con React, Next.js y TypeScript
   - Integración de bases de datos y APIs
   - Optimización SEO
   - Mantenimiento continuo

2. **Consultoría IT**
   - Análisis de infraestructura tecnológica
   - Recomendaciones de optimización
   - Implementación de mejores prácticas
   - Evaluación de seguridad
   - Planificación de crecimiento

3. **Soporte Técnico**
   - Soporte 24/7
   - Mantenimiento preventivo y correctivo
   - Resolución de problemas hardware/software
   - Monitorización de sistemas
   - Respaldos y recuperación

4. **Seguridad Informática**
   - Análisis de vulnerabilidades
   - Implementación de firewalls
   - Protección contra malware
   - Auditorías de seguridad
   - Capacitación en seguridad

5. **Publicidad**
   - Campañas de marketing digital
   - Gestión de redes sociales
   - Publicidad en Google Ads y Facebook Ads
   - Creación de contenido
   - Análisis de métricas

6. **Proyectos Académicos**
   - Asesoría en proyectos de investigación
   - Desarrollo de tesis y trabajos académicos
   - Revisión y corrección de documentos
   - Orientación metodológica
   - Apoyo en presentación

### Solicitar un Servicio

Para solicitar un servicio:

1. Navegue a la sección **"Servicios"**
2. Explore el catálogo de servicios disponibles organizados por categorías
3. Haga clic en **"Solicitar Servicio"** en el servicio deseado
4. Será redirigido a un formulario especializado de solicitud
5. Complete el formulario con la siguiente información:

   - **Nombre Completo:** Su nombre y apellido
   - **Email:** Correo electrónico de contacto
   - **Teléfono:** Número de teléfono con código de país (+593)
   - **Servicio de Interés:** Pre-seleccionado según el servicio que eligió
   - **Presupuesto Estimado:** Rango de presupuesto (opcional)
   - **Fecha Deseada:** Fecha preferida para iniciar el proyecto
   - **Descripción del Proyecto:** Detalles detallados del servicio requerido

6. Haga clic en **"Enviar Solicitud"**
7. Recibirá una confirmación de recepción en pantalla
8. La solicitud se guardará en la base de datos y será visible en el panel administrativo
9. El equipo se pondrá en contacto con usted en breve

### Seguimiento de Solicitudes

Después de enviar una solicitud, puede seguir su progreso en tiempo real:

- **Estado Pendiente:** Su solicitud está siendo revisada por el equipo administrativo
- **Estado Aprobada:** Un técnico ha sido asignado a su proyecto
- **Estado En Progreso:** El proyecto está siendo desarrollado
- **Estado Revisión:** El proyecto está en fase de revisión final
- **Estado Completado:** El proyecto ha finalizado exitosamente
- **Estado Cancelado:** La solicitud fue cancelada (notificación incluida)

**Notificaciones:**
- Recibirá notificaciones automáticas en cada cambio de estado
- Los administradores pueden ver todas las solicitudes en tiempo real
- El historial de cambios queda registrado en el sistema

### Gestión de Documentos

Los clientes pueden:
- Ver documentos relacionados con sus proyectos
- Descargar contratos y facturas
- Acceder a evidencias de trabajo técnico
- Consultar reportes de progreso

### Pagos y Facturación

Para realizar pagos:

1. Acceda a la sección **"Pagos"**
2. Visualice las facturas pendientes
3. Seleccione el método de pago
4. Complete la información de pago
5. Reciba confirmación y recibo digital

---

## Panel de Administrador

### Acceso al Dashboard

Los administradores acceden al dashboard con las credenciales autorizadas:
- **Email Restrictivo:** joelmoreno270599@gmail.com
- **Autenticación:** Google OAuth

### Vista General del Dashboard

El dashboard está completamente funcional y muestra métricas clave en tiempo real con datos reales de la base de datos:

#### Estadísticas Principales

- **👥 Total Clientes:** Número de clientes registrados en el sistema
- **🔧 Total Servicios:** Servicios activos disponibles en la plataforma
- **📊 Proyectos Activos:** Proyectos actualmente en desarrollo
- **💰 Ingresos:** Total de ingresos generados por servicios
- **📝 Solicitudes Pendientes:** Número de solicitudes esperando revisión
- **👨‍💻 Técnicos Disponibles:** Técnicos disponibles para asignación

#### Gráficos y Visualizaciones

- **Ingresos Mensuales:** Gráfico de tendencia de ingresos con datos históricos
- **Distribución de Servicios:** Porcentaje por categoría de servicio
- **Actividad Reciente:** Log de acciones recientes del sistema
- **Estado de Proyectos:** Distribución de proyectos por estado (pendiente, en progreso, completado)
- **Rendimiento de Técnicos:** Métricas de desempeño por técnico

### Gestión de Clientes

#### Crear Nuevo Cliente

1. Haga clic en **"+ Nuevo Cliente"**
2. Complete el formulario:
   - **Nombres:** Nombre del cliente
   - **Apellidos:** Apellido del cliente
   - **Email:** Correo electrónico
   - **Teléfono:** Número de contacto
   - **Empresa:** Nombre de la empresa (opcional)
   - **Estado:** Activo/Inactivo
3. Haga clic en **"Crear"**

#### Editar Cliente

1. Localice el cliente en la tabla
2. Haga clic en **"Editar"**
3. Modifique la información necesaria
4. Haga clic en **"Actualizar"**

#### Eliminar Cliente

1. Localice el cliente en la tabla
2. Haga clic en **"Eliminar"**
3. Confirme la acción

### Gestión de Servicios

#### Crear Nuevo Servicio

1. Haga clic en **"+ Nuevo Servicio"**
2. Complete el formulario:
   - **Nombre:** Título del servicio
   - **Descripción:** Detalles del servicio
   - **Precio:** Costo del servicio
   - **Duración:** Tiempo estimado
   - **Categoría:** Clasificación del servicio
   - **Estado:** Activo/Inactivo
3. Haga clic en **"Crear"**

#### Editar Servicio

1. Localice el servicio en el grid
2. Haga clic en **"Editar"**
3. Modifique la información necesaria
4. Haga clic en **"Actualizar"**

#### Eliminar Servicio

1. Localice el servicio en el grid
2. Haga clic en **"Eliminar"**
3. Confirme la acción

### Gestión de Técnicos

#### Funcionalidades Disponibles

- **Registrar Técnicos:** Agregar nuevos técnicos al sistema
- **Asignar Proyectos:** Asignar técnicos a proyectos específicos
- **Seguimiento de Rendimiento:** Evaluar el desempeño técnico
- **Gestión de Disponibilidad:** Control de horarios y disponibilidad

### Gestión de Proyectos

#### Flujo de Trabajo

1. **Solicitud Recibida:** Cliente envía solicitud
2. **Revisión Administrativa:** Admin aprueba/rechaza
3. **Asignación de Técnico:** Admin asigna técnico
4. **Ejecución:** Técnico desarrolla el proyecto
5. **Entrega:** Cliente recibe el servicio
6. **Cierre:** Proyecto finalizado y archivado

#### Estados del Proyecto

- **PENDIENTE:** Esperando asignación
- **ASIGNADO:** Técnico asignado
- **EN_PROGRESO:** En desarrollo
- **REVISION:** En revisión por cliente
- **COMPLETADO:** Finalizado exitosamente
- **CANCELADO:** Cancelado por alguna razón

### Gestión de Pagos

#### Registrar Pagos

1. Acceda a la sección **"Pagos"**
2. Seleccione la factura pendiente
3. Registre el pago con:
   - **Monto:** Cantidad pagada
   - **Método:** Forma de pago
   - **Fecha:** Fecha del pago
   - **Referencia:** Número de referencia
4. Confirme el registro

#### Generar Facturas

1. Seleccione el proyecto completado
2. Haga clic en **"Generar Factura"**
3. Complete los detalles de facturación
4. Envíe la factura al cliente

### Gestión de Incidencias

#### Reportar Incidencia

1. Acceda a la sección **"Incidencias"**
2. Haga clic en **"+ Nueva Incidencia"**
3. Complete el formulario:
   - **Título:** Descripción breve
   - **Descripción:** Detalles del problema
   - **Prioridad:** Alta/Media/Baja
   - **Asignado a:** Técnico responsable
4. Haga clic en **"Crear"**

#### Seguimiento de Incidencias

- **Prioridad Alta:** Atención inmediata (24h)
- **Prioridad Media:** Atención estándar (48h)
- **Prioridad Baja:** Atención programada (72h)

### Reportes y Documentación

#### Generar Reportes

1. Acceda a la sección **"Reportes"**
2. Seleccione el tipo de reporte:
   - **Reporte de Ventas:** Resumen de ingresos
   - **Reporte de Proyectos:** Estado de proyectos
   - **Reporte de Clientes:** Análisis de clientes
3. Seleccione el período de tiempo
4. Haga clic en **"Generar"**
5. Descargue en PDF o Excel

#### Gestión Documental

- **Subir Documentos:** Contratos, facturas, evidencias
- **Organizar por Proyecto:** Archivos por cliente/proyecto
- **Control de Versiones:** Historial de documentos
- **Permisos de Acceso:** Control quién puede ver qué

---

## Guía de Roles y Permisos

### Rol: Cliente

**Permisos:**
- ✅ Ver catálogo de servicios
- ✅ Solicitar nuevos servicios
- ✅ Ver sus proyectos asignados
- ✅ Descargar documentos de sus proyectos
- ✅ Realizar pagos
- ✅ Ver historial de transacciones
- ✅ Enviar mensajes de soporte

**Restricciones:**
- ❌ No puede gestionar otros clientes
- ❌ No puede modificar servicios
- ❌ No tiene acceso al dashboard administrativo
- ❌ No puede asignar técnicos

### Rol: Administrador

**Permisos:**
- ✅ Gestión completa de clientes (CRUD)
- ✅ Gestión completa de servicios (CRUD)
- ✅ Gestión completa de técnicos (CRUD)
- ✅ Gestión de proyectos y asignaciones
- ✅ Gestión de pagos y facturación
- ✅ Gestión de incidencias
- ✅ Generación de reportes
- ✅ Gestión documental
- ✅ Auditoría del sistema
- ✅ Configuración de la plataforma

**Restricciones:**
- ❌ Solo acceso autorizado por email específico
- ❌ Debe mantener seguridad de credenciales

### Rol: Técnico

**Permisos:**
- ✅ Ver proyectos asignados
- ✅ Actualizar estado de proyectos
- ✅ Subir evidencias de trabajo
- ✅ Gestionar incidencias asignadas
- ✅ Comunicarse con clientes

**Restricciones:**
- ❌ No puede acceder a información de otros técnicos
- ❌ No puede modificar precios
- ❌ No tiene acceso a información financiera

---

## Soporte y Contacto

### Centro de Ayuda

La plataforma incluye un centro de ayuda con:

- **Preguntas Frecuentes:** Respuestas a dudas comunes
- **Tutoriales:** Guías paso a paso
- **Documentación Técnica:** Información detallada
- **Vídeos:** Demostraciones visuales

### Contacto Directo

Para asistencia personalizada:

- **Email:** soporte@serviciosdigitaleszapata.com
- **Teléfono:** +593 999 999 999
- **Horario:** Lunes a Viernes, 9:00 - 18:00
- **Tiempo de Respuesta:** 24-48 horas

### Recursos Adicionales

- **Blog Tecnológico:** Artículos sobre tecnología y tendencias
- **Legislación Laboral:** Información sobre derechos laborales ecuatorianos
- **Redes Avanzadas:** Documentación sobre redes y seguridad

---

## Consejos de Uso

### Para Clientes

1. **Describa Detalladamente:** Cuanto más detalle en la solicitud, mejor será el resultado
2. **Mantenga Contacto:** Responda rápidamente a comunicaciones del equipo
3. **Verifique Documentos:** Revise contratos y facturas antes de aprobar
4. **Proporcione Feedback:** Ayude a mejorar el servicio con su opinión

### Para Administradores

1. **Mantenga Actualizados:** Revise regularmente el dashboard
2. **Asigne Adecuadamente:** Considere la especialización del técnico
3. **Monitoree Proyectos:** Mantenga seguimiento del progreso
4. **Documente Todo:** Mantenga registros de todas las transacciones

---

## Seguridad y Privacidad

### Medidas de Seguridad

- **Autenticación Segura:** JWT y Google OAuth
- **Encriptación:** Datos protegidos con bcrypt
- **HTTPS:** Comunicaciones encriptadas
- **Rate Limiting:** Protección contra ataques
- **Sanitización:** Protección contra XSS y SQL Injection

### Privacidad de Datos

- Los datos personales son protegidos según la legislación ecuatoriana
- Información financiera es confidencial
- Historial de actividad es auditado
- Cumplimiento con normas de protección de datos

---

## Actualizaciones y Mejoras

La plataforma se actualiza regularmente con:
- Nuevas funcionalidades
- Mejoras de seguridad
- Optimizaciones de rendimiento
- Corrección de errores

Manténgase informado sobre actualizaciones a través del blog y notificaciones del sistema.

---

## Requisitos del Sistema

### Para Clientes

- **Navegador:** Chrome, Firefox, Safari, Edge (últimas versiones)
- **Conexión:** Internet estable
- **Resolución:** Mínimo 1024x768

### Para Administradores

- **Navegador:** Chrome o Firefox recomendado
- **Conexión:** Internet estable de alta velocidad
- **Resolución:** Mínimo 1366x768
- **Dispositivo:** Computadora de escritorio o laptop

---

## Conclusión

**Servicios Digitales Zapata** es una plataforma completa diseñada para facilitar la gestión de servicios tecnológicos. Tanto clientes como administradores cuentan con herramientas intuitivas y potentes para optimizar sus procesos.

Para más información o asistencia, no dude en contactar a nuestro equipo de soporte.

---

**© 2026 Servicios Digitales Zapata. Todos los derechos reservados.**

*Desarrollado con React 19, Next.js 15, TypeScript, NestJS y PostgreSQL siguiendo estándares modernos de desarrollo web.*