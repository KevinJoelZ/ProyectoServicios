# Redes avanzadas y legislacion laboral

Este documento explica como se aplicaron los fundamentos de redes avanzadas y la legislacion laboral ecuatoriana en la plataforma de servicios tecnologicos. La descripcion se basa en los archivos que actualmente existen en el proyecto.

> **Alcance:** la parte de redes contiene configuraciones tecnicas funcionales. La parte de legislacion laboral es un modulo informativo para consulta; no reemplaza asesoria juridica y no realiza calculos legales automaticos.

## 1. Arquitectura de comunicacion

La plataforma utiliza una arquitectura cliente-servidor:

```text
Navegador del usuario
        |
        | HTTP/HTTPS, JSON, Authorization
        v
Frontend Next.js (puerto 3000)
        |
        | peticiones REST
        v
Backend NestJS (puerto 4000)
        |
        +--> Firebase Authentication
        +--> Firebase Realtime Database
        +--> Firebase Storage
```

### Archivos principales

| Archivo | Aplicacion |
| --- | --- |
| `frontend/src/lib/firebase.ts` | Inicializa Firebase en el navegador, autenticacion y Realtime Database. |
| `backend/src/main.ts` | Arranca la API, Helmet, CORS, validacion global, Swagger y el puerto del servidor. |
| `backend/src/app.module.ts` | Configura modulos de la API, variables de entorno y limitacion de solicitudes. |
| `backend/src/firebase/firebase.service.ts` | Inicializa Firebase Admin para base de datos, autenticacion y almacenamiento. |
| `firebase-rules.json` | Define permisos, validaciones e indices de Firebase Realtime Database. |
| `backend/src/auth/` | Gestiona JWT, autenticacion y estrategias de acceso. |

## 2. Aplicacion de redes avanzadas

### 2.1 Modelo TCP/IP y HTTP

La comunicacion de la aplicacion se organiza de la siguiente manera:

- **Aplicacion:** HTTP/HTTPS y API REST para enviar y recibir datos en formato JSON.
- **Transporte:** TCP proporciona una comunicacion confiable entre navegador, frontend, backend y servicios externos.
- **Internet:** IP permite el direccionamiento entre los equipos y servidores.
- **Acceso a red:** depende de la red local o del proveedor de Internet donde se ejecuta la aplicacion.

En el backend, NestJS atiende solicitudes HTTP en el puerto configurado por `PORT` o en el puerto `4000` por defecto:

```ts
// backend/src/main.ts
await app.listen(process.env.PORT ?? 4000);
```

La aplicacion no configura manualmente HTTP/2, DNS, DHCP o una VPN dentro del codigo. HTTPS y DNS son responsabilidades del entorno de despliegue, por ejemplo Firebase Hosting o el proveedor donde se publique la API.

### 2.2 CORS: control de origenes

CORS permite que el frontend se comunique con la API y limita los origenes aceptados. Tambien habilita credenciales y define los metodos y encabezados permitidos:

```ts
// backend/src/main.ts
app.enableCors({
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
```

En produccion, la lista de `origin` debe cambiarse por los dominios reales del frontend. No se recomienda usar `origin: '*'` junto con credenciales.

### 2.3 Helmet y seguridad de cabeceras

Helmet agrega cabeceras HTTP de seguridad al backend y reduce la exposicion a configuraciones inseguras del navegador:

```ts
// backend/src/main.ts
import helmet from 'helmet';

const app = await NestFactory.create(AppModule);
app.use(helmet());
```

La dependencia se declara en `backend/package.json`:

```json
"helmet": "^8.3.0"
```

### 2.4 Limitacion de solicitudes

El modulo `ThrottlerModule` limita a 10 solicitudes por ventana de 60 segundos. Esta medida ayuda a reducir abuso, automatizaciones excesivas y algunos intentos basicos de denegacion de servicio:

```ts
// backend/src/app.module.ts
ThrottlerModule.forRoot([
  {
    ttl: 60000,
    limit: 10,
  },
]),
```

La dependencia utilizada es `@nestjs/throttler`, declarada en `backend/package.json`.

### 2.5 Validacion de datos y proteccion de la API

La API usa un `ValidationPipe` global para aceptar solamente propiedades esperadas, rechazar propiedades no declaradas y transformar los valores recibidos:

```ts
// backend/src/main.ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

Esto ayuda a evitar entradas inesperadas antes de que lleguen a los servicios de la aplicacion. Las reglas de datos de Firebase agregan una segunda capa de validacion.

### 2.6 Autenticacion, autorizacion y control de roles

La autenticacion usa JWT mediante `JwtModule` y Passport. Los tokens tienen una duracion de 15 minutos:

```ts
// backend/src/auth/auth.module.ts
JwtModule.register({
  secret: process.env.JWT_SECRET || 'default-secret-key',
  signOptions: { expiresIn: '15m' },
}),
```

El archivo `backend/src/auth/guards/roles.guard.ts` comprueba que el rol del usuario este dentro de los roles autorizados para una ruta:

```ts
return requiredRoles.some((role) => user.rol === role);
```

Los tipos de rol se encuentran en `backend/src/common/types/` y las estrategias JWT en `backend/src/auth/strategies/`.

### 2.7 Firebase, almacenamiento e indices

El cliente Firebase se configura en:

```ts
// frontend/src/lib/firebase.ts
const database = getDatabase(app);
const auth = getAuth(app);
```

El backend utiliza Firebase Admin y conecta Realtime Database y Storage:

```ts
// backend/src/firebase/firebase.service.ts
admin.initializeApp({
  credential: admin.credential.cert(credentialsPath),
  databaseURL: 'https://proyecto-servicios-7d582-default-rtdb.firebaseio.com',
  storageBucket: 'proyecto-servicios-7d582.appspot.com',
});

this.db = admin.database();
this.auth = admin.auth();
this.storage = admin.storage();
```

En `firebase-rules.json` se aplican:

- Lectura y escritura general denegadas por defecto.
- Acceso condicionado a usuarios autenticados.
- Escritura administrativa para datos sensibles como usuarios, pagos, documentos, logs y auditoria.
- Validacion de correo, roles, estados, montos, avances y tipos de documento.
- Indices con `.indexOn` para consultas por estado, usuario, proyecto y fecha.

Ejemplo de regla de validacion:

```json
"$proyectoId": {
  ".validate": "newData.hasChildren(['clienteId', 'tecnicoId', 'solicitudId', 'estado', 'avance']) && (newData.child('estado').val() == 'PENDING' || newData.child('estado').val() == 'IN_PROGRESS' || newData.child('estado').val() == 'COMPLETED' || newData.child('estado').val() == 'CANCELLED') && newData.child('avance').isNumber() && newData.child('avance').val() >= 0 && newData.child('avance').val() <= 100"
}
```

### 2.8 Documentacion y prueba de la API

Swagger se publica en la ruta `/api` del backend:

```ts
// backend/src/main.ts
const config = new DocumentBuilder()
  .setTitle('TechServices API')
  .setDescription('API documentation for TechServices platform')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
```

Esto permite revisar los endpoints y probar rutas protegidas usando el esquema Bearer Token.

## 3. Aplicacion de legislacion laboral

### 3.1 Ubicacion del modulo

La implementacion visible se encuentra en:

- `frontend/src/app/legislacion-laboral/page.tsx`: pagina informativa accesible desde el frontend.
- `frontend/src/components/navbar.tsx`: navegacion hacia el modulo, si el enlace esta habilitado.
- `frontend/src/components/ui/card.tsx`: componentes visuales usados para presentar cada tema.
- `ESTRUCTURA-PROYECTO.md`: descripcion de la finalidad del modulo.

La pagina utiliza componentes de interfaz para mostrar tarjetas de consulta:

```tsx
// frontend/src/app/legislacion-laboral/page.tsx
<Card>
  <CardHeader>
    <CardTitle>Codigo del Trabajo</CardTitle>
  </CardHeader>
  <CardContent>
    <p>
      <strong>Jornada Laboral:</strong> Maximo 40 horas semanales para el sector privado.
    </p>
  </CardContent>
</Card>
```

### 3.2 Temas incluidos

Actualmente la pagina presenta los siguientes contenidos:

| Tema | Contenido mostrado |
| --- | --- |
| Constitucion del Ecuador | Referencias a los articulos 326, 327 y 334. |
| Codigo del Trabajo | Jornada laboral, horas suplementarias, horas extraordinarias y vacaciones. |
| Decimos | Decimo tercero, decimo cuarto y fondo de reserva. |
| IESS | Aportaciones, seguro general y coberturas descritas en la interfaz. |
| Contratos laborales | Tiempo indeterminado, plazo fijo, ocasional y por obra cierta. |
| Seguridad y salud ocupacional | Obligaciones del empleador, EPP y capacitacion. |
| Emprendedores | SRI, IESS, facturacion, impuestos y contratos de prestacion de servicios. |

### 3.3 Como se relaciona con la plataforma

El contenido laboral sirve como apoyo informativo para los usuarios que administran servicios, clientes y tecnicos. Se relaciona conceptualmente con:

- `backend/src/tecnicos/`: gestion de tecnicos.
- `backend/src/clientes/`: gestion de clientes.
- `backend/src/proyectos/`: seguimiento de proyectos y asignacion de tecnicos.
- `backend/src/documentos/`: almacenamiento y organizacion de documentos, incluidos contratos.
- `backend/src/pagos/`: gestion de pagos y estados economicos.

Estos modulos gestionan operaciones de la plataforma, pero no aplican automaticamente leyes laborales ni generan contratos laborales.

### 3.4 Limites actuales

La implementacion actual de legislacion laboral:

- Es estatica y esta escrita directamente en `page.tsx`.
- No consulta una base de datos juridica.
- No calcula horas extra, beneficios, liquidaciones o aportes.
- No genera contratos laborales automaticamente.
- No valida la vigencia de porcentajes, fechas o reformas legales.
- Debe revisarse con fuentes oficiales y profesionales antes de utilizarse para una decision real.

## 4. Como ejecutar y comprobar

### Backend

Desde la carpeta `backend`:

```bash
npm install
npm run start:dev
```

La API se inicia normalmente en `http://localhost:4000` y Swagger en `http://localhost:4000/api`.

### Frontend

Desde la carpeta `frontend`:

```bash
npm install
npm run dev
```

La interfaz se inicia normalmente en `http://localhost:3000`. El modulo laboral se consulta en:

```text
http://localhost:3000/legislacion-laboral
```

### Comprobaciones recomendadas

1. Abrir Swagger y comprobar que la API responde.
2. Realizar una peticion desde el frontend y verificar que el origen esta permitido por CORS.
3. Enviar una propiedad no declarada y comprobar que `ValidationPipe` la rechaza.
4. Superar el limite configurado de solicitudes y comprobar la respuesta del throttler.
5. Revisar las cabeceras de seguridad enviadas por Helmet.
6. Acceder a la pagina laboral y comprobar que se muestran las tarjetas informativas.
7. Verificar en Firebase que las reglas rechazan lecturas o escrituras no autenticadas.

## 5. Archivos de referencia

- `backend/src/main.ts`
- `backend/src/app.module.ts`
- `backend/src/auth/auth.module.ts`
- `backend/src/auth/guards/roles.guard.ts`
- `backend/src/firebase/firebase.service.ts`
- `frontend/src/lib/firebase.ts`
- `frontend/src/app/legislacion-laboral/page.tsx`
- `firebase-rules.json`
- `backend/package.json`
- `ESTRUCTURA-PROYECTO.md`
