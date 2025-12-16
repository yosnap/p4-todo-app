# Modelo de Datos: To-Do App (P4)

## 1. Schema: `public.todos`

Tabla principal para almacenar las tareas de los usuarios.

| Campo         | Tipo          | Restricciones | Default             | Descripción                                           |
| :------------ | :------------ | :------------ | :------------------ | :---------------------------------------------------- |
| `id`          | `uuid`        | PK, Not Null  | `gen_random_uuid()` | Identificador único.                                  |
| `user_id`     | `uuid`        | FK, Not Null  | `auth.uid()`        | Referencia al usuario (`auth.users`).                 |
| `title`       | `text`        | Not Null      | -                   | Descripción de la tarea (Check: `length(title) > 0`). |
| `is_complete` | `boolean`     | Not Null      | `false`             | Estado de la tarea.                                   |
| `inserted_at` | `timestamptz` | Not Null      | `now()`             | Fecha de creación.                                    |
| `updated_at`  | `timestamptz` | Not Null      | `now()`             | Última actualización.                                 |

### Definición SQL (Supabase)

```sql
create table public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null default auth.uid(),
  title text not null check (char_length(title) > 0),
  is_complete boolean not null default false,
  inserted_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Habilitar RLS
alter table public.todos enable row level security;
```

## 2. Índices Sugeridos

Para optimizar las consultas más frecuentes (filtrar por usuario y ordenar por fecha).

```sql
-- Filtrado rápido por usuario (esencial para RLS)
create index todos_user_id_idx on public.todos (user_id);

-- Ordenamiento cronológico en dashboard
create index todos_inserted_at_idx on public.todos (inserted_at desc);
```

## 3. Row Level Security (RLS) policies

Políticas explícitas para aislar datos. Asumen usuario autenticado.

```sql
-- SELECT: Ver solo mis tareas
create policy "Ver mis tareas" on public.todos
for select using (auth.uid() = user_id);

-- INSERT: Crear tareas solo para mí
create policy "Crear mis tareas" on public.todos
for insert with check (auth.uid() = user_id);

-- UPDATE: Modificar solo mis tareas
create policy "Editar mis tareas" on public.todos
for update using (auth.uid() = user_id);

-- DELETE: Borrar solo mis tareas
create policy "Borrar mis tareas" on public.todos
for delete using (auth.uid() = user_id);
```

## 4. Ejemplos de Registros (JSON)

Ejemplo de cómo se vería la respuesta de la API para un cliente.

```json
[
  {
    "id": "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
    "user_id": "d0d6l4k3-...",
    "title": "Comprar café de especialidad",
    "is_complete": false,
    "inserted_at": "2023-10-27T10:00:00Z",
    "updated_at": "2023-10-27T10:00:00Z"
  },
  {
    "id": "b1ffcd22-1d1c-5ff9-cc7e-7cc0ce491b22",
    "user_id": "d0d6l4k3-...",
    "title": "Revisar PR de autenticación",
    "is_complete": true,
    "inserted_at": "2023-10-26T15:30:00Z",
    "updated_at": "2023-10-27T09:15:00Z"
  }
]
```
