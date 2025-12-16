# Arquitectura Conceptual: To-Do App (Vue 3 + Supabase)

Este documento detalla la arquitectura técnica para el MVP de la aplicación de tareas.

## 1. Visión General de la Arquitectura
La aplicación sigue un modelo **Single Page Application (SPA)** servida por Vite/Vercel, que se conecta directamente a **Supabase** (BaaS) para autenticación y persistencia de datos.

```mermaid
graph LR
    User[Usuario] --> SPA[Vue 3 SPA (Vercel)]
    SPA -->|Auth & Data (HTTPS)| Supabase[Supabase Project]
    Supabase --> DB[(PostgreSQL)]
    Supabase --> Auth[GoTrue Auth]
```

## 2. Componentes y Vistas Principales

### Jerarquía de Vistas (Pages)
| Vista            | Ruta             | Responsabilidad                                              | Estado Clave           |
| :--------------- | :--------------- | :----------------------------------------------------------- | :--------------------- |
| **LoginView**    | `/auth/login`    | Autenticación de usuarios existentes.                        | `loading`, `error`     |
| **RegisterView** | `/auth/register` | Registro de nuevos usuarios.                                 | `loading`, `error`     |
| **Dashboard**    | `/`              | Vista principal protegida. Contenedor de la lista de tareas. | `tasks[]`, `isLoading` |

### Componentes Core
1.  **`App.vue`**: Orquestador global. Maneja la sesión inicial (`onAuthStateChange`).
2.  **`AuthGuard`**: Middleware de Vue Router para proteger rutas (`meta: { requiresAuth: true }`).
3.  **`TaskList.vue`**: Renderiza la lista de `TaskItem`. Maneja estados vacíos (Empty States) y esqueletos de carga.
4.  **`TaskItem.vue`**: Componente presentacional para una tarea individual. Emite eventos (`update`, `delete`).
5.  **`NewTaskForm.vue`**: Input controlado para crear tareas.

## 3. Flujo de Autenticación
El sistema utiliza **Supabase Auth** con persistencia local.

1.  **Inicio (App Mount)**:
    - Se consulta `supabase.auth.getSession()`.
    - Si existe sesión válida -> Estado `user` en Pinia se hidrata.
    - Si no -> Usuario permanece como `guest` (redirigido si intenta acceder a rutas protegidas).
2.  **Login**:
    - Usuario introduce credenciales.
    - Se llama a `signInWithPassword`.
    - Éxito: Guardar usuario en store -> Router push `/`.
    - Error: Mostrar Toast con mensaje.
3.  **Logout**:
    - `signOut` limpia LocalStorage y estado Pinia.
    - Redirección inmediata a `/auth/login`.

## 4. Estrategia de Datos (CRUD y Store)

Utilizaremos **Pinia** para gestionar el estado de servidor (Server State caching).

### Store: `useTaskStore`

-   **State**:
    ```js
    state: () => ({
      tasks: [],      // Array local de tareas
      loading: false, // Spinner global de carga
      error: null     // Mensajes de error para UI
    })
    ```

-   **Operaciones (Actions)**:

    1.  **Fetch (READ)**
        -   Query: `select('*').order('inserted_at', { ascending: false })`
        -   Manejo: Set `loading = true` -> Fetch -> Set `tasks` -> Set `loading = false`.
        -   **Empty State**: Si `tasks.length === 0`, la UI muestra ilustración "Sin tareas".

    2.  **Add (CREATE)**
        -   Query: `insert({ title, user_id })`.
        -   Optimistic Update: No necesario para MVP (esperar respuesta del servidor asegura consistencia de IDs).
        -   Post-exito: Agregar la tarea retornada al inicio del array `tasks`.

    3.  **Update (UPDATE)**
        -   Query: `update({ is_complete }).eq('id', id)`.
        -   **UX**: Actualización inmediata en UI (Optimistic UI) mientras se envía petición. Si falla, revertir cambio.

    4.  **Delete (DELETE)**
        -   Query: `delete().eq('id', id)`.
        -   **UX**: Optimistic delete (remover del array inmediatamente).

## 5. Manejo de Estados de UI
Para garantizar una UX robusta, cada vista implementa 4 estados base:

1.  **Loading**: Skeletons o Spinner mientras se obtienen datos.
2.  **Success (Data)**: Se muestra la lista de tareas.
3.  **Empty**: "No tienes tareas pendientes. ¡Agrega una!" (Visible solo si fetch termina sin datos).
4.  **Error**: Alerta closable si falla la red o la API.

## 6. Consideraciones de Seguridad (RLS)
El frontend **nunca** es confiable. La seguridad reside en la base de datos (PostgreSQL).

-   **Principio**: "Todo acceso a la tabla `todos` pasa por políticas RLS".
-   **Validación**:
    -   El frontend envía el JWT del usuario en cada petición (automático por cliente Supabase).
    -   Postgres verifica `auth.uid() == row.user_id`.
-   **Prevención de Fugas**:
    -   RLS configurado para `SELECT`: Un usuario literalmente no puede ver filas de otros, aunque modifique el cliente JS para pedir `select al rows`.

---
*Este documento sirve como guía maestra para la implementación del código.*
