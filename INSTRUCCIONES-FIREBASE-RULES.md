# Instrucciones para Configurar Reglas de Seguridad de Firebase

## Paso 1: Acceder a Firebase Console

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto: `proyecto-servicios-7d582`
3. En el menú izquierdo, haz clic en **Realtime Database**

## Paso 2: Configurar Reglas de Seguridad

1. En la sección de Realtime Database, haz clic en la pestaña **Reglas** (Rules)
2. Verás que las reglas actuales probablemente están en modo de prueba o restrictivas
3. Copia el siguiente código de reglas:

```json
{
  "rules": {
    ".read": true,
    ".write": true,
    "usuarios": {
      ".indexOn": ["email"],
      "$uid": {
        ".read": true,
        ".write": true
      }
    },
    "clientes": {
      ".indexOn": ["email"],
      "$clienteId": {
        ".read": true,
        ".write": true
      }
    },
    "tecnicos": {
      ".indexOn": ["disponible"],
      "$tecnicoId": {
        ".read": true,
        ".write": true
      }
    },
    "servicios": {
      "$servicioId": {
        ".read": true,
        ".write": true
      }
    },
    "proyectos": {
      ".indexOn": ["clienteId", "tecnicoId"],
      "$proyectoId": {
        ".read": true,
        ".write": true
      }
    },
    "pagos": {
      ".indexOn": ["proyectoId"],
      "$pagoId": {
        ".read": true,
        ".write": true
      }
    },
    "documentos": {
      ".indexOn": ["proyectoId"],
      "$documentoId": {
        ".read": true,
        ".write": true
      }
    },
    "solicitudes": {
      "$solicitudId": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

4. Reemplaza el contenido actual con este código
5. Haz clic en **Publicar** (Publish)

## Paso 3: Verificar la Configuración

1. Después de publicar, verás un mensaje de confirmación
2. Las reglas ahora permiten lectura y escritura desde tu aplicación
3. Los índices están configurados para búsquedas eficientes

## Paso 4: Probar la Aplicación

1. Regresa a tu aplicación frontend
2. Intenta crear un nuevo cliente
3. Ahora debería funcionar correctamente y mostrar el mensaje de éxito

## Importante - Seguridad

⚠️ **Nota de Seguridad**: Estas reglas permiten acceso público para facilitar el desarrollo. Para producción, deberías implementar reglas más restrictivas basadas en autenticación:

```json
{
  "rules": {
    ".read": "auth != null",
    ".write": "auth != null",
    // ... reglas específicas por colección
  }
}
```

## Solución de Problemas

### Si todavía no funciona:

1. **Verifica la consola del navegador**:
   - Abre las herramientas de desarrollador (F12)
   - Ve a la pestaña Console
   - Busca errores de Firebase

2. **Verifica la configuración de Firebase**:
   - Asegúrate de que `databaseURL` esté configurado en `src/lib/firebase.ts`
   - Verifica que las credenciales sean correctas

3. **Verifica la conexión de red**:
   - Asegúrate de tener conexión a internet
   - Verifica que no haya bloqueadores de firewall

### Errores Comunes:

- **"Permission denied"**: Las reglas de seguridad no están configuradas correctamente
- **"Network error"**: Problema de conexión o URL incorrecta
- **"Invalid project ID"**: El ID del proyecto en la configuración es incorrecto

## Prueba Rápida

Para verificar que las reglas funcionan, puedes ejecutar este código en la consola del navegador:

```javascript
import { database } from './src/lib/firebase';
import { ref, set, push } from 'firebase/database';

const testRef = push(ref(database, 'test'));
set(testRef, { message: 'Test', timestamp: new Date().toISOString() })
  .then(() => console.log('✅ Test exitoso'))
  .catch(err => console.error('❌ Error:', err));
```

---

**Una vez configuradas las reglas, tu aplicación debería poder guardar y leer datos de Firebase sin problemas.**