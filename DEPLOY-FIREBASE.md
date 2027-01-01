# Guía de Despliegue en Firebase Hosting

Esta guía te proporciona instrucciones paso a paso para desplegar la plataforma web en Firebase Hosting.

---

## Requisitos Previos

- Cuenta de Google
- Node.js instalado (v18 o superior)
- npm o yarn instalado
- Git instalado

---

## Paso 1: Instalar Firebase CLI

Abre tu terminal y ejecuta:

```bash
npm install -g firebase-tools
```

Verifica la instalación:

```bash
firebase --version
```

---

## Paso 2: Iniciar Sesión en Firebase

```bash
firebase login
```

Esto abrirá tu navegador para que inicies sesión con tu cuenta de Google.

---

## Paso 3: Crear Proyecto en Firebase Console

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en "Agregar proyecto"
3. Ingresa el nombre del proyecto (ej: `plataforma-servicios-tecnicos`)
4. Desactiva Google Analytics (opcional)
5. Haz clic en "Crear proyecto"
6. Espera a que se cree el proyecto

---

## Paso 4: Inicializar Firebase en el Proyecto

Navega al directorio del frontend:

```bash
cd frontend
```

Inicializa Firebase:

```bash
firebase init
```

El CLI te hará las siguientes preguntas:

1. **¿Qué características de Firebase quieres configurar?**
   - Selecciona: `Hosting: Configure files for Firebase Hosting and (optionally) set up GitHub Action deploys`
   - Presiona Espacio para seleccionar, luego Enter

2. **¿Para qué proyecto quieres usar?**
   - Selecciona el proyecto que creaste en la consola
   - Si no aparece, selecciona "Create a new project"

3. **¿Qué quieres usar como directorio público?**
   - Ingresa: `out`
   - (Firebase Hosting usa este directorio para los archivos estáticos)

4. **¿Quieres configurar como una aplicación de página única (SPA)?**
   - Responde: `Y` (Yes)
   - Esto reescribe todas las URLs a index.html

5. **¿Quieres configurar compilaciones automáticas con GitHub?**
   - Responde: `N` (No) para configuración manual

---

## Paso 5: Configurar Next.js para Exportación Estática

Modifica el archivo `next.config.ts` para habilitar la exportación estática:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
```

---

## Paso 6: Configurar Scripts de Package.json

Agrega el script de exportación en `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "export": "next build"
  }
}
```

---

## Paso 7: Construir el Proyecto

Ejecuta el siguiente comando para generar la build de producción:

```bash
npm run build
```

Esto generará el directorio `out` con los archivos estáticos.

---

## Paso 8: Configurar firebase.json

El archivo `firebase.json` se creó automáticamente en el paso 4. Verifica que tenga esta configuración:

```json
{
  "hosting": {
    "public": "out",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

---

## Paso 9: Crear archivo .firebaserc

Crea el archivo `.firebaserc` en la raíz del frontend:

```json
{
  "projects": {
    "default": "plataforma-servicios-tecnicos"
  }
}
```

Reemplaza `plataforma-servicios-tecnicos` con el ID real de tu proyecto Firebase.

---

## Paso 10: Desplegar a Firebase Hosting

Ejecuta el comando de despliegue:

```bash
firebase deploy
```

El CLI te mostrará:
- URLs de despliegue
- Tiempo estimado
- Progreso de subida

Al finalizar, obtendrás una URL como:
```
https://plataforma-servicios-tecnicos.web.app
```
Y también:
```
https://plataforma-servicios-tecnicos.firebaseapp.com
```

---

## Paso 11: Verificar el Despliegue

Abre la URL proporcionada en tu navegador para verificar que la plataforma funciona correctamente.

---

## Comandos Útiles

### Ver despliegues anteriores
```bash
firebase hosting:channels:list
```

### Ver la lista de sitios
```bash
firebase hosting:sites:list
```

### Abrir el sitio en el navegador
```bash
firebase open hosting:site
```

### Desplegar solo hosting
```bash
firebase deploy --only hosting
```

### Desplegar en un canal específico (preview)
```bash
firebase hosting:channel:deploy preview
```

---

## Configuración de Dominio Personalizado (Opcional)

1. Ve a Firebase Console
2. Selecciona tu proyecto
3. Navega a Hosting
4. Haz clic en "Dominio personalizado"
5. Ingresa tu dominio (ej: `tuservicios.com`)
6. Sigue las instrucciones para configurar los registros DNS

---

## Variables de Entorno

Si tu aplicación usa variables de entorno:

1. Crea un archivo `.env.production` en el frontend:

```env
NEXT_PUBLIC_API_URL=https://tu-backend-api.com
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=tu-cloud-name
```

2. Para Firebase Hosting, usa funciones de Firebase o configura las variables en el código de build.

---

## Actualizar el Despliegue

Cada vez que hagas cambios en el código:

1. Construye el proyecto:
   ```bash
   npm run build
   ```

2. Despliega:
   ```bash
   firebase deploy
   ```

---

## Solución de Problemas Comunes

### Error: "No such file or directory"
- Asegúrate de que el directorio `out` existe después de ejecutar `npm run build`

### Error: "Permission denied"
- Verifica que tienes los permisos necesarios en el proyecto Firebase
- Ejecuta `firebase login` nuevamente

### Las imágenes no cargan
- Firebase Hosting no optimiza imágenes automáticamente
- La configuración `unoptimized: true` en `next.config.ts` soluciona esto

### Rutas no encontradas (404)
- Verifica que la configuración de rewrites en `firebase.json` esté correcta
- Asegúrate de que `trailingSlash: true` esté en `next.config.ts`

---

## Despliegue Automatizado con GitHub Actions (Opcional)

Si quieres despliegue automático al hacer push a GitHub:

1. En Firebase Console, ve a Configuración > Integraciones
2. Conecta tu repositorio de GitHub
3. Configura el workflow de despliegue
4. Cada push a la rama principal desplegará automáticamente

---

## Consideraciones Importantes

- **Backend**: Firebase Hosting es solo para el frontend. El backend (NestJS) debe desplegarse en un servicio como Render, Railway, o Firebase Functions.
- **Base de Datos**: PostgreSQL debe estar en Supabase, Railway, o un servicio compatible.
- **Almacenamiento**: Cloudinary ya es un servicio externo, no requiere configuración adicional.
- **API Keys**: Nunca subas archivos `.env` con credenciales sensibles.

---

## Estructura Final del Proyecto

```
Proyecto Integrador Práctico/
├── frontend/
│   ├── .firebaserc
│   ├── firebase.json
│   ├── next.config.ts
│   ├── package.json
│   ├── out/              # Generado por npm run build
│   └── src/
├── backend/
└── DEPLOY-FIREBASE.md
```

---

## Resumen Rápido

```bash
# 1. Instalar Firebase CLI
npm install -g firebase-tools

# 2. Iniciar sesión
firebase login

# 3. Inicializar Firebase (en directorio frontend)
cd frontend
firebase init

# 4. Configurar next.config.ts con output: 'export'

# 5. Construir el proyecto
npm run build

# 6. Desplegar
firebase deploy
```

---

## Soporte

- [Documentación oficial de Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Documentación de Next.js Static Export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)

---

**Nota**: Esta guía asume que solo despliegas el frontend. Para el backend y la base de datos, consulta las guías específicas de despliegue para NestJS y PostgreSQL.
