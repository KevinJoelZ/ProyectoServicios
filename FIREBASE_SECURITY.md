# Firebase Realtime Database Security Rules

## Reglas de Seguridad Mejoradas

He actualizado las reglas de seguridad para Firebase Realtime Database con las siguientes mejoras:

## Mejoras Implementadas

### 1. ✅ Corregida lógica circular en users
- Eliminada la validación circular que causaba errores
- Ahora solo el super admin puede leer/escribir users
- Simplificación de la lógica de acceso

### 2. ✅ Validación básica de datos
- Validación de campos requeridos en cada colección
- Validación de tipos de datos (string, number, boolean)
- Validación de formatos (email, rangos numéricos)
- Validación de valores permitidos (estados, tipos, roles)

### 3. ✅ Simplificación de reglas
- Estructura más clara y mantenible
- Validaciones consistentes en todas las colecciones
- Índices optimizados para consultas eficientes
- Separación clara entre lectura, escritura y validación

## Cómo Implementar las Reglas

### Paso 1: Acceder a Firebase Console
1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto "proyecto-servicios-7d582"
3. En el menú izquierdo, selecciona "Realtime Database"

### Paso 2: Configurar las Reglas
1. Haz clic en la pestaña "Reglas" (Rules)
2. Copia el contenido del archivo `firebase-rules.json`
3. Reemplaza las reglas actuales con el nuevo contenido
4. Haz clic en "Publicar" (Publish)

## Estructura de las Reglas Mejoradas

### Reglas Generales
- **`.read: false` y `.write: false`**: Por defecto, acceso denegado
- **Autenticación requerida**: `auth != null` en todas las reglas
- **Super Admin exclusivo**: `auth.token.email == 'joelmoreno270599@gmail.com'` para operaciones críticas

### Validaciones por Colección

#### `users`
- **Campos requeridos**: email, nombres, apellidos, rol, estado
- **Validación email**: Formato válido con regex
- **Roles permitidos**: ADMIN, CLIENT, TECHNICIAN, SUPERVISOR
- **Estados permitidos**: ACTIVE, INACTIVE, PENDING
- **Índices**: email, rol, estado

#### `clientes`
- **Campos requeridos**: nombres, apellidos, email, telefono, estado
- **Validación email**: Formato válido
- **Estados permitidos**: ACTIVE, INACTIVE, PENDING
- **Índices**: userId, estado, email

#### `tecnicos`
- **Campos requeridos**: nombres, apellidos, email, telefono, especialidad, estado
- **Validación email**: Formato válido
- **Estados permitidos**: ACTIVE, INACTIVE, PENDING
- **Índices**: userId, estado, especialidad

#### `servicios`
- **Campos requeridos**: nombre, descripcion, precio, categoria, estado
- **Validación nombre**: No vacío
- **Validación precio**: Número >= 0
- **Estados permitidos**: ACTIVE, INACTIVE
- **Índices**: categoria, estado, precio

#### `solicitudes`
- **Campos requeridos**: clienteId, servicioId, descripcion, estado, fecha_creacion
- **Estados permitidos**: PENDING, IN_PROGRESS, COMPLETED, CANCELLED
- **Índices**: clienteId, servicioId, estado, fecha_creacion

#### `proyectos`
- **Campos requeridos**: clienteId, tecnicoId, solicitudId, estado, avance
- **Validación avance**: Número entre 0 y 100
- **Estados permitidos**: PENDING, IN_PROGRESS, COMPLETED, CANCELLED
- **Índices**: clienteId, tecnicoId, estado, avance

#### `pagos`
- **Campos requeridos**: clienteId, proyectoId, monto, estado, fecha_pago
- **Validación monto**: Número > 0
- **Estados permitidos**: PENDING, COMPLETED, CANCELLED, REFUNDED
- **Índices**: clienteId, proyectoId, estado, fecha_pago

#### `documentos`
- **Campos requeridos**: nombre, tipo, url, proyectoId, estado
- **Tipos permitidos**: CONTRACT, INVOICE, REPORT, EVIDENCE, OTHER
- **Estados permitidos**: ACTIVE, INACTIVE, DELETED
- **Índices**: proyectoId, tipo, estado

#### `notificaciones`
- **Campos requeridos**: userId, titulo, mensaje, tipo, leido
- **Tipos permitidos**: INFO, WARNING, ERROR, SUCCESS
- **Validación leido**: Booleano
- **Índices**: userId, tipo, leido

#### `logs`
- **Campos requeridos**: accion, userId, fecha, ip
- **Validación accion**: String no vacío
- **Índices**: userId, accion, fecha

#### `auditoria`
- **Campos requeridos**: entidad, accion, userId, fecha, cambios
- **Acciones permitidas**: CREATE, UPDATE, DELETE
- **Índices**: entidad, accion, userId, fecha

## Control de Acceso Simplificado

### Super Admin (joelmoreno270599@gmail.com)
- **Lectura**: Todas las colecciones
- **Escritura**: Todas las colecciones
- **Propósito**: Control total del sistema

### Usuarios Autenticados
- **Lectura**: clientes, tecnicos, servicios, solicitudes, proyectos, pagos, documentos
- **Escritura**: solicitudes, proyectos (según lógica de negocio)
- **Restricción**: No pueden escribir en users, logs, auditoria

## Ventajas de las Nuevas Reglas

### 1. **Sin lógica circular**
- Eliminó el problema de dependencia circular en users
- Validaciones más directas y confiables

### 2. **Validación de datos robusta**
- Evita datos malformados en la base de datos
- Garantiza integridad de la información
- Validación de tipos y formatos

### 3. **Mantenibilidad mejorada**
- Estructura consistente en todas las colecciones
- Fácil de entender y modificar
- Validaciones centralizadas

### 4. **Performance optimizada**
- Índices configurados para consultas eficientes
- Reducción de reglas complejas
- Mejor rendimiento en operaciones

## Testing de Reglas

Para probar las reglas en Firebase Console:
1. Ve a la pestaña "Reglas"
2. Usa el simulador de reglas (Simulator)
3. Prueba diferentes escenarios:
   - Crear usuario sin campos requeridos
   - Insertar email inválido
   - Usar rol no permitido
   - Probar rangos numéricos incorrectos

## Comandos para Deploy (Opcional)

```bash
# Instalar Firebase CLI (si no está instalado)
npm install -g firebase-tools

# Login en Firebase
firebase login

# Inicializar proyecto (si no está configurado)
firebase init

# Deploy las reglas
firebase deploy --only database:rules
```

## Seguridad Adicional

### Mejoras de Seguridad
1. **Principio de menor privilegio**: Acceso mínimo necesario
2. **Validación de datos**: Integridad garantizada
3. **Super Admin controlado**: Solo un email autorizado
4. **Auditoría protegida**: Logs y auditoría restringidos
5. **Índices optimizados**: Performance y seguridad
6. **Sintaxis compatible**: Sin operadores no soportados por Firebase Realtime Database

### Recomendaciones Adicionales
1. Implementar Firebase App Check (gratuito)
2. Agregar rate limiting en el backend
3. Monitorear actividad en Firebase Console
4. Considerar Cloud Functions para validaciones complejas
5. Implementar testing de seguridad

## Archivo de Reglas

El archivo `firebase-rules.json` contiene las reglas mejoradas listas para copiar y pegar en Firebase Console.

## Soporte

Si encuentras problemas:
1. Verifica que los datos cumplan con las validaciones
2. Asegúrate de que el email del super admin sea correcto
3. Revisa los logs de Firebase Console
4. Usa el simulador de reglas para debugging
5. Verifica que los índices estén configurados correctamente