const API_BASE_URL = "http://127.0.0.1:8000/equipos/api";
const EQUIPOS_URL = `${API_BASE_URL}/equipos/`;

export async function listarEquipos() {
  const response = await fetch(EQUIPOS_URL);
  if (!response.ok) {
    throw new Error(`Error al cargar equipos (${response.status})`);
  }
  return response.json();
}

export async function crearEquipo(payload) {
  const response = await fetch(EQUIPOS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const detalle = await response.text();
    throw new Error(`Error al crear equipo (${response.status}): ${detalle}`);
  }
  return response.json();
}

export async function actualizarEquipo(idEquipo, payload) {
  const response = await fetch(`${EQUIPOS_URL}${idEquipo}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const detalle = await response.text();
    throw new Error(`Error al actualizar equipo (${response.status}): ${detalle}`);
  }
  return response.json();
}

export async function eliminarEquipo(idEquipo) {
  const response = await fetch(`${EQUIPOS_URL}${idEquipo}/`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Error al eliminar equipo (${response.status})`);
  }
}