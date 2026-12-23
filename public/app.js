const API_URL = '/api/tareas';
let tareas = [];

function mostrarError(texto) {
  const mensaje = document.getElementById('mensaje');
  if (mensaje) {
    mensaje.textContent = texto;
    mensaje.style.color = '#b00020';
  }
}

function mostrarOk(texto) {
  const mensaje = document.getElementById('mensaje');
  if (mensaje) {
    mensaje.textContent = texto;
    mensaje.style.color = '#0b6b2f';
  }
}

function mostrar(pagina) {
  document.querySelectorAll('main section').forEach(seccion => seccion.hidden = true);
  document.getElementById(pagina).hidden = false;
  cargarTareas();
}

async function cargarTareas() {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error('Error al obtener las tareas.');
    tareas = await respuesta.json();
    actualizar();
  } catch (error) {
    const lista = document.getElementById('lista');
    lista.replaceChildren();
    const item = document.createElement('li');
    item.textContent = 'No se pudo conectar con el servidor. Verifica que esté encendido.';
    lista.append(item);
    document.getElementById('resumen').textContent = 'Sin conexión con el servidor.';
  }
}

document.getElementById('formulario').addEventListener('submit', async function (evento) {
  evento.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const fecha = document.getElementById('fecha').value;

  if (!nombre || !fecha) {
    mostrarError('Completa todos los campos.');
    return;
  }

  try {
    const respuesta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, fecha })
    });

    const data = await respuesta.json();
    if (!respuesta.ok) {
      mostrarError(data.error || 'No se pudo guardar la tarea.');
      return;
    }

    this.reset();
    mostrarOk('Tarea guardada.');
    mostrar('tareas');
  } catch (error) {
    mostrarError('Error de conexión con el servidor.');
  }
});

async function completar(tarea) {
  try {
    const respuesta = await fetch(`${API_URL}/${tarea.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completa: !tarea.completa })
    });
    if (!respuesta.ok) throw new Error();
    await cargarTareas();
  } catch (error) {
    alert('No se pudo actualizar la tarea. Verifica la conexión con el servidor.');
  }
}

async function eliminar(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!respuesta.ok) throw new Error();
    await cargarTareas();
  } catch (error) {
    alert('No se pudo eliminar la tarea. Verifica la conexión con el servidor.');
  }
}

function actualizar() {
  const lista = document.getElementById('lista');
  lista.replaceChildren();

  tareas.forEach(tarea => {
    const item = document.createElement('li');
    const texto = document.createElement('span');
    texto.textContent = `${tarea.nombre} - ${tarea.fecha}${tarea.completa ? ' (Completada)' : ' (Pendiente)'}`;

    const boton1 = document.createElement('button');
    boton1.textContent = tarea.completa ? 'Pendiente' : 'Completar';
    boton1.onclick = () => completar(tarea);

    const boton2 = document.createElement('button');
    boton2.textContent = 'Eliminar';
    boton2.onclick = () => eliminar(tarea.id);

    item.append(texto, boton1, boton2);
    lista.append(item);
  });

  if (tareas.length === 0) {
    const item = document.createElement('li');
    item.textContent = 'Todavía no hay tareas.';
    lista.append(item);
  }

  document.getElementById('resumen').textContent =
    `Total de tareas: ${tareas.length} | Completadas: ${tareas.filter(t => t.completa).length}`;
}

cargarTareas();
