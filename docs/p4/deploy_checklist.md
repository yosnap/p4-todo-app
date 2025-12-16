# Checklist de Despliegue (Deploy)

## Pre-Requisitos
- [ ] Repositorio pusheado a GitHub/GitLab.
- [ ] Proyecto creado en Supabase.
- [ ] Cuenta en Vercel.

## 1. Supabase (Producción)
- [ ] Tablas creadas (`todos`).
- [ ] Políticas RLS activas y verificadas.
- [ ] Site URL en Auth Settings configurada (para redirects de emails si aplica).
  - *Para MVP simple sin confirmación: Desactivar "Enable Email Confirmations" en Auth > Providers > Email para facilitar pruebas.*

## 2. Vercel (Configuración)
- [ ] "Import Project" desde Git.
- [ ] Framework Preset: `Vite`.
- [ ] Root Directory: `./` (o la raíz del proyecto).
- [ ] Build Command: `npm run build` (default).
- [ ] Output Directory: `dist` (default).

## 3. Variables de Entorno (Environment Variables)
Configurar en Vercel > Settings > Environment Variables:

| Clave                    | Valor (Ejemplo)                |
| :----------------------- | :----------------------------- |
| `VITE_SUPABASE_URL`      | `https://xyzpdq.supabase.co`   |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5c...` |

> **Nota**: Asegurarse de que estas variables comiencen con `VITE_` para que Vite las exponga al frontend.

## 4. Verificación Post-Deploy
- [ ] Navegar a la URL de producción (e.g., `p4-todo-app.vercel.app`).
- [ ] Verificar que carga la Home (o redirect a Login).
- [ ] Probar registro de usuario nuevo.
- [ ] Crear una tarea y recargar la página (verificar persistencia).
- [ ] Verificar logs en Vercel Dashboard si hay errores en blanco.

## 5. Mantenimiento
- [ ] Monitorear uso en Supabase Dashboard (Free Tier limits).
