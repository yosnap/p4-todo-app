# Project P4: To-Do App (Vue 3 + Supabase)

Documentación central para el desarrollo y despliegue del MVP.

## 1. Configuración de Entorno (Environment Variables)
Para desarrollo local (`.env.local`) y producción en Vercel.

| Variable                 | Descripción                      | Dónde encontrarla |
| :----------------------- | :------------------------------- | :---------------- |
| `VITE_SUPABASE_URL`      | URL del proyecto Supabase        | Settings > API    |
| `VITE_SUPABASE_ANON_KEY` | Clave pública (puedes exponerla) | Settings > API    |

> **Nota**: Vite requiere el prefijo `VITE_` para exponer variables al cliente.

## 2. Validación de RLS (Seguridad)
Antes de desplegar, verifica que las políticas protegen los datos:

1.  **En Supabase Studio**: Ve a *Authentication > Policies*. Asegúrate de que RLS esté **Enabled** en la tabla `todos`.
2.  **Prueba Manual**:
    -   Loguéate con el Usuario A. Crea una tarea.
    -   Loguéate con el Usuario B.
    -   Intenta acceder a las tareas del Usuario A (no deberían aparecer).
3.  **Verificación de Logs**: En PostgREST logs, busca errores `401 Unauthorized` si intentas acceder sin token.

## 3. Despliegue en Vercel
1.  Conecta tu repositorio GitHub.
2.  Importa el proyecto como "Vite".
3.  Agrega las **Environment Variables** (paso 1).
4.  Deploy.
5.  **Post-Deploy**: Visita la URL generada y crea un usuario de prueba para verificar conexión a BD.

## 4. Troubleshooting Checklist

### Pantalla blanca o carga infinita
- [ ] ¿Están definidas `VITE_SUPABASE_URL` y `KEY`?
- [ ] Consola del navegador: ¿Errores de red (404/500)?

### "Database error saving new user"
- [ ] ¿Está habilitado el Signups en Supabase Auth?
- [ ] ¿Hay triggers de Postgres fallando?

### No veo mis tareas (pero no hay error)
- [ ] **RLS Bloqueante**: Revisa si la política `SELECT` usa `auth.uid() = user_id`.
- [ ] **UUID Mismatch**: ¿Estás guardando el `user_id` correctamente al crear la tarea?

### Error 401/403 constante
- [ ] ¿Token expirado? Prueba desloguearte y volver a entrar.
- [ ] ¿Reloj del sistema desincronizado? (Afecta validación JWT).
