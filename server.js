const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para leer JSON y servir el front-end desde public/
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Datos en memoria (reemplazan el localStorage del medio ciclo)
let tareas = [
  { id: 1, nombre: 'Estudiar matemáticas', fecha: '2026-12-30', completa: false }
];
let siguienteId = 2;

// GET /api/tareas - Listar todas las tareas
app.get('/api/tareas', (req, res) => {
  res.status(200).json(tareas);
});

// GET /api/tareas/:id - Obtener una tarea por ID
app.get('/api/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada.' });
  }
  res.status(200).json(tarea);
});

// POST /api/tareas - Crear una nueva tarea
app.post('/api/tareas', (req, res) => {
  const { nombre, fecha } = req.body;

  if (!nombre || !nombre.trim() || !fecha) {
    return res.status(400).json({ error: 'El nombre y la fecha son obligatorios.' });
  }

  const nuevaTarea = {
    id: siguienteId++,
    nombre: nombre.trim(),
    fecha: fecha,
    completa: false
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

// PUT /api/tareas/:id - Actualizar una tarea existente
app.put('/api/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada.' });
  }

  const { nombre, fecha, completa } = req.body;

  if (nombre !== undefined && !String(nombre).trim()) {
    return res.status(400).json({ error: 'El nombre no puede estar vacío.' });
  }

  if (nombre !== undefined) tarea.nombre = String(nombre).trim();
  if (fecha !== undefined) tarea.fecha = fecha;
  if (completa !== undefined) tarea.completa = Boolean(completa);

  res.status(200).json(tarea);
});

// DELETE /api/tareas/:id - Eliminar una tarea
app.delete('/api/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = tareas.findIndex(t => t.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: 'Tarea no encontrada.' });
  }

  tareas.splice(indice, 1);
  res.status(200).json({ mensaje: 'Tarea eliminada correctamente.' });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
