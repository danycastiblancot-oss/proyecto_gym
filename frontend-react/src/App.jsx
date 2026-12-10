// src/App.jsx
import { useEffect, useState } from "react";
import {
  listarEjercicios,
  crearEjercicio,
  actualizarEjercicio,
  eliminarEjercicio,
} from "./services/ejerciciosApi";
import FormularioEjercicio from "./components/formulario_ejercicio.jsx";
import ListaEjercicios from "./components/lista_ejercicios.jsx";
import "./App.css";

export default function App() {
  const [ejercicios, setEjercicios] = useState([]);
  const [ejercicioEnEdicion, setEjercicioEnEdicion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const cargarEjercicios = async () => {
    setCargando(true);
    setError(null);
    try {
      const datos = await listarEjercicios();
      setEjercicios(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEjercicios();
  }, []);

  const handleGuardar = async (datosFormulario, idEdicion) => {
    setEnviando(true);
    setError(null);
    setMensaje(null);

    try {
      if (idEdicion !== null) {
        const actualizado = await actualizarEjercicio(idEdicion, datosFormulario);
        setEjercicios((prev) =>
          prev.map((item) => (item.id_ejercicio === idEdicion ? actualizado : item))
        );
        setEjercicioEnEdicion(null);
        setMensaje(`Ejercicio "${actualizado.nombre_ejercicio}" actualizado (PUT).`);
      } else {
        const creado = await crearEjercicio(datosFormulario);
        setEjercicios((prev) => [creado, ...prev]);
        setMensaje(`Ejercicio "${creado.nombre_ejercicio}" creado (POST).`);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const handleEliminar = async (idEjercicio) => {
    setEliminandoId(idEjercicio);
    setError(null);
    setMensaje(null);

    try {
      await eliminarEjercicio(idEjercicio);
      setEjercicios((prev) => prev.filter((item) => item.id_ejercicio !== idEjercicio));
      if (ejercicioEnEdicion?.id_ejercicio === idEjercicio) {
        setEjercicioEnEdicion(null);
      }
      setMensaje(`Ejercicio #${idEjercicio} eliminado (DELETE).`);
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <main className="contenedor-principal">
      <header className="encabezado-app">
        <h1>Gimnasio REST · Ejercicios</h1>
        <p>React conectado a Django REST Framework (GET, POST, PUT, DELETE)</p>
      </header>

      {error && <div className="alerta alerta-error">{error}</div>}
      {mensaje && <div className="alerta alerta-exito">{mensaje}</div>}

      <FormularioEjercicio
        ejercicioEnEdicion={ejercicioEnEdicion}
        onGuardar={handleGuardar}
        onCancelarEdicion={() => setEjercicioEnEdicion(null)}
        enviando={enviando}
      />

      <ListaEjercicios
        ejercicios={ejercicios}
        cargando={cargando}
        eliminandoId={eliminandoId}
        onEditar={(item) => {
          setEjercicioEnEdicion(item);
          setMensaje(null);
          setError(null);
        }}
        onEliminar={handleEliminar}
        onRecargar={cargarEjercicios}
      />
    </main>
  );
}
