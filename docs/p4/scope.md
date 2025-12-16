# Proyecto P4: Scope & Objetivos (MVP)

## 1. Visión del Proyecto
Desarrollar una aplicación de gestión de tareas (To-Do App) minimalista y altamente performante. El propósito es validar la arquitectura "Serverless" moderna usando Vue 3 para el frontend y Supabase como backend completo (Auth + DB + RLS), desplegando en Vercel con integración continua.

## 2. Alcance MVP (In-Scope)

El MVP se centra exclusivamente en la gestión individual de tareas.

### Funcionalidades Core
-   **Autenticación**: Registro y Login con Email/Password. Persistencia de sesión segura.
-   **Gestión de Tareas (CRUD)**:
    -   Crear tareas rápidamente.
    -   Listar tareas ordenadas cronológicamente.
    -   Editar texto de tareas.
    -   Marcar como completadas (toggle).
    -   Eliminar tareas.
-   **Interfaz de Usuario**: Diseño limpio, mobile-first, con feedback inmediato (Optimistic UI).

## 3. User Stories (Historias de Usuario)

| ID        | Rol     | Historia                                                                                      | Criterio de Aceptación                                                                                                  |
| :-------- | :------ | :-------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **US-01** | Usuario | Como usuario nuevo, quiero registrarme con mi email para guardar mis tareas de forma privada. | El usuario recibe feedback de éxito/error. Al registrarse, inicia sesión automáticamente. Sus datos son privados (RLS). |
| **US-02** | Usuario | Como usuario recurrente, quiero loguearme para acceder a mis tareas guardadas.                | Login exitoso redirige al Dashboard. Sesión persiste al recargar.                                                       |
| **US-03** | Usuario | Como usuario organizado, quiero crear una tarea escribiendo su título y presionando Enter.    | La tarea aparece inmediatamente en la lista (arriba). El input se limpia. No permite tareas vacías.                     |
| **US-04** | Usuario | Como usuario, quiero marcar una tarea como completada para sentir progreso.                   | Click en checkbox tacha el texto visualmente. El estado persiste en BD.                                                 |
| **US-05** | Usuario | Como usuario, quiero eliminar tareas que ya no son relevantes.                                | Click en icono Trash elimina la tarea de la lista y de la BD.                                                           |

## 4. Criterios de "Done" (Definición de Hecho)

Para considerar una funcionalidad o historia terminada:
-   [ ] **Código**: Implementado en Vue 3 con `<script setup>` y Pinia.
-   [ ] **Estilos**: Responsivo y fiel al diseño (Clean UI).
-   [ ] **Estado**: Manejo correcto de Loading y Error states.
-   [ ] **Datos**: Persistencia verificada en Supabase `todos` table.
-   [ ] **Seguridad**: RLS validado (un usuario A no puede ver datos de usuario B).
-   [ ] **Deploy**: Desplegado y funcional en Vercel (Production Environment).

## 5. Fuera del Scope (No-Scope)
Para mantener el foco en el MVP, explícitamente **NO** incluiremos:
-   Recuperación de contraseña ("Forgot Password").
-   Confirmación de email (se desactiva para reducir fricción en MVP).
-   Categorías, etiquetas o fechas de vencimiento.
-   Subtareas o tareas anidadas.
-   Drag & Drop para reordenar.
-   Modo oscuro (Dark Mode).
-   Compartir listas (multi-usuario).

## 6. Riesgos y Mitigación

| Riesgo                   | Probabilidad | Mitigación                                                                                     |
| :----------------------- | :----------- | :--------------------------------------------------------------------------------------------- |
| **Complejidad de RLS**   | Media        | Documentar y probar las políticas SQL manualmente antes de integrar con frontend.              |
| **Latencia de Supabase** | Baja         | Usar Optimistic Updates en la UI para que se sienta instantáneo.                               |
| **Límites Free Tier**    | Baja         | Monitorear el uso. El MVP difícilmente excederá los límites de Supabase.                       |
| **Pérdida de Sesión**    | Media        | Implementar `onAuthStateChange` correctamente en `App.vue` para manejar renovaciones de token. |

## 7. Métricas de Éxito
Mediremos el éxito técnico y de producto con:
1.  **Time-to-First-Task (TTFT)**: < 2 minutos desde que el usuario entra a la landing hasta que crea su primera tarea.
2.  **Lighthouse Score**: > 90 en Performance y Accessibility.
3.  **Bundle Size**: < 200kb (gzip) para la carga inicial.
4.  **Estabilidad**: 0 errores de RLS reportados en logs durante las pruebas de aceptación.
