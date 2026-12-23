# Agenda Estudiantil

Aplicación web ampliada con un back-end en **Node.js** y **Express** que expone una **API REST** para gestionar tareas estudiantiles, consumida desde el front-end mediante `fetch`.

## Requisitos previos
- Node.js instalado (v18 o superior recomendado).

## Instrucciones de ejecución
1. Instalar las dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor:
   ```bash
   node server.js
   ```
3. Abrir en el navegador:
   ```text
   http://localhost:3000
   ```

## Endpoints de la API
- `GET /api/tareas` - Lista todas las tareas (`200`).
- `GET /api/tareas/:id` - Obtiene una tarea por ID (`200`, `404`).
- `POST /api/tareas` - Registra una nueva tarea (`201`, `400`).
- `PUT /api/tareas/:id` - Actualiza una tarea existente (`200`, `400`, `404`).
- `DELETE /api/tareas/:id` - Elimina una tarea (`200`, `404`).
