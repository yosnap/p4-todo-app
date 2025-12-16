# Seguridad en Supabase: Row Level Security (RLS)

Este documento explica cómo aseguramos que cada usuario solo acceda a sus propios datos en el Proyecto P4.

## 1. ¿Qué es RLS (Row Level Security)?
Row Level Security es una característica de PostgreSQL que restringe qué filas puede consultar o modificar un usuario en una tabla.

A diferencia de la seguridad tradicional basada en backend (donde una API intermedia filtra los datos), en Supabase el **cliente (frontend)** consulta la base de datos directamente. RLS actúa como el "firewall" dentro de la propia base de datos, evaluando cada petición contra reglas predefinidas.

## 2. ¿Por qué es necesario?
Sin RLS, cualquier usuario con la clave pública (`anon key`) de Supabase podría ejecutar:
```js
supabase.from('todos').select('*') // ¡Devolvería TODAS las tareas de TODOS los usuarios!
```
Con RLS habilitado, esa misma consulta solo devuelve las filas que cumplen la política de seguridad (i.e., las del usuario actual). Es **crítico** para la privacidad.

## 3. Políticas para la tabla `todos`

Para nuestra To-Do App, aplicaremos el modelo de **"Propietario Privado"**: un registro pertenece únicamente al usuario referenciado en `user_id`.

> **Pre-requisito**: Ejecutar `ALTER TABLE todos ENABLE ROW LEVEL SECURITY;`

### 3.1 Política de Lectura (SELECT)
Permite ver filas donde el `user_id` de la fila coincide con el ID del usuario autenticado (`auth.uid()`).

```sql
CREATE POLICY "Enable read access for owners"
ON public.todos
FOR SELECT
USING (auth.uid() = user_id);
```

### 3.2 Política de Creación (INSERT)
Permite insertar filas solo si el `user_id` de la nueva fila coincide con el usuario autenticado. `WITH CHECK` asegura que no puedas insertar una tarea a nombre de otro usuario.

```sql
CREATE POLICY "Enable insert for owners"
ON public.todos
FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

### 3.3 Política de Actualización (UPDATE)
Permite modificar filas existentes solo si pertenecen al usuario.

```sql
CREATE POLICY "Enable update for owners"
ON public.todos
FOR UPDATE
USING (auth.uid() = user_id);
```

### 3.4 Política de Eliminación (DELETE)
Permite borrar filas existentes solo si pertenecen al usuario.

```sql
CREATE POLICY "Enable delete for owners"
ON public.todos
FOR DELETE
USING (auth.uid() = user_id);
```

## 4. Resumen
Con estas 4 políticas activas, la tabla `todos` es segura por defecto. Incluso si un atacante intenta manipular las llamadas API desde el navegador, la base de datos rechazará cualquier operación que no cumpla `auth.uid() = user_id`.
