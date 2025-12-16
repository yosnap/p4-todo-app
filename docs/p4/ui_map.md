# Mapa de UI y Arquitectura Frontend

## 1. Estructura de Rutas (Vue Router)

| Ruta             | Vista (Componente Page)            | Descripción                               | Protección (AuthGuard)               |
| :--------------- | :--------------------------------- | :---------------------------------------- | :----------------------------------- |
| `/`              | `HomeView.vue` (o `DashboardView`) | Vista principal. Muestra lista de tareas. | **Sí** (Redirige a login si no auth) |
| `/auth/login`    | `LoginView.vue`                    | Formulario de inicio de sesión.           | No (Redirige a home si ya auth)      |
| `/auth/register` | `RegisterView.vue`                 | Formulario de registro.                   | No                                   |

## 2. Jerarquía de Componentes

```mermaid
graph TD
    App.vue --> LayoutMain.vue
    LayoutMain.vue --> Navbar.vue
    LayoutMain.vue --> RouterView

    RouterView --> LoginView
    LoginView --> AuthForm.vue

    RouterView --> HomeView
    HomeView --> TaskSummary.vue
    HomeView --> AddTaskInput.vue
    HomeView --> TaskList.vue

    TaskList.vue --> TaskItem.vue
```

## 3. Descripción de Componentes Clave

### `App.vue`
- Inicializa el estado de autenticación (escucha cambios en `supabase.auth`).
- Contenedor global.

### `Navbar.vue`
- Muestra logo P4.
- Botón "Cerrar Sesión" (visible solo si hay usuario).
- Muestra email del usuario actual.

### `AddTaskInput.vue`
- Input de texto + Botón "Agregar".
- Emite evento o llama store para crear tarea.
- Validación: No permite tareas vacías.

### `TaskItem.vue`
- Checkbox (bindeado a `is_complete`).
- Texto de la tarea (con estilo tachado si está completa).
- Botón "Eliminar" (icono basura).
- Estado de carga local mientras se actualiza.

### `AuthForm.vue`
- Reutilizable para Login y Registro.
- Campos: Email, Password.
- Manejo de errores de Supabase.

## 4. Estilos Globales
- Variables CSS para colores (Tema claro/oscuro clean).
- Reset CSS básico.
- Tipografía moderna (Sans-serif, e.g., Inter o System UI).
