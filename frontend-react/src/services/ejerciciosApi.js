// centralizar peticiones

//Define la dirección exacta donde está corriendo el backend de Django
const BASE_URL = "http://127.0.0.1:8000/api/ejercicios";

//
async function manejarRespuesta(response) {
  if (!response.ok) {     //captura errores del backend
    
    let detalle = `Error HTTP ${response.status}`;
    try {
      const data = await response.json();
      if (typeof data === "string") {
        detalle = data;
      } else if (data?.detail) {
        detalle = data.detail;
      } else {
        detalle = JSON.stringify(data);
      }
    } catch {
      // Si la respuesta no es JSON, mantenemos el código HTTP
    }
    throw new Error(detalle);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function listarEjercicios() {
  const response = await fetch(`${BASE_URL}/`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });
  return manejarRespuesta(response);
}

export async function crearEjercicio(payload) {
  const response = await fetch(`${BASE_URL}/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return manejarRespuesta(response);
}

export async function actualizarEjercicio(idEjercicio, payload) {
  const response = await fetch(`${BASE_URL}/${idEjercicio}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return manejarRespuesta(response);
}

export async function eliminarEjercicio(idEjercicio) {
  const response = await fetch(`${BASE_URL}/${idEjercicio}/`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
    },
  });
  return manejarRespuesta(response);
}